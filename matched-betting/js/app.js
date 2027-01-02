import {
  round2,
  calcExchangeHedge,
  calcTwoLevelLay,
  calcPuntaPunta,
  calcSequentialPlan,
  checkAndSanitizePromoText,
  parsePromoHeuristic,
} from './math.js';
import { PRONOSMART_CONFIG } from '../../config.js';

const STORAGE_KEY = 'adm_budget_pwa_v1';

// HC-39: Global Runtime Crash Catcher condiviso con Area CEO (ps_runtime_errors_v1)
(function initMbCrashCatcher() {
  const recordCrash = (msg, src) => {
    try {
      const cleanMsg = String(msg || 'Errore sconosciuto').slice(0, 240);
      if (!cleanMsg || cleanMsg === 'Script error.') return;
      const list = JSON.parse(localStorage.getItem('ps_runtime_errors_v1') || '[]');
      const arr = Array.isArray(list) ? list : [];
      arr.unshift({ ts: Date.now(), page: 'matched-betting', msg: cleanMsg, src: String(src || '').slice(0, 120) });
      localStorage.setItem('ps_runtime_errors_v1', JSON.stringify(arr.slice(0, 10)));
    } catch {}
  };
  window.addEventListener('error', (e) => recordCrash(e?.message || e?.error?.message, e?.filename));
  window.addEventListener('unhandledrejection', (e) => {
    const r = e?.reason;
    recordCrash(typeof r === 'string' ? r : (r?.message || ''), 'promise');
  });
})();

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
      tier: 'start',
      poolTotal: 0,
      horizon: '1_mese',
      monthlyBudget: 0,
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
      experienceLevel: 'neofita',
      day0: { spid: false, card: false, gmail: false, exchange: false },
      starter3: { b1: false, b2: false, b3: false },
      sim41Budget: 250,
      sim41Excluded: [],
    },
    operators: [],
    operations: [],
    sequences: [],
    promos: [],
  };
}

function emptyZeroState() {
  const base = defaultState();
  base.onboarded = false;
  base.profile.poolTotal = 0;
  base.profile.monthlyUsed = 0;
  base.operators = [];
  base.operations = [];
  base.sequences = [];
  base.promos = [];
  base.profile.day0 = { spid: false, card: false, gmail: false, exchange: false };
  base.profile.starter3 = { b1: false, b2: false, b3: false };
  base.profile.sim41Excluded = [];
  return base;
}
let state = loadState();
let hedgeMode = 'exchange';
let pendingSettleOpId = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = { ...defaultState(), ...JSON.parse(raw) };
    // Pulizia automatica 1-volta dei vecchi conti finti demo (Eurobet 150€ + Sisal 150€ + 500€) mai toccati dall'utente
    const ops = Array.isArray(parsed.operators) ? parsed.operators : [];
    const isUntouchedLegacyDemo =
      ops.length === 2 &&
      ops[0]?.id === 'op_eurobet' && Number(ops[0]?.balance) === 150 &&
      ops[1]?.id === 'op_sisal' && Number(ops[1]?.balance) === 150 &&
      Number(parsed.profile?.poolTotal) === 500 &&
      (!Array.isArray(parsed.operations) || parsed.operations.length === 0);
    if (isUntouchedLegacyDemo) {
      parsed.operators = [];
      parsed.profile.poolTotal = 0;
      parsed.profile.monthlyBudget = 0;
      parsed.coachChatLog = [];
      parsed.coachMemory = [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return defaultState();
  }
}

let cloudSyncTimer = null;
let cloudUser = null;
let cloudWebhookToken = '';
let cloudPromos = [];
let exchangeOddsPool = [];
let exchangeOddsUpdatedAt = null;
let exchangeOddsStale = false;
let exchangeOddsProviders = [];

function calcWeightedLayOdd(layLevels, layStake = 0) {
  if (!Array.isArray(layLevels) || !layLevels.length) return 0;
  const first = layLevels[0];
  if (!layStake || layStake <= 0 || first.liquidity_eur == null) {
    return Number(first.odds || 0);
  }
  let remaining = layStake;
  let weightedSum = 0;
  let filled = 0;
  for (const lvl of layLevels) {
    const o = Number(lvl.odds || 0);
    const liq = Number(lvl.liquidity_eur || 0);
    if (!(o > 1.01) || !(liq > 0)) continue;
    const take = Math.min(remaining, liq);
    weightedSum += take * o;
    filled += take;
    remaining -= take;
    if (remaining <= 0.01) break;
  }
  if (filled <= 0) return Number(first.odds || 0);
  return round2(weightedSum / filled);
}

function updateLiveExchangeBadge() {
  const el = document.getElementById('liveExchangeStatusBadge');
  if (!el) return;
  if (!exchangeOddsPool.length) {
    el.textContent = '📡 Fallback Feed PronoSmart';
    el.style.color = '#94a3b8';
    el.style.borderColor = 'rgba(148,163,184,0.35)';
    return;
  }
  const timeStr = exchangeOddsUpdatedAt
    ? new Date(exchangeOddsUpdatedAt).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })
    : '';
  if (exchangeOddsStale) {
    el.textContent = `⚠️ Dato non aggiornato (>30m${timeStr ? ` • ${timeStr}` : ''})`;
    el.style.color = '#fbbf24';
    el.style.borderColor = 'rgba(251,191,36,0.55)';
  } else {
    el.textContent = `🟢 Quote Exchange Live (${exchangeOddsPool.length} esiti${timeStr ? ` • ${timeStr}` : ''})`;
    el.style.color = '#4ade80';
    el.style.borderColor = 'rgba(74,222,128,0.5)';
  }
}

