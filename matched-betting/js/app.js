import {
  round2,
  calcExchangeHedge,
  calcPuntaPunta,
  calcSequentialPlan,
  checkAndSanitizePromoText,
  parsePromoHeuristic,
} from './math.js';
import { PRONOSMART_CONFIG } from '../../config.js';

const STORAGE_KEY = 'adm_budget_pwa_v1';

const TIER_PRESETS = {
  start: { label: 'Start', pool: 200, monthlyBudget: 10, maxParallel: 1, allowSeq: false },
  standard: { label: 'Standard', pool: 500, monthlyBudget: 20, maxParallel: 3, allowSeq: true },
  avanzata: { label: 'Avanzata', pool: 1200, monthlyBudget: 40, maxParallel: 6, allowSeq: true },
};

const OPERATOR_NAMES = {
  '888sport': '888sport / 888casino (ADM 16045)',
  admiralbet: 'AdmiralBet (ADM 16048)',
  bet365: 'bet365 (ADM 16030)',
  betfair: 'Betfair • Exchange (ADM 16028)',
  betflag: 'BetFlag • Exchange (ADM 16008)',
  betitaly: 'BetItaly (ADM 16040)',
  betpassion: 'Betpassion (ADM 16024)',
  betpoint: 'Betpoint (ADM 16034)',
  betsson: 'Betsson (ADM 16027)',
  betwin360: 'Betwin360 (ADM 16006)',
  bgame: 'Bgame (ADM 16025)',
  bwin: 'bwin (ADM 16013)',
  casinosanremo: 'Casinò di Sanremo (ADM 16029)',
  casinovenezia: 'Casinò di Venezia (ADM 16022)',
  codere: 'Codere (ADM 16018)',
  daznbet: 'DAZNBET (ADM 16041)',
  domusbet: 'DomusBet (ADM 16002)',
  elabet: 'Elabet (ADM 16036)',
  eplay24: 'E-play24 (ADM 16004)',
  eurobet: 'Eurobet (ADM 16012)',
  fastbet: 'Fastbet (ADM 16016)',
  gioca7: 'Gioca7 (ADM 16051)',
  giochi24: 'Giochi24 (ADM 16001)',
  giocodigitale: 'Gioco Digitale (ADM 16014)',
  goldbet: 'GoldBet (ADM 16009)',
  leovegas: 'LeoVegas (ADM 16019)',
  lottomatica: 'Lottomatica / Better (ADM 16010)',
  marathonbet: 'Marathonbet (ADM 16050)',
  mylotteries: 'Mylotteries (ADM 16049)',
  netbet: 'NetBet (ADM 16021)',
  netwin: 'Netwin (ADM 16035)',
  perlaplay: 'PerlaPlay (ADM 16003)',
  planetwin365: 'Planetwin365 (ADM 16007)',
  pokerstars: 'PokerStars (ADM 16023)',
  quigioco: 'QuiGioco (ADM 16015)',
  sisal: 'Sisal (ADM 16020)',
  snai: 'SNAI (ADM 16032)',
  sportbet: 'Sportbet (ADM 16047)',
  sportium: 'Sportium (ADM 16005)',
  stake: 'Stake (ADM 16017)',
  stanleybet: 'Stanleybet (ADM 16037)',
  starcasino: 'StarCasinò (ADM 16026)',
  starvegas: 'StarVegas (ADM 16038)',
  staryes: 'StarYes (ADM 16046)',
  sunbet: 'Sunbet / Betpremium (ADM 16039)',
  tombola: 'Tombola (ADM 16033)',
  totosi: 'Totosì (ADM 16011)',
  vincitu: 'Vincitù (ADM 16031)',
  williamhill: 'William Hill (ADM 16044)',
  winamax: 'Winamax (ADM 16042)',
  winbet: 'WinBet (ADM 16000)',
  zonagioco: 'Zona Gioco (ADM 16043)',
};

function defaultState() {
  return {
    onboarded: false,
    onbStep: 1,
    profile: {
      isAdult: false,
      singleAccountAck: false,
      gdprAck: false,
      tier: 'standard',
      poolTotal: 500,
      horizon: '1_mese',
      monthlyBudget: 20,
      monthlyUsed: 0,
      defaultExchangeCommission: 5,
      quietStart: '23:00',
      quietEnd: '08:00',
      slot1: '13:00-14:00',
      slot2: '18:30-22:30',
      weeklyPushLimit: 10,
      isPaused: false,
      promoAlias: '',
      promoAliasEnabled: false,
    },
    operators: [
      {
        id: 'op_eurobet',
        slug: 'eurobet',
        name: 'Eurobet',
        balance: 150,
        monthlyCap: 15,
        monthlyUsed: 0,
        warmupStartedAt: new Date().toISOString(),
        warmupTargetDays: 14,
        isPaused: false,
      },
      {
        id: 'op_sisal',
        slug: 'sisal',
        name: 'Sisal',
        balance: 150,
        monthlyCap: 15,
        monthlyUsed: 0,
        warmupStartedAt: new Date().toISOString(),
        warmupTargetDays: 14,
        isPaused: false,
      },
    ],
    operations: [],
    sequences: [],
    promos: [],
  };
}

let state = loadState();
let hedgeMode = 'exchange';
let pendingSettleOpId = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

let cloudSyncTimer = null;
let cloudUser = null;
let cloudWebhookToken = '';
let cloudPromos = [];

function getWebhookUrl() {
  if (!cloudWebhookToken || !PRONOSMART_CONFIG?.SUPABASE_URL) return '';
  return `${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/mb-inbound-promo?token=${cloudWebhookToken}`;
}

async function fetchCloudPromos() {
  const sess = getSupabaseSessionFromStorage();
  if (!sess || !PRONOSMART_CONFIG?.SUPABASE_URL) return;
  try {
    const res = await fetch(
      `${PRONOSMART_CONFIG.SUPABASE_URL}/rest/v1/mb_promotions?user_id=eq.${encodeURIComponent(sess.userId)}&order=created_at.desc&limit=30`,
      {
        headers: {
          apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY,
          Authorization: `Bearer ${sess.token}`,
        },
      }
    );
    if (res.ok) {
      const rows = await res.json();
      cloudPromos = Array.isArray(rows) ? rows : [];
      renderPromos();
    }
  } catch {
    // Keep existing list on transient error
  }
}

function getSupabaseSessionFromStorage() {
  try {
    const key = Object.keys(localStorage).find((k) => /^sb-[a-z0-9]+-auth-token$/i.test(k));
    if (!key) return null;
    const parsed = JSON.parse(localStorage.getItem(key) || 'null');
    const sess = parsed?.currentSession || parsed;
    if (!sess?.access_token || !sess?.user?.id) return null;
    return { token: sess.access_token, userId: sess.user.id, email: sess.user.email || '' };
  } catch {
    return null;
  }
}

function updateCloudBadge(text, ok = true) {
  const el = document.getElementById('mbCloudSyncBadge');
  if (!el) return;
  el.textContent = text;
  el.style.color = ok ? '#4ade80' : '#fbbf24';
}

async function pushStateToCloud() {
  const sess = getSupabaseSessionFromStorage();
  if (!sess || !PRONOSMART_CONFIG?.SUPABASE_URL) return;
  cloudUser = sess;
  try {
    const res = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/rest/v1/mb_user_states?on_conflict=user_id`, {
      method: 'POST',
      headers: {
        apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY,
        Authorization: `Bearer ${sess.token}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        user_id: sess.userId,
        state_json: state,
        updated_at: new Date().toISOString(),
      }),
    });
    if (res.ok) {
      updateCloudBadge('☁️ Cloud Sync Attivo', true);
      if (!cloudWebhookToken) {
        const tokRes = await fetch(
          `${PRONOSMART_CONFIG.SUPABASE_URL}/rest/v1/mb_user_states?user_id=eq.${encodeURIComponent(sess.userId)}&select=promo_webhook_token`,
          { headers: { apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY, Authorization: `Bearer ${sess.token}` } }
        );
        if (tokRes.ok) {
          const tokRows = await tokRes.json();
          cloudWebhookToken = tokRows?.[0]?.promo_webhook_token || '';
          renderPromos();
        }
      }
    }
  } catch {
    updateCloudBadge('☁️ Salvato in Locale', false);
  }
}

