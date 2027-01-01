// HC-184: Motore Internazionale IT / EN — PronoSmart Studio (Zero-Regression, Reversibile 100%)
// Salva la lingua in localStorage ('ps_lang_v1'), supporta ?lang=en / ?lang=it e traduce sia
// elementi statici che card/modali generate dinamicamente, ripristinando l'italiano originale 1:1.

const LANG_STORAGE_KEY = 'ps_lang_v1';

// 1) Dizionario Esatto (stringhe intere o frasi ricorrenti UI)
const EXACT_IT_TO_EN = new Map([
  // Sidebar
  ['OPERATIVITÀ & ANALISI', 'OPERATIONS & ANALYTICS'],
  ['AREA VIP', 'VIP AREA'],
  ['STRUMENTI & ACCOUNT', 'TOOLS & ACCOUNT'],
  ['CABINA ADMIN', 'ADMIN COCKPIT'],
  ['🎯 Generatore Multiple', '🎯 Acca Generator'],
  ['📅 Palinsesto di Oggi', '📅 Today’s Schedule'],
  ['🌍 Campionati & Classifiche', '🌍 Leagues & Standings'],
  ['🔍 Analisi Complete & Top 4', '🔍 Full Analyses & Top 4'],
  ['🏆 Classifica Multigol & Over', '🏆 Multigoal & Over Rankings'],
  ['🧮 Sistemi Ridotti Integrali', '🧮 Reduced Systems'],
  ['📈 Trading Sportivo Exchange', '📈 Exchange Sports Trading'],
  ['📈 Masaniello & D’Alembert', '📈 Masaniello & D’Alembert'],
  ['⚡ Masaniello Automatico', '⚡ Auto Masaniello'],
  ['📐 Progressioni PRO (6 Sistemi)', '📐 PRO Progressions (6 Systems)'],
  ['📒 Registro Giocate & Bankroll', '📒 Bet Ledger & Bankroll'],
  ['🏛️ Ricerca Storica & Almanacco', '🏛️ Historical Almanac'],
  ['📊 Dati Reali & Stato PRO', '📊 Real Data & PRO Status'],
  ['💎 Matched Betting PRO', '💎 Matched Betting PRO'],
  ['🔔 Avvisi Telefono', '🔔 Phone Alerts'],
  ['🔗 Invita Amici (Referral 10g)', '🔗 Invite Friends (10d Referral)'],
  ['👤 Profilo & Pass 14g', '👤 Profile & 14d Pass'],
  ['ℹ️ Informazioni & Guida', 'ℹ️ Info & Guide'],
  ['🛡️ Area CEO / Admin', '🛡️ CEO / Admin Area'],
  ['↻ Aggiorna Quote & Partite', '↻ Refresh Odds & Matches'],
  ['🚪 Esci (Logout)', '🚪 Sign Out (Logout)'],
  ['Verifica accesso...', 'Checking access...'],

  // Hero & Nav Cards
  ['COACH AI VOCALE • 24/7', 'VOICE AI COACH • 24/7'],
  ['🎙️ Assistente Virtuale', '🎙️ Virtual Assistant'],
  ['Parla a voce o chiedi qualsiasi cosa', 'Speak or ask anything'],
  ['STATISTICHE 58 CAMPIONATI', '58 LEAGUES STATISTICS'],
  ['Dati reali di mercato & Beta Access', 'Real market data & Beta Access'],
  ['ANALISI STAGIONALE PURA • ZERO COPPE • SCUDO ANTI-ESUBERO', 'PURE SEASON STATS • NO CUPS • OVERFLOW SHIELD'],
  ['Radar Statistico PronoSmart Studio', 'PronoSmart Studio Statistical Radar'],
  ['● ALERT LIVE ATTIVO 24/7', '● 24/7 LIVE ALERTS ACTIVE'],
  ['Radar Segnali Live', 'Live Signals Radar'],
  ['2 Rossi • Favorita a Zero Gol • Gol 1°T & Assedio', '2 Red Cards • Favorite 0 Goals • 1H Goal & Siege'],
  ['Strumento 1', 'Tool 1'],
  ['Generatore Multiple', 'Acca Generator'],
  ['Multipla 2-3-4 & SuperCombo', 'Acca 2-3-4+ & SuperCombo'],
  ['Multipla x2–x15 & SuperCombo', 'Acca x2–x15 & SuperCombo'],
  ['Schedine AI da x2 a x15 eventi • Combo Stessa Partita', 'AI Slips from x2 to x15 picks • Same-Match Combos'],
  ['Strumento 2', 'Tool 2'],
  ['Masaniello Pro & D\'Alembert', 'Masaniello Pro & D\'Alembert'],
  ['Gestione cassa salvata per account', 'Cloud-saved bankroll management'],
  ['6 Progressioni • Auto o Manuale', '6 Progressions • Auto or Manual'],
  ['📐 Progressioni PRO', '📐 PRO Progressions'],
  ['Automatico AI', 'AI Automatic'],
  ['Palinsesto Completo • 108 Campionati', 'Full Schedule • 109 Leagues'],
  ['📅 Partite di Oggi & Quote Live', '📅 Today’s Matches & Live Odds'],
  ['Tutti i campionati del giorno con trend e variazioni quota in tempo reale', 'All daily leagues with real-time odds trends & movements'],
  ['↻ Ricarica Ora', '↻ Reload Now'],
  ['← Torna alla Dashboard', '← Back to Dashboard'],
  ['← Torna alla Dashboard (Home)', '← Back to Dashboard (Home)'],
  ['← Dashboard', '← Dashboard'],
  ['🔊 Suoni UI', '🔊 UI Sounds'],
  ['SuperCombo (Stessa Partita)', 'SuperCombo (Same Match)'],
  ['Quota Alta', 'High Odds'],
  ['Più Probabilità', 'Higher Probability'],
  ['Generatore Multiple & SuperCombo', 'Acca & SuperCombo Generator'],
  ['Scegli World o Europa, attiva eventuali filtri e genera la tua multipla o SuperCombo pronta da giocare.', 'Choose World or Europe, enable filters, and generate your ready-to-play Acca or SuperCombo.'],
  ['Esplora classifiche UEFA e forma 6 gare anche fuori palinsesto', 'Explore world standings and 6-match form anytime'],

  // Gate Banner & Auth / Login Modal
  ['Sblocca la Prova Gratuita di 7 Giorni (senza carta)', 'Unlock Your 7-Day Free Trial (No Card Required)'],
  ['Inserisci Nome, Cognome ed Email per provare Generatore Multiple, SuperCombo, Top 4 Testa-Coda e salvare i tuoi piani Masaniello Pro.', 'Enter your First Name, Last Name, and Email to try the Acca Generator, SuperCombo, Top 4 Picks, and save your Masaniello Pro plans.'],
  ['Attiva 7 Giorni Gratis', 'Activate 7 Free Days'],
  ['Accesso PronoSmart Studio', 'PronoSmart Studio Access'],
  ['Prova 7 Giorni Gratis', '7-Day Free Trial'],
  ['Già iscritto? Accedi', 'Already registered? Sign In'],
  ['Nome *', 'First Name *'],
  ['Cognome *', 'Last Name *'],
  ['Email valida *', 'Valid Email *'],
  ['📄 Apri e Leggi Informativa (18+ & Privacy)', '📄 Open & Read Legal Notice (18+ & Privacy)'],
  ['🔒 Apri l\'Informativa per sbloccare la spunta', '🔒 Open the Legal Notice to unlock the checkbox'],
  ['Dichiaro di avere 18+ anni, accetto Termini e Informativa Privacy (inclusa verifica tecnica anonimizzata anti-duplicazione prova del dispositivo/ID Telegram). *', 'I confirm I am 18+, accept the Terms and Privacy Policy (including anonymized technical anti-abuse device check). *'],
  ['Acconsento a ricevere aggiornamenti statistici, offerte e comunicazioni PronoSmart via email (facoltativo).', 'I agree to receive statistical updates, offers, and PronoSmart emails (optional).'],
  ['Inizia 7 Giorni Gratis', 'Start 7 Free Days'],
  ['Anteprima Locale Immediata', 'Instant Local Preview'],
  ['La tua Email già registrata *', 'Your registered Email *'],
  ['Password *', 'Password *'],
  ['Confermo di avere 18+ anni e di aver letto Termini e Informativa Privacy. *', 'I confirm I am 18+ and have read the Terms and Privacy Policy. *'],
  ['Accedi Subito', 'Sign In Now'],
  ['Invia Link via Email', 'Send Magic Link via Email'],
  ['🔗 Link Invito Amici (Valido 10 Giorni • Auto-Aggiornante)', '🔗 Friend Invite Link (Valid 10 Days • Auto-Updating)'],
  ['Genera & Copia Link 10g', 'Generate & Copy 10d Link'],

  // Generatore & Controlli
  ['Genera Multipla', 'Generate Acca'],
  ['Genera Giocata', 'Generate Slip'],
  ['⚡ Genera Multipla', '⚡ Generate Acca'],
  ['⚡ Genera Giocata', '⚡ Generate Slip'],
  ['🔄 Nuova Variante', '🔄 New Variant'],
  ['Più Probabile', 'Most Probable'],
  ['Quota Desiderata', 'Target Odds'],
  ['Multipla', 'Accumulator'],
  ['SuperCombo', 'SuperCombo'],
  ['Europa', 'Europe'],
  ['Mondo', 'World'],
  ['Europa + Mondo', 'Europe + World'],
  ['🌍 Europa + Mondo', '🌍 Europe + World'],
  ['Solo Capoliste', 'Leaders Only'],
  ['Solo Capoliste (1ª)', 'Leaders Only (1st)'],
  ['Top 4 Testa-Coda', 'Top 4 vs Bottom'],
  ['Solo Value Bet', 'Value Bets Only'],
  ['Tutte', 'All'],
  ['Tutti', 'All'],
  ['OGGI', 'TODAY'],
  ['DOMANI', 'TOMORROW'],
  ['Oggi', 'Today'],
  ['Domani', 'Tomorrow'],
  ['Tutti i giorni', 'All days'],
  ['🎯 Cambia Mercato', '🎯 Change Market'],
  ['🔄 Cambia Subito', '🔄 Swap Now'],
  ['🔍 Scegli Partita', '🔍 Pick Match'],
  ['📋 Copia Schedina', '📋 Copy Slip'],
  ['📒 Salva nel Registro', '📒 Save to Ledger'],
  ['Quota Totale', 'Total Odds'],
  ['Quota Totale Giocata', 'Total Slip Odds'],
  ['Puntata', 'Stake'],
  ['Vincita Potenziale', 'Potential Return'],
  ['Cassa', 'Bankroll'],
  ['Cassa Disponibile', 'Available Bankroll'],
  ['Cassa Iniziale', 'Starting Bankroll'],
  ['Bilancio Netto', 'Net Profit'],
  ['Esito', 'Outcome'],
  ['In attesa', 'Pending'],
  ['Vinta', 'Won'],
  ['Persa', 'Lost'],
  ['✅ Vinta', '✅ Won'],
  ['❌ Persa', '❌ Lost'],
  ['✕ Chiudi', '✕ Close'],
  ['Chiudi', 'Close'],
  ['Salva', 'Save'],
  ['Conferma', 'Confirm'],
  ['Annulla', 'Cancel'],
  ['Invia', 'Send'],

  // Scheda Squadra & Classifiche
  ['Scheda Squadra', 'Team Sheet'],
  ['PROFILO STAGIONALE GENERALE (C = Casa • T = Trasferta)', 'OVERALL SEASON PROFILE (H = Home • A = Away)'],
  ['Quote Bookmaker Partita', 'Match Bookmaker Odds'],
  ['Risultati Esatti Più Probabili', 'Most Likely Correct Scores'],
  ['← Torna alla Scheda Squadra', '← Back to Team Sheet'],
  ['Classifica Completa', 'Full Standings'],
  ['CASA', 'HOME'],
  ['TRASF.', 'AWAY'],
  ['TRASFERTA', 'AWAY'],
  ['Casa', 'Home'],
  ['Trasferta', 'Away'],
  ['Doppia Chance', 'Double Chance'],
  ['1° Tempo', '1st Half'],
  ['2° Tempo', '2nd Half'],
  ['Cartellini', 'Cards'],
  ['Corner', 'Corners'],
  ['Multigol', 'Multigoals'],
  ['Sistemi Ridotti Integrali', 'Reduced Systems'],
  ['🃏 Colonna Jolly Recupero', '🃏 Recovery Joker Slip'],
  ['⚡ Completa Auto', '⚡ Auto-Fill'],
  ['🧹 Svuota', '🧹 Clear'],
  ['← Conferma Scelte & Torna ai Sistemi', '← Confirm Picks & Back to Systems'],

  // Masaniello & Piani
  ['INFORMAZIONI PIANO', 'PLAN INFORMATION'],
  ['PANNELLO DI CONTROLLO', 'CONTROL PANEL'],
  ['PANNELLO IN LIVE', 'LIVE PANEL'],
  ['SCHEDINA GENERATA', 'GENERATED SLIP'],
  ['Piani Salvati', 'Saved Plans'],
  ['Crea Nuovo Piano', 'Create New Plan'],
  ['Apri Piano', 'Open Plan'],
  ['Elimina Piano', 'Delete Plan'],

  // Footer & Modale Legale
  ['Privacy Policy', 'Privacy Policy'],
  ['Cookie Policy', 'Cookie Policy'],
  ['Termini & Condizioni', 'Terms & Conditions'],
  ['Disclaimer & Termini', 'Disclaimer & Terms'],
  ['18+ & AGCOM', '18+ & Compliance'],
  ['📄 Informativa Completa & Termini', '📄 Full Legal Notice & Terms'],
  ['📄 Apri Informativa Completa', '📄 Open Full Legal Notice'],
  ['📄 Documenti Legali, Privacy & Termini (18+)', '📄 Legal Documents, Privacy & Terms (18+)'],
  ['✅ Ho letto l\'Informativa — Conferma e Spunta', '✅ I have read the Legal Notice — Confirm'],
  ['ⓘ Informazioni — PronoSmart Studio', 'ⓘ Information — PronoSmart Studio'],
]);