async function loadLiveExchangeOdds(force = false) {
  const sess = getSupabaseSessionFromStorage();
  if (!sess?.token || !PRONOSMART_CONFIG?.SUPABASE_URL) {
    updateLiveExchangeBadge();
    return [];
  }
  try {
    const url = `${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/mb-sync-exchange-odds${force ? '?force=1' : ''}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY,
        Authorization: `Bearer ${sess.token}`,
      },
    });
    if (!res.ok) {
      updateLiveExchangeBadge();
      return [];
    }
    const payload = await res.json();
    const events = Array.isArray(payload?.events) ? payload.events : [];
    exchangeOddsProviders = Array.isArray(payload?.providers_used) ? payload.providers_used : [];
    const nowMs = Date.now();
    const candidates = [];
    let newestTs = 0;
    let anyFresh = false;
    const TOP5_SET = new Set(['premier league', 'serie a', 'la liga', 'bundesliga', 'ligue 1']);

    for (const ev of events) {
      const startMs = new Date(ev.start_time_utc || 0).getTime();
      if (!Number.isFinite(startMs) || startMs <= nowMs + 60000) continue;
      const updMs = new Date(ev.last_updated_utc || 0).getTime();
      const expMs = new Date(ev.expires_at || 0).getTime();
      if (updMs > newestTs) newestTs = updMs;
      const evStale = (expMs > 0 && expMs < nowMs) || (updMs > 0 && (nowMs - updMs) > 30 * 60 * 1000);
      if (!evStale) anyFresh = true;

      const compLower = String(ev.competition || '').toLowerCase();
      const prio = TOP5_SET.has(compLower) ? 1 : 2;
      const dt = new Date(startMs);
      const timeHHMM = dt.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
      const dayLabel = dt.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit' });

      const mkt = Array.isArray(ev.markets) ? ev.markets[0] : null;
      const sels = Array.isArray(mkt?.selections) ? mkt.selections : [];
      for (const s of sels) {
        const backOdd = Number(s.best_back_odd || 0);
        const layLevels = Array.isArray(s.lay_levels) ? s.lay_levels : [];
        const layOdd = Number(layLevels[0]?.odds || 0);
        if (!(backOdd >= 1.45 && backOdd <= 4.20) || !(layOdd >= 1.45)) continue;
        const outcomeLabel = s.outcome === '1'
          ? `1 (${s.runner_name || ev.home_team})`
          : s.outcome === '2'
            ? `2 (${s.runner_name || ev.away_team})`
            : 'X (Pareggio)';
        const ratingPct = Number(s.rating_pct || round2((backOdd / (layOdd - 0.05)) * 100));
        // HC-103: Live Odds Movement Tracker (Opening -> Current) per Matched Betting PRO
        let openBack = backOdd;
        let openLay = layOdd;
        try {
          window.__mbOddsTrendCache = window.__mbOddsTrendCache || JSON.parse(localStorage.getItem('mb_odds_trend_v1') || '{}');
          const tKey = `${ev.event_name}|${s.outcome}`;
          const prevT = window.__mbOddsTrendCache[tKey];
          if (prevT && prevT.ts && (Date.now() - prevT.ts) < 18 * 3600 * 1000) {
            openBack = Number(prevT.openBack || backOdd);
            openLay = Number(prevT.openLay || layOdd);
          } else {
            window.__mbOddsTrendCache[tKey] = { openBack: backOdd, openLay: layOdd, ts: Date.now() };
          }
          const ks = Object.keys(window.__mbOddsTrendCache);
          if (ks.length > 250) delete window.__mbOddsTrendCache[ks[0]];
          localStorage.setItem('mb_odds_trend_v1', JSON.stringify(window.__mbOddsTrendCache));
        } catch {}
        const backTrend = backOdd >= openBack + 0.02 ? 'up' : backOdd <= openBack - 0.02 ? 'down' : 'flat';
        const layTrend = layOdd >= openLay + 0.02 ? 'up' : layOdd <= openLay - 0.02 ? 'down' : 'flat';
        candidates.push({
          isLiveExchange: true,
          isStale: evStale,
          prio,
          country: ev.country || '',
          league: `${ev.country ? `${ev.country} · ` : ''}${ev.competition || 'Top League'}`,
          match: `${ev.event_name} • ${outcomeLabel}`,
          backOdd,
          openBackOdd: openBack,
          backTrend,
          backBook: s.best_back_book || 'Bookmaker EU',
          layOdd,
          openLayOdd: openLay,
          layTrend,
          layLevels,
          layExchange: s.lay_exchange || ev.exchange_source || 'Exchange',
          liquidityEur: layLevels[0]?.liquidity_eur ?? null,
          ratingPct,
          timeHHMM,
          timestamp: Math.floor(startMs / 1000),
          dayLabel,
          lastUpdatedUtc: ev.last_updated_utc || null,
        });
      }
    }

    // Ordina: prima Top 5 Europei (prio 1), poi fascia d'oro 2.20-2.80 ("Sposta su Exchange") + Rating più alto
    candidates.sort((a, b) => {
      if (a.prio !== b.prio) return a.prio - b.prio;
      const gA = (a.backOdd >= 2.20 && a.backOdd <= 2.80) ? 0 : (a.backOdd >= 1.90 && a.backOdd <= 3.15 ? 1 : 2);
      const gB = (b.backOdd >= 2.20 && b.backOdd <= 2.80) ? 0 : (b.backOdd >= 1.90 && b.backOdd <= 3.15 ? 1 : 2);
      if (gA !== gB) return gA - gB;
      return (b.ratingPct - a.ratingPct) || (Math.abs(a.backOdd - 2.45) - Math.abs(b.backOdd - 2.45));
    });

    exchangeOddsPool = candidates;
    exchangeOddsUpdatedAt = newestTs ? new Date(newestTs).toISOString() : null;
    exchangeOddsStale = candidates.length > 0 && !anyFresh;
    if (candidates.length > 0) {
      realMatchPool = candidates;
    }
    updateLiveExchangeBadge();
    return candidates;
  } catch {
    updateLiveExchangeBadge();
    return [];
  }
}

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
    // 1. Chiave primaria di PronoSmart Studio (ps_profile)
    const psRaw = localStorage.getItem('ps_profile');
    if (psRaw) {
      const p = JSON.parse(psRaw);
      const tok = p?.accessToken || p?.access_token || '';
      const uid = p?.userId || p?.user_id || p?.id || '';
      if (tok && uid) {
        return { token: tok, userId: String(uid), email: p?.email || '', name: p?.full_name || p?.name || p?.username || '' };
      }
    }
    // 2. Fallback standard supabase-js (sb-*-auth-token)
    const key = Object.keys(localStorage).find((k) => /^sb-[a-z0-9]+-auth-token$/i.test(k));
    if (!key) return null;
    const parsed = JSON.parse(localStorage.getItem(key) || 'null');
    const sess = parsed?.currentSession || parsed;
    if (!sess?.access_token || !sess?.user?.id) return null;
    return { token: sess.access_token, userId: sess.user.id, email: sess.user.email || '', name: '' };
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
    loadLiveExchangeOdds(false);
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
  const microCount = Array.isArray(op.microLogs) ? op.microLogs.length : 0;
  const mugCount = (ops.length - promoCount) + microCount;
  let badge = '🟢 Sano';
  let color = '#4ade80';
  if (promoCount >= 2 && mugCount === 0) {
    badge = '🔴 Troppe promo';
    color = '#fb7185';
  } else if (promoCount > mugCount) {
    badge = '🟡 Fai 1 contorno / micro';
    color = '#fbbf24';
  }
  const days = Math.floor((Date.now() - new Date(op.warmupStartedAt || Date.now()).getTime()) / (1000 * 60 * 60 * 24));
  const target = op.warmupTargetDays || 14;
  const level = PROFILING_LEVELS[op.level] ? Number(op.level) : (days >= target ? 2 : 1);
  return { badge, color, promoCount, mugCount, microCount, level, days, target };
}

const PROFILING_MICRO_ACTIONS = [
  { key: 'multipla2', short: '🎟️ Multipla 2€', desc: 'Micro-Multipla Sport da 2 € (5–6 partite secche Top League)' },
  { key: 'slot10', short: '🎰 Slot 0,10€', desc: 'Slot da 0,10 €/giro (almeno 20–30 giri)' },
  { key: 'roulette10', short: '🎡 Roulette 0,10€', desc: 'Roulette da 0,10 € Rosso/Nero (20–30 tiri)' },
  { key: 'virtual1', short: '⚽ Virtual 1€', desc: 'Virtual Sport da 1 € (1 giocata rapida)' },
  { key: 'gratta10', short: '🎫 Gratta 0,10€', desc: 'Gratta e Vinci da 0,10 € (10–15 tiri)' },
];

function getNextProfilingAdvice(op, h) {
  const logs = Array.isArray(op.microLogs) ? op.microLogs : [];
  const lastKey = logs.length ? logs[logs.length - 1].key : '';
  const idx = PROFILING_MICRO_ACTIONS.findIndex((a) => a.key === lastKey);
  const nextAct = PROFILING_MICRO_ACTIONS[(idx + 1) % PROFILING_MICRO_ACTIONS.length];
  if (h.promoCount > h.mugCount) {
    return `⚡ Prima cerca 1 Quota Maggiorata / Punta-Punta (0% comm.). Poi, in questa sessione (1 micro-azione al giorno, mai tutte insieme): ${nextAct.desc}`;
  }
  return `🎯 Prossima sessione (1 sola al giorno, ruotale tra una qualificante e l’altra): ${nextAct.desc}`;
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

async function loadPronoSmartTopMatches(forceRefresh = false) {
  if (!forceRefresh && Array.isArray(realMatchPool) && realMatchPool.length) return realMatchPool;
  // 1. Prima scelta: Quote Exchange LIVE normalizzate dal nostro Multi-Exchange Adapter (Supabase)
  const livePool = await loadLiveExchangeOdds(forceRefresh);
  if (livePool.length) {
    realMatchPool = livePool;
    return livePool;
  }
  // 2. Fallback automatico su feed statico PronoSmart (latest.json) se offline o senza sessione
  // Whitelist RIGIDA (paese + campionato) con priorita' ai campionati piu' liquidi su Exchange
  const ALLOWED_LEAGUES = [
    { prio: 1, country: 'england', league: 'premier league' },
    { prio: 1, country: 'italy', league: 'serie a' },
    { prio: 1, country: 'spain', league: 'la liga' },
    { prio: 1, country: 'germany', league: 'bundesliga' },
    { prio: 1, country: 'france', league: 'ligue 1' },
    { prio: 1, country: 'world', league: 'champions league' },
    { prio: 1, country: 'world', league: 'europa league' },
    { prio: 2, country: 'england', league: 'championship' },
    { prio: 2, country: 'italy', league: 'serie b' },
    { prio: 2, country: 'netherlands', league: 'eredivisie' },
    { prio: 2, country: 'portugal', league: 'primeira liga' },
    { prio: 2, country: 'spain', league: 'segunda' },
    { prio: 2, country: 'germany', league: '2. bundesliga' },
    { prio: 2, country: 'belgium', league: 'jupiler pro league' },
    { prio: 2, country: 'turkey', league: 'super lig' },
    { prio: 2, country: 'scotland', league: 'premiership' },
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
      const ct = String(m.country || '').trim().toLowerCase();
      const matchedRule = ALLOWED_LEAGUES.find(
        (r) => (r.country === ct || (r.country === 'world' && (ct === 'world' || ct === 'europe' || !ct)))
          && (lg === r.league || lg.includes(r.league))
      );
      if (!matchedRule) continue;
      const EXCHANGE_MARKETS = new Set(['1', '2', 'X', 'OVER_1.5', 'OVER_2.5', 'OVER_3.5', 'UNDER_2.5', 'UNDER_3.5', 'GG', 'GOAL_GG', 'NG']);
      const opts = (m.options || []).filter((o) => {
        const rc = String(o.ruleCode || '').toUpperCase();
        const odd = Number(o.numericOdd || 0);
        return EXCHANGE_MARKETS.has(rc) && odd >= 1.50 && odd <= 3.70;
      });
      if (!opts.length) continue;
      // Priorita' fascia d'oro 2.20-2.80 ("Sposta su Exchange"), fallback pulito 1.55-3.60 (mai vuoto!)
      opts.sort((a, b) => {
        const score = (o) => {
          const odd = Number(o.numericOdd);
          const inGold = (odd >= 2.20 && odd <= 2.80) ? 0 : (odd >= 1.95 && odd <= 3.10 ? 0.5 : 1.1);
          return inGold + Math.abs(odd - 2.45);
        };
        return score(a) - score(b);
      });
      const chosen = opts[0];
      candidates.push({
        prio: matchedRule.prio,
        country: m.country || '',
        league: `${m.country ? `${m.country} · ` : ''}${m.leagueName}`,
        match: `${m.homeName} - ${m.awayName} • ${String(chosen.label || chosen.ruleCode).split('•')[0].trim()}`,
        backOdd: Number(chosen.numericOdd),
        timeHHMM: m.timeHHMM || '',
        timestamp: Number(m.timestamp || 0),
        dayLabel: m.dayLabel || m.dateStr || '',
      });
    }
    // Prima i campionati Top 5 Europei (prio 1), poi prio 2, ordinati per fascia d'oro 2.20-2.80 (centro 2.45)
    candidates.sort((a, b) => {
      if (a.prio !== b.prio) return a.prio - b.prio;
      const gA = (a.backOdd >= 2.20 && a.backOdd <= 2.80) ? 0 : (a.backOdd >= 1.95 && a.backOdd <= 3.10 ? 1 : 2);
      const gB = (b.backOdd >= 2.20 && b.backOdd <= 2.80) ? 0 : (b.backOdd >= 1.95 && b.backOdd <= 3.10 ? 1 : 2);
      if (gA !== gB) return gA - gB;
      return Math.abs(a.backOdd - 2.45) - Math.abs(b.backOdd - 2.45);
    });
    realMatchPool = candidates;
    return candidates;
  } catch {
    return [];
  }
}

async function pickNextRealTopMatch() {
  const hint = document.getElementById('pickRealMatchHint');
  if (hint) hint.textContent = 'Caricamento quote Exchange live...';
  const pool = await loadPronoSmartTopMatches(false);
  if (!pool.length) {
    if (hint) hint.textContent = 'Nessuna partita Top League imminente nel feed attuale.';
    return;
  }
  const picked = pool[realMatchCursor % pool.length];
  realMatchCursor += 1;
  const stake = Number(document.getElementById('calcStake')?.value || 20);
  const layOddVal = picked.isLiveExchange
    ? (calcWeightedLayOdd(picked.layLevels, stake) || picked.layOdd)
    : round2(picked.backOdd * 1.03);
  document.getElementById('calcSport').value = 'calcio';
  document.getElementById('calcLeague').value = picked.league;
  document.getElementById('calcMatch').value = picked.match;
  document.getElementById('calcBackOdd').value = picked.backOdd.toFixed(2);
  document.getElementById('calcHedgeOdd').value = layOddVal.toFixed(2);
  if (hint) {
    const idxNum = realMatchCursor > pool.length ? ((realMatchCursor - 1) % pool.length) + 1 : realMatchCursor;
    const liveTag = picked.isLiveExchange
      ? (picked.isStale
        ? ` • ⚠️ Dato >30m • Rating ${picked.ratingPct}%`
        : ` • ✅ Banca REALE @${layOddVal.toFixed(2)} (Rating ${picked.ratingPct}%)`)
      : ' • quota banca stimata';
    hint.textContent = `Caricata ${idxNum}/${pool.length}: ${picked.league}${picked.timeHHMM ? ` (${picked.timeHHMM})` : ''}${liveTag}`;
  }
  renderCalculatorPreview();
}

async function pickStaggeredSeqMatches() {
  const hint = document.getElementById('pickSeqMatchHint');
  const box = document.getElementById('seqPickedMatchesBox');
  if (hint) hint.textContent = 'Ricerca 3 partite sfalsate di almeno 2 ore...';
  const pool = await loadPronoSmartTopMatches();
  if (!pool.length) {
    if (hint) hint.textContent = 'Nessuna partita Top League imminente nel feed attuale.';
    return;
  }
  const sorted = [...pool].sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
  const chosen = [];
  for (const cand of sorted) {
    if (!chosen.length) {
      chosen.push(cand);
    } else {
      const lastTs = chosen[chosen.length - 1].timestamp || 0;
      if (!lastTs || !cand.timestamp || (cand.timestamp - lastTs) >= 7200) {
        chosen.push(cand);
      }
    }
    if (chosen.length === 3) break;
  }
  if (chosen.length < 3) {
    for (const cand of sorted) {
      if (!chosen.includes(cand)) chosen.push(cand);
      if (chosen.length === 3) break;
    }
  }
  if (chosen[0]) document.getElementById('seqOdd1').value = chosen[0].backOdd.toFixed(2);
  if (chosen[1]) document.getElementById('seqOdd2').value = chosen[1].backOdd.toFixed(2);
  if (chosen[2]) document.getElementById('seqOdd3').value = chosen[2].backOdd.toFixed(2);
  if (hint) {
    hint.textContent = `✓ Trovate ${chosen.length} partite Top League! Ora gioca la multipla sul bookmaker e banca SOLO la Partita 1.`;
  }
  if (box) {
    box.classList.remove('hidden');
    box.innerHTML = `
      <div style="font-weight:800; color:var(--green); margin-bottom:6px;">📋 3 Partite Sfalsate Pronte per la Multipla:</div>
      ${chosen.map((c, idx) => `
        <div style="margin-bottom:4px;">
          <strong>Partita ${idx + 1}</strong> ${c.timeHHMM ? `(${esc(c.timeHHMM)})` : ''}: <strong>${esc(c.match)}</strong> — <em>${esc(c.league)}</em> · Quota <strong>@${c.backOdd.toFixed(2)}</strong>
        </div>
      `).join('')}
      <div class="muted" style="margin:6px 0 0; font-size:11.5px;">👉 <strong>Cosa fare adesso:</strong> 1) Piazza questa multipla da 3 eventi sul bookmaker; 2) Banca <strong>SOLO la Partita 1</strong> sull’Exchange con l’importo calcolato qui sotto; 3) Clicca <strong>▶ Avvia Sequenza</strong>.</div>
    `;
  }
  renderSeqPreview();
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

// ==================== TEMA DUAL (SCURO + 3 TEMI CHIARI NON BIANCHI) ====================
const THEME_STORAGE_KEY = 'mb_theme_v1';
function applyMbTheme(themeName) {
  const valid = ['dark', 'ardesia', 'salvia', 'pietra'];
  const t = valid.includes(themeName) ? themeName : 'dark';
  if (t === 'dark') {
    document.body.removeAttribute('data-theme');
  } else {
    document.body.setAttribute('data-theme', t);
  }
  localStorage.setItem(THEME_STORAGE_KEY, t);
  document.querySelectorAll('#mbThemeSwitcher .theme-pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.theme === t);
  });
}

// ==================== CALCOLATORE ONESTO DEI 41 BOOKMAKER ADM ====================
const ADM_41_WELCOME = [
  { slug: 'betflag', name: 'BetFlag', valLow: 30, valHigh: 80, mins: 60 },
  { slug: 'eurobet', name: 'Eurobet', valLow: 14, valHigh: 70, mins: 60 },
  { slug: 'williamhill', name: 'William Hill', valLow: 24, valHigh: 70, mins: 25 },
  { slug: 'sisal', name: 'Sisal', valLow: 12, valHigh: 65, mins: 25 },
  { slug: 'pokerstars', name: 'PokerStars', valLow: 12, valHigh: 60, mins: 20 },
  { slug: 'daznbet', name: 'DAZNBET', valLow: 10, valHigh: 53, mins: 25 },
  { slug: 'bet365', name: 'bet365', valLow: 10, valHigh: 50, mins: 60 },
  { slug: 'lottomatica', name: 'Lottomatica / Better', valLow: 8, valHigh: 35, mins: 30 },
  { slug: 'goldbet', name: 'GoldBet', valLow: 8, valHigh: 35, mins: 30 },
  { slug: 'planetwin365', name: 'Planetwin365', valLow: 8, valHigh: 35, mins: 30 },
  { slug: 'betsson', name: 'Betsson', valLow: 10, valHigh: 30, mins: 20 },
  { slug: 'stanleybet', name: 'Stanleybet', valLow: 8, valHigh: 30, mins: 25 },
  { slug: 'snai', name: 'SNAI', valLow: 15, valHigh: 26, mins: 20 },
  { slug: 'quigioco', name: 'QuiGioco', valLow: 7, valHigh: 25, mins: 20 },
  { slug: 'mylotteries', name: 'MyLotteries Play', valLow: 12, valHigh: 20, mins: 15 },
  { slug: 'netwin', name: 'Netwin', valLow: 5, valHigh: 20, mins: 30 },
  { slug: 'eplay24', name: 'E-play24', valLow: 10, valHigh: 14, mins: 20 },
  { slug: 'zonagioco', name: 'Zona Gioco', valLow: 4, valHigh: 13, mins: 20 },
  { slug: 'bwin', name: 'bwin', valLow: 10, valHigh: 10, mins: 20 },
  { slug: '888sport', name: '888sport', valLow: 8, valHigh: 25, mins: 25 },
  { slug: 'admiralbet', name: 'AdmiralBet', valLow: 8, valHigh: 25, mins: 25 },
  { slug: 'leovegas', name: 'LeoVegas', valLow: 10, valHigh: 30, mins: 25 },
  { slug: 'betfair', name: 'Betfair', valLow: 8, valHigh: 20, mins: 25 },
  { slug: 'netbet', name: 'NetBet', valLow: 7, valHigh: 22, mins: 25 },
  { slug: 'starvegas', name: 'StarVegas', valLow: 6, valHigh: 18, mins: 20 },
  { slug: 'starcasino', name: 'StarCasinò Sport', valLow: 6, valHigh: 18, mins: 20 },
  { slug: 'marathonbet', name: 'Marathonbet', valLow: 6, valHigh: 16, mins: 20 },
  { slug: 'giocodigitale', name: 'Gioco Digitale', valLow: 6, valHigh: 15, mins: 20 },
  { slug: 'codere', name: 'Codere', valLow: 6, valHigh: 15, mins: 20 },
  { slug: 'vincitu', name: 'Vincitù', valLow: 5, valHigh: 15, mins: 20 },
  { slug: 'domusbet', name: 'DomusBet', valLow: 5, valHigh: 15, mins: 20 },
  { slug: 'betitaly', name: 'BetItaly', valLow: 5, valHigh: 14, mins: 20 },
  { slug: 'betpassion', name: 'Betpassion', valLow: 5, valHigh: 14, mins: 20 },
  { slug: 'betpoint', name: 'Betpoint', valLow: 5, valHigh: 14, mins: 20 },
  { slug: 'betwin360', name: 'Betwin360', valLow: 5, valHigh: 12, mins: 20 },
  { slug: 'bgame', name: 'Bgame', valLow: 5, valHigh: 12, mins: 20 },
  { slug: 'fastbet', name: 'Fastbet', valLow: 5, valHigh: 12, mins: 20 },
  { slug: 'sportbet', name: 'Sportbet', valLow: 5, valHigh: 12, mins: 20 },
  { slug: 'sunbet', name: 'Sunbet', valLow: 4, valHigh: 12, mins: 20 },
  { slug: 'totosi', name: 'Totosì', valLow: 4, valHigh: 12, mins: 20 },
  { slug: 'winbet', name: 'WinBet', valLow: 4, valHigh: 12, mins: 20 },
];

function calcBookValueForBudget(book, budget) {
  const b = Math.max(30, Number(budget || 250));
  if (b <= 60) {
    // Modalità Test: stima molto prudente a bassissima liquidità
    return Math.max(3, Math.round(book.valLow * 0.55));
  }
  if (b <= 250) {
    const ratio = (b - 60) / 190;
    return Math.round(book.valLow * (0.55 + 0.45 * ratio));
  }
  const ratio = Math.min(1, (b - 250) / 1250);
  return Math.round(book.valLow + (book.valHigh - book.valLow) * ratio);
}

const TREASURE_SLUGS = new Set(['sisal', 'snai', 'bet365', 'eurobet', 'lottomatica', 'goldbet', 'betflag', 'williamhill']);
let sim41ShowAll = false;
let sim41GroupFilter = 'all';

function renderSim41Calculator() {
  const budget = Math.max(30, Number(state.profile.sim41Budget || 250));
  const excluded = new Set(Array.isArray(state.profile.sim41Excluded) ? state.profile.sim41Excluded : []);
  const inp = document.getElementById('sim41BudgetInput');
  if (inp && document.activeElement !== inp) inp.value = String(budget);

  const noChk = document.getElementById('sim41NoBooksChk');
  if (noChk) noChk.checked = excluded.size === 0;

  document.querySelectorAll('#sim41Presets .preset-chip').forEach((c) => {
    const pb = Number(c.dataset.simBudget || 0);
    const active =
      (pb === 40 && budget < 120) ||
      (pb === 250 && budget >= 120 && budget < 450) ||
      (pb === 750 && budget >= 450 && budget < 1500) ||
      (pb === 2500 && budget >= 1500);
    c.classList.toggle('active', active);
  });

  const avail = ADM_41_WELCOME.filter((b) => !excluded.has(b.slug));
  const totalVal = avail.reduce((s, b) => s + calcBookValueForBudget(b, budget), 0);
  const totalMins = avail.reduce((s, b) => s + b.mins, 0);
  const totalHours = Math.max(0.5, totalMins / 60);
  const hourly = Math.round(totalVal / totalHours);
  const finalBankroll = Math.round(budget + totalVal);

  let paceText = '1–2 settimane (ritmo veloce)';
  let phaseBAdvice = 'Quando la cassa cresce, passi ai piani operativi (Ricorrenti + Profilazione): si parte da 1 bookmaker alla volta per costruire nel tempo un’entrata extra affiancabile al proprio stipendio su 1 singolo ID.';
  if (budget < 120) {
    paceText = 'Modalità Test: completa prima i 3 Starter Bonus (10–50 €), poi accantona i margini.';
    phaseBAdvice = 'Parti dai 3 Bonus Gratuiti per verificare il metodo; appena raggiungi 200–300 € completi i benvenuto e poi passi ai piani operativi (Ricorrenti + Profilazione) su 1 singolo profilo personale.';
  } else if (budget < 450) {
    paceText = '1 mese o poco più (rotazione cassa agile: 1–2 promo alla volta)';
    phaseBAdvice = 'I bonus di benvenuto servono a costruire la cassa di rotazione. Poi nei piani operativi parti da 1 bookmaker di profilazione alla volta, puntando nel tempo a un’entrata extra affiancabile al proprio stipendio (1 singolo ID).';
  } else if (budget < 1500) {
    paceText = '2–4 settimane (più promo in parallelo con cassa media)';
    phaseBAdvice = 'Ottima base per completare i benvenuto in poche settimane e passare a Ricorrenti (Automazione Email 41 book) + Profilazione mirata partendo da 1 bookmaker alla volta.';
  } else {
    paceText = '1–2 settimane (registrazione SPID/CIE rapida + sblocco in parallelo)';
    phaseBAdvice = 'Cassa di rotazione già pronta per lavorare su Fase 2 (Ricorrenti) + Fase 3 (Profilazione mirata su più concessionari ADM) per costruire un’entrata extra affiancabile al proprio stipendio su 1 singolo ID.';
  }

  const countBadge = document.getElementById('sim41CountBadge');
  if (countBadge) countBadge.textContent = `${avail.length}/${ADM_41_WELCOME.length} bookmaker inclusi`;

  const expBtn = document.getElementById('btnToggle41Expand');
  if (expBtn) expBtn.textContent = sim41ShowAll ? 'Riduci a Top 19 ↑' : `Mostra tutti i ${ADM_41_WELCOME.length} ↓`;

  document.querySelectorAll('#sim41GroupFilters [data-sim-group]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.simGroup === sim41GroupFilter);
  });

  const q = String(document.getElementById('sim41SearchInput')?.value || '').trim().toLowerCase();
  const grid = document.getElementById('sim41BooksGrid');
  if (grid) {
    let filtered = ADM_41_WELCOME.filter((b) => {
      if (q && !b.name.toLowerCase().includes(q)) return false;
      const isTr = TREASURE_SLUGS.has(b.slug);
      if (sim41GroupFilter === 'treasure' && !isTr) return false;
      if (sim41GroupFilter === 'cash' && isTr) return false;
      return true;
    });
    if (!q && !sim41ShowAll && sim41GroupFilter === 'all') filtered = filtered.slice(0, 19);
    grid.innerHTML = filtered.map((b) => {
      const isEx = excluded.has(b.slug);
      const val = calcBookValueForBudget(b, budget);
      const isTr = TREASURE_SLUGS.has(b.slug);
      const roleHtml = isTr
        ? '<span class="book-role-badge treasure">🏆 Tesoro • Preserva</span>'
        : '<span class="book-role-badge cash">⚡ Fai Cassa</span>';
      return `
        <button type="button" class="sim41-book-row ${isEx ? 'excluded' : ''}" data-sim-book="${b.slug}">
          <span>${isEx ? '✕' : '✓'} ${esc(b.name)} ${roleHtml}</span>
          <span class="sim41-row-val">~${val} €</span>
          <span class="sim41-row-time">${b.mins} min</span>
        </button>
      `;
    }).join('');
  }

  const out = document.getElementById('sim41OutputBlocks');
  if (out) {
    out.innerHTML = `
      <div class="sim41-out-box phase-a">
        <div class="level-badge" style="color:var(--green);">BLOCCO A • GUADAGNO DAI BONUS DI BENVENUTO (CIRCA)</div>
        <div class="sim41-hero-pill">Guadagno totale: circa ~${totalVal} €</div>
        <div class="sim41-meta-row" style="margin-top:10px; font-size:13px;">
          <span>💰 <strong>Budget finale:</strong> circa ~${finalBankroll} €</span>
          <span>⏱ <strong>Media all’ora:</strong> circa ~${hourly} €/ora (~${Math.round(totalHours)}h su ${avail.length} book)</span>
        </div>
        <p class="muted" style="margin:8px 0 0; font-size:12px;">📅 <strong>Tempo stimato:</strong> ${paceText} <em>(cifre indicative: variano in base ai T&amp;C attuali di ciascun bookmaker)</em>.</p>
      </div>
      <div class="sim41-out-box phase-b">
        <div class="level-badge" style="color:#c084fc;">BLOCCO B • FASE 2–3 (RICORRENTI + PROFILAZIONE)</div>
        <div style="font-size:15px; font-weight:800; margin:6px 0 4px;">Entrata extra affiancabile allo stipendio (1 singolo ID)</div>
        <p class="muted" style="margin:0; font-size:12.2px; line-height:1.45;">${phaseBAdvice}</p>
        <div class="sim41-meta-row">
          <span>📧 <strong>Automazione Email:</strong> 41 book inclusi</span>
          <span>🎯 <strong>Cassa Profilazione:</strong> avvio ~1.000 € · ottimale 2.000–3.000 €</span>
        </div>
      </div>
    `;
  }
}

// ==================== GLOSSARIO MATCHED BETTING & SINONIMI ITALIANI ====================
const MB_GLOSSARY = [
  {
    id: 'fondo_coperture',
    term: 'Capitale Operativo / Fondo Coperture',
    aka: 'Bankroll • Saldo Exchange • Soldi sui Tuoi Conti',
    desc: 'È il capitale personale che tieni sui tuoi conti (bookmaker + Exchange) per poter piazzare le puntate e coprirle. NON è una spesa e NON si paga all’app: resta sempre denaro tuo che gira da un conto all’altro.',
    example: 'Esempio: con ~200 € sui tuoi conti puoi gestire 1 promo alla volta; con ~500 € o ~1.200 € puoi gestirne più di una contemporaneamente senza aspettare i prelievi.',
  },
  {
    id: 'budget_mensile',
    term: 'Tetto Costi Coperture / Mese (Budget Profilazione)',
    aka: 'Budget Mensile • Scarto Qualificanti • Costo Contorni',
    desc: 'Quando fai una puntata qualificante o un contorno ordinario, tra quota Punta e quota Banca c’è un piccolissimo scarto (es. 0,60 € – 1,50 €). Questo tetto (10 / 20 / 40 € al mese) è il limite di sicurezza che imposti per non sforare mai. NON è il prezzo dell’abbonamento.',
    example: 'Esempio: imposti max 20 €/mese → l’app ti avvisa se i piccoli costi matematici delle coperture del mese stanno per avvicinarsi a 20 €.',
  },
  {
    id: 'qualificante',
    term: 'Puntata Qualificante',
    aka: 'Scommessa Sbloccante • Qualifying Bet',
    desc: 'È la prima puntata fatta con soldi veri che serve a "sbloccare" un bonus (es. Deposita 20 € e gioca 20 € per ricevere 20 € di bonus). Si copre con una bancata o Punta-Punta per minimizzare il costo di sblocco.',
    example: 'Esempio: punti 20 € su Inter vincente @2.10 sul bookmaker e banchi 20 € su Exchange @2.14. Costo matematico ~0,90 €, ma sblocchi un bonus da 20 €.',
  },
  {
    id: 'bancata',
    term: 'Bancare (Lay)',
    aka: 'Scommettere Contro • Copertura Exchange',
    desc: 'Significa puntare sul fatto che un evento NON accada. Se sul bookmaker punti "Inter vince", sull’Exchange banchi "Inter NON vince" (quindi vinci se finisce pareggio o vince l’avversaria). In questo modo copri tutti i risultati possibili.',
    example: 'Esempio: Punta 1 sul bookmaker + Banca 1 sull’Exchange = qualsiasi cosa succeda in campo, i conti si bilanciano.',
  },
  {
    id: 'responsabilita',
    term: 'Responsabilità (Garanzia)',
    aka: 'Fondo di Garanzia • Liability • Saldo Impegnato',
    desc: 'È la somma che l’Exchange congela temporaneamente sul tuo saldo quando banchi un evento. Non è una spesa persa: torna subito libera appena la partita finisce (o si sposta sul bookmaker se lì vinci).',
    example: 'Esempio: banchi 20 € a quota 2.50 → Responsabilità = 20 × (2.50 − 1) = 30 € bloccati fino al 90°.',
  },
  {
    id: 'snr',
    term: 'SNR (Stake Not Returned)',
    aka: 'Free Bet • Scommessa Gratuita • Solo Vincita Netta',
    desc: 'Un bonus in cui, se la puntata sul bookmaker vince, incassi SOLO la vincita netta e NON ti restituiscono l’importo del bonus giocato. Si sfrutta meglio a quote un po’ più alte (es. 3.50–5.50) per estrarre una percentuale più alta.',
    example: 'Esempio: 20 € Free Bet SNR @4.00 → se vince ricevi 60 € netti (non 80 €). Con copertura corretta monetizzi circa il 65–75% del valore.',
  },
  {
    id: 'br',
    term: 'BR (Bonus Real)',
    aka: 'Real Bonus • Stake Returned (SR) • Saldo Bonus Prelevabile 1x',
    desc: 'Un bonus dove, se la puntata sul bookmaker vince, incassi TUTTA la vincita compresa la puntata iniziale (come denaro reale). Spesso va rigiocato 1 volta (rollover 1x) prima del prelievo.',
    example: 'Esempio: 20 € Bonus Real @2.00 → se vince ricevi 40 € interi prelevabili. Si può coprire anche a quote medie (1.80–2.50) con altissima resa.',
  },
  {
    id: 'rollover',
    term: 'Rollover',
    aka: 'Rigiro • Playthrough • Volume di Gioco • Requisito 1x / 3x / 5x',
    desc: 'Indica quante volte devi rigiocare un bonus (o deposito + bonus) prima che diventi saldo prelevabile. "1x" significa una sola volta; "5x" significa cinque volte l’importo.',
    example: 'Esempio: 50 € bonus con Rollover 3x → devi generare 150 € di volume puntate prima di poter prelevare.',
  },
  {
    id: 'quota_minima',
    term: 'Quota Minima',
    aka: 'Min Odd • Quota minima per selezione',
    desc: 'La quota più bassa accettata dai Termini & Condizioni affinché la puntata sia valida per sbloccare o rigiocare il bonus. Nelle multiple controlla sempre se vale sul totale o su ogni singola partita.',
    example: 'Esempio: "Multipla 3 eventi, quota min. 1.50 per evento" → se anche solo 1 partita è @1.45, il bonus NON viene accreditato!',
  },
  {
    id: 'scadenza',
    term: 'Scadenza Bonus',
    aka: 'Validità • Giorni utili • Termine promo',
    desc: 'Il numero di giorni (es. 7 gg o 14 gg) entro cui devi usare e/o refertare il bonus prima che venga azzerato. Attenzione: alcuni bookmaker richiedono che la partita si CONCLUDA prima della scadenza.',
    example: 'Consiglio: imposta sempre partite che terminano almeno 12–24 ore prima della scadenza.',
  },
  {
    id: 'rating',
    term: 'Rating',
    aka: 'Percentuale di Copertura • Qualità Abbinamento',
    desc: 'Indica quanto sono vicine la quota del bookmaker e la quota di copertura. Più il rating è vicino al 100% (es. 96%–99%), minore è il costo della copertura.',
    example: 'Esempio: Book @2.10 e Exchange @2.12 → Rating ~96,7% (ottimo abbinamento).',
  },
  {
    id: 'exchange',
    term: 'Exchange (Betting Exchange)',
    aka: 'Borsa Scommesse • BetFlag Exchange • Betfair Exchange',
    desc: 'Piattaforma autorizzata ADM dove gli utenti si scambiano quote tra loro e dove puoi "Bancare" (scommettere contro). Applica una piccola commissione (di solito 2%–5%) solo sulle vincite nette.',
    example: 'In Italia gli Exchange autorizzati ADM sono BetFlag e Betfair.',
  },
  {
    id: 'punta_punta',
    term: 'Punta-Punta (Dutching)',
    aka: 'Copertura su 2° Bookmaker • Copertura Senza Exchange',
    desc: 'Alternativa all’Exchange: punti un esito sul Bookmaker 1 (es. Over 2.5) e l’esito esattamente opposto sul Bookmaker 2 (es. Under 2.5). Comodissimo se non hai saldo sull’Exchange o su mercati con poca liquidità.',
    example: 'Esempio: Book 1 Over 2.5 @2.05 + Book 2 Under 2.5 @1.95 (nel tab 1 seleziona "Punta-Punta").',
  },
  {
    id: 'multipla_seq',
    term: 'Multipla Sequenziale',
    aka: 'Copertura Sfalsata • Multipla a Orari Diversi',
    desc: 'Quando una promo richiede una multipla (es. 3 eventi), si scelgono partite che NON si sovrappongono come orario. Si copre solo la Partita 1: se perde sul bookmaker ti fermi subito senza bancare le altre!',
    example: 'Partita 1 ore 15:00 → Partita 2 ore 18:00 → Partita 3 ore 20:45 (gestita in automatico nel Tab 2).',
  },
  {
    id: 'contorno',
    term: 'Contorno (Mug Bet)',
    aka: 'Giocata Ordinaria • Puntata di Profilazione',
    desc: 'Una normale giocata su campionati principali (Serie A, Champions, Premier) fatta con importi tondi e coperta a costo quasi zero, senza usare bonus. Serve a mantenere il conto sano e "naturale".',
    example: 'Regola d’oro: alterna sempre 1–2 contorni ordinari tra una promo e l’altra.',
  },
  {
    id: 'profilazione',
    term: 'Profilazione Base',
    aka: 'Mantenimento Conto • Gestione Ordinata',
    desc: 'L’insieme di buone abitudini per evitare limitazioni precoci dei conti: cifre tonde (step 5 €), campionati top, zero prelievi immediati a conto azzerato e alternanza tra promo e giocate ordinarie.',
    example: 'Su PronoSmart il semaforo "Salute Conto" (🟢/🟡/🔴) nel Tab 3 ti avvisa subito quando fare 1 contorno.',
  },
  {
    id: 'alta_profilazione',
    term: 'Alta Profilazione',
    aka: 'Profilazione Avanzata • Conto Maturo • Fascia Esclusiva',
    desc: 'Strategia disciplinata fin dal Giorno 1 per costruire uno storico coerente sui concessionari ADM: riscaldamento iniziale (14–21 gg), varietà di mercati/sport principali, saldo residuo sempre presente, zero surebet evidenti e rispetto rigoroso del budget mensile dedicato.',
    example: 'Non garantisce status VIP (deciso solo dai concessionari), ma è il metodo professionale per preservare i conti nel lungo periodo.',
  },
];

const LEVEL_GUIDES = {
  neofita: {
    tier: 'start',
    title: '🟢 Percorso Attivo: Neofita Guidato (Partenza da Zero)',
    subtitle: 'Nessuna fretta e zero paroloni: segui questi 3 passi in ordine e tocca ogni parola verde se hai un dubbio.',
    steps: [
      {
        title: '1. Prepara il Giorno 0',
        body: 'Spunta la checklist qui sotto (SPID/CIE, carta dedicata e Gmail dedicata gratuita). Se hai già tutto, salta pure al passo 2.',
        cta: null,
      },
      {
        title: '2. Parti SOLO da 1 Book leggero (10 €) + Exchange',
        body: 'Inizia da <strong>bwin</strong> (ingresso 10 €) + <strong>BetFlag Exchange</strong> (o Betfair, con 20–30 € di garanzia). <strong>Non aprire subito</strong> book con bonus grandi (es. Eurobet, Sisal, bet365) finché non hai più cassa di rotazione!',
        cta: { label: '⚡ Prepara bwin (10 €) nel Calcolatore', tab: 'calc', starterBook: 'bwin', starterStake: 10 },
      },
      {
        title: '3. Analizza la 1ª Promo & Calcola',
        body: 'Incolla il testo o uno screenshot della promo nel Tab 4: il sistema ti apre la guida passo-passo per <button type="button" class="gloss-term" data-gloss="qualificante">Qualificante</button> e <button type="button" class="gloss-term" data-gloss="bancata">Bancata</button>.',
        cta: { label: '🤖 Analizza 1ª Promo', tab: 'promos' },
      },
    ],
  },
  intermedio: {
    tier: 'standard',
    title: '🔵 Percorso Attivo: Intermedio & Ricorrenti',
    subtitle: 'Conosci già le basi: usa l’automazione promo, le multiple sequenziali e il diario mensile per risparmiare tempo.',
    steps: [
      {
        title: '1. Carica i tuoi conti già aperti',
        body: 'Nel Tab 3 registra i conti ADM che usi già con i rispettivi saldi: il semaforo salute ti ricorda quando alternare un <button type="button" class="gloss-term" data-gloss="contorno">Contorno</button>.',
        cta: { label: '🏦 Carica Conti ADM', tab: 'ops' },
      },
      {
        title: '2. Collega Email Promo o Incolla T&C',
        body: 'Collega il filtro Gmail gratuito (oppure usa Copia-Incolla/Screenshot) per estrarre subito <button type="button" class="gloss-term" data-gloss="rollover">Rollover</button>, <button type="button" class="gloss-term" data-gloss="quota_minima">Quota Minima</button> e piano operativo.',
        cta: { label: '📧 Vai a Promo & Email', tab: 'promos' },
      },
      {
        title: '3. Calcolatore + Multiple Sequenziali',
        body: 'Usa il Calcolatore (Exchange o <button type="button" class="gloss-term" data-gloss="punta_punta">Punta-Punta</button>) e il Tab 2 per gestire le <button type="button" class="gloss-term" data-gloss="multipla_seq">Multiple Sequenziali</button> senza fogli Excel.',
        cta: { label: '🧮 Apri Calcolatore', tab: 'calc' },
      },
    ],
  },
  pro: {
    tier: 'avanzata',
    title: '🟣 Percorso Attivo: PRO • Alta Profilazione',
    subtitle: 'Impostazione professionale fin dal primo giorno: disciplina, varietà e controllo del budget per preservare i conti nel tempo.',
    steps: [
      {
        title: '1. Rispetta Riscaldamento & Cifre Tonde',
        body: 'Sui conti nuovi mantieni 14–21 gg di riscaldamento con importi step 5 € su Top League, senza svuotare mai del tutto il saldo.',
        cta: { label: '🏦 Controlla Salute Conti', tab: 'ops' },
      },
      {
        title: '2. Alterna Contorni & Promo Personali',
        body: 'Quando ricevi promo personali via email o nell’area riservata del bookmaker, incollale o inoltrale nel Tab 4 per valutare subito <button type="button" class="gloss-term" data-gloss="snr">SNR</button> vs <button type="button" class="gloss-term" data-gloss="br">BR</button>.',
        cta: { label: '🤖 Analizzatore Promo AI', tab: 'promos' },
      },
      {
        title: '3. Priorità Maggiorate/Punta-Punta + Micro-Azioni Algoritmo',
        body: 'In <button type="button" class="gloss-term" data-gloss="alta_profilazione">Alta Profilazione</button> si concentra la cassa su <strong>1 bookmaker alla volta</strong>: prima <strong>Quote Maggiorate e Punta-Punta (0% comm.)</strong>, affiancate a <strong>Multipla 2 € (5–6 gare)</strong>, <strong>Slot/Roulette 0,10 € (20–30 giri)</strong>, <strong>Virtual 1 €</strong> e <strong>Gratta e Vinci 0,10 €</strong>.',
        cta: { label: '🏦 Apri Profilazione Conti', tab: 'ops' },
      },
    ],
  },
  esperto: {
    tier: 'avanzata',
    title: '⚡ Modalità Attiva: Già Esperto — Solo Strumenti & Automazione (OddsMatcher, Dutching, Calcolatori)',
    subtitle: 'Zero guide lunghe: qui hai automazione email promo, analisi T&C istantanea con AI, calcolatore veloce e diario del netto mensile.',
    steps: [
      {
        title: '1. Automatizza le Promo (Email o Copia-Incolla)',
        body: 'Collega l’inoltro automatico Gmail oppure incolla/allega uno screenshot dei T&C: estraiamo subito <button type="button" class="gloss-term" data-gloss="rollover">Rollover</button>, <button type="button" class="gloss-term" data-gloss="snr">SNR</button>/<button type="button" class="gloss-term" data-gloss="br">BR</button> e piano operativo.',
        cta: { label: '🤖 Vai a Promo & Email', tab: 'promos' },
      },
      {
        title: '2. Calcolatore Exchange / Punta-Punta & Sequenziali',
        body: 'Calcola subito bancata, <button type="button" class="gloss-term" data-gloss="responsabilita">Responsabilità</button> e <button type="button" class="gloss-term" data-gloss="multipla_seq">Multiple Sequenziali</button> in 1 click, salvando tutto nel diario automatico.',
        cta: { label: '🧮 Apri Calcolatore', tab: 'calc' },
      },
      {
        title: '3. Carica i Conti già Aperti & Traccia il Netto',
        body: 'Inserisci i conti ADM che hai già attivi nel Tab 3: il software tiene memoria di saldi, scadenze, salute del conto e andamento mensile.',
        cta: { label: '🏦 Apri I Miei Conti ADM', tab: 'ops' },
      },
    ],
  },
};

function updateSidebarUserIdentity() {
  const sess = getSupabaseSessionFromStorage();
  const nickEl = document.getElementById('mbUserNickname');
  const avEl = document.getElementById('mbUserAvatar');
  if (!nickEl) return;
  let nick = '';
  try {
    const qpNick = new URLSearchParams(window.location.search).get('nick');
    if (qpNick && qpNick.trim()) nick = qpNick.trim();
  } catch {}
  if (!nick) {
    try {
      const rawEmail = sess?.email || '';
      if (rawEmail) nick = rawEmail.split('@')[0];
    } catch {}
  }
  if (!nick) nick = 'Utente PRO';
  nickEl.textContent = nick;
  if (avEl) avEl.textContent = nick.charAt(0).toUpperCase();
}

function goBackToPronoSmart() {
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'PRONOM_BACK_HOME' }, '*');
      return;
    }
  } catch {}
  window.location.href = '../index.html';
}

function closeMobileSidebar() {
  document.getElementById('mbSidebar')?.classList.remove('mobile-open');
  document.getElementById('mbSidebarBackdrop')?.classList.add('hidden');
}

function glideSlowlyToElement(el, durationMs = 1100) {
  if (!el) return;
  const scroller = document.querySelector('.app-shell');
  const useShell = scroller && scroller.scrollHeight > scroller.clientHeight + 20;
  const startY = useShell ? scroller.scrollTop : (window.scrollY || document.documentElement.scrollTop || 0);
  const rect = el.getBoundingClientRect();
  const targetY = Math.max(0, startY + rect.top - 18);
  if (Math.abs(targetY - startY) < 12) return;
  const t0 = performance.now();
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const step = (now) => {
    const p = Math.min(1, (now - t0) / durationMs);
    const y = startY + (targetY - startY) * ease(p);
    if (useShell) scroller.scrollTop = y;
    else window.scrollTo(0, y);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const COACH_GPS_SCRIPTS = {
  start: 'Eccoci nel Simulatore! Prima inserisci il budget che pensi di mettere a disposizione — ricorda che resta sempre tuo sui conti. Poi, se non sei iscritto a nessun bookmaker, clicca su "Non sono iscritto a nessun bookmaker"; altrimenti scorri la lista e clicca sui bookmaker dove sei già registrato per escluderli!',
  calc: 'Eccoci nel Calcolatore Exchange e Punta-Punta! Inserisci puntata e quote, e prima di confermare controlla sempre che ci sia abbastanza liquidità dentro la casella Banca!',
  seq: 'Qui prepariamo la Multipla Sequenziale partita per partita in orari diversi, così copri ogni gara una alla volta in sicurezza.',
  ops: 'Qui controlli tutti i tuoi conti ADM, i saldi aggiornati e lo stato di salute. Premi Aggiungi Conto se vuoi inserire un nuovo bookmaker.',
  promos: 'Qui arrivano le promozioni lette in automatico dalla tua email con filtro privacy anti-OTP attivo. Clicca su una promo per eseguirla passo dopo passo!',
};

let coachGpsActive = false;

function showFloatingCoachPip(guideText = '', speakNow = false) {
  const pip = document.getElementById('mbFloatingCoachPip');
  if (!pip) return;
  const p = COACH_PERSONAS[activeCoachPersona] || COACH_PERSONAS.marco;
  const slot = document.getElementById('mbPipAvatarSlot');
  const nameEl = document.getElementById('mbPipCoachName');
  const bub = document.getElementById('mbPipBubble');
  if (slot) slot.innerHTML = buildCoachAvatarSvg(activeCoachPersona);
  if (nameEl) nameEl.textContent = `${p.name} • GPS`;
  if (bub && guideText) bub.textContent = guideText;
  pip.classList.remove('hidden');
  if (speakNow && guideText) {
    animateAndSpeakCoachReply(guideText);
  }
}

function hideFloatingCoachPip() {
  document.getElementById('mbFloatingCoachPip')?.classList.add('hidden');
}

function coachSpotlightElement(targetKey) {
  const selectors = {
    simulator: '#tab-start .calc41-card',
    principiante: '#mbLevelGrid [data-level="neofita"]',
    neofita: '#mbLevelGrid [data-level="neofita"]',
    nextsteps: '#mbLevelNextSteps',
    levels: '#mbLevelGrid',
    starter3: '#tab-start .starter3-grid',
    day0: '#tab-start .day0-list',
    roadmap: '#tab-start .roadmap-grid',
  };
  const sel = selectors[String(targetKey || '').toLowerCase()];
  if (!sel) return;
  coachGpsActive = true;
  if (document.getElementById('tab-start')?.classList.contains('hidden')) {
    switchTab('start');
  }
  setTimeout(() => {
    const el = document.querySelector(sel);
    if (!el) return;
    glideSlowlyToElement(el, 1050);
    el.classList.remove('coach-gps-spotlight');
    void el.offsetWidth;
    el.classList.add('coach-gps-spotlight');
    setTimeout(() => el.classList.remove('coach-gps-spotlight'), 4600);
  }, 260);
}

function openTabFromCoach(tabId) {
  const map = { guide: 'calc', sequential: 'seq', accounts: 'ops', start: 'start', promos: 'promos', calc: 'calc', seq: 'seq', ops: 'ops', coach: 'coach' };
  const resolved = map[String(tabId || '').toLowerCase()] || 'start';
  coachGpsActive = resolved !== 'coach';
  switchTab(resolved);
  if (resolved === 'start') {
    setTimeout(() => {
      const simCard = document.querySelector('#tab-start .calc41-card');
      if (simCard) glideSlowlyToElement(simCard, 1150);
    }, 360);
  }
  if (resolved !== 'coach') {
    const gpsText = COACH_GPS_SCRIPTS[resolved] || 'Ti seguo passo dopo passo su questa pagina! Premi Chiedi a Voce se hai qualsiasi dubbio.';
    setTimeout(() => showFloatingCoachPip(gpsText, true), 450);
  }
}

function scrollMbToTop() {
  try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
  try { document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch {}
  try { document.querySelector('.app-shell')?.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
  try { window.parent?.scrollTo?.({ top: 0, behavior: 'smooth' }); } catch {}
}

function switchTab(tabName) {
  if (!state.onboarded) {
    state.onboarded = true;
    saveState(state);
    document.getElementById('onboardingView')?.classList.add('hidden');
    document.getElementById('dashboardView')?.classList.remove('hidden');
  }
  const btn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
  const panel = document.getElementById(`tab-${tabName}`);
  if (!btn || !panel) return;
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
  panel.classList.remove('hidden');
  const topCoachBtn = document.getElementById('btnTopOpenCoach');
  if (topCoachBtn) {
    topCoachBtn.classList.toggle('coach-live-active', tabName === 'coach');
    topCoachBtn.innerHTML = tabName === 'coach'
      ? '<span class="mic-live-dot"></span>🎙️ Coach Attivo'
      : '🎙️ Parla col Coach';
  }
  if (tabName === 'coach') {
    hideFloatingCoachPip();
  } else if (coachGpsActive) {
    const gpsText = COACH_GPS_SCRIPTS[tabName] || 'Ti seguo su questa pagina! Se hai un dubbio premi Chiedi a Voce.';
    showFloatingCoachPip(gpsText, false);
  }
  closeMobileSidebar();
  scrollMbToTop();
  setTimeout(() => {
    scrollMbToTop();
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 60);
}

function renderGlossaryModal(query = '', focusId = '') {
  const listEl = document.getElementById('glossaryList');
  if (!listEl) return;
  const q = String(query || '').trim().toLowerCase();
  const items = MB_GLOSSARY.filter((g) => {
    if (!q) return true;
    return (
      g.term.toLowerCase().includes(q) ||
      g.aka.toLowerCase().includes(q) ||
      g.desc.toLowerCase().includes(q)
    );
  });
  if (!items.length) {
    listEl.innerHTML = `<div class="muted" style="text-align:center; padding:18px;">Nessun termine trovato per "${esc(query)}". Prova con: qualificante, bancata, SNR, BR, rollover, profilazione.</div>`;
    return;
  }
  listEl.innerHTML = items.map((g) => `
    <div class="gloss-item ${focusId === g.id ? 'highlight' : ''}" data-gloss-card="${g.id}">
      <div class="gloss-item-head">
        <span class="gloss-item-title">${esc(g.term)}</span>
        <span class="gloss-aka">${esc(g.aka)}</span>
      </div>
      <p class="gloss-desc">${esc(g.desc)}</p>
      <div class="gloss-example">${esc(g.example)}</div>
    </div>
  `).join('');
  if (focusId) {
    const target = listEl.querySelector(`[data-gloss-card="${focusId}"]`);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function openGlossary(focusId = '') {
  const modal = document.getElementById('glossaryModal');
  const inp = document.getElementById('glossarySearchInput');
  if (!modal) return;
  if (inp) inp.value = '';
  renderGlossaryModal('', focusId);
  modal.classList.remove('hidden');
}

function renderStartHub() {
  const lvl = LEVEL_GUIDES[state.profile.experienceLevel] ? state.profile.experienceLevel : 'neofita';
  document.querySelectorAll('#mbLevelGrid .level-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.level === lvl);
  });

  const guide = LEVEL_GUIDES[lvl];
  const box = document.getElementById('mbLevelNextSteps');
  if (box && guide) {
    box.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
        <h3 class="card-title" style="margin:0;">${guide.title}</h3>
        <span class="tag" style="border:1px solid rgba(74,222,128,0.4); color:#86efac;">GPS Operativo</span>
      </div>
      <p class="muted" style="margin-bottom:8px;">${guide.subtitle}</p>
      <div class="gps-steps-grid">
        ${guide.steps.map((s) => `
          <div class="gps-step-box">
            <strong>${s.title}</strong>
            <div>${s.body}</div>
            ${s.cta ? (s.cta.starterBook
              ? `<button type="button" class="mini-btn" data-starter-setup="${s.cta.starterBook}" data-starter-stake="${s.cta.starterStake || 10}" style="margin-top:9px;">${s.cta.label} →</button>`
              : `<button type="button" class="mini-btn" data-jump-tab="${s.cta.tab}" style="margin-top:9px;">${s.cta.label} →</button>`) : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  const day0 = state.profile.day0 || { spid: false, card: false, gmail: false, exchange: false };
  let doneCount = 0;
  document.querySelectorAll('#day0Checklist input[data-day0]').forEach((chk) => {
    const key = chk.dataset.day0;
    const isDone = Boolean(day0[key]);
    chk.checked = isDone;
    chk.closest('.day0-item')?.classList.toggle('done', isDone);
    if (isDone) doneCount += 1;
  });
  const tag = document.getElementById('day0ProgressTag');
  if (tag) {
    tag.textContent = `${doneCount}/4 completati`;
    tag.style.color = doneCount === 4 ? '#4ade80' : '';
  }

  // Starter 3 Bonus Gratuiti (0/3 -> 3/3)
  const st3 = state.profile.starter3 || { b1: false, b2: false, b3: false };
  let sDone = 0;
  document.querySelectorAll('#starter3Grid input[data-starter]').forEach((chk) => {
    const k = chk.dataset.starter;
    const isDone = Boolean(st3[k]);
    chk.checked = isDone;
    chk.closest('.starter3-card')?.classList.toggle('done', isDone);
    if (isDone) sDone += 1;
  });
  const sBadge = document.getElementById('starter3Badge');
  if (sBadge) sBadge.textContent = `${sDone}/3 completati`;
  const sBar = document.getElementById('starter3Bar');
  if (sBar) sBar.style.width = `${Math.round((sDone / 3) * 100)}%`;

  renderSim41Calculator();
}