async function initCloudSync() {
  const sess = getSupabaseSessionFromStorage();
  if (!sess || !PRONOSMART_CONFIG?.SUPABASE_URL) {
    updateCloudBadge('Locale (Accedi per Sync)', false);
    return;
  }
  cloudUser = sess;
  try {
    const res = await fetch(
      `${PRONOSMART_CONFIG.SUPABASE_URL}/rest/v1/mb_user_states?user_id=eq.${encodeURIComponent(sess.userId)}&select=state_json,updated_at,promo_webhook_token`,
      {
        headers: {
          apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY,
          Authorization: `Bearer ${sess.token}`,
        },
      }
    );
    if (!res.ok) {
      updateCloudBadge('☁️ Salvato in Locale', false);
      return;
    }
    const rows = await res.json();
    cloudWebhookToken = rows?.[0]?.promo_webhook_token || '';
    const cloudState = rows?.[0]?.state_json;
    if (cloudState && typeof cloudState === 'object' && Object.keys(cloudState).length > 0) {
      state = { ...defaultState(), ...cloudState };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderAll();
      updateCloudBadge('☁️ Cloud Sync Attivo', true);
    } else {
      await pushStateToCloud();
    }
    await fetchCloudPromos();
  } catch {
    updateCloudBadge('☁️ Salvato in Locale', false);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (getSupabaseSessionFromStorage()) {
    updateCloudBadge('☁️ Salvataggio...', true);
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(pushStateToCloud, 600);
  }
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtEur(n) {
  return `${Number(n || 0).toFixed(2).replace('.', ',')} €`;
}

function getPoolStats() {
  const lockedOps = state.operations
    .filter((o) => o.status === 'open')
    .reduce((sum, o) => sum + Number(o.committedLiability || 0), 0);
  const lockedSeqs = state.sequences
    .filter((s) => s.state === 'leg_covered')
    .reduce((sum, s) => sum + Number(s.activeLegLiability || 0), 0);
  const locked = round2(lockedOps + lockedSeqs);
  const total = round2(state.profile.poolTotal);
  const free = round2(Math.max(0, total - locked));
  return { total, locked, free };
}

function getBookTotal() {
  return round2(state.operators.reduce((sum, op) => sum + Number(op.balance || 0), 0));
}

const PROFILING_LEVELS = {
  1: { label: 'Liv. 1 — Riscaldamento (1–21 gg)', pct: 25 },
  2: { label: 'Liv. 2 — Attivo / Ricorrenti Base', pct: 50 },
  3: { label: 'Liv. 3 — Ricorrenti Avanzate', pct: 75 },
  4: { label: 'Liv. 4 — Fascia Alta / Esclusive', pct: 100 },
};

const VIP_BOOK_NOTES = {
  bet365: 'Profilo maturo: solo mercati primari, cifre tonde (step 5 €) e zero surebet evidenti per preservare le promo NBA/Calcio.',
  snai: 'Ottima continuità sulle ricorrenti settimanali: alterna sempre 1–2 giocate ordinarie/multiple alle promo e non svuotare il conto.',
  sisal: 'Molto generoso sulle missioni/multiple: mantieni storico attivo su Serie A/Champions e preleva con moderazione.',
  goldbet: 'Attenzione all’algoritmo di rischio: alterna giocate ricreative alle promo cashback e lascia sempre saldo residuo.',
  lottomatica: 'Stesso gruppo GBO di GoldBet: evita pattern ripetitivi, usa solo importi tondi e varia sport/mercati.',
  eurobet: 'Mantieni saldo residuo attivo per favorire bonus ricarica/multiple personalizzati e varia le puntate.',
};

let realMatchPool = null;
let realMatchCursor = 0;

function getOperatorHealth(op) {
  const ops = state.operations.filter((o) => o.operatorId === op.id && o.status !== 'voided');
  const promoCount = ops.filter((o) => o.isPromo).length;
  const mugCount = ops.length - promoCount;
  let badge = '🟢 Sano';
  let color = '#4ade80';
  if (promoCount >= 2 && mugCount === 0) {
    badge = '🔴 Troppe promo';
    color = '#fb7185';
  } else if (promoCount > mugCount) {
    badge = '🟡 Fai 1 contorno';
    color = '#fbbf24';
  }
  const days = Math.floor((Date.now() - new Date(op.warmupStartedAt || Date.now()).getTime()) / (1000 * 60 * 60 * 24));
  const target = op.warmupTargetDays || 14;
  const level = PROFILING_LEVELS[op.level] ? Number(op.level) : (days >= target ? 2 : 1);
  return { badge, color, promoCount, mugCount, level, days, target };
}

function loadAlessandroStarterSetup() {
  const now = Date.now();
  const daysAgoIso = (d) => new Date(now - d * 86400000).toISOString();
  state.profile.tier = 'avanzata';
  state.profile.poolTotal = Math.max(Number(state.profile.poolTotal || 0), 1200);
  state.profile.monthlyBudget = Math.max(Number(state.profile.monthlyBudget || 0), 40);

  const presets = [
    { slug: 'bet365', defaultBalance: 200, cap: 40, warmupDaysAgo: 45, targetDays: 14, level: 4 },
    { slug: 'snai', defaultBalance: 150, cap: 25, warmupDaysAgo: 14, targetDays: 14, level: 2 },
    { slug: 'sisal', defaultBalance: 150, cap: 25, warmupDaysAgo: 14, targetDays: 14, level: 2 },
  ];

  for (const p of presets) {
    const existing = state.operators.find((o) => o.slug === p.slug);
    if (existing) {
      existing.level = p.level;
      existing.warmupStartedAt = daysAgoIso(p.warmupDaysAgo);
      existing.warmupTargetDays = p.targetDays;
      existing.monthlyCap = Math.max(Number(existing.monthlyCap || 0), p.cap);
      existing.isPaused = false;
    } else {
      state.operators.push({
        id: `op_${p.slug}`,
        slug: p.slug,
        name: OPERATOR_NAMES[p.slug] || p.slug,
        balance: p.defaultBalance,
        monthlyCap: p.cap,
        monthlyUsed: 0,
        warmupStartedAt: daysAgoIso(p.warmupDaysAgo),
        warmupTargetDays: p.targetDays,
        level: p.level,
        isPaused: false,
      });
    }
  }
  saveState();
  renderAll();
  const fb = document.getElementById('opFeedback');
  if (fb) {
    fb.className = 'feedback-line';
    fb.textContent = 'Setup attivo: bet365 (Liv. 4), SNAI (14gg • Liv. 2) e Sisal (14gg • Liv. 2) pronti.';
  }
}

async function loadPronoSmartTopMatches() {
  if (Array.isArray(realMatchPool) && realMatchPool.length) return realMatchPool;
  const topLeagues = [
    'serie a', 'premier league', 'la liga', 'bundesliga', 'ligue 1',
    'eredivisie', 'primeira liga', 'championship', 'serie b', 'super lig', 'jupiler pro league',
  ];
  try {
    const res = await fetch(`../data/latest.json?t=${Date.now()}`);
    if (!res.ok) return [];
    const data = await res.json();
    const nowMs = Date.now() + 60000;
    const candidates = [];
    for (const m of (data?.matches || [])) {
      if (Number(m.timestamp || 0) * 1000 <= nowMs) continue;
      const lg = String(m.leagueName || '').trim().toLowerCase();
      if (!topLeagues.some((t) => lg === t || lg.includes(t))) continue;
      const opts = (m.options || []).filter((o) => {
        const rc = String(o.ruleCode || '').toUpperCase();
        const odd = Number(o.numericOdd || 0);
        return (rc === '1' || rc === 'X' || rc === '2' || rc === 'OVER_1.5' || rc === 'OVER_2.5') && odd >= 1.55 && odd <= 3.60;
      });
      if (!opts.length) continue;
      opts.sort((a, b) => Math.abs(Number(a.numericOdd) - 2.15) - Math.abs(Number(b.numericOdd) - 2.15));
      const chosen = opts[0];
      candidates.push({
        league: m.leagueName,
        match: `${m.homeName} - ${m.awayName} • ${String(chosen.label || chosen.ruleCode).split('•')[0].trim()}`,
        backOdd: Number(chosen.numericOdd),
        timeHHMM: m.timeHHMM || '',
      });
    }
    realMatchPool = candidates;
    return candidates;
  } catch {
    return [];
  }
}

async function pickNextRealTopMatch() {
  const hint = document.getElementById('pickRealMatchHint');
  if (hint) hint.textContent = 'Caricamento partite reali...';
  const pool = await loadPronoSmartTopMatches();
  if (!pool.length) {
    if (hint) hint.textContent = 'Nessuna partita Top League imminente nel feed attuale.';
    return;
  }
  const picked = pool[realMatchCursor % pool.length];
  realMatchCursor += 1;
  document.getElementById('calcSport').value = 'calcio';
  document.getElementById('calcLeague').value = picked.league;
  document.getElementById('calcMatch').value = picked.match;
  document.getElementById('calcBackOdd').value = picked.backOdd.toFixed(2);
  document.getElementById('calcHedgeOdd').value = round2(picked.backOdd * 1.03).toFixed(2);
  if (hint) {
    hint.textContent = `Caricata ${realMatchCursor > pool.length ? ((realMatchCursor - 1) % pool.length) + 1 : realMatchCursor}/${pool.length}: ${picked.league}${picked.timeHHMM ? ` (${picked.timeHHMM})` : ''}`;
  }
  renderCalculatorPreview();
}

function getWarmupInfo(op) {
  const days = Math.floor((Date.now() - new Date(op.warmupStartedAt).getTime()) / (1000 * 60 * 60 * 24));
  const target = op.warmupTargetDays || 14;
  if (days < target) {
    return { stage: 'Riscaldamento', pct: Math.min(25, Math.max(8, Math.round((days / target) * 25))), label: `Riscaldamento (giorno ${days + 1}/${target})` };
  }
  const opCount = state.operations.filter((o) => o.operatorId === op.id && o.status !== 'voided').length;
  if (opCount < 6) return { stage: 'Attivo', pct: 50, label: 'Attivo (varietà in costruzione)' };
  if (opCount < 15) return { stage: 'Promo ricorrenti', pct: 75, label: 'Promo ricorrenti' };
  return { stage: 'Fascia alta', pct: 100, label: 'Fascia alta' };
}

// ==================== ONBOARDING (5 SCHEDE) ====================
function renderOnboarding() {
  const view = document.getElementById('onboardingView');
  const dash = document.getElementById('dashboardView');
  if (state.onboarded) {
    view.classList.add('hidden');
    dash.classList.remove('hidden');
    return;
  }
  view.classList.remove('hidden');
  dash.classList.add('hidden');

  const step = state.onbStep || 1;
  let bodyHtml = '';

  if (step === 1) {
    bodyHtml = `
      <span class="onb-step-pill">Scheda 1 di 5 • Trasparenza</span>
      <h2 class="card-title" style="margin-top:8px;">Cos’è questo strumento (e cosa non è)</h2>
      <ul class="onb-list">
        <li>Strumento personale di <strong>calcolo, calendario e gestione del budget</strong> su concessionari ADM per utenti <strong>18+</strong>.</li>
        <li><strong>Non è un bookmaker</strong>, non piazza giocate in automatico e <strong>non promette guadagni garantiti</strong>, rendimenti certi o status VIP assicurati.</li>
        <li>Nessuna credenziale bookmaker viene mai chiesta o salvata.</li>
      </ul>
    `;
  } else if (step === 2) {
    bodyHtml = `
      <span class="onb-step-pill">Scheda 2 di 5 • I Due Cassetti</span>
      <h2 class="card-title" style="margin-top:8px;">Separazione netta tra Capitale e Budget</h2>
      <ul class="onb-list">
        <li><strong>Fondo Coperture / Capitale Operativo:</strong> denaro che resta tuo sui conti e gira tra bookmaker ed Exchange (non è una spesa).</li>
        <li><strong>Budget Mensile di Profilazione:</strong> tetto massimo di piccola perdita matematica accettata al mese per gestire i conti in modo ordinato. L’app non propone mai operazioni che sforano questo tetto o la liquidità libera.</li>
      </ul>
    `;
  } else if (step === 3) {
    bodyHtml = `
      <span class="onb-step-pill">Scheda 3 di 5 • Come Funziona</span>
      <h2 class="card-title" style="margin-top:8px;">Copertura Exchange o Punta-Punta + Zero Memoria</h2>
      <ul class="onb-list">
        <li>Ogni operazione abbina una puntata su un operatore ADM a una copertura opposta su <strong>Exchange (BetFlag / Betfair)</strong> oppure in <strong>Punta-Punta</strong> su un secondo operatore diverso.</li>
        <li>L’app ricorda scadenze, partite successive delle multiple sequenziali e saldi impegnati, inviando notifiche solo nelle tue fasce libere.</li>
      </ul>
    `;
  } else if (step === 4) {
    bodyHtml = `
      <span class="onb-step-pill">Scheda 4 di 5 • Il Tuo Piano</span>
      <h2 class="card-title" style="margin-top:8px;">Scegli Fascia &amp; Fondo Coperture Dedicato</h2>
      <div class="seg-row" id="onbTierRow">
        ${Object.entries(TIER_PRESETS).map(([k, v]) => `
          <button type="button" class="seg-btn ${state.profile.tier === k ? 'active' : ''}" data-onb-tier="${k}">
            ${v.label} (${v.pool} € • ${v.monthlyBudget} €/m)
          </button>
        `).join('')}
      </div>
      <div class="form-grid">
        <label class="field">
          <span>Fondo Coperture Dedicato (€)</span>
          <input id="onbPoolInput" type="number" step="50" min="50" value="${state.profile.poolTotal}" />
        </label>
        <label class="field">
          <span>Tetto Budget Profilazione (€/mese)</span>
          <input id="onbBudgetInput" type="number" step="5" min="5" value="${state.profile.monthlyBudget}" />
        </label>
        <label class="field">
          <span>Orizzonte fondo dedicato</span>
          <select id="onbHorizonInput">
            <option value="1_mese" ${state.profile.horizon === '1_mese' ? 'selected' : ''}>1 mese</option>
            <option value="2_mesi" ${state.profile.horizon === '2_mesi' ? 'selected' : ''}>2 mesi</option>
            <option value="continuativo" ${state.profile.horizon === 'continuativo' ? 'selected' : ''}>Continuativo</option>
          </select>
        </label>
        <label class="field">
          <span>Commissione Exchange (%)</span>
          <input id="onbCommInput" type="number" step="0.5" min="0" max="20" value="${state.profile.defaultExchangeCommission}" />
        </label>
      </div>
    `;
  } else {
    bodyHtml = `
      <span class="onb-step-pill">Scheda 5 di 5 • Regole ADM &amp; Consensi</span>
      <h2 class="card-title" style="margin-top:8px;">Controllo totale e rispetto T&amp;C ADM</h2>
      <label class="check-row">
        <input id="chkAdult" type="checkbox" ${state.profile.isAdult ? 'checked' : ''} />
        <span>Confermo di essere maggiorenne (<strong>18+</strong>) e di usare lo strumento esclusivamente per calcolo e controllo del mio budget personale.</span>
      </label>
      <label class="check-row">
        <input id="chkSingle" type="checkbox" ${state.profile.singleAccountAck ? 'checked' : ''} />
        <span>Comprendo che è consentito <strong>un solo conto personale per operatore ADM</strong> e che i T&amp;C prevedono limiti su nucleo familiare, residenza e metodi di pagamento.</span>
      </label>
      <label class="check-row">
        <input id="chkGdpr" type="checkbox" ${state.profile.gdprAck ? 'checked' : ''} />
        <span>Accetto l’informativa GDPR: nessuna credenziale salvata, cancellazione immediata di eventuali testi promo grezzi dopo l’estrazione JSON.</span>
      </label>
      <div id="onbErr" class="feedback-line err"></div>
    `;
  }

  view.innerHTML = `
    <div class="onb-card">
      ${bodyHtml}
      <div class="action-row" style="justify-content:space-between; margin-top:18px;">
        <button id="onbPrev" type="button" class="btn-secondary" ${step === 1 ? 'disabled' : ''}>← Indietro</button>
        <button id="onbNext" type="button" class="btn-primary">${step === 5 ? 'Entra nella Dashboard →' : 'Avanti →'}</button>
      </div>
    </div>
  `;

  view.querySelectorAll('[data-onb-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.onbTier;
      state.profile.tier = k;
      state.profile.poolTotal = TIER_PRESETS[k].pool;
      state.profile.monthlyBudget = TIER_PRESETS[k].monthlyBudget;
      saveState();
      renderOnboarding();
    });
  });

  document.getElementById('onbPrev')?.addEventListener('click', () => {
    state.onbStep = Math.max(1, step - 1);
    renderOnboarding();
  });

  document.getElementById('onbNext')?.addEventListener('click', () => {
    if (step === 4) {
      state.profile.poolTotal = Math.max(50, Number(document.getElementById('onbPoolInput').value || 200));
      state.profile.monthlyBudget = Math.max(5, Number(document.getElementById('onbBudgetInput').value || 10));
      state.profile.horizon = document.getElementById('onbHorizonInput').value;
      state.profile.defaultExchangeCommission = Number(document.getElementById('onbCommInput').value || 5);
    }
    if (step === 5) {
      state.profile.isAdult = document.getElementById('chkAdult').checked;
      state.profile.singleAccountAck = document.getElementById('chkSingle').checked;
      state.profile.gdprAck = document.getElementById('chkGdpr').checked;
      if (!state.profile.isAdult || !state.profile.singleAccountAck || !state.profile.gdprAck) {
        document.getElementById('onbErr').textContent = 'Conferma tutte e tre le caselle obbligatorie per continuare.';
        return;
      }
      state.onboarded = true;
      saveState();
      renderAll();
      return;
    }
    state.onbStep = step + 1;
    saveState();
    renderOnboarding();
  });
}