// 2) Sostituzioni parziali sicure per stringhe dinamiche (es. date, etichette composte)
const PARTIAL_IT_TO_EN = [
  [/\bCaricamento dati statistici del giorno\.\.\./g, 'Loading daily statistical data...'],
  [/\bTutte le Sessioni Analizzate\b/g, 'All Analyzed Sessions'],
  [/\bTutti i Campionati\b/g, 'All Leagues'],
  [/\bCampionati del giorno\b/g, 'Today’s Leagues'],
  [/\bSolo Live\b/g, 'Live Only'],
  [/\bSala Radar Live\b/g, 'Live Radar Room'],
  [/\bQuote in Movimento\b/g, 'Moving Odds'],
  [/\bVerde = sale\b/g, 'Green = rising'],
  [/\bRossa = scende\b/g, 'Red = dropping'],
  [/\bPartite di Oggi\b/g, 'Today’s Matches'],
  [/\bVedi Classifica Completa\b/g, 'View Full Standings'],
  [/\bSelezionate:\b/g, 'Selected:'],
  [/\bpartite\b/g, 'matches'],
  [/\bcampionati\b/g, 'leagues'],
  [/\bQuota ~?/g, 'Odds '],
  [/\bForza Segnale\b/g, 'Signal Strength'],
  [/\bPronto • Parla pure liberamente!\b/g, 'Ready • Speak freely!'],
  [/\bMic Aperto\b/g, 'Mic Open'],
  [/\bCambia\b/g, 'Switch'],
  [/\bTutti i diritti riservati\./g, 'All rights reserved.'],
];