// ==================== ONBOARDING RAPIDO (1 SCHERMATA CHIARA 18+ & SCELTA LIVELLO) ====================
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

  const curLvl = LEVEL_GUIDES[state.profile.experienceLevel] ? state.profile.experienceLevel : 'neofita';

  view.innerHTML = `
    <div class="onb-card t-green">
      <span class="onb-step-pill" style="color:#4ade80;">🚀 Benvenuto in Matched Betting PRO • 18+</span>
      <h2 class="card-title" style="margin-top:8px; font-size:20px;">Configurazione rapida in 30 secondi</h2>
      <p class="muted">Strumento personale di <strong>calcolo, lettura promo e gestione del budget</strong> su operatori ADM. Nessuna credenziale richiesta, nessuna puntata automatica e nessuna promessa di guadagni garantiti.</p>

      <div style="margin:14px 0 10px; font-size:12.5px; font-weight:800; color:#e2e8f0;">1. Scegli come vuoi partire (le cifre sono il capitale sui TUOI conti, NON un costo dell’app):</div>
      <div class="seg-row" id="onbLevelRow">
        <button type="button" class="seg-btn ${curLvl === 'neofita' ? 'active' : ''}" data-onb-level="neofita">🟢 Neofita (parto da zero)</button>
        <button type="button" class="seg-btn ${curLvl === 'intermedio' ? 'active' : ''}" data-onb-level="intermedio">🔵 Intermedio</button>
        <button type="button" class="seg-btn ${curLvl === 'pro' ? 'active' : ''}" data-onb-level="pro">🟣 PRO Alta Profilaz.</button>
        <button type="button" class="seg-btn ${curLvl === 'esperto' ? 'active' : ''}" data-onb-level="esperto">⚡ Già Esperto (solo strumenti)</button>
      </div>

      <div class="form-grid" style="margin-bottom:14px;">
        <label class="field span-2">
          <span>Cassa di rotazione iniziale sui tuoi conti (€ — resta sempre tua, puoi mettere anche 0 € e inserirla dopo)</span>
          <input id="onbPoolInput" type="number" step="50" min="0" value="${state.profile.poolTotal}" />
        </label>
      </div>

      <div style="margin:10px 0 6px; font-size:12.5px; font-weight:800; color:#e2e8f0;">2. Conferme obbligatorie (ADM &amp; Privacy):</div>
      <label class="check-row">
        <input id="chkAdult" type="checkbox" ${state.profile.isAdult ? 'checked' : ''} />
        <span>Confermo di essere maggiorenne (<strong>18+</strong>) e di usare lo strumento esclusivamente per calcolo e gestione del mio budget personale.</span>
      </label>
      <label class="check-row">
        <input id="chkSingle" type="checkbox" ${state.profile.singleAccountAck ? 'checked' : ''} />
        <span>Rispetto i T&amp;C ADM: massimo <strong>1 conto personale per concessionario</strong>.</span>
      </label>
      <label class="check-row">
        <input id="chkGdpr" type="checkbox" ${state.profile.gdprAck ? 'checked' : ''} />
        <span>Accetto l’informativa <strong>Privacy &amp; GDPR</strong>: zero password salvate, scarto automatico di OTP/documenti/prelievi.</span>
      </label>
      <div id="onbErr" class="feedback-line err"></div>

      <div class="action-row" style="justify-content:flex-end; margin-top:16px;">
        <button id="onbEnterBtn" type="button" class="btn-neon-green" style="padding:11px 18px; font-size:14px;">🚀 Entra nella Dashboard →</button>
      </div>
    </div>
  `;

  view.querySelectorAll('[data-onb-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lv = btn.dataset.onbLevel;
      const tierKey = LEVEL_GUIDES[lv]?.tier || 'standard';
      state.profile.experienceLevel = lv;
      state.profile.tier = tierKey;
      state.profile.poolTotal = TIER_PRESETS[tierKey].pool;
      state.profile.monthlyBudget = TIER_PRESETS[tierKey].monthlyBudget;
      saveState();
      renderOnboarding();
    });
  });

  document.getElementById('onbEnterBtn')?.addEventListener('click', () => {
    state.profile.poolTotal = Math.max(0, Number(document.getElementById('onbPoolInput')?.value || 0));
    state.profile.isAdult = Boolean(document.getElementById('chkAdult')?.checked);
    state.profile.singleAccountAck = Boolean(document.getElementById('chkSingle')?.checked);
    state.profile.gdprAck = Boolean(document.getElementById('chkGdpr')?.checked);
    if (!state.profile.isAdult || !state.profile.singleAccountAck || !state.profile.gdprAck) {
      document.getElementById('onbErr').textContent = 'Conferma tutte e tre le caselle obbligatorie per accedere.';
      return;
    }
    state.onboarded = true;
    saveState();
    renderAll();
  });
}

// ==================== DASHBOARD & KPI ====================
function renderKpis() {
  const pool = getPoolStats();
  const totalMicro = state.operators.reduce((s, o) => s + (Array.isArray(o.microLogs) ? o.microLogs.length : 0), 0);
  const totalOps = state.operations.filter((o) => o.status !== 'voided').length;

  document.getElementById('kpiPoolFree').textContent = fmtEur(pool.free);
  document.getElementById('kpiPoolTotal').textContent = fmtEur(pool.total);
  document.getElementById('kpiPoolLocked').textContent = fmtEur(pool.locked);

  document.getElementById('kpiTierBadge').textContent = TIER_PRESETS[state.profile.tier]?.label || 'Start';
  const remEl = document.getElementById('kpiMonthlyRemaining');
  if (remEl) remEl.textContent = `${totalOps} ${totalOps === 1 ? 'operaz.' : 'operaz.'}`;
  const usedEl = document.getElementById('kpiMonthlyUsed');
  if (usedEl) usedEl.textContent = fmtEur(state.profile.monthlyUsed);
  const microEl = document.getElementById('kpiMonthlyMicro');
  if (microEl) microEl.textContent = String(totalMicro);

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
  const bonusMode = document.getElementById('calcBonusMode')?.value || 'normal';
  const refundVal = Number(document.getElementById('calcRefundVal')?.value || 0);

  if (hedgeMode === 'exchange') {
    return calcExchangeHedge(stake, backOdd, hedgeOdd, comm, bonusMode, refundVal);
  }
  return calcPuntaPunta(stake, backOdd, hedgeOdd, 5);
}

function renderCalculatorPreview() {
  const box = document.getElementById('calcOutput');
  const bonusMode = document.getElementById('calcBonusMode')?.value || 'normal';
  document.getElementById('calcRefundWrap')?.classList.toggle('hidden', hedgeMode !== 'exchange' || bonusMode !== 'refund');
  document.getElementById('calcLiqWrap')?.classList.toggle('hidden', hedgeMode !== 'exchange');

  const res = getCurrentCalcResult();
  const pool = getPoolStats();

  if (!res) {
    box.className = 'result-box warn';
    box.innerHTML = 'Inserisci importo e quote valide (> 1.01) per vedere il calcolo deterministico.';
    return;
  }

  const sameOpError = hedgeMode === 'punta_punta'
    && document.getElementById('calcOp1').value === document.getElementById('calcOp2').value;
  const overPool = res.liability > pool.free;

  // HC-92: Scudo Liquidità Exchange + Calcolo Automatico 2° Livello
  const liqAvail = hedgeMode === 'exchange' ? Number(document.getElementById('calcLiqAvail')?.value || 0) : 0;
  const lowLiq = hedgeMode === 'exchange' && liqAvail > 0 && res.layStake > liqAvail;
  document.getElementById('calcOdd2Wrap')?.classList.toggle('hidden', !lowLiq);
  const odd2 = Number(document.getElementById('calcOdd2')?.value || 0);
  const twoLvl = lowLiq && odd2 >= Number(document.getElementById('calcHedgeOdd').value)
    ? calcTwoLevelLay(res.layStake, Number(document.getElementById('calcHedgeOdd').value), liqAvail, odd2)
    : null;
  const snrLowOddWarn = hedgeMode === 'exchange' && bonusMode === 'snr' && Number(document.getElementById('calcBackOdd').value) < 3.5;

  box.className = `result-box ${sameOpError || overPool || (lowLiq && !twoLvl) ? 'err' : ''}`;

  const hedgeAmt = res.mode === 'exchange' ? res.layStake : res.hedgeStake;
  const hedgeLabel = res.mode === 'exchange'
    ? (bonusMode === 'snr' ? 'Importo Bancata Freebet SNR' : bonusMode === 'refund' ? 'Importo Bancata Rimborso' : 'Importo Bancata Exchange')
    : 'Puntata Opposta (2° Operatore, step 5 €)';

  const worstNetVal = typeof res.worstNet === 'number' ? res.worstNet : -res.estimatedCost;
  const netSummaryLine = worstNetVal >= 0
    ? `<div><strong>💰 Profitto Netto Garantito:</strong> <span style="color:#4ade80;font-weight:800;">+${fmtEur(worstNetVal)}</span> • Resa: <strong>${res.ratingPct}%</strong></div>`
    : `<div><strong>Scarto matematico copertura:</strong> ${fmtEur(res.estimatedCost)} • Rating: <strong>${res.ratingPct}%</strong></div>`;

  const liqAlertHtml = lowLiq
    ? (twoLvl
        ? `<div style="margin-top:8px; padding:8px 10px; border-radius:8px; background:rgba(251,191,36,0.12); border:1px solid rgba(251,191,36,0.5); color:#fde68a; font-size:12px;">
            📐 <strong>2° Livello Calcolato:</strong> abbina <strong>${fmtEur(twoLvl.take1)} @ ${twoLvl.odd1}</strong> + <strong>${fmtEur(twoLvl.take2)} @ ${twoLvl.odd2}</strong><br/>
            → Quota Media Ponderata: <strong>${twoLvl.weightedOdd}</strong> • Responsabilità Totale: <strong>${fmtEur(twoLvl.totalLiability)}</strong>
          </div>`
        : `<div style="margin-top:8px; padding:8px 10px; border-radius:8px; background:rgba(244,63,94,0.14); border:1px solid rgba(251,113,133,0.55); color:#fda4af; font-size:12px;">
            ⛔ <strong>LIQUIDITÀ INSUFFICIENTE!</strong> Devi bancare <strong>${fmtEur(res.layStake)}</strong>, ma in casella ce ne sono solo <strong>${fmtEur(liqAvail)}</strong> (mancano <strong>${fmtEur(round2(res.layStake - liqAvail))}</strong>).<br/>
            Non puntare ancora: inserisci la <strong>Quota 2° Livello</strong> qui sopra, aspetta 30 min prima del match, cambia partita oppure passa a <strong>Punta-Punta</strong>!
          </div>`)
    : '';

  box.innerHTML = `
    <div><strong>${hedgeLabel}:</strong> <span style="color:var(--sky);font-size:15px;">${fmtEur(hedgeAmt)}</span></div>
    <div><strong>Impegno sul Capitale Coperture:</strong> ${fmtEur(res.liability)} (Libero reale: ${fmtEur(pool.free)})</div>
    ${netSummaryLine}
    <div><strong>Esito netto stimato:</strong> Book vince ${fmtEur(res.netIfBookWins)} | Copertura vince ${fmtEur(res.netIfHedgeWins)}</div>
    ${snrLowOddWarn ? '<div style="color:#fbbf24;margin-top:6px;">💡 Consiglio Freebet SNR: sotto quota 3.50 estrai poco. Cerca una quota tra <strong>4.00 e 6.50</strong> per incassare il 70–80% pulito!</div>' : ''}
    ${liqAlertHtml}
    ${sameOpError ? '<div style="color:var(--coral);margin-top:6px;">⛔ Vietato usare lo stesso operatore ADM su entrambi i lati.</div>' : ''}
    ${overPool ? '<div style="color:var(--coral);margin-top:6px;">⛔ Impegno superiore al Capitale Coperture libero. Aggiorna il Capitale in alto o riduci la puntata.</div>' : ''}
  `;
}