// ==================== DASHBOARD & KPI ====================
function renderKpis() {
  const pool = getPoolStats();
  const rem = round2(Math.max(0, state.profile.monthlyBudget - state.profile.monthlyUsed));

  document.getElementById('kpiPoolFree').textContent = fmtEur(pool.free);
  document.getElementById('kpiPoolTotal').textContent = fmtEur(pool.total);
  document.getElementById('kpiPoolLocked').textContent = fmtEur(pool.locked);

  document.getElementById('kpiTierBadge').textContent = TIER_PRESETS[state.profile.tier]?.label || 'Start';
  document.getElementById('kpiMonthlyRemaining').textContent = fmtEur(rem);
  document.getElementById('kpiMonthlyCap').textContent = fmtEur(state.profile.monthlyBudget);
  document.getElementById('kpiMonthlyUsed').textContent = fmtEur(state.profile.monthlyUsed);

  document.getElementById('kpiBookTotal').textContent = fmtEur(getBookTotal());
  document.getElementById('kpiOpsCount').textContent = `${state.operators.length} conti`;

  const pauseBtn = document.getElementById('btnGlobalPause');
  const banner = document.getElementById('pauseBanner');
  pauseBtn.classList.toggle('paused', state.profile.isPaused);
  pauseBtn.textContent = state.profile.isPaused ? '▶ In Pausa' : '⏸ Pausa';
  banner.classList.toggle('hidden', !state.profile.isPaused);
}

function ensureOperatorBySelectValue(val) {
  const raw = String(val || '').trim();
  if (!raw) return '';
  if (!raw.startsWith('slug:')) return raw;
  const slug = raw.slice(5);
  const existing = state.operators.find((o) => o.slug === slug);
  if (existing) return existing.id;
  const newOp = {
    id: `op_${slug}_${Date.now()}`,
    slug,
    name: OPERATOR_NAMES[slug] || slug,
    balance: 0,
    monthlyCap: 15,
    monthlyUsed: 0,
    warmupStartedAt: new Date().toISOString(),
    warmupTargetDays: 14,
    isPaused: false,
  };
  state.operators.push(newOp);
  return newOp.id;
}

function populateOperatorSelects() {
  const activeSlugs = new Set(state.operators.map((o) => o.slug));
  const myOpts = state.operators
    .map((op) => `<option value="${esc(op.id)}">${esc(op.name)} (${fmtEur(op.balance)})</option>`)
    .join('');
  const allOtherEntries = Object.entries(OPERATOR_NAMES)
    .filter(([slug]) => !activeSlugs.has(slug))
    .sort((a, b) => a[1].localeCompare(b[1], 'it'));
  const allOtherOpts = allOtherEntries
    .map(([slug, label]) => `<option value="slug:${esc(slug)}">${esc(label)}</option>`)
    .join('');
  const optsHtml =
    (myOpts ? `<optgroup label="⭐ I Miei Conti Attivi (${state.operators.length})">${myOpts}</optgroup>` : '') +
    (allOtherOpts ? `<optgroup label="🏛️ Tutti gli Operatori ADM Autorizzati (${Object.keys(OPERATOR_NAMES).length})">${allOtherOpts}</optgroup>` : '');

  ['calcOp1', 'calcOp2', 'seqOp'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prev = el.value;
    el.innerHTML = optsHtml;
    const validPrev = prev && (state.operators.some((o) => o.id === prev) || (prev.startsWith('slug:') && OPERATOR_NAMES[prev.slice(5)]));
    if (validPrev) el.value = prev;
    else if (id === 'calcOp2' && state.operators.length > 1) el.value = state.operators[1].id;
  });
}

