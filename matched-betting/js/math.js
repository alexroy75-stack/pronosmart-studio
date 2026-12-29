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
 * Calcolo copertura su Exchange (BetFlag / Betfair)
 * Supporta:
 * - 'normal': Qualificante / Real Bonus 1x
 * - 'snr': Freebet SNR (Stake Not Returned — solo vincita netta)
 * - 'refund': Rimborso / Cashback se perdi sul bookmaker (refundValue = valore reale atteso del bonus, es. 80%)
 */
export function calcExchangeHedge(
  backStake,
  backOdd,
  layOdd,
  commissionPct = 5,
  bonusMode = 'normal',
  refundValue = 0,
) {
  const S = Number(backStake);
  const B = Number(backOdd);
  const L = Number(layOdd);
  const c = Math.max(0, Math.min(20, Number(commissionPct))) / 100;
  const R = Math.max(0, Number(refundValue) || 0);

  if (!(S > 0 && B > 1.01 && L > 1.01)) return null;

  let layStake = 0;
  let netIfBookWins = 0;
  let netIfExchangeWins = 0;

  if (bonusMode === 'snr') {
    layStake = (S * (B - 1)) / (L - c);
    const liability = layStake * (L - 1);
    netIfBookWins = S * (B - 1) - liability;
    netIfExchangeWins = layStake * (1 - c);
  } else if (bonusMode === 'refund') {
    layStake = Math.max(0, ((S * B) - R) / (L - c));
    const liability = layStake * (L - 1);
    netIfBookWins = S * (B - 1) - liability;
    netIfExchangeWins = layStake * (1 - c) - S + R;
  } else {
    layStake = (S * B) / (L - c);
    const liability = layStake * (L - 1);
    netIfBookWins = S * (B - 1) - liability;
    netIfExchangeWins = layStake * (1 - c) - S;
  }

  const liability = layStake * (L - 1);
  const worstNet = Math.min(netIfBookWins, netIfExchangeWins);
  const ratingPct = bonusMode === 'snr'
    ? (worstNet / S) * 100
    : ((S + worstNet) / S) * 100;

  return {
    mode: 'exchange',
    bonusMode,
    refundValue: round2(R),
    backStake: round2(S),
    layStake: round2(layStake),
    liability: round2(liability),
    netIfBookWins: round2(netIfBookWins),
    netIfHedgeWins: round2(netIfExchangeWins),
    worstNet: round2(worstNet),
    estimatedCost: round2(Math.max(0, -worstNet)),
    ratingPct: round2(ratingPct),
  };
}

/**
 * Calcolo Quota Media Ponderata su 2° Livello Exchange quando la liquidità del 1° livello non basta.
 */
