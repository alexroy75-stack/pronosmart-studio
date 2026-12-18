// Configurazione PronoSmart Studio (Web App & Telegram Mini App)
// Per attivare login cloud, prova 14 giorni anti-furbetti e salvataggio piani per account,
// incolla qui sotto URL e ANON_KEY del tuo progetto Supabase.
export const PRONOSMART_CONFIG = {
  SITE_NAME: 'PronoSmart Studio',
  DATA_URL: './data/latest.json',
  SUPABASE_URL: 'https://rtrvbecwxmhztbqqmywc.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_Qb_LqzmzvjHizxWp6okgJA_eTAaM_Q-',
  WORKER_URL: 'https://rtrvbecwxmhztbqqmywc.supabase.co/functions/v1/pronosmart-auto-worker',
  VAPID_PUBLIC_KEY: 'BGExpHwHPqyXx_o0MbfXAQdq1DgS3CHCHcaMlDYYFb59BBPO6ikdjqpIkmuqiOosraO2GuxrluBPBU7odigkKOM',
  TRIAL_DAYS: 14,
  PASS_PLANS: [
    { id: 'pass_beta', name: 'Accesso Beta & Prova Su Invito', priceLabel: 'Attivo in Test', monthlyEq: 'Nessun costo in questa fase', note: 'Zero vincoli o rinnovi automatici' },
    { id: 'pass_future', name: 'Piani PRO & Match Betting', priceLabel: 'Prossimamente', monthlyEq: 'Listino al lancio ufficiale', note: 'Suite completa in espansione' },
  ],
};
