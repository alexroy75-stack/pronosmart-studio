// Motore matematico 100% deterministico (mai delegato a LLM)

export function roundToStep(amount, step = 5) {
  const n = Number(amount);
  const s = Number(step) || 5;
  if (!Number.isFinite(n) || n <= 0) return s;
  return Math.max(s, Math.round(n / s) * s);
}

export function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

/**
 * Calcolo copertura classica su Exchange (BetFlag / Betfair)
 */
export function calcExchangeHedge(backStake, backOdd, layOdd, commissionPct = 5) {
  const S = Number(backStake);
  const B = Number(backOdd);
  const L = Number(layOdd);
  const c = Math.max(0, Math.min(20, Number(commissionPct))) / 100;

  if (!(S > 0 && B > 1.01 && L > 1.01)) return null;

  const layStake = (S * B) / (L - c);
  const liability = layStake * (L - 1);
  const netIfBookWins = S * (B - 1) - liability;
  const netIfExchangeWins = layStake * (1 - c) - S;
  const worstNet = Math.min(netIfBookWins, netIfExchangeWins);
  const ratingPct = ((S + worstNet) / S) * 100;

  return {
    mode: 'exchange',
    backStake: round2(S),
    layStake: round2(layStake),
    liability: round2(liability),
    netIfBookWins: round2(netIfBookWins),
    netIfHedgeWins: round2(netIfExchangeWins),
    estimatedCost: round2(Math.max(0, -worstNet)),
    ratingPct: round2(ratingPct),
  };
}

/**
 * Calcolo copertura Punta-Punta (Dutching su 2° operatore ADM diverso)
 * Arrotonda la puntata di copertura a step (default 5 €) per naturalezza
 */
export function calcPuntaPunta(backStake, backOdd, oppositeOdd, roundStep = 5) {
  const S1 = Number(backStake);
  const Q1 = Number(backOdd);
  const Q2 = Number(oppositeOdd);

  if (!(S1 > 0 && Q1 > 1.01 && Q2 > 1.01)) return null;

  const exactS2 = (S1 * Q1) / Q2;
  const S2 = roundStep > 0 ? roundToStep(exactS2, roundStep) : round2(exactS2);
  const totalOutlay = S1 + S2;
  const netIfBook1Wins = S1 * Q1 - totalOutlay;
  const netIfBook2Wins = S2 * Q2 - totalOutlay;
  const worstNet = Math.min(netIfBook1Wins, netIfBook2Wins);
  const ratingPct = ((S1 + worstNet) / S1) * 100;

  return {
    mode: 'punta_punta',
    backStake: round2(S1),
    hedgeStake: round2(S2),
    exactHedgeStake: round2(exactS2),
    liability: round2(S2), // su Punta-Punta l'impegno reale sul fondo coperture è S2
    netIfBookWins: round2(netIfBook1Wins),
    netIfHedgeWins: round2(netIfBook2Wins),
    estimatedCost: round2(Math.max(0, -worstNet)),
    ratingPct: round2(ratingPct),
  };
}

/**
 * Calcolo copertura sequenziale partita per partita (3-4 partite sfalsate)
 * Verifica la responsabilità massima al caso peggiore fino all'ultima partita.
 */