// ==================== TAB 1: CALCOLATORE ====================
function getCurrentCalcResult() {
  const stake = Number(document.getElementById('calcStake').value);
  const backOdd = Number(document.getElementById('calcBackOdd').value);
  const hedgeOdd = Number(document.getElementById('calcHedgeOdd').value);
  const comm = Number(document.getElementById('calcComm').value);

  if (hedgeMode === 'exchange') {
    return calcExchangeHedge(stake, backOdd, hedgeOdd, comm);
  }
  return calcPuntaPunta(stake, backOdd, hedgeOdd, 5);
}

function renderCalculatorPreview() {
  const box = document.getElementById('calcOutput');
  const res = getCurrentCalcResult();
  const pool = getPoolStats();
  const remBudget = round2(Math.max(0, state.profile.monthlyBudget - state.profile.monthlyUsed));

  if (!res) {
    box.className = 'result-box warn';
    box.innerHTML = 'Inserisci importo e quote valide (> 1.01) per vedere il calcolo deterministico.';
    return;
  }

  const sameOpError = hedgeMode === 'punta_punta'
    && document.getElementById('calcOp1').value === document.getElementById('calcOp2').value;
  const overPool = res.liability > pool.free;
  const overBudget = res.estimatedCost > remBudget;

  box.className = `result-box ${sameOpError || overPool || overBudget ? 'err' : ''}`;

  const hedgeAmt = res.mode === 'exchange' ? res.layStake : res.hedgeStake;
  const hedgeLabel = res.mode === 'exchange' ? 'Importo Bancata Exchange' : 'Puntata Opposta (2° Operatore, step 5 €)';

  box.innerHTML = `
    <div><strong>${hedgeLabel}:</strong> <span style="color:var(--sky);font-size:15px;">${fmtEur(hedgeAmt)}</span></div>
    <div><strong>Impegno sul Fondo Coperture:</strong> ${fmtEur(res.liability)} (Libero reale: ${fmtEur(pool.free)})</div>
    <div><strong>Costo stimato sul Budget Mensile:</strong> ${fmtEur(res.estimatedCost)} • Rating: <strong>${res.ratingPct}%</strong></div>
    <div><strong>Esito netto stimato:</strong> Book vince ${fmtEur(res.netIfBookWins)} | Copertura vince ${fmtEur(res.netIfHedgeWins)}</div>
    ${sameOpError ? '<div style="color:var(--coral);margin-top:6px;">⛔ Vietato usare lo stesso operatore ADM su entrambi i lati.</div>' : ''}
    ${overPool ? '<div style="color:var(--coral);margin-top:6px;">⛔ Impegno superiore al Fondo Coperture libero. Riduci la puntata.</div>' : ''}
    ${overBudget ? '<div style="color:var(--coral);margin-top:6px;">⛔ Costo superiore al Budget Mensile residuo.</div>' : ''}
  `;
}

function renderOperationsList() {
  const list = document.getElementById('operationsList');
  if (!state.operations.length) {
    list.innerHTML = '<p class="muted">Nessuna operazione registrata. Usa la mini-scheda a sinistra per registrare la prima operazione.</p>';
    return;
  }
  list.innerHTML = state.operations.slice().reverse().map((op) => {
    const opObj = state.operators.find((x) => x.id === op.operatorId);
    const statusLabel = op.status === 'open'
      ? '🟡 Aperta (in attesa chiusura)'
      : op.status === 'settled_hedge_win'
        ? '🟢 Chiusa (Vinta su Copertura)'
        : op.status === 'settled_book_win'
          ? '🔵 Chiusa (Vinta su Book)'
          : '⚪ Annullata';
    return `
      <div class="item-card">
        <div class="item-head">
          <span>${esc(op.matchLabel)}</span>
          <span class="tag">${statusLabel}</span>
        </div>
        <div class="muted" style="margin-bottom:8px;">
          ${esc(opObj?.name || 'ADM')} • ${esc(op.league)} • Puntata ${fmtEur(op.stake)} @ ${op.backOdd} • Copertura ${op.hedgeMode === 'exchange' ? 'Exchange' : 'Punta-Punta'} ${fmtEur(op.hedgeStake)} (Impegno ${fmtEur(op.committedLiability)})
        </div>
        ${op.status === 'open' ? `<button type="button" class="mini-btn" data-open-settle="${op.id}">Conferma chiusura (1 tap)</button>` : ''}
      </div>
    `;
  }).join('');

  list.querySelectorAll('[data-open-settle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pendingSettleOpId = btn.dataset.openSettle;
      const op = state.operations.find((x) => x.id === pendingSettleOpId);
      if (!op) return;
      document.getElementById('settleModalDesc').textContent = `${op.matchLabel} — Impegno bloccato: ${fmtEur(op.committedLiability)}. Conferma l’esito per aggiornare subito il Fondo Coperture.`;
      document.getElementById('settleModal').classList.remove('hidden');
    });
  });
}

function settleOperation(outcome) {
  const op = state.operations.find((x) => x.id === pendingSettleOpId);
  if (!op || op.status !== 'open') return;
  const book = state.operators.find((x) => x.id === op.operatorId);

  if (outcome === 'hedge_win') {
    op.status = 'settled_hedge_win';
    if (book) book.balance = round2(Math.max(0, book.balance - op.stake));
    state.profile.poolTotal = round2(state.profile.poolTotal + op.stake - op.estimatedCost);
    state.profile.monthlyUsed = round2(state.profile.monthlyUsed + op.estimatedCost);
  } else if (outcome === 'book_win') {
    op.status = 'settled_book_win';
    if (book) book.balance = round2(book.balance + op.stake * (op.backOdd - 1));
    state.profile.poolTotal = round2(Math.max(0, state.profile.poolTotal - op.committedLiability));
    state.profile.monthlyUsed = round2(state.profile.monthlyUsed + op.estimatedCost);
  } else {
    op.status = 'voided';
  }

  pendingSettleOpId = null;
  document.getElementById('settleModal').classList.add('hidden');
  saveState();
  renderAll();
}

// ==================== TAB 2: MULTIPLE SEQUENZIALI ====================
function getCurrentSeqPlan() {
  const stake = Number(document.getElementById('seqStake').value);
  const odds = [
    Number(document.getElementById('seqOdd1').value),
    Number(document.getElementById('seqOdd2').value),
    Number(document.getElementById('seqOdd3').value),
  ];
  const o4 = Number(document.getElementById('seqOdd4').value);
  if (o4 > 1.05) odds.push(o4);
  if (odds.some((x) => !(x > 1.05))) return null;

  const legs = odds.map((o, idx) => ({
    matchLabel: `Partita ${idx + 1}`,
    backOdd: o,
    layOdd: round2(o * 1.04),
  }));
  return calcSequentialPlan(stake, legs, state.profile.defaultExchangeCommission);
}

function renderSeqPreview() {
  const box = document.getElementById('seqPreview');
  const plan = getCurrentSeqPlan();
  const pool = getPoolStats();
  if (!plan) {
    box.className = 'result-box warn';
    box.innerHTML = 'Inserisci almeno 3 quote valide per calcolare la sequenza partita per partita.';
    return;
  }
  const enough = plan.worstCaseLiability <= pool.free;
  box.className = `result-box ${enough ? '' : 'err'}`;
  box.innerHTML = `
    <div><strong>Quota totale multipla:</strong> ${plan.totalBookOdd} • Probabilità stimata di chiudersi sul bookmaker: <strong>${plan.estimatedLoseOnBookPct}%</strong></div>
    <div><strong>Copertura massima richiesta fino all’ultima partita:</strong> <span style="color:${enough ? 'var(--green)' : 'var(--coral)'}">${fmtEur(plan.worstCaseLiability)}</span> (Libero: ${fmtEur(pool.free)})</div>
    <div style="margin-top:8px;">
      ${plan.breakdown.map((b) => `
        <div>• <strong>${b.matchLabel}</strong> (@ ${b.backOdd} / Banca ~${b.layOdd}): Bancata <strong>${fmtEur(b.layStake)}</strong> • Impegno partita: ${fmtEur(b.legLiability)} (Cumulato: ${fmtEur(b.cumulativeLiability)})</div>
      `).join('')}
    </div>
    ${!enough ? '<div style="color:var(--coral);margin-top:8px;">⛔ Fondo Coperture libero insufficiente per arrivare all’ultima partita. Riduci la puntata o usa 3 partite.</div>' : ''}
  `;
}