function renderProfitDiaryBar() {
  const bar = document.getElementById('mbProfitSummaryBar');
  if (!bar) return;
  const ops = Array.isArray(state.operations) ? state.operations : [];
  const bonuses = Array.isArray(state.bonusCredits) ? state.bonusCredits : [];
  const openCnt = ops.filter((o) => o.status === 'open').length;
  const closedOps = ops.filter((o) => o.status === 'settled_hedge_win' || o.status === 'settled_book_win');
  const totalScarti = round2(closedOps.reduce((acc, o) => acc + Math.max(0, Number(o.estimatedCost || 0)), 0));
  const totalOpProfits = round2(closedOps.reduce((acc, o) => acc + Math.max(0, Number(o.guaranteedProfit || 0)), 0));
  const totalBonusEur = round2(bonuses.reduce((acc, b) => acc + Number(b.amount || 0), 0));
  const netRealProfit = round2(totalBonusEur + totalOpProfits - totalScarti);
  const netColor = netRealProfit >= 0 ? '#4ade80' : '#fb7185';
  const netSign = netRealProfit >= 0 ? '+' : '';

  const bonusTags = bonuses.slice(-4).reverse().map((b) => `
    <span class="tag" style="background:rgba(34,197,94,0.14); border:1px solid rgba(74,222,128,0.4); color:#86efac; display:inline-flex; align-items:center; gap:5px;">
      🎁 ${esc(b.book)} +${fmtEur(b.amount)}
      <button type="button" data-del-bonus="${b.id}" style="background:none;border:none;color:#fda4af;cursor:pointer;padding:0;font-size:11px;" title="Rimuovi">✕</button>
    </span>
  `).join('');

  bar.innerHTML = `
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(110px, 1fr)); gap:8px; padding:10px 12px; border-radius:11px; background:rgba(15,23,42,0.72); border:1px solid rgba(56,189,248,0.3);">
      <div>
        <div style="font-size:10.5px; color:#94a3b8;">PROFITTO NETTO REALE</div>
        <div style="font-size:18px; font-weight:900; color:${netColor};">${netSign}${fmtEur(netRealProfit)}</div>
      </div>
      <div>
        <div style="font-size:10.5px; color:#94a3b8;">BONUS INCASSATI</div>
        <div style="font-size:14px; font-weight:800; color:#86efac;">+${fmtEur(round2(totalBonusEur + totalOpProfits))}</div>
      </div>
      <div>
        <div style="font-size:10.5px; color:#94a3b8;">SCARTI QUALIF.</div>
        <div style="font-size:14px; font-weight:800; color:#fbbf24;">-${fmtEur(totalScarti)}</div>
      </div>
      <div>
        <div style="font-size:10.5px; color:#94a3b8;">OPERAZIONI</div>
        <div style="font-size:13.5px; font-weight:800; color:#e2e8f0;">${openCnt} aperte • ${closedOps.length} chiuse</div>
      </div>
    </div>
    ${bonusTags ? `<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:7px;">${bonusTags}</div>` : ''}
  `;
  bar.querySelectorAll('[data-del-bonus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bonusCredits = (state.bonusCredits || []).filter((x) => x.id !== btn.dataset.delBonus);
      saveState();
      renderOperationsList();
    });
  });
}

function renderOperationsList() {
  renderProfitDiaryBar();
  const list = document.getElementById('operationsList');
  if (!state.operations.length) {
    list.innerHTML = '<p class="muted">Nessuna operazione registrata. Usa la mini-scheda a sinistra per registrare la prima operazione.</p>';
    return;
  }
  list.innerHTML = state.operations.slice().reverse().map((op) => {
    const opObj = state.operators.find((x) => x.id === op.operatorId);
    const statusLabel = op.status === 'open'
      ? (op.autoTrackConfirmed ? '🟡 Aperta (auto-controllo attivo 🤖)' : '🟡 Aperta (chiusura manuale)')
      : op.status === 'settled_hedge_win'
        ? (op.autoSettled ? `🤖 Auto-chiusa (${esc(op.finalScore || 'FT')} • Copertura)` : '🟢 Chiusa (Vinta su Copertura)')
        : op.status === 'settled_book_win'
          ? (op.autoSettled ? `🤖 Auto-chiusa (${esc(op.finalScore || 'FT')} • Book)` : '🔵 Chiusa (Vinta su Book)')
          : '⚪ Annullata';
    return `
      <div class="item-card">
        <div class="item-head">
          <span>${esc(op.matchLabel)}</span>
          <span class="tag">${statusLabel}</span>
        </div>
        <div class="muted" style="margin-bottom:8px;">
          ${esc(opObj?.name || 'ADM')} • ${esc(op.league)} • Puntata ${fmtEur(op.stake)} @ ${op.backOdd} • Copertura ${op.hedgeMode === 'exchange' ? 'Exchange' : 'Punta-Punta'} ${fmtEur(op.hedgeStake)} (Impegno ${fmtEur(op.committedLiability)})${op.pickedOutcome ? ` • Esito: <strong>${esc(op.pickedOutcome)}</strong>` : ''}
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

function parseTeamsAndOutcome(matchLabel, explicitOutcome = 'auto') {
  const raw = String(matchLabel || '').trim();
  const mainPart = raw.split(/[•|]/)[0].trim();
  const teams = mainPart.split(/\s+(?:-|vs\.?|–|—)\s+/i).map((s) => s.trim()).filter(Boolean);
  const home = teams[0] || '';
  const away = teams[1] || '';
  let outcome = explicitOutcome && explicitOutcome !== 'auto' ? explicitOutcome : '';
  if (!outcome) {
    const tail = (raw.split(/[•|]/)[1] || raw).toUpperCase();
    if (/\bOVER\s*2[.,]5\b/.test(tail)) outcome = 'OVER25';
    else if (/\bUNDER\s*2[.,]5\b/.test(tail)) outcome = 'UNDER25';
    else if (/\bOVER\s*1[.,]5\b/.test(tail)) outcome = 'OVER15';
    else if (/\bNO\s*GOAL\b|\bNG\b/.test(tail)) outcome = 'NG';
    else if (/\bGOAL\b|\bGG\b/.test(tail)) outcome = 'GG';
    else if (/\b1X\b/.test(tail)) outcome = '1X';
    else if (/\bX2\b/.test(tail)) outcome = 'X2';
    else if (/\b12\b/.test(tail)) outcome = '12';
    else if (/(?:^|\s)1(?:\s|\(|$)/.test(tail)) outcome = '1';
    else if (/(?:^|\s)X(?:\s|\(|$)|PAREGGIO/.test(tail)) outcome = 'X';
    else if (/(?:^|\s)2(?:\s|\(|$)/.test(tail)) outcome = '2';
  }
  return { home, away, outcome };
}

function evaluateOutcomeWin(outcomeCode, hs, as) {
  const h = Number(hs);
  const a = Number(as);
  if (!Number.isFinite(h) || !Number.isFinite(a)) return null;
  const tot = h + a;
  switch (String(outcomeCode || '').toUpperCase()) {
    case '1': return h > a;
    case 'X': return h === a;
    case '2': return a > h;
    case '1X': return h >= a;
    case 'X2': return a >= h;
    case '12': return h !== a;
    case 'OVER25': return tot >= 3;
    case 'UNDER25': return tot <= 2;
    case 'OVER15': return tot >= 2;
    case 'GG': return h > 0 && a > 0;
    case 'NG': return h === 0 || a === 0;
    default: return null;
  }
}

function settleOperationById(opId, outcome, autoScore = '') {
  const op = state.operations.find((x) => x.id === opId);
  if (!op || op.status !== 'open') return false;
  const book = state.operators.find((x) => x.id === op.operatorId);
  const isSnr = op.bonusMode === 'snr';

  if (outcome === 'hedge_win') {
    op.status = 'settled_hedge_win';
    if (!isSnr && book) book.balance = round2(Math.max(0, book.balance - op.stake));
    if (isSnr) {
      state.profile.poolTotal = round2(state.profile.poolTotal + Math.max(0, Number(op.guaranteedProfit || 0)));
    } else {
      state.profile.poolTotal = round2(state.profile.poolTotal + op.stake - op.estimatedCost);
      state.profile.monthlyUsed = round2(state.profile.monthlyUsed + op.estimatedCost);
    }
  } else if (outcome === 'book_win') {
    op.status = 'settled_book_win';
    if (book) book.balance = round2(book.balance + op.stake * (op.backOdd - 1));
    state.profile.poolTotal = round2(Math.max(0, state.profile.poolTotal - op.committedLiability));
    if (!isSnr) state.profile.monthlyUsed = round2(state.profile.monthlyUsed + op.estimatedCost);
  } else {
    op.status = 'voided';
  }

  if (autoScore) {
    op.finalScore = autoScore;
    op.autoSettled = true;
  }
  op.settledAt = new Date().toISOString();
  return true;
}

function settleOperation(outcome) {
  if (!settleOperationById(pendingSettleOpId, outcome, '')) return;
  pendingSettleOpId = null;
  document.getElementById('settleModal').classList.add('hidden');
  saveState();
  renderAll();
}

let __mbAutoSettleRunning = false;
async function runAutoSettleOpenOperations(manual = false) {
  if (__mbAutoSettleRunning) return;
  const statusEl = document.getElementById('mbAutoSettleStatus');
  const openOps = (state.operations || []).filter((o) => o.status === 'open' && o.autoTrackConfirmed === true);
  if (!openOps.length) {
    if (manual && statusEl) statusEl.textContent = 'Nessuna giocata confermata con spunta "Ho piazzato la giocata" da controllare.';
    return;
  }
  const queries = openOps
    .map((op) => {
      const parsed = parseTeamsAndOutcome(op.matchLabel, op.pickedOutcome || 'auto');
      return { id: op.id, home: op.homeTeam || parsed.home, away: op.awayTeam || parsed.away, outcome: op.pickedOutcome || parsed.outcome };
    })
    .filter((q) => q.home && q.away && q.outcome);
  if (!queries.length) {
    if (manual && statusEl) statusEl.textContent = 'Inserisci "Squadra A - Squadra B" + Esito per attivare la chiusura automatica.';
    return;
  }

  const sess = getSupabaseSessionFromStorage();
  let inviteCode = '';
  try {
    const rawProf = JSON.parse(localStorage.getItem('ps_profile') || 'null');
    if (rawProf?.role === 'invite' && rawProf?.inviteCode) inviteCode = String(rawProf.inviteCode).trim();
  } catch {}
  if ((!sess?.token && !inviteCode) || !PRONOSMART_CONFIG?.SUPABASE_URL) return;

  __mbAutoSettleRunning = true;
  if (manual && statusEl) statusEl.textContent = '⏳ Controllo risultati ufficiali...';
  try {
    const headers = { 'Content-Type': 'application/json', apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY };
    if (sess?.token) headers.Authorization = `Bearer ${sess.token}`;
    const res = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/mb-ai-coach`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ mode: 'check_results', matches: queries, inviteCode: inviteCode || undefined }),
    });
    const data = await res.json().catch(() => ({}));
    const rows = Array.isArray(data?.results) ? data.results : [];
    let closedCount = 0;
    for (const r of rows) {
      if (!r?.completed) continue;
      const q = queries.find((x) => x.id === r.id);
      if (!q) continue;
      const bookWon = evaluateOutcomeWin(q.outcome, r.homeScore, r.awayScore);
      if (bookWon === null) continue;
      if (settleOperationById(r.id, bookWon ? 'book_win' : 'hedge_win', r.scoreLabel || `FT ${r.homeScore}-${r.awayScore}`)) {
        closedCount += 1;
      }
    }
    if (closedCount > 0) {
      saveState();
      renderAll();
      if (statusEl) statusEl.textContent = `✅ ${closedCount} ${closedCount === 1 ? 'partita chiusa' : 'partite chiuse'} automaticamente!`;
    } else if (manual && statusEl) {
      statusEl.textContent = `Nessuna delle ${queries.length} partite aperte risulta ancora conclusa.`;
    }
  } catch {
    if (manual && statusEl) statusEl.textContent = 'Controllo risultati temporaneamente non raggiungibile.';
  } finally {
    __mbAutoSettleRunning = false;
  }
}

// ==================== TAB 2: MULTIPLE SEQUENZIALI ====================
function getCurrentSeqPlan() {
  const stake = Number(document.getElementById('seqStake').value);
  const odds = [
    Number(document.getElementById('seqOdd1').value),
    Number(document.getElementById('seqOdd2').value),
    Number(document.getElementById('seqOdd3').value),
  ];
  const o4 = Number(document.getElementById('seqOdd4')?.value || 0);
  if (o4 > 1.05) odds.push(o4);
  const o5 = Number(document.getElementById('seqOdd5')?.value || 0);
  if (o5 > 1.05) odds.push(o5);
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
    const isTr = TREASURE_SLUGS.has(op.slug);
    const roleTag = isTr
      ? '<span class="book-role-badge treasure">🏆 Tesoro • Preserva</span>'
      : '<span class="book-role-badge cash">⚡ Fai Cassa</span>';
    const adviceTxt = getNextProfilingAdvice(op, h);
    const microBtnsHtml = PROFILING_MICRO_ACTIONS.map(
      (a) => `<button type="button" class="micro-act-btn" data-micro-op="${op.id}" data-micro-key="${a.key}" title="${esc(a.desc)}">${a.short}</button>`
    ).join('');
    return `
      <div class="item-card">
        <div class="item-head" style="gap:6px; flex-wrap:wrap;">
          <span>${esc(op.name)} ${roleTag}</span>
          <span class="tag" style="color:${h.color}; border-color:${h.color}55;">${h.badge}</span>
        </div>
        <div class="muted" style="margin-bottom:6px;">
          Saldo conto: <strong>${fmtEur(op.balance)}</strong> • Promo/Contorni: <strong>${h.promoCount}/${h.mugCount}</strong> • Micro-azioni: <strong>${h.microCount}</strong>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${lvlInfo.pct}%"></div></div>
        <div style="font-size:11px;color:var(--muted);margin-bottom:6px;">${esc(lvlInfo.label)} • ${esc(m.label)}</div>
        <div class="op-advice-box">${esc(adviceTxt)}</div>
        <div class="micro-act-row" title="Segna in 1 click la micro-azione completata per aggiornare l’algoritmo di profilazione">
          ${microBtnsHtml}
        </div>
        <label class="field" style="margin-bottom:8px;">
          <span style="font-size:10.5px;">Livello di Profilazione</span>
          <select data-op-level="${op.id}">
            ${Object.entries(PROFILING_LEVELS).map(([k, v]) => `<option value="${k}" ${Number(k) === h.level ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}
          </select>
        </label>
        <div style="font-size:11px;color:${isVipTier && VIP_BOOK_NOTES[op.slug] ? '#7dd3fc' : 'var(--muted)'};margin-bottom:8px;line-height:1.35;">${esc(noteText)}</div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="mini-btn" style="padding:5px 9px;font-size:11px;" data-edit-op-bal="${op.id}">✏️ Aggiorna Saldo</button>
          <button type="button" class="btn-secondary" style="padding:5px 9px;font-size:11px;" data-pause-op="${op.id}">
            ${op.isPaused ? '▶ Riattiva' : '⏸ Pausa'}
          </button>
          <button type="button" class="btn-secondary" style="padding:5px 9px;font-size:11px; border-color:rgba(251,113,133,0.45); color:#fda4af;" data-remove-op="${op.id}">🗑️ Rimuovi</button>
        </div>
      </div>
    `;
  }).join('');

  box.querySelectorAll('[data-micro-op]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const op = state.operators.find((x) => x.id === btn.dataset.microOp);
      if (!op) return;
      const act = PROFILING_MICRO_ACTIONS.find((a) => a.key === btn.dataset.microKey);
      if (!act) return;
      if (!Array.isArray(op.microLogs)) op.microLogs = [];
      op.microLogs.push({ key: act.key, label: act.short, at: new Date().toISOString() });
      saveState();
      renderAll();
      const fb = document.getElementById('opFeedback');
      if (fb) {
        fb.className = 'feedback-line';
        fb.textContent = `✓ Registrata su ${op.name}: ${act.desc}. Algoritmo salute aggiornato!`;
      }
    });
  });

  box.querySelectorAll('[data-op-level]').forEach((sel) => {
    sel.addEventListener('change', () => {
      const op = state.operators.find((x) => x.id === sel.dataset.opLevel);
      if (!op) return;
      op.level = Number(sel.value) || 1;
      saveState();
      renderAll();
    });
  });

  box.querySelectorAll('[data-edit-op-bal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const op = state.operators.find((x) => x.id === btn.dataset.editOpBal);
      if (!op) return;
      pendingEditOpBalId = op.id;
      const t = document.getElementById('editOpBalanceTitle');
      const inp = document.getElementById('editOpBalanceInput');
      if (t) t.textContent = `✏️ Aggiorna Saldo — ${op.name}`;
      if (inp) inp.value = String(op.balance ?? 0);
      document.getElementById('editOpBalanceModal')?.classList.remove('hidden');
      inp?.focus();
    });
  });

  box.querySelectorAll('[data-remove-op]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.removeOp;
      state.operators = state.operators.filter((x) => x.id !== id);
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
let guidePickedMatches = [];
let guideMatchOffset = 0;

function selectMatchesForGuide(minOdd, count, offset = 0) {
  const pool = Array.isArray(realMatchPool) ? realMatchPool : [];
  if (!pool.length) return [];
  const eligible = pool.filter((m) => Number(m.backOdd || 0) >= Math.max(1.20, minOdd));
  // Mantieni priorita' Top 5 Europei (prio 1 prima di prio 2), fascia d'oro 2.20-2.80 (centro 2.45 -> sposta su Betfair Exchange)
  const list = (eligible.length >= count ? eligible : pool).slice().sort((a, b) => {
    if (count > 1) return (a.prio - b.prio) || ((a.timestamp || 0) - (b.timestamp || 0));
    return (a.prio - b.prio) || (Math.abs(a.backOdd - 2.45) - Math.abs(b.backOdd - 2.45));
  });
  if (!list.length) return [];
  const rotated = list.slice(offset % list.length).concat(list.slice(0, offset % list.length));
  if (count <= 1) return [rotated[0]];
  const chosen = [];
  for (const cand of rotated) {
    if (!chosen.length) {
      chosen.push(cand);
    } else {
      const lastTs = chosen[chosen.length - 1].timestamp || 0;
      if (!lastTs || !cand.timestamp || Math.abs(cand.timestamp - lastTs) >= 7200) {
        chosen.push(cand);
      }
    }
    if (chosen.length === count) break;
  }
  if (chosen.length < count) {
    for (const cand of rotated) {
      if (!chosen.includes(cand)) chosen.push(cand);
      if (chosen.length === count) break;
    }
  }
  return chosen;
}

let pendingEditOpBalId = null;
let showArchivedPromos = false;

function getPromoUid(p) {
  return String(p?.id || `${p?.operatore || 'op'}_${p?.tipo_promo || 'p'}_${p?.created_at || ''}`);
}

// HC-36: Valutazione automatica scadenza & convenienza promo (nasconde scadute e micro-promo < 5 €)
function evaluatePromoStatus(p) {
  const dismissed = new Set(Array.isArray(state.dismissedPromoIds) ? state.dismissedPromoIds : []);
  const uid = getPromoUid(p);
  const isDismissed = dismissed.has(uid);
  const isWelcome = String(p?.tipo_promo || '').toLowerCase().includes('benvenuto');
  const maxDays = Number(p?.validita_giorni || (isWelcome ? 7 : 3));
  const createdMs = p?.created_at ? new Date(p.created_at).getTime() : Date.now();
  const ageDays = Number.isFinite(createdMs) ? Math.floor((Date.now() - createdMs) / 86400000) : 0;
  const daysLeft = maxDays - ageDays;
  const isExpired = daysLeft < 0;
  const amt = Number(p?.bonus_importo || p?.importo_min || 0);
  const isMicroLowValue = amt > 0 && amt < 5;
  const isActionable = !isDismissed && !isExpired && !isMicroLowValue;
  return { uid, isDismissed, isExpired, isMicroLowValue, isActionable, ageDays, daysLeft, maxDays, amt };
}

function dismissPromoByUid(uid) {
  if (!uid) return;
  if (!Array.isArray(state.dismissedPromoIds)) state.dismissedPromoIds = [];
  if (!state.dismissedPromoIds.includes(uid)) {
    state.dismissedPromoIds.push(uid);
    saveState();
    renderPromos();
  }
}

function renderEmailInboxSpotlight() {
  const box = document.getElementById('mbEmailInboxSpotlight');
  const badge = document.getElementById('sbPromosCountBadge');
  const allRaw = [...cloudPromos, ...(state.promos || [])];
  const actionable = allRaw.filter((p) => evaluatePromoStatus(p).isActionable);
  if (badge) {
    badge.textContent = String(actionable.length);
    badge.classList.toggle('hidden', actionable.length === 0);
  }
  if (!box) return;
  if (!actionable.length) {
    box.classList.add('hidden');
    return;
  }
  const seen = new Set();
  const top = [];
  for (const p of actionable) {
    const key = `${String(p.operatore || '').toLowerCase()}_${String(p.tipo_promo || '').toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    top.push(p);
    if (top.length >= 4) break;
  }
  box.classList.remove('hidden');
  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
      <div>
        <span class="hero-kicker">📬 PROMO ATTIVE &amp; CONVENIENTI (${actionable.length} VALIDE • SCADUTE E &lt;5 € FILTRATE)</span>
        <h2 class="card-title" style="font-size:18px; margin:2px 0 0;">Solo le promozioni ancora in tempo e che vale la pena fare</h2>
      </div>
      <button type="button" class="mini-btn" data-jump-tab="promos">Vedi tutte (${actionable.length}) →</button>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:10px;">
      ${top.map((p, i) => {
        const st = evaluatePromoStatus(p);
        const expBadge = st.daysLeft === 0 ? '🔥 Scade oggi' : `⏱️ ~${st.daysLeft}g rimasti`;
        return `
          <div class="item-card" style="margin:0; display:flex; flex-direction:column; gap:6px;">
            <div class="item-head" style="margin-bottom:0;">
              <span>${esc(p.operatore || 'Bookmaker ADM')}</span>
              <span class="tag" style="color:var(--green);">${st.amt > 0 ? `${st.amt} €` : esc(p.tipo_promo || 'Promo')}</span>
            </div>
            <div class="muted" style="margin:0; font-size:11.5px;">${esc(p.tipo_promo || 'Promozione')} • <strong style="color:${st.daysLeft <= 1 ? 'var(--amber)' : '#7dd3fc'};">${expBadge}</strong></div>
            <div style="display:flex; gap:6px; margin-top:auto;">
              <button type="button" class="btn-neon-green" style="flex:1; padding:7px 10px; font-size:12px;" data-spot-promo="${i}">🧭 Dimmi Cosa Fare →</button>
              <button type="button" class="btn-secondary" style="padding:7px 9px; font-size:12px;" title="Archivia / Nascondi" data-spot-dismiss="${esc(st.uid)}">🗑️</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
  box.querySelectorAll('[data-spot-promo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = top[Number(btn.dataset.spotPromo)];
      if (p) openPromoGuideModal(p);
    });
  });
  box.querySelectorAll('[data-spot-dismiss]').forEach((btn) => {
    btn.addEventListener('click', () => dismissPromoByUid(btn.dataset.spotDismiss));
  });
}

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
    ['seqOdd1', 'seqOdd2', 'seqOdd3', 'seqOdd4', 'seqOdd5'].forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (i < numEvents) {
        const picked = guidePickedMatches[i];
        el.value = picked ? Number(picked.backOdd).toFixed(2) : String(legOdd);
      } else {
        el.value = '';
      }
    });
    switchTab('seq');
    renderSeqPreview();
    return;
  }

  const targetStake = stepKind === 'qual' ? stakeQual : (stepKind === 'extra_fb' ? extraFb : bonusAmt);
  const picked0 = guidePickedMatches[0];
  const suggestedOdd = stepKind === 'extra_fb'
    ? Math.max(4.0, minOdd)
    : (picked0 ? Number(picked0.backOdd) : Math.max(2.0, minOdd));
  const calcOp1 = document.getElementById('calcOp1');
  const calcStake = document.getElementById('calcStake');
  const calcBackOdd = document.getElementById('calcBackOdd');
  const calcHedgeOdd = document.getElementById('calcHedgeOdd');
  const calcIsPromo = document.getElementById('calcIsPromo');
  if (calcOp1 && opVal) calcOp1.value = opVal;
  if (calcStake) calcStake.value = String(targetStake);
  if (calcBackOdd) calcBackOdd.value = suggestedOdd.toFixed(2);
  const pickedLay = (picked0 && picked0.isLiveExchange && stepKind !== 'extra_fb')
    ? Number(calcWeightedLayOdd(picked0.layLevels, targetStake) || picked0.layOdd || round2(suggestedOdd * 1.03))
    : round2(suggestedOdd * 1.03);
  if (calcHedgeOdd) calcHedgeOdd.value = pickedLay.toFixed(2);
  if (calcIsPromo) calcIsPromo.value = '1';
  if (picked0 && stepKind !== 'extra_fb') {
    const lgEl = document.getElementById('calcLeague');
    const mtEl = document.getElementById('calcMatch');
    if (lgEl) lgEl.value = picked0.league || 'Serie A';
    if (mtEl) mtEl.value = picked0.match || '';
  }
  switchTab('calc');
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
    ? `su <strong>1 partita singola</strong> (quota min. <strong>${minOdd.toFixed(2)}</strong>) coprendo su <strong>BetFlag Exchange</strong> (o Betfair) oppure in <strong>Punta-Punta</strong>`
    : `su una <strong>multipla da ${events} partite a orari diversi</strong> (quota min. <strong>${minOdd.toFixed(2)}</strong>) coprendo una gara alla volta nella tab <strong>Sequenziale</strong>`;

  const bonusAction = type === 'bonus_real'
    ? `Appena ricevi i <strong>${fmtEur(bonus)}</strong> di Bonus Real, giocali ${modeLabel} a quota bassa/media (es. 1.50–2.20): monetizzi circa il <strong>93%</strong> (${fmtEur(bonusNet)}).`
    : type === 'freebet'
    ? `Appena ricevi la Free Bet da <strong>${fmtEur(bonus)}</strong>, giocala a <strong>quota alta (3.50–5.00)</strong> e banca sull'Exchange in modalità SNR: monetizzi circa il <strong>72%</strong> (${fmtEur(bonusNet)}).`
    : `Se perdi la scommessa qualificante ricevi il rimborso di <strong>${fmtEur(bonus)}</strong>: rigiocalo seguendo il Calcolatore per monetizzare circa il <strong>70%</strong> (${fmtEur(bonusNet)}).`;

  guidePickedMatches = selectMatchesForGuide(minOdd, events, guideMatchOffset);
  const commPct = Number(state.profile.defaultExchangeCommission || 5);
  let readyMatchHtml = '';
  if (guidePickedMatches.length) {
    if (events === 1) {
      const pm = guidePickedMatches[0];
      const backO = Number(pm.backOdd || minOdd);
      const isLive = Boolean(pm.isLiveExchange && pm.layOdd > 1.01);
      const layO = isLive ? Number(calcWeightedLayOdd(pm.layLevels, stake) || pm.layOdd) : round2(backO * 1.03);
      const hedge = calcExchangeHedge(stake, backO, layO, commPct);
      const liveBadgeHtml = isLive
        ? (pm.isStale || exchangeOddsStale
          ? `<span class="tag" style="color:#fbbf24; border-color:rgba(251,191,36,0.5);">⚠️ Dato non aggiornato (&gt; 30 min)</span>`
          : `<span class="tag" style="color:#4ade80; border-color:rgba(74,222,128,0.5);">🟢 LIVE Exchange • Rating ${pm.ratingPct}%</span>`)
        : `<span class="tag" style="color:#94a3b8;">Quota Banca Stimata</span>`;
      const layMetaStr = isLive
        ? `<strong>quota Banca REALE @${layO.toFixed(2)}</strong> • Rating <strong>${pm.ratingPct}%</strong> • Responsabilità: <strong>${fmtEur(hedge?.liability || 0)}</strong>`
        : `quota stimata ~@${layO.toFixed(2)} • Responsabilità: <strong>${fmtEur(hedge?.liability || 0)}</strong>`;
      const liqDisplay = pm.liquidityEur != null
        ? `€ ${Math.round(Number(pm.liquidityEur))}`
        : `€ ${Math.ceil(Number(hedge?.layStake || stake) + 25)}`;
      const backTrendHtml = pm.backTrend === 'up'
        ? ` <span style="color:#4ade80; font-weight:800;" title="Quota Punta in salita da ${Number(pm.openBackOdd).toFixed(2)} (ottimo se hai già bancato)">↗️ ${Number(pm.openBackOdd).toFixed(2)}→${backO.toFixed(2)}</span>`
        : pm.backTrend === 'down'
          ? ` <span style="color:#fbbf24; font-weight:800;" title="Quota Punta in calo da ${Number(pm.openBackOdd).toFixed(2)}">↘️ ${Number(pm.openBackOdd).toFixed(2)}→${backO.toFixed(2)}</span>`
          : '';
      const layTrendHtml = pm.layTrend === 'down'
        ? ` <span style="color:#4ade80; font-weight:800;" title="Quota Banca in calo da ${Number(pm.openLayOdd).toFixed(2)} (risparmi sulla qualificante!)">↘️ ${Number(pm.openLayOdd).toFixed(2)}→${layO.toFixed(2)}</span>`
        : pm.layTrend === 'up'
          ? ` <span style="color:#fb7185; font-weight:800;" title="Quota Banca in salita da ${Number(pm.openLayOdd).toFixed(2)}">↗️ ${Number(pm.openLayOdd).toFixed(2)}→${layO.toFixed(2)}</span>`
          : '';
      readyMatchHtml = `
        <div style="margin:8px 0 10px; padding:10px 12px; border-radius:10px; background:rgba(34,197,94,0.12); border:1px solid rgba(74,222,128,0.45); font-size:12.5px; line-height:1.5;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <strong style="color:var(--green);">⚡ MOSSA PRONTA CALCOLATA IN AUTOMATICO:</strong>
              ${liveBadgeHtml}
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="mini-btn" id="btnGuideRefreshLive">↻ Aggiorna Quote Live</button>
              <button type="button" class="mini-btn" id="btnGuideSwapMatch">🔄 Cambia Partita</button>
              <button type="button" class="mini-btn" id="btnGuideToPuntaPunta" style="border-color:#fbbf24; color:#fef3c7;">⚖️ Poca Liquidità? Passa a Punta-Punta</button>
            </div>
          </div>
          <div>🏟️ <strong>Partita:</strong> ${esc(pm.match)} ${pm.timeHHMM ? `(${esc(pm.timeHHMM)})` : ''} — <em>${esc(pm.league)}</em></div>
          <div>1️⃣ <strong>Punta ${fmtEur(stake)}</strong> su <strong>${esc(opName)}</strong> a quota <strong>@${backO.toFixed(2)}</strong>${backTrendHtml}${pm.backBook ? ` <span class="muted" style="font-size:11px;">(rif. mercato: ${esc(pm.backBook)})</span>` : ''}</div>
          <div>2️⃣ <strong>Banca ${fmtEur(hedge?.layStake || stake)}</strong> su <strong>BetFlag Exchange</strong> (o Betfair • ${layMetaStr}${layTrendHtml})</div>
          <div class="muted" style="margin:5px 0 0; font-size:11.5px;">
            ⚠️ <strong>Controllo Liquidità (esempio visivo):</strong> prima di puntare sul bookmaker, verifica <strong>dentro la casella BANCA</strong> dell’Exchange che i soldi disponibili siano almeno <strong>${fmtEur(hedge?.layStake || stake)}</strong>:
            <div class="ex-visual-row">
              <div class="ex-visual-item">
                <span class="ex-visual-lbl">BetFlag (BANCA)</span>
                <div class="ex-box betflag"><span class="ex-odd">${layO.toFixed(2)}</span><span class="ex-liq">${liqDisplay}</span></div>
              </div>
              <div class="ex-visual-item">
                <span class="ex-visual-lbl">Betfair (BANCA)</span>
                <div class="ex-box betfair"><span class="ex-odd">${layO.toFixed(2)}</span><span class="ex-liq">${liqDisplay}</span></div>
              </div>
              <span style="font-size:11px; color:var(--muted); max-width:260px;">Se il numero in € dentro la casella è più basso, <strong>NON puntare</strong>: clicca <em>🔄 Cambia Partita</em> o <em>⚖️ Passa a Punta-Punta</em>.</span>
            </div>
          </div>
          <div class="muted" style="margin:3px 0 0; font-size:11.5px;">🎯 <strong>Logica “Sposta su Exchange”:</strong> quota in fascia 2.20–2.80 (~${Math.round((1 - 1 / backO) * 100)}% prob. che vinca sull’Exchange evitando prelievi dal bookmaker).</div>
        </div>
      `;
    } else {
      const oddsArr = guidePickedMatches.map((m) => Number(m.backOdd || minOdd));
      const seqPlan = calcSequentialPlan(stake, oddsArr, commPct);
      const leg1 = seqPlan?.steps?.[0];
      readyMatchHtml = `
        <div style="margin:8px 0 10px; padding:10px 12px; border-radius:10px; background:rgba(34,197,94,0.12); border:1px solid rgba(74,222,128,0.45); font-size:12.5px; line-height:1.5;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
            <strong style="color:var(--green);">⚡ MULTIPLA SFALSATA PRONTA IN AUTOMATICO:</strong>
            <button type="button" class="mini-btn" id="btnGuideSwapMatch">🔄 Cambia Partite</button>
          </div>
          ${guidePickedMatches.map((pm, idx) => `<div><strong>Partita ${idx + 1}</strong> ${pm.timeHHMM ? `(${esc(pm.timeHHMM)})` : ''}: ${esc(pm.match)} — <strong>@${Number(pm.backOdd).toFixed(2)}</strong></div>`).join('')}
          <div style="margin-top:5px;">1️⃣ <strong>Piazza questa multipla da ${fmtEur(stake)}</strong> su <strong>${esc(opName)}</strong></div>
          ${leg1 ? `<div>2️⃣ <strong>Banca SOLO la Partita 1: ${fmtEur(leg1.layStake)}</strong> su <strong>BetFlag Exchange</strong> (o Betfair • Responsabilità: <strong>${fmtEur(leg1.liability)}</strong>)</div>` : ''}
          <div class="muted" style="margin:4px 0 0; font-size:11.5px;">⚠️ Verifica sempre <strong>dentro la casella BANCA</strong> dell’Exchange che la disponibilità in € copra la bancata della Partita 1 prima di piazzare la multipla!</div>
        </div>
      `;
    }
  }

  stepsBox.innerHTML = `
    <div class="item-card" style="border-color:rgba(56,189,248,0.4);">
      <div class="item-head"><span>1️⃣ PASSO 1 — Scommessa Qualificante (${fmtEur(stake)})</span></div>
      <div class="muted" style="line-height:1.45; margin-bottom:6px;">
        Deposita/prepara <strong>${fmtEur(stake)}</strong> su <strong>${esc(opName)}</strong> (usa carta o bonifico; controlla sempre se serve cliccare "Aderisci" / "Scegli Bonus Scommesse").<br/>
        Punta <strong>${fmtEur(stake)}</strong> ${modeLabel}. Scarto stimato ~${fmtEur(qualCost)} per sbloccare il bonus.
      </div>
      ${readyMatchHtml}
      <button type="button" class="btn-primary" data-pg-jump="qual">
        ▶ ${events >= 2 ? 'Carica subito in Sequenziale (Passo 1)' : 'Carica subito nel Calcolatore (Passo 1)'}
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
  stepsBox.querySelector('#btnGuideRefreshLive')?.addEventListener('click', async (ev) => {
    const b = ev.currentTarget;
    if (b) { b.disabled = true; b.textContent = '⏳ Sync...'; }
    await loadPronoSmartTopMatches(true);
    guideMatchOffset = 0;
    renderPromoGuideSteps();
  });
  stepsBox.querySelector('#btnGuideSwapMatch')?.addEventListener('click', () => {
    guideMatchOffset += 1;
    renderPromoGuideSteps();
  });
  stepsBox.querySelector('#btnGuideToPuntaPunta')?.addEventListener('click', () => {
    jumpFromPromoGuide('qual');
    document.querySelector('#hedgeModeSwitch .seg-btn[data-mode="punta_punta"]')?.click();
    const fb = document.getElementById('calcFeedback');
    if (fb) {
      fb.className = 'feedback-line';
      fb.textContent = '⚖️ Modalità Punta-Punta attivata (0% commissioni, zero limiti di liquidità): scegli il 2° operatore ADM e inserisci la quota opposta!';
    }
  });
}

async function openPromoGuideModal(promo) {
  activeGuidePromo = promo;
  guideMatchOffset = 0;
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
  document.getElementById('pgMinOdd').value = String(promo.quota_min_singola || (isDaznWelcome ? 1.40 : 1.50));
  document.getElementById('pgEvents').value = String(Math.min(5, Math.max(1, Number(promo.num_eventi_min || (isDaznWelcome ? 5 : 1)))));
  document.getElementById('pgExtraFb').value = String(defaultExtraFb);

  await loadPronoSmartTopMatches();
  renderPromoGuideSteps();
  modal.classList.remove('hidden');
}

// ==================== TAB 4: PROMO & ALIAS EMAIL ====================
function renderPromos() {
  renderEmailInboxSpotlight();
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
  const combinedAll = [
    ...cloudPromos.map((p) => ({ ...p, _isCloud: true })),
    ...(state.promos || []).slice().reverse().map((p) => ({ ...p, _isCloud: false })),
  ];
  const activeOnly = combinedAll.filter((p) => evaluatePromoStatus(p).isActionable);
  const hiddenCount = combinedAll.length - activeOnly.length;
  const combined = showArchivedPromos ? combinedAll : activeOnly;

  const filterBarHtml = hiddenCount > 0
    ? `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px; padding:8px 10px; border-radius:9px; background:rgba(15,23,42,0.65); border:1px solid rgba(148,163,184,0.22); font-size:12px;">
        <span class="muted" style="margin:0;">🧹 Nascoste automaticamente <strong>${hiddenCount}</strong> promo scadute, archiviate o con valore &lt; 5 €</span>
        <button type="button" class="mini-btn" id="btnToggleArchivedPromos">${showArchivedPromos ? 'Nascondi scadute/archiviate' : `Mostra tutte (${combinedAll.length})`}</button>
      </div>`
    : '';

  if (!combined.length) {
    list.innerHTML = `${filterBarHtml}<p class="muted">Nessuna promozione attiva e conveniente al momento. Incolla il testo o uno screenshot T&amp;C qui a sinistra!</p>`;
    list.querySelector('#btnToggleArchivedPromos')?.addEventListener('click', () => { showArchivedPromos = !showArchivedPromos; renderPromos(); });
    return;
  }
  list.innerHTML = filterBarHtml + combined.map((p, idx) => {
    const st = evaluatePromoStatus(p);
    const warn = p.clausole_dubbie?.length > 0;
    const srcBadge = p._isCloud ? '📩 Email Auto' : '📋 Manuale';
    const statusTag = st.isExpired
      ? `<span class="tag" style="color:var(--coral);">⌛ Scaduta (${st.ageDays}g fa)</span>`
      : st.isMicroLowValue
        ? `<span class="tag" style="color:var(--amber);">⚠️ Valore basso (${st.amt} €)</span>`
        : `<span class="tag" style="color:var(--green);">⏱️ ~${st.daysLeft}g rimasti</span>`;
    return `
      <div class="item-card" style="${st.isActionable ? '' : 'opacity:0.65;'}">
        <div class="item-head" style="gap:6px; flex-wrap:wrap;">
          <span>${esc(p.operatore)} • ${esc(p.tipo_promo)}</span>
          <span style="display:inline-flex; gap:6px; flex-wrap:wrap;">
            <span class="tag" style="color:#7dd3fc; border-color:rgba(56,189,248,0.45);">${srcBadge}</span>
            ${statusTag}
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
        <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-primary" style="padding:6px 12px; font-size:12px;" data-guide-promo="${idx}">🧭 Guidami Passo-Passo →</button>
          <button type="button" class="btn-secondary" style="padding:6px 10px; font-size:12px;" data-dismiss-promo="${esc(st.uid)}">🗑️ Archivia / Nascondi</button>
        </div>
      </div>
    `;
  }).join('');

  list.querySelector('#btnToggleArchivedPromos')?.addEventListener('click', () => {
    showArchivedPromos = !showArchivedPromos;
    renderPromos();
  });
  list.querySelectorAll('[data-dismiss-promo]').forEach((btn) => {
    btn.addEventListener('click', () => dismissPromoByUid(btn.dataset.dismissPromo));
  });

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
  renderStartHub();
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
  // Tabs + Sidebar toggle + Back to PronoSmart
  updateSidebarUserIdentity();
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.getElementById('btnBackToPronoSmart')?.addEventListener('click', goBackToPronoSmart);
  document.getElementById('btnTopBackPronoSmart')?.addEventListener('click', goBackToPronoSmart);
  document.getElementById('btnToggleSidebar')?.addEventListener('click', () => {
    if (window.innerWidth <= 980) {
      const sb = document.getElementById('mbSidebar');
      const bd = document.getElementById('mbSidebarBackdrop');
      const open = sb?.classList.toggle('mobile-open');
      bd?.classList.toggle('hidden', !open);
    } else {
      document.getElementById('app')?.classList.toggle('sidebar-collapsed');
    }
  });
  document.getElementById('btnCloseMobileSidebar')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('mbSidebarBackdrop')?.addEventListener('click', closeMobileSidebar);

  // Theme Switcher (Dark + Ardesia / Salvia / Pietra)
  applyMbTheme(localStorage.getItem(THEME_STORAGE_KEY) || 'dark');
  document.querySelectorAll('#mbThemeSwitcher .theme-pill').forEach((pill) => {
    pill.addEventListener('click', () => applyMbTheme(pill.dataset.theme));
  });

  // Storia del Matched Betting (collapse/expand con memoria locale)
  const histBody = document.getElementById('mbHistoryBody');
  const histBtn = document.getElementById('btnToggleHistoryCard');
  if (histBody && histBtn) {
    const applyHistCollapsed = (collapsed) => {
      histBody.classList.toggle('hidden', collapsed);
      histBtn.textContent = collapsed ? '▾ Leggi la storia' : '▴ Riduci';
    };
    applyHistCollapsed(localStorage.getItem('mb_history_collapsed') === '1');
    histBtn.addEventListener('click', () => {
      const next = !histBody.classList.contains('hidden');
      localStorage.setItem('mb_history_collapsed', next ? '1' : '0');
      applyHistCollapsed(next);
    });
  }

  // Calcolatore Onesto dei 41 Bookmaker ADM
  document.getElementById('sim41BudgetInput')?.addEventListener('input', (e) => {
    const v = Math.max(30, Number(e.target.value || 250));
    state.profile.sim41Budget = v;
    saveState();
    renderSim41Calculator();
  });
  document.querySelectorAll('#sim41Presets .preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.profile.sim41Budget = Number(chip.dataset.simBudget || 250);
      saveState();
      renderSim41Calculator();
    });
  });
  document.getElementById('sim41NoBooksChk')?.addEventListener('change', (e) => {
    if (e.target.checked) {
      state.profile.sim41Excluded = [];
      saveState();
      renderSim41Calculator();
    } else {
      document.getElementById('sim41BookListWrap')?.classList.remove('hidden');
    }
  });
  document.getElementById('btnToggle41Expand')?.addEventListener('click', () => {
    sim41ShowAll = !sim41ShowAll;
    renderSim41Calculator();
  });
  document.querySelectorAll('#sim41GroupFilters [data-sim-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sim41GroupFilter = btn.dataset.simGroup || 'all';
      renderSim41Calculator();
    });
  });
  document.getElementById('sim41SearchInput')?.addEventListener('input', renderSim41Calculator);
  document.getElementById('sim41BooksGrid')?.addEventListener('click', (e) => {
    const chip = e.target.closest?.('[data-sim-book]');
    if (!chip) return;
    const slug = chip.dataset.simBook;
    const set = new Set(Array.isArray(state.profile.sim41Excluded) ? state.profile.sim41Excluded : []);
    if (set.has(slug)) set.delete(slug);
    else set.add(slug);
    state.profile.sim41Excluded = Array.from(set);
    saveState();
    renderSim41Calculator();
  });
  document.getElementById('btnApplySim41ToPlan')?.addEventListener('click', () => {
    const b = Math.max(30, Number(state.profile.sim41Budget || 250));
    state.profile.poolTotal = round2(b);
    const excl = Array.isArray(state.profile.sim41Excluded) ? state.profile.sim41Excluded : [];
    let added = 0;
    for (const slug of excl) {
      if (!state.operators.some((o) => o.slug === slug)) {
        state.operators.push({
          id: `op_${slug}_${Date.now()}_${added}`,
          slug,
          name: OPERATOR_NAMES[slug] || slug,
          balance: 0,
          monthlyCap: 15,
          monthlyUsed: 0,
          warmupStartedAt: new Date(Date.now() - 15 * 86400000).toISOString(),
          warmupTargetDays: 14,
          isPaused: false,
        });
        added += 1;
      }
    }
    saveState();
    renderAll();
    const fb = document.getElementById('sim41Feedback');
    if (fb) {
      fb.className = 'feedback-line';
      fb.textContent = `✓ Cassa impostata a ${fmtEur(b)}${added ? ` e ${added} conti già aperti importati nel Tab 3 (Conti ADM)` : ''}!`;
    }
  });

  // Funnel 3 Bonus Gratuiti (0/3 -> 3/3)
  document.querySelectorAll('#starter3Grid input[data-starter]').forEach((chk) => {
    chk.addEventListener('change', () => {
      if (!state.profile.starter3 || typeof state.profile.starter3 !== 'object') {
        state.profile.starter3 = { b1: false, b2: false, b3: false };
      }
      state.profile.starter3[chk.dataset.starter] = chk.checked;
      saveState();
      renderStartHub();
    });
  });

  // Level Cards (Tab 0: Inizia Qui) -> attiva livello, scorre subito sul GPS Operativo illuminandolo e fa parlare il Mini-Coach!
  document.querySelectorAll('#mbLevelGrid .level-card').forEach((card) => {
    card.addEventListener('click', () => {
      const lv = card.dataset.level;
      if (!LEVEL_GUIDES[lv]) return;
      const tierKey = LEVEL_GUIDES[lv].tier;
      state.profile.experienceLevel = lv;
      state.profile.tier = tierKey;
      if (!Number(state.profile.poolTotal)) {
        state.profile.poolTotal = TIER_PRESETS[tierKey].pool;
      }
      state.profile.monthlyBudget = TIER_PRESETS[tierKey].monthlyBudget;
      saveState();
      renderAll();
      // Scorre dolcemente sul riquadro GPS Operativo subito sotto e lo illumina al neon!
      setTimeout(() => {
        const nextBox = document.getElementById('mbLevelNextSteps');
        if (nextBox) {
          glideSlowlyToElement(nextBox, 900);
          nextBox.classList.remove('coach-gps-spotlight');
          void nextBox.offsetWidth;
          nextBox.classList.add('coach-gps-spotlight');
          setTimeout(() => nextBox.classList.remove('coach-gps-spotlight'), 4200);
        }
        if (coachGpsActive || coachVoiceEnabled) {
          const msg = lv === 'neofita'
            ? 'Perfetto, hai attivato il percorso Principiante! Ecco qui sotto i tuoi 3 passi pronti: spunta prima la Checklist Giorno 0 (SPID, Gmail, carta e BetFlag Exchange) e poi parti dal primo Bonus Gratuito senza rischio!'
            : `Perfetto! Hai attivato il percorso ${LEVEL_GUIDES[lv].title}. Ecco qui sotto i tuoi prossimi passi operativi!`;
          showFloatingCoachPip(msg, true);
        }
      }, 150);
    });
  });

  // Checklist Giorno 0
  document.querySelectorAll('#day0Checklist input[data-day0]').forEach((chk) => {
    chk.addEventListener('change', () => {
      if (!state.profile.day0 || typeof state.profile.day0 !== 'object') {
        state.profile.day0 = { spid: false, card: false, gmail: false, exchange: false };
      }
      state.profile.day0[chk.dataset.day0] = chk.checked;
      saveState();
      renderStartHub();
    });
  });

  // Glossary Modal + Global Delegated Clicks (.gloss-term & [data-jump-tab])
  document.getElementById('btnOpenGlossary')?.addEventListener('click', () => openGlossary(''));
  document.getElementById('btnHeroGlossary')?.addEventListener('click', () => openGlossary(''));
  document.getElementById('btnCloseGlossary')?.addEventListener('click', () => {
    document.getElementById('glossaryModal')?.classList.add('hidden');
  });
  document.getElementById('glossaryModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'glossaryModal') e.target.classList.add('hidden');
  });
  document.getElementById('glossarySearchInput')?.addEventListener('input', (e) => {
    renderGlossaryModal(e.target.value, '');
  });
  document.addEventListener('click', (e) => {
    const glossBtn = e.target.closest?.('.gloss-term');
    if (glossBtn) {
      e.preventDefault();
      e.stopPropagation();
      openGlossary(glossBtn.dataset.gloss || '');
      return;
    }
    const starterBtn = e.target.closest?.('[data-starter-setup]');
    if (starterBtn) {
      e.preventDefault();
      const slug = starterBtn.dataset.starterSetup;
      const stake = Number(starterBtn.dataset.starterStake || 10);
      if (slug && !state.operators.some((o) => o.slug === slug)) {
        state.operators.push({
          id: `op_${slug}_${Date.now()}`,
          slug,
          name: OPERATOR_NAMES[slug] || slug,
          balance: stake,
          monthlyCap: 10,
          monthlyUsed: 0,
          warmupStartedAt: new Date().toISOString(),
          warmupTargetDays: 14,
          isPaused: false,
        });
        saveState();
        renderAll();
      }
      const opObj = state.operators.find((o) => o.slug === slug);
      const sel = document.getElementById('calcOp1');
      if (sel && opObj) sel.value = opObj.id;
      const stInp = document.getElementById('calcStake');
      if (stInp) stInp.value = String(stake);
      const promoSel = document.getElementById('calcIsPromo');
      if (promoSel) promoSel.value = '1';
      renderCalculatorPreview();
      switchTab('calc');
      const fb = document.getElementById('calcFeedback');
      if (fb) {
        fb.className = 'feedback-line';
        fb.textContent = `✓ Calcolatore pronto per ${OPERATOR_NAMES[slug] || slug} (Qualificante da ${stake} €). Verifica la quota reale e copri su BetFlag/Betfair Exchange!`;
      }
      return;
    }
    const jumpBtn = e.target.closest?.('[data-jump-tab]');
    if (jumpBtn) {
      e.preventDefault();
      switchTab(jumpBtn.dataset.jumpTab);
    }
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

  // Edit Pool (Modal dark neon — zero prompt() nativo)
  document.getElementById('btnEditPool').addEventListener('click', () => {
    const inp = document.getElementById('editPoolInput');
    if (inp) inp.value = String(state.profile.poolTotal || 0);
    document.getElementById('editPoolModal')?.classList.remove('hidden');
    inp?.focus();
  });
  document.getElementById('btnCancelPoolModal')?.addEventListener('click', () => {
    document.getElementById('editPoolModal')?.classList.add('hidden');
  });
  document.getElementById('btnSavePoolModal')?.addEventListener('click', () => {
    const raw = document.getElementById('editPoolInput')?.value || '0';
    const num = Number(String(raw).replace(',', '.'));
    if (Number.isFinite(num) && num >= 0) {
      state.profile.poolTotal = round2(num);
      saveState();
      renderAll();
    }
    document.getElementById('editPoolModal')?.classList.add('hidden');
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

  ['calcOp1', 'calcOp2', 'calcComm', 'calcStake', 'calcBackOdd', 'calcHedgeOdd', 'calcBonusMode', 'calcRefundVal', 'calcLiqAvail', 'calcOdd2'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', renderCalculatorPreview);
    el.addEventListener('change', renderCalculatorPreview);
  });

  // HC-92: Registra Bonus Incassato nel Diario Profitto Reale
  document.getElementById('btnAddRealBonus')?.addEventListener('click', () => {
    const bookInp = document.getElementById('mbBonusBookInput');
    const eurInp = document.getElementById('mbBonusEurInput');
    const amt = round2(Number(eurInp?.value || 0));
    if (!(amt > 0)) return;
    const book = String(bookInp?.value || 'Bonus ADM').trim().slice(0, 40) || 'Bonus ADM';
    if (!Array.isArray(state.bonusCredits)) state.bonusCredits = [];
    state.bonusCredits.push({ id: `bn_${Date.now()}`, book, amount: amt, createdAt: new Date().toISOString() });
    if (bookInp) bookInp.value = '';
    if (eurInp) eurInp.value = '';
    saveState();
    renderOperationsList();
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
    if (res.liability > pool.free) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Operazione bloccata: supera il Capitale Coperture libero. Aggiorna il Capitale in alto se hai aggiunto fondi.';
      return;
    }

    const op1 = ensureOperatorBySelectValue(op1Raw);
    const op2 = hedgeMode === 'punta_punta' ? ensureOperatorBySelectValue(op2Raw) : null;

    const confirmChk = document.getElementById('calcConfirmPlayedChk');
    const isConfirmedPlayed = Boolean(confirmChk?.checked);
    const matchText = document.getElementById('calcMatch').value.trim();
    const parsedMO = parseTeamsAndOutcome(matchText, document.getElementById('calcOutcome')?.value || 'auto');

    if (!isConfirmedPlayed) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Spunta prima la casella verde "Confermo di aver piazzato davvero Punta + Copertura" qui sopra (così sappiamo che la giocata è reale e possiamo controllarla in automatico).';
      document.getElementById('calcConfirmDoneBox')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!parsedMO.home || !parsedMO.away) {
      fb.className = 'feedback-line err';
      fb.textContent = 'Scrivi l\'Incontro nel campo sopra (es. "Inter - Milan • 1") così a fine partita possiamo controllarne il risultato in automatico!';
      document.getElementById('calcMatch')?.focus();
      return;
    }

    state.operations.push({
      id: `op_${Date.now()}`,
      operatorId: op1,
      hedgeOperatorId: hedgeMode === 'punta_punta' ? op2 : null,
      sport: document.getElementById('calcSport').value,
      league: document.getElementById('calcLeague').value.trim() || 'Serie A',
      matchLabel: matchText || 'Incontro senza titolo',
      homeTeam: parsedMO.home,
      awayTeam: parsedMO.away,
      pickedOutcome: parsedMO.outcome || '',
      autoTrackConfirmed: true,
      hedgeMode,
      stake: res.backStake,
      backOdd: Number(document.getElementById('calcBackOdd').value),
      hedgeOdd: Number(document.getElementById('calcHedgeOdd').value),
      hedgeStake: res.mode === 'exchange' ? res.layStake : res.hedgeStake,
      committedLiability: res.liability,
      estimatedCost: res.estimatedCost,
      guaranteedProfit: typeof res.worstNet === 'number' && res.worstNet > 0 ? res.worstNet : 0,
      bonusMode: document.getElementById('calcBonusMode')?.value || 'normal',
      isPromo: document.getElementById('calcIsPromo').value === '1',
      status: 'open',
      createdAt: new Date().toISOString(),
    });
    if (confirmChk) confirmChk.checked = false;
    saveState();
    fb.textContent = `Operazione confermata! A fine partita (${parsedMO.home} - ${parsedMO.away}) controlleremo il risultato e chiuderemo i conteggi in automatico 🤖.`;
    renderAll();
  });

  // HC-93: Bottone manuale Auto-Chiusura Risultati Finiti
  document.getElementById('btnAutoCheckResults')?.addEventListener('click', () => runAutoSettleOpenOperations(true));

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

  // Edit Single ADM Operator Balance Modal
  document.getElementById('btnCancelOpBalModal')?.addEventListener('click', () => {
    pendingEditOpBalId = null;
    document.getElementById('editOpBalanceModal')?.classList.add('hidden');
  });
  document.getElementById('btnSaveOpBalModal')?.addEventListener('click', () => {
    const op = state.operators.find((x) => x.id === pendingEditOpBalId);
    const raw = document.getElementById('editOpBalanceInput')?.value || '0';
    const num = Number(String(raw).replace(',', '.'));
    if (op && Number.isFinite(num) && num >= 0) {
      op.balance = round2(num);
      saveState();
      renderAll();
    }
    pendingEditOpBalId = null;
    document.getElementById('editOpBalanceModal')?.classList.add('hidden');
  });

  // Sequential preview & start
  ['seqStake', 'seqOdd1', 'seqOdd2', 'seqOdd3', 'seqOdd4', 'seqOdd5'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', renderSeqPreview);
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
    const balance = Math.max(0, Number(document.getElementById('newOpBalance')?.value || 0));
    const cap = 50;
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
  document.getElementById('btnRefreshLiveOdds')?.addEventListener('click', async (ev) => {
    const btn = ev.currentTarget;
    const hint = document.getElementById('pickRealMatchHint');
    if (btn) { btn.disabled = true; btn.textContent = '⏳ Sync Live...'; }
    if (hint) hint.textContent = 'Sincronizzazione quote reali dai provider B2B...';
    realMatchPool = null;
    realMatchCursor = 0;
    const pool = await loadPronoSmartTopMatches(true);
    if (btn) { btn.disabled = false; btn.textContent = '↻ Aggiorna Quote Live'; }
    if (pool.length) {
      await pickNextRealTopMatch();
    } else if (hint) {
      hint.textContent = 'Nessuna partita live disponibile al momento (verifica login o riprova tra poco).';
    }
  });
  document.getElementById('btnPickSeqMatches')?.addEventListener('click', pickStaggeredSeqMatches);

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

  // Reset Totale (Topbar + Tab 5) -> Modal di conferma pulita, azzera locale + Supabase Cloud
  const openResetModal = () => document.getElementById('resetAllModal')?.classList.remove('hidden');
  document.getElementById('btnResetAllTop')?.addEventListener('click', openResetModal);
  document.getElementById('btnResetDemo')?.addEventListener('click', openResetModal);
  document.getElementById('btnCancelResetAll')?.addEventListener('click', () => {
    document.getElementById('resetAllModal')?.classList.add('hidden');
  });
  document.getElementById('btnConfirmResetAll')?.addEventListener('click', async () => {
    document.getElementById('resetAllModal')?.classList.add('hidden');
    state = emptyZeroState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (getSupabaseSessionFromStorage()) {
      await pushStateToCloud();
    }
    renderAll();
  });
}

// ==================== COACH AI PERSONALE (MULTI-PROVIDER: GEMINI / DEEPSEEK / OPENAI — HC-37) ====================
let mbCoachHistory = [];

function getCoachShortName(personaId) {
  const p = (typeof COACH_PERSONAS !== 'undefined' && COACH_PERSONAS[personaId]) ? COACH_PERSONAS[personaId] : null;
  if (!p?.name) return 'Elena';
  return String(p.name).replace(/^Coach\s+/i, '').trim() || 'Elena';
}

function upsertClientPromoStage({ operatore, stage, bonus_type = '', bonus_amount = null, note = '' } = {}) {
  const opClean = String(operatore || '').trim();
  if (!opClean) return null;
  if (!Array.isArray(state.promoTracker)) state.promoTracker = [];
  const key = opClean.toLowerCase();
  const nowIso = new Date().toISOString().slice(0, 10);
  const existingIdx = state.promoTracker.findIndex((x) => String(x.operatore || '').toLowerCase() === key && x.stage !== 'completata');
  const prev = existingIdx >= 0 ? state.promoTracker[existingIdx] : {};
  const entry = {
    operatore: opClean,
    stage: String(stage || 'analizzata'),
    bonus_type: String(bonus_type || prev.bonus_type || 'Bonus Sport').trim(),
    bonus_amount: Number.isFinite(Number(bonus_amount)) && Number(bonus_amount) > 0 ? Number(bonus_amount) : (prev.bonus_amount ?? null),
    note: String(note || prev.note || '').trim().slice(0, 160),
    updatedAt: nowIso,
  };
  if (existingIdx >= 0) state.promoTracker[existingIdx] = entry;
  else state.promoTracker.unshift(entry);
  state.promoTracker = state.promoTracker.slice(0, 20);
  saveState(state);
  return entry;
}

function getCoachExchangeLiveSummary(limit = 18) {
  const pool = Array.isArray(exchangeOddsPool) ? exchangeOddsPool : [];
  if (!pool.length) return [];
  const valid = pool
    .filter((x) => Number(x.backOdd) > 1.2 && Number(x.layOdd) > 1.2)
    .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
  const picked = [];
  const seen = new Set();
  const addItems = (arr, maxN) => {
    let added = 0;
    for (const x of arr) {
      if (added >= maxN || picked.length >= limit) break;
      const key = `${x.match || ''}|${x.selection || x.outcome || ''}`;
      if (seen.has(key)) continue;
      seen.add(key);
      picked.push(x);
      added += 1;
    }
  };
  const isBsk = (x) => /nba|euroleg|basket/i.test(`${x.sport || ''} ${x.competition || x.league || ''}`);
  const isTen = (x) => /tennis|atp|wta/i.test(`${x.sport || ''} ${x.competition || x.league || ''}`);
  // Garantisce a Elena mix bilanciato: Calcio + NBA/Basket + Tennis + Quote Alte (>= 3.00 per Freebet/Bet365)
  addItems(valid.filter(isBsk), 5);
  addItems(valid.filter(isTen), 4);
  addItems(valid.filter((x) => Number(x.backOdd) >= 3.0), 4);
  addItems(valid.filter((x) => !isBsk(x) && !isTen(x)), 6);
  addItems(valid, limit);
  return picked.map((x) => ({
    sport: isBsk(x) ? 'Basket' : isTen(x) ? 'Tennis' : 'Calcio',
    match: x.match || `${x.home || ''} - ${x.away || ''}`.trim(),
    lega: x.competition || x.league || '',
    esito: x.selection || x.outcome || '1X2',
    punta: Number(x.backOdd || 0),
    banca: Number(x.layOdd || 0),
    rating_pct: Number(x.rating || 0),
    liquidita_eur: Number(x.liquidity || x.layLiquidity || 0),
  }));
}

function buildCoachUserContext() {
  const pool = getPoolStats();
  const taggedAll = [
    ...(Array.isArray(cloudPromos) ? cloudPromos : []).map((p) => ({ ...p, _isCloud: true })),
    ...(Array.isArray(state.promos) ? state.promos : []).map((p) => ({ ...p, _isCloud: false })),
  ];
  const activePromos = taggedAll
    .filter((p) => evaluatePromoStatus(p).isActionable)
    .slice(0, 12)
    .map((p) => {
      const st = evaluatePromoStatus(p);
      return {
        operatore: p.operatore || p.operator || 'ADM',
        tipo: p.tipo_promo || p.type || 'Promo',
        origine: p._isCloud ? 'Email ricevuta in automatico (inoltro email)' : 'Inserita manualmente o incollata dall utente',
        importo_bonus_eur: st.amt || p.bonus_importo || null,
        deposito_min_eur: p.importo_min ?? null,
        data_ricezione: p.created_at ? String(p.created_at).slice(0, 10) : null,
        giorni_rimasti: st.daysLeft,
      };
    });
  const activeP = (typeof COACH_PERSONAS !== 'undefined' && COACH_PERSONAS[activeCoachPersona]) ? COACH_PERSONAS[activeCoachPersona] : { id: 'elena', name: 'Coach Elena', voicePref: 'female' };
  return {
    coach_attivo: {
      id: activeP.id,
      nome: activeP.name,
      genere: activeP.voicePref === 'male' ? 'maschile' : 'femminile',
    },
    livello: state.profile.experienceLevel || 'neofita',
    capitale_coperture_libero_eur: pool.free,
    capitale_coperture_totale_eur: pool.total,
    conti_adm: (state.operators || []).map((o) => ({
      nome: o.name,
      ruolo: TREASURE_SLUGS.has(o.slug) ? 'Tesoro' : 'Fai Cassa',
      saldo_eur: o.balance,
      livello_profilazione: o.level || 1,
      micro_azioni_fatte: Array.isArray(o.microLogs) ? o.microLogs.length : 0,
      in_pausa: Boolean(o.isPaused),
    })),
    riepilogo_promo: {
      totale_email_auto: Array.isArray(cloudPromos) ? cloudPromos.length : 0,
      totale_manuali: Array.isArray(state.promos) ? state.promos.length : 0,
      attive_convenienti: activePromos.length,
    },
    promo_attive_convenienti: activePromos,
    scheda_promo_cliente: Array.isArray(state.promoTracker) ? state.promoTracker.slice(0, 12) : [],
    quote_exchange_live: getCoachExchangeLiveSummary(18),
    memoria_coach: Array.isArray(state.coachMemory) ? state.coachMemory.slice(-12) : [],
  };
}

function appendCoachBubble(role, text, meta = '') {
  const box = document.getElementById('mbCoachMessages');
  if (!box) return null;
  const isUser = role === 'user';
  const div = document.createElement('div');
  div.className = 'item-card';
  div.style.margin = '0';
  div.style.alignSelf = isUser ? 'flex-end' : 'flex-start';
  div.style.maxWidth = '88%';
  div.style.borderColor = isUser ? 'rgba(56,189,248,0.5)' : 'rgba(74,222,128,0.45)';
  div.style.background = isUser ? 'rgba(56,189,248,0.12)' : 'rgba(34,197,94,0.09)';

  // Estrae eventuali comandi di navigazione attiva ([[OPEN_TAB:...]], [[AUTO_OPEN:...]], [[SCROLL_TO:...]]) e memoria personale ([[SAVE_MEM:...]])
  const actionButtons = [];
  let autoOpenTab = '';
  let scrollToTarget = '';
  let displayText = String(text || '');
  if (!isUser) {
    displayText = displayText.replace(/\[\[PROMO_STAGE:(\{[\s\S]*?\})\]\]/gi, (_, rawJson) => {
      try {
        const obj = JSON.parse(rawJson);
        if (obj?.operatore && obj?.stage) upsertClientPromoStage(obj);
      } catch {}
      return '';
    });
    displayText = displayText.replace(/\[\[SAVE_MEM:([^\]]+)\]\]/gi, (_, note) => {
      const cleanNote = String(note || '').trim().slice(0, 140);
      if (cleanNote) {
        if (!Array.isArray(state.coachMemory)) state.coachMemory = [];
        const day = new Date().toISOString().slice(5, 10);
        const entry = `[${day}] ${cleanNote}`;
        if (!state.coachMemory.includes(entry)) {
          state.coachMemory.push(entry);
          state.coachMemory = state.coachMemory.slice(-12);
          saveState(state);
          updateCoachMemoryBadge();
        }
      }
      return '';
    });
    displayText = displayText.replace(/\[\[SCROLL_TO:([a-z0-9_-]+)\]\]/gi, (_, tgt) => {
      scrollToTarget = String(tgt).trim();
      return '';
    });
    displayText = displayText.replace(/\[\[OPEN_TAB:([a-z0-9_-]+)\|([^\]]+)\]\]/gi, (_, tabId, lbl) => {
      actionButtons.push({ tabId: String(tabId).trim(), label: String(lbl).trim() });
      return '';
    });
    displayText = displayText.replace(/\[\[AUTO_OPEN:([a-z0-9_-]+)\]\]/gi, (_, tabId) => {
      autoOpenTab = String(tabId).trim();
      return '';
    });
    displayText = displayText.trim();
  }

  const p = (typeof COACH_PERSONAS !== 'undefined' && COACH_PERSONAS[activeCoachPersona]) ? COACH_PERSONAS[activeCoachPersona] : { icon: '🤖', name: 'Coach AI' };
  const safeHtml = esc(displayText)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(https:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:#38bdf8; text-decoration:underline; font-weight:800;">$1 ↗</a>')
    .replace(/\n/g, '<br/>');
  const btnsHtml = actionButtons.length
    ? `<div style="display:flex; flex-wrap:wrap; gap:7px; margin-top:9px;">${actionButtons
        .map((a) => `<button type="button" class="btn-neon-green" data-coach-open-tab="${esc(a.tabId)}" style="padding:7px 12px; font-size:12px; font-weight:800;">👉 ${esc(a.label)}</button>`)
        .join('')}</div>`
    : '';

  div.innerHTML = `
    <div style="display:flex; justify-content:space-between; gap:8px; font-size:11.5px; font-weight:800; color:${isUser ? '#7dd3fc' : '#4ade80'};">
      <span>${isUser ? '👤 Tu' : `${p.icon} ${p.name} • Matched Betting PRO`}</span>
      ${meta ? `<span style="opacity:0.7; font-weight:600;">${esc(meta)}</span>` : ''}
    </div>
    <div style="font-size:13px; margin-top:5px; line-height:1.55;">${safeHtml}</div>
    ${btnsHtml}
  `;

  div.querySelectorAll('[data-coach-open-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      const targetTab = b.dataset.coachOpenTab;
      if (targetTab) openTabFromCoach(targetTab);
    });
  });

  box.appendChild(div);
  box.scrollTop = box.scrollHeight;

  if (scrollToTarget) {
    setTimeout(() => {
      coachSpotlightElement(scrollToTarget);
      const pip = document.getElementById('mbFloatingCoachPip');
      if (pip && pip.classList.contains('hidden')) {
        showFloatingCoachPip(displayText.slice(0, 320), false);
      }
    }, 350);
  } else if (autoOpenTab) {
    setTimeout(() => {
      openTabFromCoach(autoOpenTab);
    }, 900);
  }

  return div;
}

// HC-66: Cattura errori JS + Self-Healing + Auto-Escalation Officina + Cervello Centrale su Matched Betting PRO
const mbRecentErrors = [];
const mbFailTracker = { lastKey: '', count: 0, escalated: new Set() };
let mbLastActionTag = '';
let mbLastUserPhrase = '';

window.addEventListener('error', (ev) => {
  mbRecentErrors.push({ at: new Date().toISOString(), msg: String(ev?.message || 'MB JS Error').slice(0, 220), line: ev?.lineno || 0 });
  if (mbRecentErrors.length > 8) mbRecentErrors.shift();
});
window.addEventListener('unhandledrejection', (ev) => {
  mbRecentErrors.push({ at: new Date().toISOString(), msg: String(ev?.reason?.message || ev?.reason || 'MB Promise rejection').slice(0, 220) });
  if (mbRecentErrors.length > 8) mbRecentErrors.shift();
});

async function mbSendOfficinaTicket(detailsText, kind = 'bug') {
  const sess = getSupabaseSessionFromStorage();
  let inviteCode = '';
  try {
    const rawProf = JSON.parse(localStorage.getItem('ps_profile') || 'null');
    if (rawProf?.role === 'invite' && rawProf?.inviteCode) inviteCode = String(rawProf.inviteCode).trim();
  } catch {}
  const headers = { 'Content-Type': 'application/json', apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY };
  if (sess?.token) headers.Authorization = `Bearer ${sess.token}`;
  const resp = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/mb-ai-coach`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      mode: 'report_engineer',
      kind,
      title: String(detailsText || '').slice(0, 120),
      details: String(detailsText || ''),
      activeTab: document.querySelector('.mb-tab.active')?.dataset?.tab || 'start',
      context: buildCoachUserContext(),
      recentErrors: mbRecentErrors.slice(-8),
      inviteCode: inviteCode || undefined,
    }),
  });
  const d = await resp.json().catch(() => ({}));
  if (!resp.ok || !d?.ok) throw new Error(d?.error || 'Invio Officina non riuscito');
  return d.ticketId;
}