export function calcSequentialPlan(stake, legs, commissionPct = 5) {
  const S = Number(stake);
  const c = Math.max(0, Math.min(20, Number(commissionPct))) / 100;
  if (!(S > 0) || !Array.isArray(legs) || legs.length < 2) return null;

  const totalBookOdd = legs.reduce((acc, l) => acc * Number(l.backOdd || 1), 1);
  const payout = S * totalBookOdd;

  // Calcolo a ritroso standard della bancata sequenziale (dalla partita finale alla 1)
  // Per semplicità trasparente e deterministica:
  // Partita k: lay_k copre il valore atteso fino al payout finale.
  const n = legs.length;
  const layStakes = new Array(n).fill(0);
  const liabilities = new Array(n).fill(0);

  let targetPayout = payout;
  for (let i = n - 1; i >= 0; i -= 1) {
    const L = Number(legs[i].layOdd || legs[i].backOdd * 1.04);
    const layK = targetPayout / (L - c);
    const liabK = layK * (L - 1);
    layStakes[i] = round2(layK);
    liabilities[i] = round2(liabK);
    // Se la partita i si perde sul bookmaker, incassiamo layK*(1-c) sull'Exchange
    targetPayout = layK * (1 - c);
  }

  let cumulativeLiab = 0;
  const breakdown = legs.map((leg, idx) => {
    cumulativeLiab = round2(cumulativeLiab + liabilities[idx]);
    return {
      index: idx + 1,
      matchLabel: leg.matchLabel || `Partita ${idx + 1}`,
      backOdd: Number(leg.backOdd),
      layOdd: Number(leg.layOdd || round2(leg.backOdd * 1.04)),
      layStake: layStakes[idx],
      legLiability: liabilities[idx],
      cumulativeLiability: cumulativeLiab,
    };
  });

  const worstCaseLiability = cumulativeLiab;
  const impliedBookWinProbPct = round2((1 / totalBookOdd) * 100);
  const netIfAllWinOnBook = round2(payout - S - worstCaseLiability);
  const estimatedCost = round2(Math.max(0, -netIfAllWinOnBook));

  return {
    stake: round2(S),
    totalBookOdd: round2(totalBookOdd),
    impliedBookWinProbPct,
    estimatedLoseOnBookPct: round2(100 - impliedBookWinProbPct),
    worstCaseLiability,
    estimatedCost,
    breakdown,
  };
}

/**
 * Filtro GDPR pre-LLM: scarta email/testi con dati sensibili (password, KYC, 2FA, prelievo)
 * ed esegue redazione PII base prima di qualsiasi elaborazione.
 */
const SENSITIVE_KEYWORDS = [
  'password', 'codice di verifica', 'codice 2fa', 'otp', 'documento d\'identità',
  'carta d\'identità', 'kyc', 'verifica conto', 'prelievo confermato', 'iban', 'pin',
];

export function checkAndSanitizePromoText(rawText) {
  const text = String(rawText || '').trim();
  if (!text) return { ok: false, reason: 'Inserisci il testo della promozione.' };
  const lower = text.toLowerCase();
  const hit = SENSITIVE_KEYWORDS.find((kw) => lower.includes(kw));
  if (hit) {
    return {
      ok: false,
      discardedSensitive: true,
      reason: `Testo scartato automaticamente per sicurezza GDPR (rilevato contenuto sensibile: "${hit}"). Nessun dato salvato.`,
    };
  }
  const redacted = text
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[EMAIL_RIMOSSE]')
    .replace(/https?:\/\/\S+/gi, '[URL_RIMOSSO]');
  return { ok: true, sanitizedText: redacted };
}

/**
 * Estrazione euristica locale di anteprima (nel Modulo 6 sarà affiancata dall'LLM Structured Output)
 */