const PLACEHOLDER_IT_TO_EN = new Map([
  ['🔍 Cerca squadra...', '🔍 Search team...'],
  ['🔍 Cerca squadra o campionato...', '🔍 Search team or league...'],
  ['Cerca squadra...', 'Search team...'],
  ['Inserisci la tua password', 'Enter your password'],
  ['nome@esempio.it', 'name@example.com'],
  ['Premi Genera per ottenere il link valido 10 giorni...', 'Click Generate to create a 10-day invite link...'],
  ['Scrivi o parla (es. \'4 partite multigol 1-3\', \'cancella\', \'esci\')...', 'Type or speak (e.g. \'4 matches multigoal 1-3\', \'clear\', \'exit\')...'],
]);

const originalTextMap = new WeakMap();
const originalPlaceholderMap = new WeakMap();

let currentLang = 'it';
let observer = null;
let applyScheduled = false;

function translateStringToEn(raw) {
  if (!raw || !raw.trim()) return raw;
  const lead = raw.match(/^\s*/)?.[0] || '';
  const trail = raw.match(/\s*$/)?.[0] || '';
  const trimmed = raw.trim();

  if (EXACT_IT_TO_EN.has(trimmed)) {
    return `${lead}${EXACT_IT_TO_EN.get(trimmed)}${trail}`;
  }

  let out = trimmed;
  let changed = false;
  for (const [rx, repl] of PARTIAL_IT_TO_EN) {
    const next = out.replace(rx, repl);
    if (next !== out) {
      out = next;
      changed = true;
    }
  }
  return changed ? `${lead}${out}${trail}` : raw;
}