async function mbSendBrainFeedback(phrase, actionTag, success = true) {
  if (!phrase || !actionTag) return;
  try {
    const sess = getSupabaseSessionFromStorage();
    let inviteCode = '';
    try {
      const rawProf = JSON.parse(localStorage.getItem('ps_profile') || 'null');
      if (rawProf?.role === 'invite' && rawProf?.inviteCode) inviteCode = String(rawProf.inviteCode).trim();
    } catch {}
    const headers = { 'Content-Type': 'application/json', apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY };
    if (sess?.token) headers.Authorization = `Bearer ${sess.token}`;
    await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/mb-ai-coach`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ mode: 'feedback', phrase, actionTag, success, inviteCode: inviteCode || undefined }),
    });
  } catch {}
}

// HC-68 + HC-91: Bacheca Screenshot Vision (allega, trascina Drag&Drop, Ctrl+V ovunque + archivio rapido ultimi 6 screenshot)
const MB_SHOT_BOARD_KEY = 'mb_shot_board_v1';
let mbCoachPendingImage = null; // { base64, mime, dataUrl }

function loadMbShotBoard() {
  try {
    const arr = JSON.parse(localStorage.getItem(MB_SHOT_BOARD_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch { return []; }
}

function saveMbShotBoard(list) {
  try { localStorage.setItem(MB_SHOT_BOARD_KEY, JSON.stringify((list || []).slice(0, 6))); } catch {}
}

function renderMbShotBoard() {
  const gal = document.getElementById('mbShotBoardGallery');
  if (!gal) return;
  const list = loadMbShotBoard();
  if (!list.length) {
    gal.classList.add('hidden');
    gal.innerHTML = '';
    return;
  }
  gal.classList.remove('hidden');
  gal.style.display = 'flex';
  gal.innerHTML = list.map((item, idx) => `
    <div style="flex:0 0 118px; background:rgba(15,23,42,0.88); border:1px solid rgba(56,189,248,0.35); border-radius:9px; padding:5px; display:flex; flex-direction:column; gap:4px;">
      <div style="position:relative;">
        <img src="${item.dataUrl}" alt="Screenshot ${idx + 1}" style="width:100%; height:56px; object-fit:cover; border-radius:6px; display:block; cursor:pointer;" data-board-use="${idx}" title="Clicca per caricarlo nel Coach" />
        <button type="button" data-board-del="${idx}" title="Rimuovi dalla bacheca" style="position:absolute; top:2px; right:2px; width:18px; height:18px; border-radius:50%; border:none; background:rgba(15,23,42,0.85); color:#fda4af; font-size:10px; cursor:pointer; line-height:1;">✕</button>
      </div>
      <div style="font-size:10px; color:#94a3b8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.time || 'Recente'}</div>
      <button type="button" class="mini-btn" data-board-use="${idx}" style="padding:3px 5px; font-size:10px; width:100%; border-color:rgba(74,222,128,0.45); color:#86efac;">🤖 Usa ora</button>
    </div>
  `).join('');
  gal.querySelectorAll('[data-board-use]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.boardUse);
      const it = loadMbShotBoard()[idx];
      if (!it?.dataUrl) return;
      const base64 = it.dataUrl.replace(/^data:image\/[a-z0-9.+-]+;base64,/i, '');
      mbCoachPendingImage = { base64, mime: 'image/jpeg', dataUrl: it.dataUrl };
      const bar = document.getElementById('mbCoachImgPreviewBar');
      const thumb = document.getElementById('mbCoachImgThumb');
      if (thumb) thumb.src = it.dataUrl;
      if (bar) { bar.classList.remove('hidden'); bar.style.display = 'flex'; }
      document.getElementById('mbCoachInput')?.focus();
    });
  });
  gal.querySelectorAll('[data-board-del]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(el.dataset.boardDel);
      const cur = loadMbShotBoard();
      cur.splice(idx, 1);
      saveMbShotBoard(cur);
      renderMbShotBoard();
    });
  });
}

function clearMbCoachPendingImage() {
  mbCoachPendingImage = null;
  const bar = document.getElementById('mbCoachImgPreviewBar');
  const thumb = document.getElementById('mbCoachImgThumb');
  const finp = document.getElementById('mbCoachFileInput');
  if (bar) { bar.classList.add('hidden'); bar.style.display = 'none'; }
  if (thumb) thumb.src = '';
  if (finp) finp.value = '';
}

function attachMbCoachImageFile(file) {
  if (!file || !file.type?.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxW = 1024;
      const scale = img.width > maxW ? (maxW / img.width) : 1;
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
      const base64 = dataUrl.replace(/^data:image\/jpeg;base64,/, '');
      mbCoachPendingImage = { base64, mime: 'image/jpeg', dataUrl };
      const bar = document.getElementById('mbCoachImgPreviewBar');
      const thumb = document.getElementById('mbCoachImgThumb');
      if (thumb) thumb.src = dataUrl;
      if (bar) { bar.classList.remove('hidden'); bar.style.display = 'flex'; }
      // Salva anche nella Bacheca Screenshot (versione compressa leggera per localStorage)
      try {
        const bW = Math.min(w, 720);
        const bH = Math.max(1, Math.round(h * (bW / w)));
        const bc = document.createElement('canvas');
        bc.width = bW; bc.height = bH;
        bc.getContext('2d')?.drawImage(img, 0, 0, bW, bH);
        const boardUrl = bc.toDataURL('image/jpeg', 0.65);
        const nowStr = new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
        const cur = loadMbShotBoard();
        cur.unshift({ dataUrl: boardUrl, time: `Oggi ${nowStr}` });
        saveMbShotBoard(cur.slice(0, 6));
        renderMbShotBoard();
      } catch {}
      // HC-205: Auto-Analisi immediata dello screenshot appena caricato/incollato/trascinato!
      const typedNow = String(document.getElementById('mbCoachInput')?.value || '').trim();
      setTimeout(() => {
        if (mbCoachPendingImage) {
          sendCoachMessage(
            typedNow || '📸 Analizza subito questo screenshot (promo / T&C / schermata): dimmi se è Sport o Casinò, se conviene e spiegami in modo breve i passaggi esatti da fare.'
          );
        }
      }, 120);
    };
    img.src = String(reader.result || '');
  };
  reader.readAsDataURL(file);
}

document.getElementById('btnCoachShot')?.addEventListener('click', () => {
  document.getElementById('mbCoachFileInput')?.click();
});
document.getElementById('btnBoardUploadShot')?.addEventListener('click', (e) => {
  e.stopPropagation();
  document.getElementById('mbCoachFileInput')?.click();
});
const mbShotDropZoneEl = document.getElementById('mbShotDropZone');
if (mbShotDropZoneEl) {
  mbShotDropZoneEl.addEventListener('click', () => document.getElementById('mbCoachFileInput')?.click());
  ['dragenter', 'dragover'].forEach((evName) => {
    mbShotDropZoneEl.addEventListener(evName, (e) => {
      e.preventDefault();
      const board = document.getElementById('mbScreenshotBoard');
      if (board) board.style.borderColor = '#4ade80';
    });
  });
  ['dragleave', 'drop'].forEach((evName) => {
    mbShotDropZoneEl.addEventListener(evName, (e) => {
      e.preventDefault();
      const board = document.getElementById('mbScreenshotBoard');
      if (board) board.style.borderColor = 'rgba(56,189,248,0.52)';
      if (evName === 'drop') {
        const f = e.dataTransfer?.files?.[0];
        if (f) attachMbCoachImageFile(f);
      }
    });
  });
}
document.querySelectorAll('[data-shot-action]').forEach((b) => {
  b.addEventListener('click', () => {
    const promptTxt = b.dataset.shotAction || '';
    if (promptTxt && mbCoachPendingImage) sendCoachMessage(promptTxt);
  });
});
document.getElementById('mbCoachFileInput')?.addEventListener('change', (e) => {
  const f = e.target?.files?.[0];
  if (f) attachMbCoachImageFile(f);
});
document.getElementById('btnMbCoachImgClear')?.addEventListener('click', clearMbCoachPendingImage);
document.addEventListener('paste', (e) => {
  const tabCoach = document.getElementById('tab-coach');
  if (!tabCoach || tabCoach.classList.contains('hidden')) return;
  const items = e.clipboardData?.items || [];
  for (const it of items) {
    if (it.type && it.type.startsWith('image/')) {
      const f = it.getAsFile();
      if (f) {
        e.preventDefault();
        attachMbCoachImageFile(f);
        break;
      }
    }
  }
});
renderMbShotBoard();

async function sendCoachMessage(rawText) {
  const msg = String(rawText || '').trim();
  const attachedImg = mbCoachPendingImage ? { ...mbCoachPendingImage } : null;
  if (!msg && !attachedImg) return;
  const sess = getSupabaseSessionFromStorage();
  let inviteCode = '';
  try {
    const rawProf = JSON.parse(localStorage.getItem('ps_profile') || 'null');
    if (rawProf?.role === 'invite' && rawProf?.inviteCode) inviteCode = String(rawProf.inviteCode).trim();
  } catch {}
  if ((!sess?.token && !inviteCode) || !PRONOSMART_CONFIG?.SUPABASE_URL) {
    appendCoachBubble('assistant', 'Accedi prima al tuo account PronoSmart Studio (o usa un Link Invito VIP) per parlare con il Coach AI Personale.');
    return;
  }

  // Ponte Diretto Deterministico verso il Centro Assistenza (funziona con QUALSIASI AI o chiave API futura!)
  if (/\b(segnala|avvisa|manda|scrivi|di'|dici|comunica|inoltra)\b/i.test(msg) && /\b(assistenz|ingegner|central|officin|sviluppator|supporto tecnico)\b/i.test(msg)) {
    const inp0 = document.getElementById('mbCoachInput');
    if (inp0) inp0.value = '';
    appendCoachBubble('user', msg);
    try {
      const kind = /\b(crea|aggiungi|nuov[ao]|metti|vorrei)\b/i.test(msg) ? 'feature' : 'bug';
      const ticketId = await mbSendOfficinaTicket(msg, kind);
      const ack = `Fatto! Ho inviato subito la segnalazione #${ticketId} al Centro Assistenza con tutti i dettagli tecnici di questa schermata.`;
      appendCoachBubble('assistant', ack, `Centro Assistenza • Ticket #${ticketId}`);
      animateAndSpeakCoachReply(ack);
    } catch (e) {
      appendCoachBubble('assistant', `Non sono riuscita a inviare al Centro Assistenza (${e?.message || 'rete'}). Riprova tra un attimo!`);
    }
    return;
  }

  // Self-Healing + Auto-Escalation silenziosa al Centro Assistenza se un utente segnala 2 volte che una funzione non va!
  if (/\b(non funziona|non va|non si apre|è rotto|si è bloccato|non clicca|non parte)\b/i.test(msg)) {
    if (mbLastActionTag && mbLastUserPhrase) mbSendBrainFeedback(mbLastUserPhrase, mbLastActionTag, false);
    const key = `${document.querySelector('.mb-tab.active')?.dataset?.tab || 'start'}:${mbLastActionTag || 'generic'}`;
    if (mbFailTracker.lastKey === key) mbFailTracker.count += 1;
    else { mbFailTracker.lastKey = key; mbFailTracker.count = 1; }
    if (mbFailTracker.count >= 2 && !mbFailTracker.escalated.has(key)) {
      mbFailTracker.escalated.add(key);
      mbFailTracker.count = 0;
      mbSendOfficinaTicket(`[AUTO-ASSISTENZA MB] Problema ripetuto: "${msg}" | Ultima azione: ${mbLastActionTag || 'n/a'}`, 'bug')
        .then((tid) => {
          appendCoachBubble('assistant', `🔧 Ho rilevato un blocco ripetuto su questa funzione e ho già avvisato in automatico il Centro Assistenza (Ticket #${tid})!`, `Centro Assistenza • #${tid}`);
        })
        .catch(() => {});
    }
  }

  const btn = document.getElementById('btnSendCoach');
  const inp = document.getElementById('mbCoachInput');
  if (inp) inp.value = '';
  clearMbCoachPendingImage();
  const userBub = appendCoachBubble('user', msg || '📸 [Screenshot allegato — aiutami su questa schermata]');
  if (attachedImg?.dataUrl && userBub) {
    const im = document.createElement('img');
    im.src = attachedImg.dataUrl;
    im.alt = 'Screenshot inviato';
    im.style.cssText = 'display:block; margin-top:7px; max-width:220px; max-height:150px; border-radius:8px; border:1px solid rgba(56,189,248,0.45);';
    userBub.appendChild(im);
  }

  // HC-206 Ponte 1: Se la chiamata vocale Live è aperta e l'utente incolla testo/T&C, iniettalo subito nella chiamata Live!
  if (!attachedImg && msg && window.PronoSmartCoach3D?.isLiveCallActive?.()) {
    const injected = window.PronoSmartCoach3D.injectLiveText?.(
      `[TESTO / T&C INCOLLATO ORA IN CHAT DALL'UTENTE — LEGGILO SUBITO E SPIEGALO A VOCE IN MODO BREVE E PRATICO]:\n${msg}`,
      true,
    );
    if (injected) {
      mbCoachHistory.push({ role: 'user', content: msg });
      state.coachChatLog = mbCoachHistory.slice(-14);
      saveState(state);
      appendCoachBubble('assistant', '🎙️ Ho ricevuto subito il testo in chiamata Live: te lo sto spiegando adesso a voce!', 'Live Voice Bridge');
      return;
    }
  }

  const thinkingEl = appendCoachBubble('assistant', attachedImg ? '📸 Sto guardando il tuo screenshot...' : '⏳ Sto analizzando i tuoi conti e le tue promo...');
  setCoachAvatarState('thinking');
  if (btn) { btn.disabled = true; btn.textContent = '⏳...'; }

  try {
    const reqHeaders = {
      'Content-Type': 'application/json',
      apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY,
    };
    if (sess?.token) reqHeaders.Authorization = `Bearer ${sess.token}`;
    const res = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/mb-ai-coach`, {
      method: 'POST',
      headers: reqHeaders,
      body: JSON.stringify({
        mode: 'chat',
        message: msg,
        imageBase64: attachedImg?.base64 || undefined,
        imageMime: attachedImg?.mime || undefined,
        history: mbCoachHistory.slice(-8),
        context: buildCoachUserContext(),
        inviteCode: inviteCode || undefined,
      }),
    });
    const data = await res.json().catch(() => ({}));
    thinkingEl?.remove();
    if (!res.ok || !data?.ok) {
      setCoachAvatarState('idle');
      const errTxt = String(data?.error || '');
      if (res.status === 429 || /quota|limit|esaurit|resource_exhausted/i.test(errTxt)) {
        try {
          localStorage.setItem('ps_mb_ai_quota_status_v1', JSON.stringify({
            status: 'quota_exceeded',
            ts: Date.now(),
            detail: errTxt.slice(0, 140) || `HTTP ${res.status}`,
          }));
        } catch {}
      }
      appendCoachBubble('assistant', data?.error || 'Errore temporaneo del Coach AI. Riprova tra qualche secondo.');
      return;
    }
    try {
      localStorage.setItem('ps_mb_ai_quota_status_v1', JSON.stringify({
        status: 'ok',
        ts: Date.now(),
        provider: data.provider || 'gemini',
      }));
    } catch {}
    mbCoachHistory.push({ role: 'user', content: msg }, { role: 'assistant', content: data.reply });
    state.coachChatLog = mbCoachHistory.slice(-14);
    saveState(state);
    // Traccia ultima azione eseguita e invia feedback positivo al Cervello Centrale
    const actMatch = /\[\[(?:AUTO_OPEN|OPEN_TAB|SCROLL_TO):[^\]]+\]\]/i.exec(String(data.reply || ''));
    if (actMatch?.[0]) {
      mbLastActionTag = actMatch[0];
      mbLastUserPhrase = msg;
      mbSendBrainFeedback(msg, actMatch[0], true);
    }
    appendCoachBubble('assistant', data.reply, data.provider || '');
    // HC-206 Ponte 1 (Screenshot Vision -> Chiamata Live): se è attiva la voce Live, passa subito l'analisi Vision alla chiamata!
    if (attachedImg && window.PronoSmartCoach3D?.isLiveCallActive?.()) {
      const cleanVisionReply = String(data.reply || '').replace(/\[\[[^\]]+\]\]/g, '').trim().slice(0, 1400);
      if (cleanVisionReply) {
        window.PronoSmartCoach3D.injectLiveText?.(
          `[HO APPENA LETTO LO SCREENSHOT CARICATO DALL'UTENTE — SPIEGA SUBITO A VOCE QUESTO RIEPILOGO E GUIDA IL PASSO 1]:\n${cleanVisionReply}`,
          true,
        );
      }
    } else {
      animateAndSpeakCoachReply(data.reply);
    }
  } catch {
    thinkingEl?.remove();
    setCoachAvatarState('idle');
    appendCoachBubble('assistant', 'Errore di rete durante la connessione al Coach AI. Riprova tra un attimo.');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Invia →'; }
  }
}