function renderSeqList() {
  const box = document.getElementById('seqList');
  if (!state.sequences.length) {
    box.innerHTML = '<p class="muted">Nessuna sequenza attiva. Avviane una a sinistra per testare la macchina a stati partita per partita.</p>';
    return;
  }
  box.innerHTML = state.sequences.slice().reverse().map((s) => {
    const leg = s.breakdown[s.currentLeg - 1];
    const badge = s.state === 'leg_covered'
      ? `🟡 Partita ${s.currentLeg}/${s.totalLegs} in corso`
      : s.state === 'lost_stopped'
        ? `🟢 Chiusa alla Partita ${s.currentLeg} (Persa su Book — stop coperture)`
        : '🔵 Completata (tutte vinte su Book)';
    return `
      <div class="item-card">
        <div class="item-head">
          <span>Multipla ${s.totalLegs} partite • ${fmtEur(s.stake)} (@ ${s.totalBookOdd})</span>
          <span class="tag">${badge}</span>
        </div>
        ${s.state === 'leg_covered' && leg ? `
          <div class="muted" style="margin-bottom:8px;">
            Attiva: <strong>${leg.matchLabel}</strong> • Bancata ${fmtEur(leg.layStake)} • Impegno ${fmtEur(leg.legLiability)}
          </div>
          <div class="action-row">
            <button type="button" class="mini-btn" data-seq-lose="${s.id}">Partita ${s.currentLeg} Persa su Book (Chiudi subito)</button>
            <button type="button" class="btn-secondary" style="padding:6px 10px;font-size:12px;" data-seq-win="${s.id}">Partita ${s.currentLeg} Vinta su Book → Avanti</button>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  box.querySelectorAll('[data-seq-lose]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = state.sequences.find((x) => x.id === btn.dataset.seqLose);
      if (!s) return;
      s.state = 'lost_stopped';
      s.activeLegLiability = 0;
      saveState();
      renderAll();
    });
  });

  box.querySelectorAll('[data-seq-win]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = state.sequences.find((x) => x.id === btn.dataset.seqWin);
      if (!s) return;
      if (s.currentLeg >= s.totalLegs) {
        s.state = 'completed';
        s.activeLegLiability = 0;
      } else {
        s.currentLeg += 1;
        s.activeLegLiability = s.breakdown[s.currentLeg - 1].legLiability;
      }
      saveState();
      renderAll();
    });
  });
}