function shouldSkipNode(node) {
  const p = node.parentElement;
  if (!p) return true;
  const tag = p.tagName;
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'PRE') return true;
  if (p.closest('.ps-lang-switch')) return true;
  if (p.closest('#psQuartzClock')) return true;
  return false;
}

function applyLangToSubtree(root, lang) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (shouldSkipNode(node)) continue;
    if (!originalTextMap.has(node)) {
      originalTextMap.set(node, node.nodeValue);
    }
    const orig = originalTextMap.get(node);
    if (lang === 'it') {
      if (node.nodeValue !== orig) node.nodeValue = orig;
    } else {
      const tr = translateStringToEn(orig);
      if (node.nodeValue !== tr) node.nodeValue = tr;
    }
  }

  if (root.querySelectorAll) {
    root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
      if (!originalPlaceholderMap.has(el)) {
        originalPlaceholderMap.set(el, el.getAttribute('placeholder') || '');
      }
      const origPh = originalPlaceholderMap.get(el);
      if (lang === 'it') {
        if (el.getAttribute('placeholder') !== origPh) el.setAttribute('placeholder', origPh);
      } else if (PLACEHOLDER_IT_TO_EN.has(origPh)) {
        const trPh = PLACEHOLDER_IT_TO_EN.get(origPh);
        if (el.getAttribute('placeholder') !== trPh) el.setAttribute('placeholder', trPh);
      }
    });
  }
}