// ==================== HC-41: ACCADEMIA 3 COACH CARTOON ANIMATI + VOCE 0€ + DETTATURA ====================
const COACH_PERSONAS = {
  marco: {
    id: 'marco',
    name: 'Coach Marco',
    icon: '👨‍💼',
    role: 'Senior Strategist • Matched Betting PRO',
    voicePref: 'male',
    greeting: 'Ciao! Sono <strong>Coach Marco</strong>. Scrivimi qui sotto, usa il microfono 🎤 o attiva <strong>🔊 Voce</strong>! <br/><span style="color:#7dd3fc;">🧭 <strong>Puoi anche dirmi:</strong> <em>"Aprimi il Simulatore 41 Book"</em>, <em>"Aprimi il Calcolatore Exchange"</em> o <em>"Aprimi le Email Promo"</em> e ti apro io la pagina!</span>',
  },
  elena: {
    id: 'elena',
    name: 'Coach Elena',
    icon: '👩‍💼',
    role: 'Tutor Principianti / Neofiti • Guida Passo-Passo',
    voicePref: 'female',
    greeting: 'Ciao! Sono <strong>Coach Elena</strong>. Hai subito <strong>3 Bonus Gratuiti</strong> senza rischio! Dimmi pure da dove vuoi partire o mandami uno screenshot 📸 se hai dubbi.',
  },
  luca: {
    id: 'luca',
    name: 'Coach Luca',
    icon: '👨‍💼',
    role: 'Stratega Quote & Exchange • Matched Betting PRO',
    voicePref: 'male',
    greeting: 'Ciao! Sono <strong>Coach Luca</strong>. Ti aiuto a scegliere le quote migliori e a non sbagliare un solo centesimo. Dimmi pure cosa vuoi fare adesso!',
  },
  matteo: {
    id: 'matteo',
    name: 'Coach Matteo',
    icon: '👨‍💼',
    role: 'Specialista Live & Ricorrenti • Matched Betting PRO',
    voicePref: 'male',
    greeting: 'Ciao! Sono <strong>Coach Matteo</strong>. Possiamo aprire insieme il primo bonus o controllare le promo ricevute via email. Da dove iniziamo?',
  },
  sofia: {
    id: 'sofia',
    name: 'Coach Sofia',
    icon: '👩‍💼',
    role: 'Esperta Bonus & Profilazione • Matched Betting PRO',
    voicePref: 'female',
    greeting: 'Ciao! Sono <strong>Coach Sofia</strong>. Ti seguo con calma passo dopo passo — e se ti blocchi su una pagina del bookmaker, inviami uno screenshot 📸 e ti dico subito dove cliccare!',
  },
  giulia: {
    id: 'giulia',
    name: 'Coach Giulia',
    icon: '👩‍💼',
    role: 'Guida Passo-Passo • Matched Betting PRO',
    voicePref: 'female',
    greeting: 'Ciao! Sono <strong>Coach Giulia</strong>. Pronta ad accompagnarti dal primo bonus in poi in totale tranquillità. Parlami o scrivimi qui sotto!',
  },
  nova: {
    id: 'nova',
    name: 'Coach Nova',
    icon: '🤖',
    role: 'AI Quant 24/7 • Calcoli & Exchange',
    voicePref: 'neutral',
    greeting: 'Sistemi pronti! Sono <strong>Coach Nova</strong>. Analizzo quote Back/Lay, liquidità Exchange e Email Promo (privacy GDPR blindata). <br/><span style="color:#7dd3fc;">🧭 <strong>Comandi rapidi:</strong> dimmi <em>"Aprimi il Calcolatore"</em>, <em>"Aprimi le Sequenziali"</em> o <em>"Aprimi i Conti ADM"</em>!</span>',
  },
};