export function parsePromoHeuristic(sanitizedText, fallbackOperator = 'Operatore ADM') {
  const text = String(sanitizedText || '');
  const lower = text.toLowerCase();

  const knownBrands = [
    ['888sport', ['888sport', '888casino']],
    ['AdmiralBet', ['admiralbet', 'admiral bet']],
    ['bet365', ['bet365']],
    ['Betfair', ['betfair']],
    ['BetFlag', ['betflag']],
    ['BetItaly', ['betitaly']],
    ['Betpassion', ['betpassion']],
    ['Betpoint', ['betpoint']],
    ['Betsson', ['betsson']],
    ['Betwin360', ['betwin360']],
    ['Bgame', ['bgame']],
    ['bwin', ['bwin']],
    ['Casinò di Sanremo', ['casinosanremo', 'casinodisanremo']],
    ['Casinò di Venezia', ['casinovenezia']],
    ['Codere', ['codere']],
    ['DAZNBET', ['daznbet', 'dazn bet', 'scommettendo']],
    ['DomusBet', ['domusbet']],
    ['Elabet', ['elabet']],
    ['E-play24', ['e-play24', 'eplay24']],
    ['Eurobet', ['eurobet']],
    ['Fastbet', ['fastbet']],
    ['Gioca7', ['gioca7']],
    ['Giochi24', ['giochi24']],
    ['Gioco Digitale', ['gioco digitale', 'giocodigitale']],
    ['GoldBet', ['goldbet']],
    ['LeoVegas', ['leovegas']],
    ['Lottomatica', ['lottomatica', 'better']],
    ['Marathonbet', ['marathonbet']],
    ['Mylotteries', ['mylotteries']],
    ['NetBet', ['netbet']],
    ['Netwin', ['netwin']],
    ['PerlaPlay', ['perlaplay']],
    ['Planetwin365', ['planetwin365', 'planetwin']],
    ['PokerStars', ['pokerstars']],
    ['QuiGioco', ['quigioco']],
    ['Sisal', ['sisal']],
    ['SNAI', ['snai', 'snaitech']],
    ['Sportbet', ['sportbet']],
    ['Sportium', ['sportium']],
    ['Stake', ['stake.it', 'stake italy']],
    ['Stanleybet', ['stanleybet']],
    ['StarCasinò', ['starcasino', 'starcasinò']],
    ['StarVegas', ['starvegas']],
    ['StarYes', ['staryes']],
    ['Sunbet', ['sunbet', 'betpremium']],
    ['Tombola', ['tombola']],
    ['Totosì', ['totosi', 'totosì']],
    ['Vincitù', ['vincitu', 'vincitù']],
    ['William Hill', ['williamhill', 'william hill']],
    ['Winamax', ['winamax']],
    ['WinBet', ['winbet']],
    ['Zona Gioco', ['zona gioco', 'zonagioco']],
  ];
  const matchedBrand = knownBrands.find(([, keys]) => keys.some((k) => lower.includes(k)));
  const operatore = matchedBrand ? matchedBrand[0] : fallbackOperator;

  const optIn = /aderisc|opt[- ]?in|clicca su partecipa|iscriviti alla promo/i.test(text);
  const minStakeMatch = /(?:minimo|almeno|puntata min(?:ima)?|deposito min(?:imo)?|fino a)\s*(?:di\s*)?(?:€\s*)?(\d+(?:[.,]\d+)?)/i.exec(text);
  const minOddSingleMatch = /quota\s*min(?:ima)?(?:\s*per\s*(?:selezione|evento))?\s*(?:di\s*)?(\d+[.,]\d+)/i.exec(text);
  const minEventsMatch = /(?:almeno|minimo)\s*(\d+)\s*(?:eventi|partite|selezioni)/i.exec(text);
  const rolloverMatch = /rollover\s*(?:di\s*)?(\d+)\s*x|rigiocat[oa]\s*(\d+)\s*volt/i.exec(text);
  const daysMatch = /entro\s*(\d+)\s*giorn/i.exec(text);

  const tipoPromo = /benvenuto|welcome/i.test(text)
    ? 'welcome'
    : /rimborso|cashback/i.test(text)
      ? 'cashback'
      : /freebet|free bet/i.test(text)
        ? 'freebet'
        : /multipl/i.test(text)
          ? 'multipla_bonus'
          : 'reload';

  const mercatiEsclusi = [];
  if (/sistemi?\s*esclus|no\s*sistemi/i.test(text)) mercatiEsclusi.push('Sistemi');
  if (/antepost\s*esclus|no\s*antepost/i.test(text)) mercatiEsclusi.push('Antepost');
  if (/cash\s*out/i.test(text)) mercatiEsclusi.push('Cashout');
  if (/live\s*esclus|solo\s*pre[- ]?match/i.test(text)) mercatiEsclusi.push('Scommesse Live');

  const clausoleDubbie = [];
  if (!minOddSingleMatch) clausoleDubbie.push('Quota minima non rilevata con certezza');
  if (/a discrezione|salvo diversa|fun bonus/i.test(text)) {
    clausoleDubbie.push('Verifica condizioni di conversione (Fun Bonus / clausole T&C)');
  }

  return {
    operatore,
    scadenza: null,
    opt_in_richiesto: optIn,
    tipo_promo: tipoPromo,
    importo_min: minStakeMatch ? Number(minStakeMatch[1].replace(',', '.')) : null,
    quota_min_singola: minOddSingleMatch ? Number(minOddSingleMatch[1].replace(',', '.')) : null,
    quota_min_totale: null,
    num_eventi_min: minEventsMatch ? Number(minEventsMatch[1]) : null,
    rollover: rolloverMatch ? Number(rolloverMatch[1] || rolloverMatch[2]) : null,
    validita_giorni: daysMatch ? Number(daysMatch[1]) : null,
    mercati_esclusi: mercatiEsclusi,
    clausole_dubbie: clausoleDubbie,
  };
}