function updateLangButtons(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-ps-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.psLang === lang);
    btn.setAttribute('aria-pressed', btn.dataset.psLang === lang ? 'true' : 'false');
  });
  // Switch bilingual legal panes inside #privacyDocModal
  document.querySelectorAll('[data-legal-lang]').forEach((el) => {
    el.classList.toggle('hidden', el.dataset.legalLang !== lang);
  });
}

export function setAppLanguage(lang) {
  const safe = lang === 'en' ? 'en' : 'it';
  currentLang = safe;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, safe);
  } catch {
    // ignore storage errors
  }
  updateLangButtons(safe);
  applyLangToSubtree(document.body, safe);
}

export function getAppLanguage() {
  return currentLang;
}

function scheduleDynamicTranslate() {
  if (currentLang !== 'en' || applyScheduled) return;
  applyScheduled = true;
  requestAnimationFrame(() => {
    applyScheduled = false;
    if (currentLang === 'en') {
      applyLangToSubtree(document.body, 'en');
    }
  });
}

function initLegalTabs() {
  const activateTab = (tabName) => {
    const safeTab = ['privacy', 'cookie', 'terms', 'disclaimer'].includes(tabName) ? tabName : 'privacy';
    document.querySelectorAll('[data-legal-tab-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.legalTabBtn === safeTab);
    });
    document.querySelectorAll('[data-legal-pane]').forEach((p) => {
      p.classList.toggle('hidden', p.dataset.legalPane !== safeTab);
    });
  };

  window.openPsLegalModal = (tabName = 'privacy') => {
    activateTab(tabName);
    const modal = document.getElementById('privacyDocModal');
    if (modal) modal.classList.remove('hidden');
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-legal-tab-btn]');
    if (btn) {
      activateTab(btn.dataset.legalTabBtn);
    }
  });

  activateTab('privacy');
}

function initI18n() {
  initLegalTabs();

  document.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-ps-lang]');
    if (!btn) return;
    setAppLanguage(btn.dataset.psLang);
  });

  // Determine initial language: URL param (?lang=en) -> saved localStorage -> default 'it'
  let initial = 'it';
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang === 'en' || urlLang === 'it') {
      initial = urlLang;
    } else {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'it') initial = saved;
    }
  } catch {
    initial = 'it';
  }

  updateLangButtons(initial);
  if (initial === 'en') {
    setAppLanguage('en');
  }

  if (typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(() => {
      scheduleDynamicTranslate();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.psSetLanguage = setAppLanguage;
  window.psGetLanguage = getAppLanguage;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initI18n);
} else {
  initI18n();
}