export function calcTwoLevelLay(layStakeNeeded, odd1, liq1, odd2) {
  const need = Number(layStakeNeeded);
  const o1 = Number(odd1);
  const l1 = Math.max(0, Number(liq1) || 0);
  const o2 = Number(odd2);
  if (!(need > 0 && o1 > 1.01 && o2 >= o1 && l1 > 0 && l1 < need)) return null;
  const take1 = round2(l1);
  const take2 = round2(need - l1);
  const weightedOdd = round2(((take1 * o1) + (take2 * o2)) / need);
  const totalLiability = round2((take1 * (o1 - 1)) + (take2 * (o2 - 1)));
  return { take1, take2, odd1: o1, odd2: o2, weightedOdd, totalLiability };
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
const STRICT_SENSITIVE_KEYWORDS = [
  'codice di verifica', 'codice 2fa', 'otp', 'reset password', 'reimposta password',
  'prelievo confermato', 'richiesta di prelievo', 'iban', 'pin di accesso',
];
const PROMO_SIGNAL_KEYWORDS = ['bonus', 'freebet', 'free bet', 'benvenuto', 'cashback', 'rimborso', 'promo', 'deposito', 'rollover', 'quota'];

export function checkAndSanitizePromoText(rawText) {
  const text = String(rawText || '').trim();
  if (!text) return { ok: false, reason: 'Incolla il testo della promozione e dei Termini & Condizioni.' };
  const lower = text.toLowerCase();
  const hasPromo = PROMO_SIGNAL_KEYWORDS.some((kw) => lower.includes(kw));
  const hitStrict = STRICT_SENSITIVE_KEYWORDS.find((kw) => lower.includes(kw));
  const hitSoft = !hasPromo ? ['password', 'documento d\'identità', 'carta d\'identità', 'kyc'].find((kw) => lower.includes(kw)) : null;
  const hit = hitStrict || hitSoft;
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

  const optIn = /aderisc|opt[- ]?in|clicca su partecipa|iscriviti alla promo|seleziona.*bonus|scegli.*bonus/i.test(text);
  const pctCapMatch = /(\d{1,3})\s*%[^.\n]{0,45}?(?:fino a|max|massimo)\s*(?:€\s*)?(\d+(?:[.,]\d+)?)/i.exec(text);
  const capOnlyMatch = /(?:fino a|bonus\s*(?:di|fino a))\s*(?:€\s*)?(\d+(?:[.,]\d+)?)/i.exec(text);
  const extraFbMatch = /(\d+(?:[.,]\d+)?)\s*€?\s*(?:di\s*)?free\s*bet|free\s*bet\s*(?:da|di)?\s*(?:€\s*)?(\d+(?:[.,]\d+)?)/i.exec(text);
  const minStakeMatch = /(?:minimo|almeno|puntata min(?:ima)?|deposito min(?:imo)?|ricarica min(?:ima)?)\s*(?:di\s*)?(?:€\s*)?(\d+(?:[.,]\d+)?)/i.exec(text);
  const minOddSingleMatch = /quota\s*(?:min(?:ima)?|pari o superiore|uguale o superiore)(?:\s*(?:per\s*(?:selezione|evento|singola))?)?\s*(?:di|a)?\s*(\d+[.,]\d+)/i.exec(text);
  const minEventsMatch = /(?:almeno|minimo|min\.?)\s*(\d+)\s*(?:eventi|partite|selezioni|avvenimenti)|multipla\s*(?:da|di)\s*(\d+)/i.exec(text);
  const rolloverMatch = /rollover\s*(?:di\s*)?(\d+)\s*x|rigiocat[oa]\s*(?:almeno\s*)?(\d+)\s*volt|(\d+)\s*x\s*(?:il\s*)?bonus/i.exec(text);
  const daysMatch = /(?:entro|validit[àa]\s*(?:di)?|scade\s*dopo)\s*(\d+)\s*giorn/i.exec(text);

  let bonusImporto = null;
  let depositoImporto = null;
  if (pctCapMatch) {
    const pct = Number(pctCapMatch[1]);
    const cap = Number(pctCapMatch[2].replace(',', '.'));
    if (pct > 0 && cap > 0) {
      bonusImporto = cap;
      depositoImporto = round2((cap * 100) / pct);
    }
  } else if (capOnlyMatch) {
    bonusImporto = Number(capOnlyMatch[1].replace(',', '.'));
  }
  const minStakeVal = minStakeMatch ? Number(minStakeMatch[1].replace(',', '.')) : null;
  if (!depositoImporto && minStakeVal) depositoImporto = minStakeVal;
  if (!bonusImporto && minStakeVal) bonusImporto = minStakeVal;

  const extraFreebetRaw = extraFbMatch ? Number((extraFbMatch[1] || extraFbMatch[2]).replace(',', '.')) : 0;
  const extraFreebet = extraFreebetRaw > 0 && extraFreebetRaw !== bonusImporto ? extraFreebetRaw : 0;

  const bonusType = /bonus\s*real|real\s*bonus/i.test(text)
    ? 'bonus_real'
    : /rimborso|cashback/i.test(text)
      ? 'cashback'
      : /free\s*bet/i.test(text) && !pctCapMatch
        ? 'freebet'
        : 'bonus_real';

  const tipoPromo = /benvenuto|welcome/i.test(text)
    ? 'Benvenuto'
    : /rimborso|cashback/i.test(text)
      ? 'Cashback / Rimborso'
      : /free\s*bet/i.test(text) && !pctCapMatch
        ? 'Free Bet'
        : /multipl/i.test(text)
          ? 'Multipla Bonus'
          : 'Bonus / Promo';

  const mercatiEsclusi = [];
  if (/sistemi?\s*esclus|no\s*sistemi|esclus[oi]\s*i?\s*sistemi/i.test(text)) mercatiEsclusi.push('Sistemi esclusi');
  if (/antepost\s*esclus|no\s*antepost|esclus[oi]\s*.*antepost/i.test(text)) mercatiEsclusi.push('Antepost esclusi');
  if (/cash\s*out/i.test(text)) mercatiEsclusi.push('Cash Out escluso');
  if (/live\s*esclus|solo\s*pre[- ]?match/i.test(text)) mercatiEsclusi.push('Scommesse Live escluse');
  if (/virtual/i.test(text)) mercatiEsclusi.push('Virtual esclusi');
  const excludedMethods = ['Skrill', 'Neteller', 'Paysafecard', 'PayPal', 'OnShop'].filter((m) =>
    lower.includes(m.toLowerCase())
  );
  if (excludedMethods.length) mercatiEsclusi.push(`Verifica metodi deposito: ${excludedMethods.join(', ')}`);

  const clausoleDubbie = [];
  if (!minOddSingleMatch) clausoleDubbie.push('Quota minima non indicata nel testo (verifica nei T&C)');
  if (/fun\s*bonus/i.test(text)) clausoleDubbie.push('Attenzione: Fun Bonus (verifica rollover e cap conversione)');
  if (/a discrezione|salvo diversa/i.test(text)) clausoleDubbie.push('Clausole T&C da verificare sul sito');

  const numEventsParsed = minEventsMatch ? Number(minEventsMatch[1] || minEventsMatch[2]) : (/tripl/i.test(text) ? 3 : (/doppi/i.test(text) && /multipl/i.test(text) ? 2 : 1));

  return {
    operatore,
    scadenza: null,
    opt_in_richiesto: optIn,
    tipo_promo: tipoPromo,
    bonus_type: bonusType,
    deposito_importo: depositoImporto,
    bonus_importo: bonusImporto,
    extra_freebet: extraFreebet,
    importo_min: depositoImporto || minStakeVal,
    quota_min_singola: minOddSingleMatch ? Number(minOddSingleMatch[1].replace(',', '.')) : null,
    quota_min_totale: null,
    num_eventi_min: numEventsParsed,
    rollover: rolloverMatch ? Number(rolloverMatch[1] || rolloverMatch[2] || rolloverMatch[3]) : (bonusType === 'bonus_real' ? 1 : null),
    validita_giorni: daysMatch ? Number(daysMatch[1]) : null,
    mercati_esclusi: mercatiEsclusi,
    clausole_dubbie: clausoleDubbie,
  };
}