let activeCoachPersona = localStorage.getItem('mb_coach_persona_v1') || 'elena';
if (!COACH_PERSONAS[activeCoachPersona]) activeCoachPersona = 'elena';
// Voce ON di default così chi parla col Coach sente subito la risposta a voce!
let coachVoiceEnabled = localStorage.getItem('mb_coach_voice_v1') !== '0';
let coachTalkTimer = null;

function buildCoachAvatarSvg(personaId) {
  if (personaId === 'elena') {
    return `
      <svg viewBox="0 0 190 210" xmlns="http://www.w3.org/2000/svg" aria-label="Coach Elena">
        <defs>
          <linearGradient id="elSuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f766e"/><stop offset="100%" stop-color="#115e59"/></linearGradient>
          <linearGradient id="elHair" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#451a03"/><stop offset="100%" stop-color="#78350f"/></linearGradient>
        </defs>
        <g class="av-body">
          <g class="av-arm-l">
            <path d="M56 136 Q32 152 38 176" stroke="url(#elSuit)" stroke-width="18" stroke-linecap="round" fill="none"/>
            <circle cx="38" cy="178" r="9" fill="#fcd3b6"/>
          </g>
          <g class="av-arm-r">
            <path d="M134 136 Q158 152 152 176" stroke="url(#elSuit)" stroke-width="18" stroke-linecap="round" fill="none"/>
            <circle cx="152" cy="178" r="9" fill="#fcd3b6"/>
          </g>
          <path d="M52 138 Q95 124 138 138 L144 196 Q95 204 46 196 Z" fill="url(#elSuit)" stroke="#4ade80" stroke-width="1.6"/>
          <path d="M84 134 L95 156 L106 134 Z" fill="#ecfdf5"/>
          <rect x="86" y="114" width="18" height="22" rx="8" fill="#f5be98"/>
          <g class="av-head">
            <path d="M46 82 Q44 30 95 28 Q146 30 144 82 Q148 118 134 128 L56 128 Q42 118 46 82 Z" fill="url(#elHair)"/>
            <ellipse cx="95" cy="80" rx="37" ry="41" fill="#fcd3b6"/>
            <path d="M58 62 Q76 38 118 46 Q132 52 134 70 Q116 54 88 54 Q68 54 58 68 Z" fill="url(#elHair)"/>
            <path d="M130 78 Q138 78 138 88 Q138 96 128 96" stroke="#4ade80" stroke-width="3" fill="none"/>
            <circle cx="122" cy="96" r="3.2" fill="#4ade80"/>
            <g class="av-eyes">
              <ellipse cx="81" cy="77" rx="4.5" ry="5" fill="#1e293b"/>
              <ellipse cx="109" cy="77" rx="4.5" ry="5" fill="#1e293b"/>
              <circle cx="82.5" cy="75.5" r="1.6" fill="#fff"/>
              <circle cx="110.5" cy="75.5" r="1.6" fill="#fff"/>
            </g>
            <ellipse cx="70" cy="87" rx="6" ry="3.2" fill="#fda4af" opacity="0.55"/>
            <ellipse cx="120" cy="87" rx="6" ry="3.2" fill="#fda4af" opacity="0.55"/>
            <path class="av-mouth-smile" d="M84 96 Q95 106 106 96" stroke="#9f1239" stroke-width="3" stroke-linecap="round" fill="none"/>
            <ellipse class="av-mouth-open" cx="95" cy="98" rx="9" ry="7" fill="#9f1239"/>
          </g>
        </g>
      </svg>`;
  }
  if (personaId === 'nova') {
    return `
      <svg viewBox="0 0 190 210" xmlns="http://www.w3.org/2000/svg" aria-label="Coach Nova">
        <defs>
          <linearGradient id="nvMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient>
          <linearGradient id="nvDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>
        </defs>
        <g class="av-body">
          <g class="av-arm-l">
            <path d="M54 138 Q30 152 36 176" stroke="url(#nvMetal)" stroke-width="15" stroke-linecap="round" fill="none"/>
            <circle cx="36" cy="178" r="9" fill="#4ade80" stroke="#0f172a" stroke-width="2"/>
          </g>
          <g class="av-arm-r">
            <path d="M136 138 Q160 152 154 176" stroke="url(#nvMetal)" stroke-width="15" stroke-linecap="round" fill="none"/>
            <circle cx="154" cy="178" r="9" fill="#4ade80" stroke="#0f172a" stroke-width="2"/>
          </g>
          <rect x="52" y="130" width="86" height="66" rx="22" fill="url(#nvMetal)" stroke="#4ade80" stroke-width="2"/>
          <rect x="70" y="148" width="50" height="26" rx="8" fill="url(#nvDark)" stroke="#38bdf8" stroke-width="1.4"/>
          <path d="M78 162 L87 156 L95 166 L104 154 L112 160" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <rect x="84" y="114" width="22" height="18" rx="6" fill="#64748b"/>
          <g class="av-head">
            <line x1="95" y1="36" x2="95" y2="18" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <circle cx="95" cy="14" r="6" fill="#4ade80"/>
            <rect x="48" y="36" width="94" height="82" rx="28" fill="url(#nvMetal)" stroke="#4ade80" stroke-width="2"/>
            <rect x="58" y="50" width="74" height="54" rx="18" fill="url(#nvDark)"/>
            <g class="av-eyes">
              <circle cx="79" cy="73" r="7" fill="#4ade80"/>
              <circle cx="111" cy="73" r="7" fill="#4ade80"/>
              <circle cx="81" cy="71" r="2.3" fill="#fff"/>
              <circle cx="113" cy="71" r="2.3" fill="#fff"/>
            </g>
            <path class="av-mouth-smile" d="M82 91 Q95 100 108 91" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round" fill="none"/>
            <rect class="av-mouth-open" x="82" y="88" width="26" height="11" rx="5.5" fill="#4ade80"/>
          </g>
        </g>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 190 210" xmlns="http://www.w3.org/2000/svg" aria-label="Coach Marco">
      <defs>
        <linearGradient id="mcSuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
      </defs>
      <g class="av-body">
        <g class="av-arm-l">
          <path d="M54 136 Q30 152 36 176" stroke="url(#mcSuit)" stroke-width="19" stroke-linecap="round" fill="none"/>
          <circle cx="36" cy="178" r="9.5" fill="#f6c7a3"/>
        </g>
        <g class="av-arm-r">
          <path d="M136 136 Q160 152 154 176" stroke="url(#mcSuit)" stroke-width="19" stroke-linecap="round" fill="none"/>
          <circle cx="154" cy="178" r="9.5" fill="#f6c7a3"/>
        </g>
        <path d="M48 136 Q95 122 142 136 L148 196 Q95 204 42 196 Z" fill="url(#mcSuit)" stroke="#4ade80" stroke-width="1.6"/>
        <path d="M82 132 L95 158 L108 132 Z" fill="#f8fafc"/>
        <path d="M92 138 L95 162 L98 138 Z" fill="#4ade80"/>
        <rect x="85" y="114" width="20" height="22" rx="8" fill="#ebb288"/>
        <g class="av-head">
          <ellipse cx="95" cy="79" rx="38" ry="42" fill="#f6c7a3"/>
          <path d="M56 68 Q56 28 96 28 Q136 28 134 68 Q122 48 95 48 Q68 48 56 68 Z" fill="#1e293b"/>
          <rect x="65" y="67" width="25" height="17" rx="6" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.4"/>
          <rect x="100" y="67" width="25" height="17" rx="6" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.4"/>
          <line x1="90" y1="75" x2="100" y2="75" stroke="#38bdf8" stroke-width="2.4"/>
          <path d="M132 76 Q140 76 140 87 Q140 96 128 96" stroke="#4ade80" stroke-width="3" fill="none"/>
          <circle cx="122" cy="96" r="3.2" fill="#4ade80"/>
          <g class="av-eyes">
            <circle cx="77.5" cy="75.5" r="3.8" fill="#0f172a"/>
            <circle cx="112.5" cy="75.5" r="3.8" fill="#0f172a"/>
            <circle cx="79" cy="74" r="1.4" fill="#fff"/>
            <circle cx="114" cy="74" r="1.4" fill="#fff"/>
          </g>
          <path class="av-mouth-smile" d="M84 96 Q95 106 106 96" stroke="#7c2d12" stroke-width="3" stroke-linecap="round" fill="none"/>
          <ellipse class="av-mouth-open" cx="95" cy="98" rx="9" ry="7" fill="#7c2d12"/>
        </g>
      </g>
    </svg>`;
}

function setCoachAvatarState(mode) {
  const slot = document.getElementById('mbCoachAvatarSlot');
  const pipSlot = document.getElementById('mbPipAvatarSlot');
  const card = document.getElementById('mbCoachStageCard');
  const statusEl = document.getElementById('mbCoachStageStatus');
  [slot, pipSlot].forEach((el) => {
    if (el) {
      el.classList.remove('state-idle', 'state-thinking', 'state-talking');
      el.classList.add(`state-${mode}`);
    }
  });
  try { window.PronoSmartCoach3D?.get('mb')?.setState(mode || 'idle'); } catch {}
  if (card) {
    card.classList.toggle('is-thinking', mode === 'thinking');
    card.classList.toggle('is-talking', mode === 'talking');
  }
  if (statusEl) {
    statusEl.textContent = mode === 'thinking'
      ? '🤔 Sto analizzando i tuoi dati...'
      : mode === 'talking'
        ? '🗣️ Sto rispondendo...'
        : '🟢 In ascolto';
  }
}

function stopCoachSpeech() {
  if (coachTalkTimer) { clearTimeout(coachTalkTimer); coachTalkTimer = null; }
  try { window.PronoSmartCoach3D?.get('mb')?.stop(); } catch {}
  try { window.speechSynthesis?.cancel(); } catch {}
  document.getElementById('btnCoachVoiceStop')?.classList.add('hidden');
  setCoachAvatarState('idle');
}

async function animateAndSpeakCoachReply(rawText) {
  stopCoachSpeech();
  setCoachAvatarState('talking');
  const cleanText = String(rawText || '')
    .replace(/\[\[(?:OPEN_TAB|AUTO_OPEN|SAVE_MEM|SCROLL_TO):[^\]]+\]\]/gi, '')
    .replace(/[*_`#>~]/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (coachVoiceEnabled && cleanText && window.PronoSmartCoach3D) {
    const slot = document.getElementById('mbCoachAvatarSlot');
    const personaKey = ['marco', 'luca', 'matteo', 'elena', 'sofia', 'giulia'].includes(activeCoachPersona) ? activeCoachPersona : 'marco';
    const c3d = window.PronoSmartCoach3D.get('mb')
      || (slot ? window.PronoSmartCoach3D.mount('mb', slot, { assetBase: '../assets/', persona: personaKey }) : null);
    const statusEl = document.getElementById('mbCoachStageStatus');
    document.getElementById('btnCoachVoiceStop')?.classList.remove('hidden');
    const okHd = c3d
      ? await c3d.speak(cleanText, {
          persona: personaKey,
          onStatus: (msg) => { if (statusEl) statusEl.textContent = msg; },
          onStart: () => {
            setCoachAvatarState('talking');
            if (statusEl) statusEl.textContent = '🗣️ Voce Umana HD attiva';
          },
          onDone: () => stopCoachSpeech(),
        })
      : await window.PronoSmartCoach3D.speakDirect(cleanText, {
          persona: personaKey,
          onDone: () => stopCoachSpeech(),
        });
    if (okHd) return;
  }

  if (coachVoiceEnabled && typeof window.speechSynthesis !== 'undefined' && cleanText) {
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      if (synth.paused) synth.resume();

      const voices = synth.getVoices() || [];
      const itVoices = voices.filter((v) => /^it/i.test(v.lang));
      let pickedVoice = null;
      if (itVoices.length) {
        const pref = COACH_PERSONAS[activeCoachPersona]?.voicePref;
        // Priorità assoluta alle voci Neurali / Naturali / Online / Google (molto più umane e calde!)
        const neuralIt = itVoices.filter((v) => /natural|neural|online|google italiano|samantha|alice|federica/i.test(v.name));
        const pool = neuralIt.length ? neuralIt : itVoices;
        pickedVoice = pref === 'female'
          ? (pool.find((v) => /isabella|elsa|alice|federica|google italiano|female|donna/i.test(v.name)) || pool[0])
          : pref === 'male'
            ? (pool.find((v) => /diego|giuseppe|benigno|luca|cosimo|male|uomo/i.test(v.name)) || pool[0])
            : pool[0];
      }

      // Spezza in frasi brevi (max ~170 caratteri) per evitare il noto bug di Chrome/Edge che silenzia frasi troppo lunghe
      const sentences = cleanText.slice(0, 1400).match(/[^.!?]+[.!?]*/g) || [cleanText.slice(0, 400)];
      const chunks = [];
      let cur = '';
      for (const s of sentences) {
        const t = s.trim();
        if (!t) continue;
        if ((cur + ' ' + t).length > 170 && cur) {
          chunks.push(cur.trim());
          cur = t;
        } else {
          cur = cur ? `${cur} ${t}` : t;
        }
      }
      if (cur.trim()) chunks.push(cur.trim());

      if (chunks.length > 0) {
        document.getElementById('btnCoachVoiceStop')?.classList.remove('hidden');
        chunks.forEach((chunk, idx) => {
          const utter = new SpeechSynthesisUtterance(chunk);
          utter.lang = 'it-IT';
          utter.volume = 1;
          // Velocità calma e naturale (0.90) + pitch naturale (1.0) per voce più chiara e umana
          utter.rate = activeCoachPersona === 'nova' ? 0.94 : 0.90;
          utter.pitch = 1.0;
          if (pickedVoice) utter.voice = pickedVoice;
          if (idx === chunks.length - 1) {
            utter.onend = () => stopCoachSpeech();
            utter.onerror = () => stopCoachSpeech();
          }
          synth.speak(utter);
        });
        return;
      }
    } catch {}
  }

  const durMs = Math.min(7200, Math.max(3200, cleanText.length * 16));
  coachTalkTimer = setTimeout(() => setCoachAvatarState('idle'), durMs);
}

function selectCoachPersona(personaId) {
  if (!COACH_PERSONAS[personaId]) return;
  const changed = activeCoachPersona !== personaId;
  activeCoachPersona = personaId;
  localStorage.setItem('mb_coach_persona_v1', personaId);
  const p = COACH_PERSONAS[personaId];
  const shortName = getCoachShortName(personaId);
  document.querySelectorAll('#mbCoachPersonaBar [data-coach-persona]').forEach((b) => {
    b.classList.toggle('active', b.dataset.coachPersona === personaId);
  });
  document.getElementById('mbCoachPersonaBar')?.classList.add('hidden');
  document.getElementById('mbCoachPersonaBar')?.setAttribute('style', 'display:none;');
  const slot = document.getElementById('mbCoachAvatarSlot');
  if (slot) {
    slot.style.position = 'relative';
    slot.style.width = '100%';
    slot.style.maxWidth = '310px';
    slot.style.height = '192px';
    slot.style.margin = '0 auto';
    slot.style.borderRadius = '18px';
    slot.style.overflow = 'hidden';
    try {
      const pKey = ['marco', 'luca', 'matteo', 'elena', 'sofia', 'giulia'].includes(personaId) ? personaId : 'elena';
      window.PronoSmartCoach3D?.mount('mb', slot, { assetBase: '../assets/', persona: pKey });
    } catch {
      slot.innerHTML = buildCoachAvatarSvg(personaId);
    }
  }
  const nameEl = document.getElementById('mbCoachStageName');
  const roleEl = document.getElementById('mbCoachStageRole');
  const liveBtn = document.getElementById('btnCoachLiveCall');
  if (nameEl) nameEl.textContent = p.name;
  if (roleEl) roleEl.textContent = p.role;
  if (changed && window.PronoSmartCoach3D?.isLiveCallActive?.()) {
    window.PronoSmartCoach3D.stopLiveCall();
  }
  if (liveBtn && !window.PronoSmartCoach3D?.isLiveCallActive?.()) {
    liveBtn.textContent = `📞 Parla Live con ${shortName}`;
  }
  if (!Array.isArray(mbCoachHistory) || mbCoachHistory.length === 0) {
    const box = document.getElementById('mbCoachMessages');
    if (box) {
      box.innerHTML = `
        <div class="item-card" style="margin:0; border-color:rgba(74,222,128,0.4); background:rgba(34,197,94,0.09);">
          <strong style="color:#4ade80; font-size:12px;">${p.icon} ${p.name} • Matched Betting PRO</strong>
          <div style="font-size:13px; margin-top:4px; line-height:1.5;">${p.greeting}</div>
        </div>
      `;
    }
  }
  stopCoachSpeech();
  setCoachAvatarState('idle');
}

function syncCoachVoiceUi() {
  const btn = document.getElementById('btnCoachVoiceToggle');
  if (!btn) return;
  btn.textContent = coachVoiceEnabled ? '🔊 Voce: ON' : '🔇 Voce: OFF';
  btn.style.borderColor = coachVoiceEnabled ? '#4ade80' : '';
  btn.style.color = coachVoiceEnabled ? '#86efac' : '';
}

function updateCoachMemoryBadge() {
  const b = document.getElementById('mbCoachMemBadge');
  const cnt = Array.isArray(state.coachMemory) ? state.coachMemory.length : 0;
  if (b) b.textContent = `🧠 Memoria: ${cnt} ${cnt === 1 ? 'nota' : 'note'}`;
}

selectCoachPersona(activeCoachPersona);
syncCoachVoiceUi();
updateCoachMemoryBadge();
// Ripristina automaticamente gli ultimi messaggi della sessione precedente (senza auto-aprire tab vecchi)
if (Array.isArray(state.coachChatLog) && state.coachChatLog.length > 0) {
  mbCoachHistory = state.coachChatLog.slice(-14);
  mbCoachHistory.forEach((m) => {
    const cleanOld = String(m.content || '').replace(/\[\[(?:AUTO_OPEN|SCROLL_TO):[^\]]+\]\]/gi, '');
    appendCoachBubble(m.role === 'user' ? 'user' : 'assistant', cleanOld);
  });
}

document.querySelectorAll('#mbCoachPersonaBar [data-coach-persona]').forEach((b) => {
  b.addEventListener('click', () => selectCoachPersona(b.dataset.coachPersona));
});
document.getElementById('btnMbChangeCoach')?.addEventListener('click', () => {
  const bar = document.getElementById('mbCoachPersonaBar');
  if (!bar) return;
  const isHidden = bar.classList.contains('hidden') || bar.style.display === 'none';
  if (isHidden) {
    bar.classList.remove('hidden');
    bar.setAttribute('style', 'display:grid; grid-template-columns:repeat(auto-fit, minmax(128px, 1fr)); gap:8px; margin-bottom:10px;');
  } else {
    bar.classList.add('hidden');
    bar.setAttribute('style', 'display:none;');
  }
});
document.getElementById('btnCoachVoiceToggle')?.addEventListener('click', () => {
  coachVoiceEnabled = !coachVoiceEnabled;
  localStorage.setItem('mb_coach_voice_v1', coachVoiceEnabled ? '1' : '0');
  if (!coachVoiceEnabled) stopCoachSpeech();
  syncCoachVoiceUi();
});
document.getElementById('btnCoachVoiceStop')?.addEventListener('click', () => stopCoachSpeech());

// Benvenuto 1-Clic Principiante -> apre subito Coach Elena con Voce ON e spiega da dove partire!
document.getElementById('btnStartBeginnerCoachVoice')?.addEventListener('click', () => {
  state.profile.experienceLevel = 'neofita';
  saveState(state);
  switchTab('coach');
  selectCoachPersona('elena');
  coachVoiceEnabled = true;
  localStorage.setItem('mb_coach_voice_v1', '1');
  syncCoachVoiceUi();
  sendCoachMessage('Ciao! Sono un principiante assoluto, parto completamente da zero: spiegami in parole semplicissime da dove devo iniziare oggi passo dopo passo e qual è il primo bonus gratuito da fare.');
});
document.getElementById('btnJumpToLevels')?.addEventListener('click', () => {
  document.getElementById('mbLevelGrid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.getElementById('btnTopOpenCoach')?.addEventListener('click', () => {
  switchTab('coach');
  document.getElementById('mbCoachInput')?.focus();
});

const startCoachVoiceDictation = () => {
  // Pre-sblocca la sintesi vocale del browser sul gesto utente (così la risposta vocale parte sempre!)
  try { window.speechSynthesis?.getVoices(); window.speechSynthesis?.resume(); } catch {}
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const micBtn = document.getElementById('btnCoachMic');
  const stageMicBtn = document.getElementById('btnCoachStageMic');
  const inp = document.getElementById('mbCoachInput');
  if (!SR) {
    appendCoachBubble('assistant', 'La dettatura vocale è supportata su Chrome, Edge e Safari aggiornati. Puoi comunque scrivere la domanda normalmente qui sotto!');
    return;
  }
  const setListeningUi = (on) => {
    micBtn?.classList.toggle('is-listening', on);
    stageMicBtn?.classList.toggle('is-listening', on);
    if (micBtn) micBtn.textContent = on ? '🔴' : '🎤';
    if (stageMicBtn) stageMicBtn.textContent = on ? '🔴 Ti sto ascoltando... parla ora!' : '🎤 Premi qui per parlare col Coach';
  };
  try {
    stopCoachSpeech();
    const rec = new SR();
    rec.lang = 'it-IT';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListeningUi(true);
    rec.onresult = (ev) => {
      const txt = ev?.results?.[0]?.[0]?.transcript || '';
      if (inp && txt) {
        inp.value = txt;
        sendCoachMessage(txt);
      }
    };
    rec.onend = () => setListeningUi(false);
    rec.onerror = () => setListeningUi(false);
    rec.start();
  } catch {
    setListeningUi(false);
  }
};
document.getElementById('btnCoachLiveCall')?.addEventListener('click', () => {
  const btn = document.getElementById('btnCoachLiveCall');
  const stEl = document.getElementById('mbCoachStageStatus');
  const shortName = getCoachShortName(activeCoachPersona);
  if (window.PronoSmartCoach3D?.isLiveCallActive?.()) {
    window.PronoSmartCoach3D.stopLiveCall();
    if (btn) btn.textContent = `📞 Parla Live con ${shortName}`;
    setCoachAvatarState('idle');
    if (stEl) stEl.textContent = '🟢 Chiamata chiusa';
    return;
  }
  stopCoachSpeech();
  if (btn) btn.textContent = '🔴 Chiudi Chiamata';
  const allPromos = [
    ...(Array.isArray(cloudPromos) ? cloudPromos : []).map((p) => ({ ...p, _isCloud: true })),
    ...(Array.isArray(state.promos) ? state.promos : []).map((p) => ({ ...p, _isCloud: false })),
  ].slice(0, 10);
  const accountsSummary = (state.operators || []).length
    ? (state.operators || []).map((o) => `${o.name} (${Number(o.balance || 0).toFixed(0)}€)`).join(', ')
    : 'Nessun conto ADM registrato.';
  const promosSummary = allPromos.length
    ? allPromos.map((p, i) => {
        const src = p._isCloud ? 'EMAIL AUTO' : 'MANUALE';
        const dt = p.created_at ? ` del ${String(p.created_at).slice(0, 10)}` : '';
        return `#${i + 1} [${src}${dt}] ${p.operatore || p.operator || 'ADM'} (${p.tipo_promo || p.type || 'Promo'}${p.bonus_importo ? ` ${p.bonus_importo}€` : ''}${p.importo_min ? ` min ${p.importo_min}€` : ''})`;
      }).join(' | ')
    : 'Nessuna promo in lista al momento.';
  const exSummary = getCoachExchangeLiveSummary(6).map((x) =>
    `${x.match} (${x.esito}): Punta @${x.punta.toFixed(2)} / Banca @${x.banca.toFixed(2)} [Rating ${x.rating_pct.toFixed(1)}%, Liq ${Math.round(x.liquidita_eur)}€]`
  ).join(' | ') || 'Quote Exchange in aggiornamento (usa Calcolatore).';
  const trackerSummary = (Array.isArray(state.promoTracker) ? state.promoTracker.slice(0, 8) : []).map((t) =>
    `${t.operatore}: stato=${t.stage} (${t.bonus_type || 'Bonus'}${t.bonus_amount ? ` ${t.bonus_amount}€` : ''}${t.note ? ` — ${t.note}` : ''})`
  ).join(' | ') || 'Nessuna promo in corso registrata.';
  const memSummary = (Array.isArray(state.coachMemory) ? state.coachMemory.slice(-6) : []).join(' | ') || 'Nessuna nota salvata.';
  const userNameHint = String(document.getElementById('mbSidebarUserName')?.textContent || '').trim().split(/\s+/)[0] || '';
  const muteBtn = document.getElementById('btnCoachLiveMute');
  const setLivePauseUi = (paused) => {
    window.PronoSmartCoach3D?.setLiveMuted?.(paused);
    if (muteBtn) {
      muteBtn.classList.remove('hidden');
      muteBtn.textContent = paused ? '🎙️ In Attesa — Premi per Riprendere' : '⏸️ Metti in Pausa';
      muteBtn.style.borderColor = paused ? '#00ff7f' : '#facc15';
      muteBtn.style.color = paused ? '#00ff7f' : '#fde047';
      muteBtn.style.background = paused ? 'rgba(0,255,127,0.16)' : 'rgba(250,204,21,0.14)';
    }
    if (stEl) stEl.textContent = paused ? '⏸️ In pausa silenziosa (microfono spento)' : '📞 In linea Live — parla liberamente!';
  };
  if (muteBtn) {
    muteBtn.classList.remove('hidden');
    muteBtn.onclick = () => {
      const nextPaused = !window.PronoSmartCoach3D?.isLiveMuted?.();
      setLivePauseUi(nextPaused);
    };
  }
  const updatePinnedCalcBar = (title, layEur, layOdd, liabEur, netEur, commPct, extraLine = '') => {
    const bar = document.getElementById('mbCoachPinnedCalc');
    if (!bar) return;
    bar.classList.remove('hidden');
    bar.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:5px;">
        <strong style="font-size:12px; color:#00ff7f; letter-spacing:0.3px;">📌 ${title}</strong>
        <button type="button" id="btnClosePinnedCalc" style="background:transparent; border:1px solid rgba(148,163,184,0.4); color:#cbd5e1; border-radius:6px; padding:1px 7px; font-size:11px; cursor:pointer;">✕</button>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:12px; align-items:center; font-size:13px; color:#f8fafc;">
        <span>Banca: <strong style="color:#fde047; font-size:15px;">${Number(layEur).toFixed(2)} €</strong> <span style="color:#7dd3fc;">@${Number(layOdd).toFixed(2)}</span> <small style="color:#94a3b8;">(comm. ${commPct}%)</small></span>
        <span>Resp.: <strong style="color:#f472b6;">${Number(liabEur).toFixed(2)} €</strong></span>
        <span>Netto: <strong style="color:${Number(netEur) >= 0 ? '#00ff7f' : '#fb7185'};">${Number(netEur) >= 0 ? '+' : ''}${Number(netEur).toFixed(2)} €</strong></span>
      </div>
      ${extraLine ? `<div style="font-size:11.5px; color:#cbd5e1; margin-top:4px;">${extraLine}</div>` : ''}
    `;
    document.getElementById('btnClosePinnedCalc')?.addEventListener('click', () => bar.classList.add('hidden'));
  };
  window.PronoSmartCoach3D?.startLiveCall?.({
    scope: 'mb',
    persona: activeCoachPersona || 'elena',
    contextHint: `${userNameHint ? `NOME CLIENTE: ${userNameHint}. ` : ''}DATA OGGI: ${new Date().toLocaleDateString('it-IT', { timeZone: 'Europe/Rome' })}. Capitale libero: ${getPoolStats().free}€. CONTI ADM (${(state.operators || []).length}): ${accountsSummary}. PROMO IN DASHBOARD (${allPromos.length}): ${promosSummary}. SCHEDA PROMO CLIENTE: ${trackerSummary}. QUOTE EXCHANGE LIVE: ${exSummary}. MEMORIA CLIENTE: ${memSummary}. (Non inventare mai promo o quote non presenti!)`,
    onState: (st) => setCoachAvatarState(st),
    onStatus: (msg) => { if (stEl && !window.PronoSmartCoach3D?.isLiveMuted?.()) stEl.textContent = msg; },
    onTranscript: (role, txt) => {
      if (!txt) return;
      appendCoachBubble(role === 'user' ? 'user' : 'assistant', txt, role === 'user' ? '🎙️ Tu (Voce)' : '🎙️ Live');
    },
    onToolCall: async (name, args) => {
      if (name === 'mb_pause_listening') {
        setTimeout(() => setLivePauseUi(true), 1800);
        return { ok: true, paused: true, note: 'Microfono messo in pausa silenziosa.' };
      }
      if (name === 'mb_find_exchange_matches') {
        const sp = String(args?.sport || 'all').toLowerCase();
        const minO = Number(args?.min_odd || 1.2);
        const maxO = Number(args?.max_odd || 50);
        const dFlt = String(args?.date_filter || 'all').toLowerCase();
        const isBsk = (x) => /nba|euroleg|basket/i.test(`${x.sport || ''} ${x.competition || x.league || ''}`);
        const isTen = (x) => /tennis|atp|wta/i.test(`${x.sport || ''} ${x.competition || x.league || ''}`);
        const todayIso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());
        const tomorrowIso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(Date.now() + 86400000));
        // HC-215: Elena aggiorna DA SOLA le quote Exchange live se il pool è vuoto o manca lo sport richiesto (NBA/Tennis)!
        const curPool = Array.isArray(exchangeOddsPool) ? exchangeOddsPool : [];
        const needSportSync =
          !curPool.length ||
          (sp === 'basketball' && !curPool.some(isBsk)) ||
          (sp === 'tennis' && !curPool.some(isTen)) ||
          (sp === 'all' && !curPool.some(isBsk));
        if (needSportSync && typeof loadLiveExchangeOdds === 'function') {
          appendCoachBubble('assistant', '📡 Aggiorno al volo le quote live di Calcio, NBA e Tennis sull\'Exchange...', 'Sync Live');
          try { await loadLiveExchangeOdds(true); } catch {}
        }
        const pool = Array.isArray(exchangeOddsPool) ? exchangeOddsPool : [];
        const computeRealRating = (bo, lo) => {
          if (bo <= 1.01 || lo <= 1.01) return 0;
          const laySt = bo / (lo - 0.05);
          return Number(((1 + (laySt * 0.95 - 1)) * 100).toFixed(1));
        };
        const getEventRomeDate = (x) => {
          const iso = x.startTime || x.start_time_utc || x.commenceTime || '';
          if (!iso) return '';
          try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(iso)); } catch { return ''; }
        };
        const getEventTimeLabel = (x) => {
          const iso = x.startTime || x.start_time_utc || x.commenceTime || '';
          if (!iso) return '';
          try {
            const d = new Date(iso);
            return d.toLocaleString('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
          } catch { return ''; }
        };
        const filtered = pool
          .filter((x) => {
            const bo = Number(x.backOdd || 0);
            const lo = Number(x.layOdd || 0);
            if (bo < minO || bo > maxO || lo <= 1.05) return false;
            if (sp === 'basketball' && !isBsk(x)) return false;
            if (sp === 'tennis' && !isTen(x)) return false;
            if (sp === 'soccer' && (isBsk(x) || isTen(x))) return false;
            if (dFlt === 'today' || dFlt === 'tomorrow') {
              const evDay = getEventRomeDate(x);
              if (evDay && evDay !== (dFlt === 'today' ? todayIso : tomorrowIso)) return false;
            }
            return true;
          })
          .map((x) => {
            const bo = Number(x.backOdd || 0);
            const lo = Number(x.layOdd || 0);
            const rt = Number(x.rating || x.rating_pct || 0) > 10 ? Number(x.rating || x.rating_pct) : computeRealRating(bo, lo);
            return {
              sport: isBsk(x) ? 'Basket' : isTen(x) ? 'Tennis' : 'Calcio',
              match: x.match || `${x.home || ''} - ${x.away || ''}`,
              lega: x.competition || x.league || '',
              data_ora: getEventTimeLabel(x),
              esito: x.selection || x.outcome || '',
              punta: bo,
              banca: lo,
              rating_pct: rt,
            };
          })
          .sort((a, b) => b.rating_pct - a.rating_pct)
          .slice(0, 5);
        if (filtered.length) {
          const lines = filtered.map((m) => `• **${m.match}** (${m.lega}${m.data_ora ? ` • ${m.data_ora}` : ''}) — ${m.esito} • Punta **@${m.punta}** / Banca **@${m.banca}** (Rating **${m.rating_pct}%**)`);
          appendCoachBubble('assistant', `🔍 **Partite trovate sull'Exchange${dFlt === 'today' ? ' (Oggi)' : ''}:**\n${lines.join('\n')}`, 'Quote Live');
        }
        return { ok: true, count: filtered.length, matches: filtered };
      }
      if (name === 'mb_calculate_bet') {
        const calcOne = (mode, stake, bo, lo, comm) => {
          const S = Math.max(0, Number(stake || 0));
          const B = Math.max(1.01, Number(bo || 1.01));
          const L = Math.max(1.01, Number(lo || 1.01));
          const c = Math.max(0, Math.min(10, Number(comm ?? 5))) / 100;
          const isSnr = String(mode) === 'snr';
          const isReal = String(mode) === 'real_bonus';
          const layStake = isSnr ? (S * (B - 1)) / (L - c) : (S * B) / (L - c);
          const liability = layStake * (L - 1);
          const profitBook = isSnr ? (S * (B - 1) - liability) : isReal ? (S * B - liability) : (S * (B - 1) - liability);
          const profitExch = isSnr || isReal ? (layStake * (1 - c)) : (layStake * (1 - c) - S);
          return { layStake, liability, profitBook, profitExch, netProfit: Math.min(profitBook, profitExch) };
        };
        const commPct = Number(args?.commission_pct ?? 5);
        const c = Math.max(0, Math.min(10, commPct)) / 100;
        const alreadyLay = Math.max(0, Number(args?.already_layed_stake || 0));
        const alreadyOdd = Number(args?.already_layed_odd || args?.lay_odd || 0);
        const bo = Math.max(1.01, Number(args?.back_odd || 1.01));
        const lo = Math.max(1.01, Number(args?.lay_odd || 1.01));
        const S = Math.max(0, Number(args?.stake || 0));

        // HC-216: BANCATA PARZIALE ESATTA (es. già abbinati 20€ @3.15, calcola subito la parte residua @3.20!)
        if (alreadyLay > 0 && alreadyOdd > 1.01) {
          const isSnr = String(args?.mode) === 'snr';
          const isReal = String(args?.mode) === 'real_bonus';
          const bookWinGross = isSnr ? S * (bo - 1) : S * bo;
          const liab1 = alreadyLay * (alreadyOdd - 1);
          const exchWin1 = alreadyLay * (1 - c);
          // Bilancia i due esiti: (bookWinGross - liab1 - lay2*(lo-1)) == (exchWin1 + lay2*(1-c) - (isSnr||isReal ? 0 : S))
          const rhsBase = isSnr || isReal ? exchWin1 : (exchWin1 - S);
          const remLay = Math.max(0, (bookWinGross - liab1 - rhsBase) / (lo - c));
          const remLiab = remLay * (lo - 1);
          const totalNet = Math.min(bookWinGross - liab1 - remLiab, rhsBase + remLay * (1 - c));
          const outObj = {
            ok: true,
            tipo: 'bancata_parziale_residua',
            gia_abbinati_eur: Number(alreadyLay.toFixed(2)),
            gia_abbinati_quota: Number(alreadyOdd.toFixed(2)),
            bancata_residua_eur: Number(remLay.toFixed(2)),
            responsabilita_residua_eur: Number(remLiab.toFixed(2)),
            profitto_netto_totale_eur: Number(totalNet.toFixed(2)),
            commissione_pct: commPct,
          };
          const extra = `Già abbinati ${alreadyLay.toFixed(2)} € @${alreadyOdd.toFixed(2)} → Completa ora bancando ${outObj.bancata_residua_eur.toFixed(2)} € @${lo.toFixed(2)}`;
          updatePinnedCalcBar('BANCATA RESIDUA (PARZIALE)', outObj.bancata_residua_eur, lo, outObj.responsabilita_residua_eur, outObj.profitto_netto_totale_eur, commPct, extra);
          appendCoachBubble(
            'assistant',
            `🧮 **Bancata Residua Esatta (Parziale):**\n• Già abbinati: **${alreadyLay.toFixed(2)} €** @${alreadyOdd.toFixed(2)}\n• **Banca ORA il residuo:** **${outObj.bancata_residua_eur.toFixed(2)} €** @${lo.toFixed(2)} (comm. ${commPct}%)\n• **Responsabilità residua:** **${outObj.responsabilita_residua_eur.toFixed(2)} €**\n• **Esito netto totale garantito:** **${outObj.profitto_netto_totale_eur >= 0 ? '+' : ''}${outObj.profitto_netto_totale_eur.toFixed(2)} €**`,
            'Calcolatore Parziale'
          );
          return outObj;
        }

        const r1 = calcOne(args?.mode, S, bo, lo, commPct);
        let totalLay = r1.layStake;
        let totalLiab = r1.liability;
        let totalNet = r1.netProfit;
        let combined = false;
        if (Number(args?.second_stake || 0) > 0) {
          combined = true;
          const r2 = calcOne(args?.second_mode || args?.mode, args?.second_stake, args?.second_back_odd || bo, lo, commPct);
          totalLay += r2.layStake;
          totalLiab += r2.liability;
          totalNet += r2.netProfit;
        }
        const outObj = {
          ok: true,
          bancata_unica_eur: Number(totalLay.toFixed(2)),
          responsabilita_eur: Number(totalLiab.toFixed(2)),
          profitto_netto_eur: Number(totalNet.toFixed(2)),
          multi_bonus_combinati: combined,
          commissione_pct: commPct,
        };
        updatePinnedCalcBar(
          combined ? 'CALCOLO ATTIVO (BANCATA UNICA 2 BONUS)' : 'CALCOLO ATTIVO IN PRIMO PIANO',
          outObj.bancata_unica_eur,
          lo,
          outObj.responsabilita_eur,
          outObj.profitto_netto_eur,
          commPct,
          `Punta ${S.toFixed(0)} € @${bo.toFixed(2)}${combined ? ` + ${Number(args.second_stake).toFixed(0)} € @${Number(args.second_back_odd || bo).toFixed(2)}` : ''}`
        );
        appendCoachBubble(
          'assistant',
          `🧮 **Calcolo Esatto${combined ? ' (Bancata Unica 2 Bonus)' : ''}:**\n• **Banca sull'Exchange:** **${outObj.bancata_unica_eur.toFixed(2)} €** @${lo.toFixed(2)} (comm. ${commPct}%)\n• **Responsabilità richiesta:** **${outObj.responsabilita_eur.toFixed(2)} €**\n• **Esito netto garantito:** **${outObj.profitto_netto_eur >= 0 ? '+' : ''}${outObj.profitto_netto_eur.toFixed(2)} €**`,
          'Calcolatore Esatto'
        );
        return outObj;
      }
      if (name === 'mb_open_section' && args?.tab) {
        switchTab(String(args.tab));
        if (String(args.tab) === 'promos') fetchCloudPromos().catch(() => {});
        return { ok: true, opened: args.tab };
      }
      if (name === 'mb_open_promo') {
        switchTab('promos');
        fetchCloudPromos().catch(() => {});
        const idx = Math.max(0, Number(args?.promo_number || 1) - 1);
        const picked = allPromos[idx];
        if (picked && typeof openPromoGuideModal === 'function') {
          setTimeout(() => openPromoGuideModal(picked), 220);
          return { ok: true, openedPromo: picked.operatore || picked.operator || 'Promo' };
        }
        return { ok: true, openedTab: 'promos', count: allPromos.length };
      }
      if (name === 'mb_update_promo_stage' && args?.operatore && args?.stage) {
        const saved = upsertClientPromoStage(args);
        if (saved) {
          appendCoachBubble('assistant', `📌 Scheda Cliente aggiornata: **${saved.operatore}** → \`${saved.stage}\` (${saved.bonus_type}${saved.bonus_amount ? ` ${saved.bonus_amount}€` : ''}).`, 'Scheda Cliente');
        }
        return { ok: true, saved };
      }
      if (name === 'mb_save_client_note' && args?.note) {
        const cleanNote = String(args.note).trim().slice(0, 120);
        if (cleanNote) {
          if (!Array.isArray(state.coachMemory)) state.coachMemory = [];
          const entry = `[${new Date().toISOString().slice(5, 10)}] ${cleanNote}`;
          if (!state.coachMemory.includes(entry)) {
            state.coachMemory.push(entry);
            state.coachMemory = state.coachMemory.slice(-12);
            saveState(state);
            updateCoachMemoryBadge();
          }
        }
        return { ok: true, savedNote: cleanNote };
      }
      return { ok: false };
    },
    onEnd: () => {
      const curName = getCoachShortName(activeCoachPersona);
      if (btn) btn.textContent = `📞 Parla Live con ${curName}`;
      if (muteBtn) muteBtn.classList.add('hidden');
      setCoachAvatarState('idle');
    },
  });
});
document.getElementById('btnCloseCoachTab')?.addEventListener('click', () => {
  stopCoachSpeech();
  if (window.PronoSmartCoach3D?.isLiveCallActive?.()) {
    window.PronoSmartCoach3D.stopLiveCall();
  }
  switchTab('start');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.getElementById('btnCoachMic')?.addEventListener('click', startCoachVoiceDictation);
document.getElementById('btnCoachStageMic')?.addEventListener('click', startCoachVoiceDictation);
document.getElementById('btnPipMic')?.addEventListener('click', startCoachVoiceDictation);
document.getElementById('btnPipOpenFull')?.addEventListener('click', () => {
  hideFloatingCoachPip();
  switchTab('coach');
});
document.getElementById('btnPipMute')?.addEventListener('click', () => {
  if (window.speechSynthesis?.speaking) {
    stopCoachSpeech();
  } else {
    const txt = document.getElementById('mbPipBubble')?.textContent || '';
    if (txt) animateAndSpeakCoachReply(txt);
  }
});
document.getElementById('btnPipClose')?.addEventListener('click', () => {
  coachGpsActive = false;
  stopCoachSpeech();
  hideFloatingCoachPip();
});

// Trascinamento fluido con mouse o dito del Mini-Coach GPS (#mbFloatingCoachPip)
(function initDraggableCoachPip() {
  const pip = document.getElementById('mbFloatingCoachPip');
  const head = pip?.querySelector('.coach-pip-head');
  if (!pip || !head) return;
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;
  head.addEventListener('pointerdown', (e) => {
    if (e.target?.closest?.('button')) return;
    dragging = true;
    const rect = pip.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    pip.style.right = 'auto';
    pip.style.bottom = 'auto';
    pip.style.left = `${rect.left}px`;
    pip.style.top = `${rect.top}px`;
    head.setPointerCapture?.(e.pointerId);
  });
  head.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const maxX = Math.max(8, window.innerWidth - pip.offsetWidth - 8);
    const maxY = Math.max(8, window.innerHeight - pip.offsetHeight - 8);
    const nx = Math.min(maxX, Math.max(8, e.clientX - offsetX));
    const ny = Math.min(maxY, Math.max(8, e.clientY - offsetY));
    pip.style.left = `${nx}px`;
    pip.style.top = `${ny}px`;
  });
  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    try { head.releasePointerCapture?.(e.pointerId); } catch {}
  };
  head.addEventListener('pointerup', endDrag);
  head.addEventListener('pointercancel', endDrag);
})();
// Pre-carica lista voci italiane del browser appena pronte
try { window.speechSynthesis?.getVoices(); window.speechSynthesis?.addEventListener?.('voiceschanged', () => window.speechSynthesis.getVoices()); } catch {}

