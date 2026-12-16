// Configurazione PronoSmart Studio (Web App & Telegram Mini App)
// Per attivare login cloud, prova 14 giorni anti-furbetti e salvataggio piani per account,
// incolla qui sotto URL e ANON_KEY del tuo progetto Supabase.
export const PRONOSMART_CONFIG = {
  SITE_NAME: 'PronoSmart Studio',
  DATA_URL: './data/latest.json',
  SUPABASE_URL: 'https://rtrvbecwxmhztbqqmywc.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_Qb_LqzmzvjHizxWp6okgJA_eTAaM_Q-',
  WORKER_URL: 'https://rtrvbecwxmhztbqqmywc.supabase.co/functions/v1/pronosmart-auto-worker',
  VAPID_PUBLIC_KEY: 'BGU0_p9PrlKkpWGe2N2eRFwTX5Tk8SieIE3goC-NpG5Rlkyz-hMx99mk-5jF4T7TMW-1SqByi4RFFgOlnarU3tg',
  TRIAL_DAYS: 14,
  PASS_PLANS: [
    { id: 'pass_3m', name: 'Pass 3 Mesi PRO', priceLabel: '3,90 €', monthlyEq: '1,30 €/mese', note: 'Zero rinnovo automatico' },
    { id: 'pass_6m', name: 'Pass 6 Mesi PRO', priceLabel: '7,50 €', monthlyEq: '1,25 €/mese', note: 'Zero rinnovo automatico' },
  ],
};
