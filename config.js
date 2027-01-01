// Configurazione Unica White-Label & Moduli Abbonamento — PronoSmart Studio (HC-149)
// Per personalizzare il brand (White-Label) o inserire i prezzi finali al lancio,
// basta modificare SOLO questo file: tutta l'app si aggiorna in automatico.
export const PRONOSMART_CONFIG = {
  SITE_NAME: 'PronoSmart Studio',
  DATA_URL: './data/latest.json',
  SUPABASE_URL: 'https://rtrvbecwxmhztbqqmywc.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_Qb_LqzmzvjHizxWp6okgJA_eTAaM_Q-',
  WORKER_URL: 'https://rtrvbecwxmhztbqqmywc.supabase.co/functions/v1/pronosmart-auto-worker',
  VAPID_PUBLIC_KEY: 'BGExpHwHPqyXx_o0MbfXAQdq1DgS3CHCHcaMlDYYFb59BBPO6ikdjqpIkmuqiOosraO2GuxrluBPBU7odigkKOM',
  TRIAL_DAYS: 7,

  // 1) IDENTITÀ WHITE-LABEL (cambi qui -> cambia in tutta l'app in 1 secondo)
  WHITE_LABEL: {
    brandName: 'PronoSmart Studio',
    brandShort: 'PronoSmart',
    tagline: 'Analisi Statistica Calcistica, Radar Live 24/7 & Progressioni Automatiche',
    supportEmail: 'support@pronosmart.com',
    infoEmail: 'info@pronosmart.com',
    domainUrl: 'https://pronosmart.com',
    legalUrls: {
      privacy: '', // Opzionale: incolla qui link iubenda se attivato
      cookie: '',
      terms: '',
    },
    pricingPublished: false, // Imposta true quando inserisci le cifre definitive qui sotto
  },

  // 2) CATALOGO MODULARE (3 Reparti Separabili + Pass All-Inclusive)
  // Inserisci le cifre in monthlyPriceEur / annualPriceEur quando hai deciso il listino.
  MODULES_CATALOG: [
    {
      id: 'studio_core',
      badge: 'REPARTO 1 • CORE',
      name: '📊 PronoSmart Core & Progressioni',
      accent: 't-sky',
      monthlyPriceEur: null, // es. 19
      annualPriceEur: null,  // es. 179
      stripePriceId: '',
      nexiPlanCode: '',
      features: [
        'Palinsesto Live 20s + Scorta 4 Giorni (Ven–Lun)',
        'Generatore Multiple AI, SuperCombo & Sistemi Ridotti (2–10 bollette)',
        'Suite 8 Progressioni con Pilota Automatico & Notifiche Push',
        'Classifiche Mondiali 45 Leghe, Trading Exchange & Archivio 1898–2026',
      ],
    },
    {
      id: 'radar_live',
      badge: 'REPARTO 2 • LIVE',
      name: '🚨 Sala Radar Segnali Live 24/7',
      accent: 't-coral',
      monthlyPriceEur: null, // es. 29
      annualPriceEur: null,  // es. 249
      stripePriceId: '',
      nexiPlanCode: '',
      features: [
        'Motore Pre-Match + Campo su 5 Situazioni ad Alta Probabilità',
        'Quote Live Reali con freccette tendenza ▲/▼ & linea Over/Under esatta',
        'Notifiche Push istantanee su PC e Smartphone',
        'Simulatore Live interattivo & filtri anti-trappola 0-0 / 2+ gol scarto',
      ],
    },
    {
      id: 'matched_betting',
      badge: 'REPARTO 3 • VIP',
      name: '💎 Matched Betting PRO (41 Book ADM)',
      accent: 't-green',
      monthlyPriceEur: null, // es. 29
      annualPriceEur: null,  // es. 249
      stripePriceId: '',
      nexiPlanCode: '',
      features: [
        'Quote Exchange Live Multi-Provider & Calcolatore Onesto 41 Bookmaker ADM',
        'Pianificatore Multipla Sequenziale fino a 5 gare & Gestione Conti',
        'Coach AI Personale con Lettura Screenshot (Vision) & Guida Passo-Passo',
        'Analisi Promo automatica & Funnel 3 Bonus Gratuiti per neofiti',
      ],
    },
    {
      id: 'all_inclusive',
      badge: '👑 SUITE COMPLETA',
      name: '👑 Pass All-Inclusive (Tutti e 3 i Reparti)',
      accent: 't-amber',
      highlighted: true,
      monthlyPriceEur: null, // es. 49
      annualPriceEur: null,  // es. 399
      stripePriceId: '',
      nexiPlanCode: '',
      features: [
        'Sblocco integrale 100% di PronoSmart Core + Radar Live + Matched Betting PRO',
        'Assistente Virtuale Vocale 24/7 & Registro Bankroll con Export Excel',
        'Aggiornamenti futuri e nuove funzionalità inclusi senza costi extra',
      ],
    },
  ],

  // 3) ADATTATORE PAGAMENTI (pronto per Stripe o Nexi XPay nel Passo 4)
  PAYMENT_GATEWAY: {
    activeProvider: 'none', // 'none' | 'stripe' | 'nexi'
    currency: 'EUR',
    checkoutFunctionUrl: 'https://rtrvbecwxmhztbqqmywc.supabase.co/functions/v1/ps-payments-checkout',
  },

  // Retrocompatibilità legacy
  PASS_PLANS: [
    { id: 'pass_beta', name: 'Accesso Beta & Prova 7 Giorni', priceLabel: 'Attivo in Test', monthlyEq: 'Nessun costo in questa fase', note: 'Zero vincoli o rinnovi automatici' },
    { id: 'pass_future', name: 'Piani Modulari & Suite Completa', priceLabel: 'Listino in definizione', monthlyEq: 'Scegli 1 reparto o All-Inclusive', note: 'Pronto per attivazione Stripe / Nexi' },
  ],
};