// ==================== TAB 3: CONTI ADM ====================
function renderOperators() {
  const newOpSel = document.getElementById('newOpSelect');
  if (newOpSel) {
    const prevVal = newOpSel.value;
    const entries = Object.entries(OPERATOR_NAMES).sort((a, b) => a[1].localeCompare(b[1], 'it'));
    newOpSel.innerHTML = entries
      .map(([slug, label]) => `<option value="${esc(slug)}">${esc(label)}</option>`)
      .join('');
    if (prevVal && OPERATOR_NAMES[prevVal]) newOpSel.value = prevVal;
  }
  const box = document.getElementById('operatorsList');
  const isVipTier = state.profile.tier === 'avanzata';
  box.innerHTML = state.operators.map((op) => {
    const m = getWarmupInfo(op);
    const h = getOperatorHealth(op);
    const lvlInfo = PROFILING_LEVELS[h.level] || PROFILING_LEVELS[1];
    const noteText = isVipTier && VIP_BOOK_NOTES[op.slug]
      ? VIP_BOOK_NOTES[op.slug]
      : 'Segui esattamente le operazioni indicate passo dopo passo rispettando cifre tonde e tempi.';
    return `
      <div class="item-card">
        <div class="item-head" style="gap:6px; flex-wrap:wrap;">
          <span>${esc(op.name)}</span>
          <span class="tag" style="color:${h.color}; border-color:${h.color}55;">${h.badge}</span>
        </div>
        <div class="muted" style="margin-bottom:6px;">
          Saldo conto: <strong>${fmtEur(op.balance)}</strong> • Tetto profilo: ${fmtEur(op.monthlyCap)}/mese • Promo/Contorno: ${h.promoCount}/${h.mugCount}
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${lvlInfo.pct}%"></div></div>
        <div style="font-size:11px;color:var(--muted);margin-bottom:6px;">${esc(lvlInfo.label)} • ${esc(m.label)}</div>
        <label class="field" style="margin-bottom:8px;">
          <span style="font-size:10.5px;">Livello di Profilazione</span>
          <select data-op-level="${op.id}">
            ${Object.entries(PROFILING_LEVELS).map(([k, v]) => `<option value="${k}" ${Number(k) === h.level ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}
          </select>
        </label>
        <div style="font-size:11px;color:${isVipTier && VIP_BOOK_NOTES[op.slug] ? '#7dd3fc' : 'var(--muted)'};margin-bottom:8px;line-height:1.35;">${esc(noteText)}</div>
        <button type="button" class="btn-secondary" style="padding:5px 9px;font-size:11px;" data-pause-op="${op.id}">
          ${op.isPaused ? '▶ Riattiva operatore' : '⏸ Pausa operatore'}
        </button>
      </div>
    `;
  }).join('');

  box.querySelectorAll('[data-op-level]').forEach((sel) => {
    sel.addEventListener('change', () => {
      const op = state.operators.find((x) => x.id === sel.dataset.opLevel);
      if (!op) return;
      op.level = Number(sel.value) || 1;
      saveState();
      renderAll();
    });
  });

  box.querySelectorAll('[data-pause-op]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const op = state.operators.find((x) => x.id === btn.dataset.pauseOp);
      if (!op) return;
      op.isPaused = !op.isPaused;
      saveState();
      renderAll();
    });
  });
}

let activeGuidePromo = null;

function findOperatorSelectValueByName(opName) {
  const needle = String(opName || '').trim().toLowerCase();
  if (!needle) return '';
  const activeOp = state.operators.find(
    (o) => String(o.name || '').toLowerCase().includes(needle) || String(o.slug || '').toLowerCase() === needle
  );
  if (activeOp) return activeOp.id;
  for (const [slug, label] of Object.entries(OPERATOR_NAMES)) {
    if (slug.toLowerCase() === needle || label.toLowerCase().includes(needle)) {
      return `slug:${slug}`;
    }
  }
  return '';
}

function jumpFromPromoGuide(stepKind) {
  if (!activeGuidePromo) return;
  const stakeQual = Math.max(1, Number(document.getElementById('pgStake')?.value || 100));
  const bonusAmt = Math.max(1, Number(document.getElementById('pgBonus')?.value || 50));
  const extraFb = Math.max(0, Number(document.getElementById('pgExtraFb')?.value || 0));
  const minOdd = Math.max(1.05, Number(document.getElementById('pgMinOdd')?.value || 1.50));
  const numEvents = Math.max(1, Number(document.getElementById('pgEvents')?.value || 1));
  const opVal = findOperatorSelectValueByName(activeGuidePromo.operatore);

  document.getElementById('promoGuideModal')?.classList.add('hidden');
  populateOperatorSelects();

  const useSeq = stepKind !== 'extra_fb' && numEvents >= 2;
  if (useSeq) {
    const targetStake = stepKind === 'qual' ? stakeQual : bonusAmt;
    const seqStakeEl = document.getElementById('seqStake');
    const seqOpEl = document.getElementById('seqOp');
    if (seqStakeEl) seqStakeEl.value = String(targetStake);
    if (seqOpEl && opVal) seqOpEl.value = opVal;
    const legOdd = Math.max(1.40, Number(minOdd.toFixed(2)));
    ['seqOdd1', 'seqOdd2', 'seqOdd3', 'seqOdd4'].forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.value = i < numEvents ? String(legOdd) : '';
    });
    document.querySelector('.tab-btn[data-tab="sequential"]')?.click();
    renderSeqPreview();
    return;
  }

  const targetStake = stepKind === 'qual' ? stakeQual : (stepKind === 'extra_fb' ? extraFb : bonusAmt);
  const suggestedOdd = stepKind === 'extra_fb' ? Math.max(4.0, minOdd) : Math.max(2.0, minOdd);
  const calcOp1 = document.getElementById('calcOp1');
  const calcStake = document.getElementById('calcStake');
  const calcBackOdd = document.getElementById('calcBackOdd');
  const calcHedgeOdd = document.getElementById('calcHedgeOdd');
  const calcIsPromo = document.getElementById('calcIsPromo');
  if (calcOp1 && opVal) calcOp1.value = opVal;
  if (calcStake) calcStake.value = String(targetStake);
  if (calcBackOdd) calcBackOdd.value = suggestedOdd.toFixed(2);
  if (calcHedgeOdd) calcHedgeOdd.value = (suggestedOdd + 0.04).toFixed(2);
  if (calcIsPromo) calcIsPromo.value = '1';
  document.querySelector('.tab-btn[data-tab="calc"]')?.click();
  renderCalculatorPreview();
}

function renderPromoGuideSteps() {
  if (!activeGuidePromo) return;
  const stake = Math.max(1, Number(document.getElementById('pgStake')?.value || 100));
  const bonus = Math.max(0, Number(document.getElementById('pgBonus')?.value || 0));
  const type = document.getElementById('pgType')?.value || 'bonus_real';
  const minOdd = Math.max(1.05, Number(document.getElementById('pgMinOdd')?.value || 1.50));
  const events = Math.max(1, Number(document.getElementById('pgEvents')?.value || 1));
  const extraFb = Math.max(0, Number(document.getElementById('pgExtraFb')?.value || 0));
  const opName = activeGuidePromo.operatore || 'Bookmaker ADM';

  const qualLossRate = events >= 3 ? 0.065 : (events === 2 ? 0.05 : 0.04);
  const qualCost = round2(stake * qualLossRate);
  const bonusYield = type === 'bonus_real' ? 0.93 : (type === 'freebet' ? 0.72 : 0.70);
  const bonusNet = round2(bonus * bonusYield);
  const extraFbNet = round2(extraFb * 0.72);
  const totalProfit = round2(bonusNet + extraFbNet - qualCost);

  const verdict = totalProfit >= 15
    ? { color: 'var(--green)', label: '✅ CONVIENE FARLA — Ottimo margine matematico' }
    : totalProfit >= 3
    ? { color: 'var(--amber)', label: '⚠️ MARGINE RIDOTTO — Valuta se ne vale il tempo' }
    : { color: 'var(--coral)', label: '⛔ NON CONVIENE — Costo qualificante troppo alto rispetto al bonus' };

  const exclusionsList = Array.isArray(activeGuidePromo.mercati_esclusi) ? activeGuidePromo.mercati_esclusi : [];
  const warningsList = Array.isArray(activeGuidePromo.clausole_dubbie) ? activeGuidePromo.clausole_dubbie : [];
  const alertsHtml = (exclusionsList.length || warningsList.length || activeGuidePromo.validita_giorni)
    ? `<div style="margin-top:8px; padding-top:8px; border-top:1px solid rgba(148,163,184,0.2); font-size:12px; display:flex; flex-direction:column; gap:3px;">
        ${activeGuidePromo.validita_giorni ? `<span style="color:#fde68a;">⏱️ Scadenza rilevata: <strong>${activeGuidePromo.validita_giorni} giorni</strong></span>` : ''}
        ${exclusionsList.length ? `<span style="color:var(--coral);">⛔ Esclusioni T&amp;C: <strong>${esc(exclusionsList.join(' • '))}</strong></span>` : ''}
        ${warningsList.length ? `<span style="color:var(--amber);">⚠️ Attenzione: ${esc(warningsList.join(' • '))}</span>` : ''}
      </div>`
    : '';

  const aiSummaryHtml = activeGuidePromo.riassunto_ai
    ? `<div style="margin-bottom:8px; padding:8px 10px; border-radius:8px; background:rgba(56,189,248,0.12); border:1px solid rgba(56,189,248,0.35); font-size:12.5px; color:#e0f2fe; line-height:1.45;">🤖 <strong>Analisi AI:</strong> ${esc(activeGuidePromo.riassunto_ai)}</div>`
    : '';
  const sumBox = document.getElementById('pgSummaryBox');
  if (sumBox) {
    sumBox.innerHTML = `
      ${aiSummaryHtml}
      <div style="font-weight:800; color:${verdict.color}; margin-bottom:6px;">${verdict.label}</div>
      <div style="display:flex; gap:14px; flex-wrap:wrap; font-size:12.5px;">
        <span>Costo Qualificante stimato: <strong style="color:var(--coral);">-${fmtEur(qualCost)}</strong></span>
        <span>Valore Bonus stimato: <strong style="color:#7dd3fc;">+${fmtEur(bonusNet)}</strong></span>
        ${extraFb > 0 ? `<span>Free Bet Extra: <strong style="color:#7dd3fc;">+${fmtEur(extraFbNet)}</strong></span>` : ''}
        <span>Profitto Netto Stimato: <strong style="color:${totalProfit >= 0 ? 'var(--green)' : 'var(--coral)'}; font-size:14px;">${totalProfit >= 0 ? '+' : ''}${fmtEur(totalProfit)}</strong></span>
      </div>
      ${alertsHtml}
    `;
  }

  const stepsBox = document.getElementById('pgStepsBox');
  if (!stepsBox) return;
  const modeLabel = events === 1
    ? `su <strong>1 partita singola</strong> (quota min. <strong>${minOdd.toFixed(2)}</strong>) coprendo sull'Exchange (BetFlag o Betfair)`
    : `su una <strong>multipla da ${events} partite a orari diversi</strong> (quota min. <strong>${minOdd.toFixed(2)}</strong>) coprendo una gara alla volta nella tab <strong>Sequenziale</strong>`;

  const bonusAction = type === 'bonus_real'
    ? `Appena ricevi i <strong>${fmtEur(bonus)}</strong> di Bonus Real, giocali ${modeLabel} a quota bassa/media (es. 1.50–2.20): monetizzi circa il <strong>93%</strong> (${fmtEur(bonusNet)}).`
    : type === 'freebet'
    ? `Appena ricevi la Free Bet da <strong>${fmtEur(bonus)}</strong>, giocala a <strong>quota alta (3.50–5.00)</strong> e banca sull'Exchange in modalità SNR: monetizzi circa il <strong>72%</strong> (${fmtEur(bonusNet)}).`
    : `Se perdi la scommessa qualificante ricevi il rimborso di <strong>${fmtEur(bonus)}</strong>: rigiocalo seguendo il Calcolatore per monetizzare circa il <strong>70%</strong> (${fmtEur(bonusNet)}).`;

  stepsBox.innerHTML = `
    <div class="item-card" style="border-color:rgba(56,189,248,0.4);">
      <div class="item-head"><span>1️⃣ PASSO 1 — Scommessa Qualificante (${fmtEur(stake)})</span></div>
      <div class="muted" style="line-height:1.45; margin-bottom:8px;">
        Deposita/prepara <strong>${fmtEur(stake)}</strong> su <strong>${esc(opName)}</strong> (usa carta o bonifico; controlla sempre se serve cliccare "Aderisci" / "Scegli Bonus Scommesse").<br/>
        Punta <strong>${fmtEur(stake)}</strong> ${modeLabel}. Perdi solo ~${fmtEur(qualCost)} di spread ma sblocchi il bonus!
      </div>
      <button type="button" class="btn-primary" data-pg-jump="qual">
        ▶ ${events >= 2 ? 'Precompila Sequenziale (Passo 1)' : 'Precompila Calcolatore (Passo 1)'}
      </button>
    </div>

    ${bonus > 0 ? `
    <div class="item-card" style="border-color:rgba(0,255,127,0.4);">
      <div class="item-head"><span>2️⃣ PASSO 2 — Monetizza il Bonus (${fmtEur(bonus)})</span></div>
      <div class="muted" style="line-height:1.45; margin-bottom:8px;">${bonusAction}</div>
      <button type="button" class="btn-primary" data-pg-jump="bonus">
        ▶ ${events >= 2 ? 'Precompila Sequenziale (Passo 2 — Bonus)' : 'Precompila Calcolatore (Passo 2 — Bonus)'}
      </button>
    </div>` : ''}

    ${extraFb > 0 ? `
    <div class="item-card" style="border-color:rgba(251,191,36,0.45);">
      <div class="item-head"><span>3️⃣ PASSO 3 — Monetizza la Free Bet Extra (${fmtEur(extraFb)})</span></div>
      <div class="muted" style="line-height:1.45; margin-bottom:8px;">
        Gioca la Free Bet da <strong>${fmtEur(extraFb)}</strong> su una quota alta (es. <strong>4.00</strong>) e copri sull'Exchange: incassi altri <strong>~${fmtEur(extraFbNet)}</strong> puliti!
      </div>
      <button type="button" class="btn-secondary" data-pg-jump="extra_fb">▶ Precompila Calcolatore (Free Bet ${fmtEur(extraFb)})</button>
    </div>` : ''}
  `;

  stepsBox.querySelectorAll('[data-pg-jump]').forEach((btn) => {
    btn.addEventListener('click', () => jumpFromPromoGuide(btn.dataset.pgJump));
  });
}

function openPromoGuideModal(promo) {
  activeGuidePromo = promo;
  const modal = document.getElementById('promoGuideModal');
  if (!modal) return;
  const titleEl = document.getElementById('pgTitle');
  if (titleEl) titleEl.textContent = `🧭 Guida Passo-Passo • ${promo.operatore || 'Operatore ADM'} (${promo.tipo_promo || 'Promo'})`;

  const isDaznWelcome = String(promo.operatore || '').toLowerCase().includes('dazn') && String(promo.tipo_promo || '').toLowerCase().includes('benvenuto');
  const defaultBonus = Number(promo.bonus_importo || (isDaznWelcome ? 100 : (promo.importo_min || 50)));
  const defaultStake = Number(promo.deposito_importo || (isDaznWelcome ? 200 : (promo.importo_min || 100)));
  const defaultExtraFb = Number(promo.extra_freebet ?? (isDaznWelcome ? 5 : 0));
  const defaultType = promo.bonus_type || (String(promo.tipo_promo || '').toLowerCase().includes('cashback') ? 'cashback' : (String(promo.tipo_promo || '').toLowerCase().includes('freebet') ? 'freebet' : 'bonus_real'));

  document.getElementById('pgStake').value = String(defaultStake);
  document.getElementById('pgBonus').value = String(defaultBonus);
  document.getElementById('pgType').value = defaultType;
  document.getElementById('pgMinOdd').value = String(promo.quota_min_singola || 1.50);
  document.getElementById('pgEvents').value = String(Math.min(4, Math.max(1, Number(promo.num_eventi_min || 1))));
  document.getElementById('pgExtraFb').value = String(defaultExtraFb);

  renderPromoGuideSteps();
  modal.classList.remove('hidden');
}

// ==================== TAB 4: PROMO & ALIAS EMAIL ====================
function renderPromos() {
  const quickOpSel = document.getElementById('quickPromoOp');
  if (quickOpSel) {
    const prev = quickOpSel.value;
    const entries = Object.entries(OPERATOR_NAMES).sort((a, b) => a[1].localeCompare(b[1], 'it'));
    quickOpSel.innerHTML = entries.map(([slug, label]) => `<option value="${esc(slug)}">${esc(label)}</option>`).join('');
    if (prev && OPERATOR_NAMES[prev]) quickOpSel.value = prev;
  }

  const aliasText = document.getElementById('promoAliasText');
  const webhookUrl = getWebhookUrl();
  if (aliasText) {
    aliasText.textContent = webhookUrl || 'Accedi a PronoSmart per generare il tuo Webhook';
  }

  const list = document.getElementById('promosList');
  if (!list) return;
  const combined = [
    ...cloudPromos.map((p) => ({ ...p, _isCloud: true })),
    ...(state.promos || []).slice().reverse().map((p) => ({ ...p, _isCloud: false })),
  ];
  if (!combined.length) {
    list.innerHTML = '<p class="muted">Nessuna promozione salvata.</p>';
    return;
  }
  list.innerHTML = combined.map((p, idx) => {
    const warn = p.clausole_dubbie?.length > 0;
    const srcBadge = p._isCloud ? '📩 Email Auto' : '📋 Manuale';
    return `
      <div class="item-card">
        <div class="item-head" style="gap:6px; flex-wrap:wrap;">
          <span>${esc(p.operatore)} • ${esc(p.tipo_promo)}</span>
          <span style="display:inline-flex; gap:6px; flex-wrap:wrap;">
            <span class="tag" style="color:#7dd3fc; border-color:rgba(56,189,248,0.45);">${srcBadge}</span>
            <span class="tag" style="color:${warn ? 'var(--amber)' : 'var(--green)'}">
              ${warn ? '⚠ Da verificare nei T&C' : '✓ Regole chiare'}
            </span>
          </span>
        </div>
        <div class="muted" style="margin-bottom:6px;">
          <strong>Requisiti:</strong> Opt-in: ${p.opt_in_richiesto ? 'Sì' : 'No'} • Min: ${p.importo_min ?? '-'} € • Quota min: ${p.quota_min_singola ?? '-'} • Eventi min: ${p.num_eventi_min ?? '-'} • Rollover: ${p.rollover ?? '-'}x
        </div>
        ${p.mercati_esclusi?.length ? `<div style="font-size:12px;color:var(--coral);"><strong>Esclusioni:</strong> ${esc(p.mercati_esclusi.join(', '))}</div>` : ''}
        ${warn ? `<div style="font-size:12px;color:var(--amber);margin-top:4px;"><strong>Clausole dubbie:</strong> ${esc(p.clausole_dubbie.join(' • '))}</div>` : ''}
        <div style="margin-top:8px;">
          <button type="button" class="btn-primary" style="padding:6px 12px; font-size:12px;" data-guide-promo="${idx}">🧭 Guidami Passo-Passo →</button>
        </div>
      </div>
    `;
  }).join('');

  list.querySelectorAll('[data-guide-promo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.guidePromo);
      const promo = combined[idx];
      if (promo) openPromoGuideModal(promo);
    });
  });
}