document.getElementById('mbCoachForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = document.getElementById('mbCoachInput')?.value || '';
  sendCoachMessage(val);
});
document.querySelectorAll('#mbCoachQuickRow [data-coach-q]').forEach((b) => {
  b.addEventListener('click', () => sendCoachMessage(b.dataset.coachQ));
});
document.getElementById('btnClearCoachChat')?.addEventListener('click', () => {
  stopCoachSpeech();
  mbCoachHistory = [];
  const p = COACH_PERSONAS[activeCoachPersona] || COACH_PERSONAS.marco;
  const box = document.getElementById('mbCoachMessages');
  if (box) {
    box.innerHTML = `
      <div class="item-card" style="margin:0; border-color:rgba(74,222,128,0.4); background:rgba(34,197,94,0.09);">
        <strong style="color:#4ade80; font-size:12px;">${p.icon} ${p.name} • Matched Betting PRO</strong>
        <div style="font-size:13px; margin-top:4px; line-height:1.5;">${p.greeting}</div>
      </div>
    `;
  }
});

initEvents();
renderAll();
initCloudSync();

// HC-35: Live-Sync automatico anche su Matched Betting PRO (Email Promo + Quote Exchange TTL + Sync multi-scheda)
let __mbLastAutoSyncMs = Date.now();
const runMbSilentLiveSync = async () => {
  if (document.visibilityState !== 'visible') return;
  __mbLastAutoSyncMs = Date.now();
  await fetchCloudPromos();
  await loadLiveExchangeOdds(false);
  updateLiveExchangeBadge();
  await runAutoSettleOpenOperations(false);
};
setTimeout(() => runAutoSettleOpenOperations(false), 3500);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && (Date.now() - __mbLastAutoSyncMs) > 60_000) {
    runMbSilentLiveSync();
  }
});
setInterval(() => {
  runMbSilentLiveSync();
}, 5 * 60 * 1000);
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY && e.newValue) {
    state = loadState();
    renderAll();
  }
});


// HC-50c: Orologio Digitale al Quarzo Live (Europe/Rome) in Matched Betting PRO
(function initMbQuartzClock() {
  const hmEl = document.getElementById('mbQcHm');
  const secEl = document.getElementById('mbQcSec');
  const dateEl = document.getElementById('mbQcDate');
  if (!hmEl || !secEl) return;
  const days = ['DOM', 'LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB'];
  const months = ['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC'];
  const tick = () => {
    const now = new Date();
    try {
      const parts = new Intl.DateTimeFormat('it-IT', {
        timeZone: 'Europe/Rome',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        day: '2-digit',
        month: 'numeric',
        year: 'numeric',
        weekday: 'short',
        hour12: false,
      }).formatToParts(now);
      const get = (t) => parts.find((p) => p.type === t)?.value || '';
      const hh = get('hour').padStart(2, '0');
      const mm = get('minute').padStart(2, '0');
      const ss = get('second').padStart(2, '0');
      const dd = get('day').padStart(2, '0');
      const moIdx = Math.max(0, Math.min(11, Number(get('month')) - 1));
      const yy = get('year');
      const wd = String(get('weekday') || '').replace('.', '').toUpperCase().slice(0, 3) || days[now.getDay()];
      hmEl.textContent = `${hh}:${mm}`;
      secEl.textContent = ss;
      if (dateEl) dateEl.textContent = `${wd} ${dd} ${months[moIdx]} ${yy} • IT`;
    } catch {
      hmEl.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      secEl.textContent = String(now.getSeconds()).padStart(2, '0');
      if (dateEl) dateEl.textContent = `${days[now.getDay()]} ${String(now.getDate()).padStart(2, '0')} ${months[now.getMonth()]} ${now.getFullYear()}`;
    }
  };
  tick();
  setInterval(tick, 1000);
})();