function renderSettings() {
  document.getElementById('setQuietStart').value = state.profile.quietStart;
  document.getElementById('setQuietEnd').value = state.profile.quietEnd;
  document.getElementById('setSlot1').value = state.profile.slot1;
  document.getElementById('setSlot2').value = state.profile.slot2;
  document.getElementById('setPushLimit').value = state.profile.weeklyPushLimit;
  document.getElementById('setHorizon').value = state.profile.horizon;
  document.getElementById('calcComm').value = state.profile.defaultExchangeCommission;
}

function renderAll() {
  renderOnboarding();
  if (!state.onboarded) return;
  renderKpis();
  populateOperatorSelects();
  renderCalculatorPreview();
  renderOperationsList();
  renderSeqPreview();
  renderSeqList();
  renderOperators();
  renderPromos();
  renderSettings();
}

// ==================== EVENT BINDINGS ====================
function initEvents() {
  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
      document.getElementById(`tab-${btn.dataset.tab}`)?.classList.remove('hidden');
    });
  });

  // Global Pause
  const togglePause = () => {
    state.profile.isPaused = !state.profile.isPaused;
    saveState();
    renderAll();
  };
  document.getElementById('btnGlobalPause').addEventListener('click', togglePause);
  document.getElementById('btnResumeGlobal').addEventListener('click', togglePause);

  // Reopen Onboarding
  document.getElementById('btnReopenOnboarding').addEventListener('click', () => {
    state.onboarded = false;
    state.onbStep = 1;
    renderOnboarding();
  });

  // Edit Pool
  document.getElementById('btnEditPool').addEventListener('click', () => {
    const val = prompt('Inserisci il nuovo Fondo Coperture Dedicato totale (€):', String(state.profile.poolTotal));
    if (val === null) return;
    const num = Number(val.replace(',', '.'));
    if (Number.isFinite(num) && num >= 0) {
      state.profile.poolTotal = round2(num);
      saveState();
      renderAll();
    }
  });

  // Hedge mode switch
  document.querySelectorAll('#hedgeModeSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      hedgeMode = btn.dataset.mode;
      document.querySelectorAll('#hedgeModeSwitch .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('calcOp2Wrap').classList.toggle('hidden', hedgeMode !== 'punta_punta');
      document.getElementById('calcCommWrap').classList.toggle('hidden', hedgeMode !== 'exchange');
      document.getElementById('calcHedgeOddLabel').textContent = hedgeMode === 'exchange' ? 'Quota Banca Exchange' : 'Quota Opposta (2° Operatore)';
      renderCalculatorPreview();
    });
  });

  ['calcOp1', 'calcOp2', 'calcComm', 'calcStake', 'calcBackOdd', 'calcHedgeOdd'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderCalculatorPreview);
    document.getElementById(id).addEventListener('change', renderCalculatorPreview);
  });

  // Copy hedge stake
  document.getElementById('btnCopyHedge').addEventListener('click', async () => {
    const res = getCurrentCalcResult();
    if (!res) return;
    const amt = res.mode === 'exchange' ? res.layStake : res.hedgeStake;
    try {
      await navigator.clipboard.writeText(String(amt));
      document.getElementById('calcFeedback').textContent = `Importo copertura copiato: ${fmtEur(amt)}`;
    } catch {
      document.getElementById('calcFeedback').textContent = `Copia manuale importo: ${fmtEur(amt)}`;
    }
  });

  // Confirm operation
  document.getElementById('btnConfirmOp').addEventListener('click', () => {
    const fb = document.getElementById('calcFeedback');
    fb.className = 'feedback-line';
    if (state.profile.isPaused) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Modalità Pausa attiva: riprendi il piano prima di registrare operazioni.';
      return;
    }
    const res = getCurrentCalcResult();
    const pool = getPoolStats();
    const remBudget = round2(Math.max(0, state.profile.monthlyBudget - state.profile.monthlyUsed));
    const op1Raw = document.getElementById('calcOp1').value;
    const op2Raw = document.getElementById('calcOp2').value;
    if (!res) return;
    if (hedgeMode === 'punta_punta' && op1Raw === op2Raw) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Scegli due operatori ADM diversi per il Punta-Punta.';
      return;
    }
    if (res.liability > pool.free || res.estimatedCost > remBudget) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Operazione bloccata: supera il Fondo Coperture libero o il Budget mensile residuo.';
      return;
    }

    const op1 = ensureOperatorBySelectValue(op1Raw);
    const op2 = hedgeMode === 'punta_punta' ? ensureOperatorBySelectValue(op2Raw) : null;

    state.operations.push({
      id: `op_${Date.now()}`,
      operatorId: op1,
      hedgeOperatorId: hedgeMode === 'punta_punta' ? op2 : null,
      sport: document.getElementById('calcSport').value,
      league: document.getElementById('calcLeague').value.trim() || 'Serie A',
      matchLabel: document.getElementById('calcMatch').value.trim() || 'Incontro senza titolo',
      hedgeMode,
      stake: res.backStake,
      backOdd: Number(document.getElementById('calcBackOdd').value),
      hedgeOdd: Number(document.getElementById('calcHedgeOdd').value),
      hedgeStake: res.mode === 'exchange' ? res.layStake : res.hedgeStake,
      committedLiability: res.liability,
      estimatedCost: res.estimatedCost,
      isPromo: document.getElementById('calcIsPromo').value === '1',
      status: 'open',
      createdAt: new Date().toISOString(),
    });
    saveState();
    fb.textContent = 'Operazione registrata nel diario. Responsabilità impegnata sul Fondo Coperture.';
    renderAll();
  });

  // Settle modal buttons
  document.getElementById('btnSettleHedgeWin').addEventListener('click', () => settleOperation('hedge_win'));
  document.getElementById('btnSettleBookWin').addEventListener('click', () => settleOperation('book_win'));
  document.getElementById('btnSettleVoid').addEventListener('click', () => settleOperation('void'));
  document.getElementById('btnSettleCancel').addEventListener('click', () => {
    pendingSettleOpId = null;
    document.getElementById('settleModal').classList.add('hidden');
  });

  // Guided Promo Modal
  document.getElementById('btnClosePromoGuide')?.addEventListener('click', () => {
    document.getElementById('promoGuideModal')?.classList.add('hidden');
  });
  ['pgStake', 'pgBonus', 'pgType', 'pgMinOdd', 'pgEvents', 'pgExtraFb'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', renderPromoGuideSteps);
    document.getElementById(id)?.addEventListener('change', renderPromoGuideSteps);
  });

  // Screenshot upload / paste preview in Promo Analyzer
  let pendingPromoShotDataUrl = null;
  const setPromoShot = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      pendingPromoShotDataUrl = String(reader.result || '');
      const img = document.getElementById('promoShotPreviewImg');
      if (img) img.src = pendingPromoShotDataUrl;
      document.getElementById('promoShotPreviewWrap')?.classList.remove('hidden');
      document.getElementById('btnClearPromoShot')?.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  };
  document.getElementById('promoShotInput')?.addEventListener('change', (e) => {
    const file = e.target?.files?.[0];
    if (file) setPromoShot(file);
  });
  document.getElementById('promoPasteInput')?.addEventListener('paste', (e) => {
    const items = e.clipboardData?.items || [];
    for (const it of items) {
      if (it.type && it.type.startsWith('image/')) {
        const f = it.getAsFile();
        if (f) setPromoShot(f);
      }
    }
  });
  document.getElementById('btnClearPromoShot')?.addEventListener('click', () => {
    pendingPromoShotDataUrl = null;
    const inp = document.getElementById('promoShotInput');
    if (inp) inp.value = '';
    document.getElementById('promoShotPreviewWrap')?.classList.add('hidden');
    document.getElementById('btnClearPromoShot')?.classList.add('hidden');
  });

  // Sequential preview & start
  ['seqStake', 'seqOdd1', 'seqOdd2', 'seqOdd3', 'seqOdd4'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderSeqPreview);
  });

  document.getElementById('btnStartSeq').addEventListener('click', () => {
    const fb = document.getElementById('seqFeedback');
    fb.className = 'feedback-line';
    const plan = getCurrentSeqPlan();
    const pool = getPoolStats();
    if (!plan) return;
    if (plan.worstCaseLiability > pool.free) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Impossibile avviare: il Fondo Coperture libero non copre fino all’ultima partita.';
      return;
    }
    state.sequences.push({
      id: `seq_${Date.now()}`,
      operatorId: ensureOperatorBySelectValue(document.getElementById('seqOp').value),
      stake: plan.stake,
      totalBookOdd: plan.totalBookOdd,
      totalLegs: plan.breakdown.length,
      currentLeg: 1,
      activeLegLiability: plan.breakdown[0].legLiability,
      worstCaseLiability: plan.worstCaseLiability,
      breakdown: plan.breakdown,
      state: 'leg_covered',
      createdAt: new Date().toISOString(),
    });
    saveState();
    fb.textContent = 'Sequenza avviata: Partita 1 coperta. Conferma l’esito a fine incontro.';
    renderAll();
  });

  // Add ADM operator (strict 1 per operator)
  document.getElementById('btnAddOp').addEventListener('click', () => {
    const fb = document.getElementById('opFeedback');
    fb.className = 'feedback-line';
    const slug = document.getElementById('newOpSelect').value;
    if (state.operators.some((o) => o.slug === slug)) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Operatore già presente: è consentito un solo conto personale per concessionario ADM.';
      return;
    }
    const balance = Math.max(0, Number(document.getElementById('newOpBalance').value || 0));
    const cap = Math.max(5, Number(document.getElementById('newOpCap').value || 15));
    state.operators.push({
      id: `op_${slug}`,
      slug,
      name: OPERATOR_NAMES[slug] || slug,
      balance,
      monthlyCap: cap,
      monthlyUsed: 0,
      warmupStartedAt: new Date().toISOString(),
      warmupTargetDays: 14,
      isPaused: false,
    });
    saveState();
    fb.textContent = `${OPERATOR_NAMES[slug]} aggiunto in fase Riscaldamento (14 giorni).`;
    renderAll();
  });

  // Promo paste / screenshot -> Gemini AI Vision & T&C Analyzer -> Auto-open Guided Steps
  document.getElementById('btnParsePromo').addEventListener('click', async () => {
    const btn = document.getElementById('btnParsePromo');
    const raw = document.getElementById('promoPasteInput').value.trim();
    const fb = document.getElementById('promoParseFeedback');
    const preview = document.getElementById('promoParsedPreview');
    if (!raw && !pendingPromoShotDataUrl) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Incolla il testo della promozione oppure carica uno screenshot.';
      return;
    }

    const sess = getSupabaseSessionFromStorage();
    const canUseAI = Boolean(sess?.token && PRONOSMART_CONFIG?.SUPABASE_URL);

    if (canUseAI) {
      if (btn) {
        btn.disabled = true;
        btn.textContent = '🤖 Analisi AI (Gemini) in corso...';
      }
      fb.className = 'feedback-line';
      fb.textContent = pendingPromoShotDataUrl
        ? '🤖 Lettura screenshot e Termini & Condizioni con AI Vision in corso...'
        : '🤖 Lettura Termini & Condizioni con Gemini AI in corso...';
      try {
        const res = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/mb-analyze-promo`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${sess.token}`,
          },
          body: JSON.stringify({
            text: raw || '',
            imageDataUrl: pendingPromoShotDataUrl || '',
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (data?.blocked) {
          fb.className = 'feedback-line err';
          fb.textContent = data.error || 'Contenuto sensibile scartato per sicurezza GDPR.';
          return;
        }
        if (res.ok && data?.ok && data?.promo) {
          document.getElementById('promoPasteInput').value = '';
          pendingPromoShotDataUrl = null;
          const inp = document.getElementById('promoShotInput');
          if (inp) inp.value = '';
          document.getElementById('promoShotPreviewWrap')?.classList.add('hidden');
          document.getElementById('btnClearPromoShot')?.classList.add('hidden');
          preview?.classList.add('hidden');

          await loadCloudPromos();
          fb.className = 'feedback-line';
          fb.textContent = `✓ ${data.promo.operatore} analizzata con AI! Guida Passo-Passo aperta.`;
          renderAll();
          openPromoGuideModal(data.promo);
          return;
        }
        if (!raw) {
          fb.className = 'feedback-line err';
          fb.textContent = data?.error || 'Impossibile leggere lo screenshot. Riprova con un’immagine più nitida.';
          return;
        }
      } catch {
        if (!raw) {
          fb.className = 'feedback-line err';
          fb.textContent = 'Errore di rete durante l’analisi dello screenshot. Riprova.';
          return;
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = '🤖 Analizza T&C & Dimmi Cosa Fare →';
        }
      }
    } else if (!raw && pendingPromoShotDataUrl) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Accedi prima a PronoSmart per usare la lettura AI degli screenshot.';
      return;
    }

    // Fallback locale istantaneo per solo testo
    const check = checkAndSanitizePromoText(raw);
    if (!check.ok) {
      fb.className = 'feedback-line err';
      fb.textContent = check.reason;
      preview?.classList.add('hidden');
      document.getElementById('promoPasteInput').value = '';
      return;
    }
    const parsed = parsePromoHeuristic(check.sanitizedText);
    document.getElementById('promoPasteInput').value = '';
    state.promos.push(parsed);
    saveState();
    fb.className = 'feedback-line';
    fb.textContent = `✓ ${parsed.operatore} analizzata! Guida Passo-Passo aperta automaticamente.`;
    renderAll();
    openPromoGuideModal(parsed);
  });

  // Promo email webhook actions
  document.getElementById('btnCopyWebhook')?.addEventListener('click', async () => {
    const url = getWebhookUrl();
    const fb = document.getElementById('promoWebhookFb');
    if (!url) {
      if (fb) { fb.className = 'feedback-line err'; fb.textContent = 'Accedi prima a PronoSmart per ottenere il tuo Webhook.'; }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      if (fb) { fb.className = 'feedback-line'; fb.textContent = 'Webhook URL copiato negli appunti!'; }
    } catch {
      if (fb) { fb.className = 'feedback-line'; fb.textContent = 'Seleziona e copia il link qui sopra.'; }
    }
  });

  document.getElementById('btnRefreshCloudPromos')?.addEventListener('click', async () => {
    const fb = document.getElementById('promoWebhookFb');
    if (fb) { fb.className = 'feedback-line'; fb.textContent = 'Aggiornamento promozioni dal cloud...'; }
    await fetchCloudPromos();
    if (fb) { fb.className = 'feedback-line'; fb.textContent = `Promozioni cloud aggiornate (${cloudPromos.length}).`; }
  });

  document.getElementById('btnRegenAlias')?.addEventListener('click', async () => {
    const sess = getSupabaseSessionFromStorage();
    const fb = document.getElementById('promoWebhookFb');
    if (!sess || !PRONOSMART_CONFIG?.SUPABASE_URL) {
      if (fb) { fb.className = 'feedback-line err'; fb.textContent = 'Accedi prima a PronoSmart per rigenerare il token.'; }
      return;
    }
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    const newToken = Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
    try {
      const res = await fetch(
        `${PRONOSMART_CONFIG.SUPABASE_URL}/rest/v1/mb_user_states?user_id=eq.${encodeURIComponent(sess.userId)}`,
        {
          method: 'PATCH',
          headers: {
            apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY,
            Authorization: `Bearer ${sess.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ promo_webhook_token: newToken, updated_at: new Date().toISOString() }),
        }
      );
      if (res.ok) {
        cloudWebhookToken = newToken;
        renderPromos();
        if (fb) { fb.className = 'feedback-line'; fb.textContent = 'Token rigenerato! Ricordati di aggiornare l\'URL su Make.com.'; }
      }
    } catch {
      if (fb) { fb.className = 'feedback-line err'; fb.textContent = 'Errore durante la rigenerazione del token.'; }
    }
  });

  document.getElementById('btnLoadMySetup')?.addEventListener('click', loadAlessandroStarterSetup);
  document.getElementById('btnPickRealMatch')?.addEventListener('click', pickNextRealTopMatch);

  // Settings
  document.getElementById('btnSaveSettings').addEventListener('click', () => {
    state.profile.quietStart = document.getElementById('setQuietStart').value;
    state.profile.quietEnd = document.getElementById('setQuietEnd').value;
    state.profile.slot1 = document.getElementById('setSlot1').value;
    state.profile.slot2 = document.getElementById('setSlot2').value;
    state.profile.weeklyPushLimit = Number(document.getElementById('setPushLimit').value || 10);
    state.profile.horizon = document.getElementById('setHorizon').value;
    saveState();
    document.getElementById('settingsFeedback').textContent = 'Preferenze salvate.';
  });

  const resetBtn = document.getElementById('btnResetDemo');
  resetBtn.addEventListener('click', () => {
    if (resetBtn.dataset.armed !== '1') {
      resetBtn.dataset.armed = '1';
      resetBtn.textContent = 'Conferma Azzeramento?';
      setTimeout(() => {
        resetBtn.dataset.armed = '0';
        resetBtn.textContent = 'Azzera Piano Locale';
      }, 4000);
      return;
    }
    resetBtn.dataset.armed = '0';
    resetBtn.textContent = 'Azzera Piano Locale';
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    saveState();
    renderAll();
  });
}

initEvents();
renderAll();
initCloudSync();
