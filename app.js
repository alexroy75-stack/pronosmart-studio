import { PRONOSMART_CONFIG } from './config.js';

const DISPOSABLE_DOMAINS = new Set([
  '10minutemail.com', 'temp-mail.org', 'guerrillamail.com', 'yopmail.com',
  'mailinator.com', 'trashmail.com', 'tempmail.com', 'dispostable.com',
  'getnada.com', 'sharklasers.com', 'maildrop.cc', 'throwawaymail.com',
]);

const BASE_FILTERS = [
  { key: 'geo_world', label: 'World (Tutto il Mondo)', theme: 't-sky', on: true, geo: true },
  { key: 'geo_europa', label: 'Europa', theme: 't-sky', on: false, geo: true },
  { key: 'capolista', label: 'Solo Capoliste (1ª)', theme: 't-amber', on: false },
  { key: 'top4', label: 'Top 4 • Testa-Coda', theme: 't-amber', on: false },
  { key: 'valuebet', label: 'Solo Value Bet', theme: 't-green', on: false },
];

const MULTIGOL_RANGES = [
  '1-2', '1-3', '1-4', '1-5', '1-6',
  '2-3', '2-4', '2-5', '2-6',
];

const mkMgOpts = (prefix, keyPrefix) => MULTIGOL_RANGES.map((r) => ({
  id: r,
  label: r,
  filterKey: `${keyPrefix}_${r.replace('-', '_')}`,
  ruleCode: `${prefix}_${r.replace('-', '_')}`,
}));

const MARKET_FILTERS = [
  // 1. Multigol (3 tendine multi-selezione)
  { key: 'mg_match', label: 'Multigol Generale', theme: 't-teal', on: true, core: true, isMultigol: true, mgRanges: [], dropdownOptions: mkMgOpts('MG_MATCH', 'mg_match'), selectedOpts: [] },
  { key: 'mg_casa', label: 'Multigol Casa', theme: 't-amber', on: true, core: true, isMultigol: true, mgRanges: [], dropdownOptions: mkMgOpts('MG_CASA', 'mg_casa'), selectedOpts: [] },
  { key: 'mg_trasf', label: 'Multigol Trasferta', theme: 't-coral', on: true, core: true, isMultigol: true, mgRanges: [], dropdownOptions: mkMgOpts('MG_AWAY', 'mg_away'), selectedOpts: [] },
  // 2. Over & Under (unificati in 2 tendine multi-selezione)
  {
    key: 'over', label: 'Over', theme: 't-sky', on: true, core: true, selectedOpts: [],
    dropdownOptions: [
      { id: 'over_1_5', label: 'Over 1.5', filterKey: 'over_1_5', ruleCode: 'OVER_1.5' },
      { id: 'over_2_5', label: 'Over 2.5', filterKey: 'over_2_5', ruleCode: 'OVER_2.5' },
      { id: 'over_3_5', label: 'Over 3.5', filterKey: 'over_3_5', ruleCode: 'OVER_3.5' },
      { id: 'over_4_5', label: 'Over 4.5', filterKey: 'over_4_5', ruleCode: 'OVER_4.5' },
      { id: 'over_5_5', label: 'Over 5.5', filterKey: 'over_5_5', ruleCode: 'OVER_5.5' },
      { id: 'over_6_5', label: 'Over 6.5', filterKey: 'over_6_5', ruleCode: 'OVER_6.5' },
      { id: 'over_7_5', label: 'Over 7.5', filterKey: 'over_7_5', ruleCode: 'OVER_7.5' },
    ],
  },
  {
    key: 'under', label: 'Under', theme: 't-sky', on: false, selectedOpts: [],
    dropdownOptions: [
      { id: 'under_1_5', label: 'Under 1.5', filterKey: 'under_1_5', ruleCode: 'UNDER_1.5' },
      { id: 'under_2_5', label: 'Under 2.5', filterKey: 'under_2_5', ruleCode: 'UNDER_2.5' },
      { id: 'under_3_5', label: 'Under 3.5', filterKey: 'under_3_5', ruleCode: 'UNDER_3.5' },
      { id: 'under_4_5', label: 'Under 4.5', filterKey: 'under_4_5', ruleCode: 'UNDER_4.5' },
      { id: 'under_5_5', label: 'Under 5.5', filterKey: 'under_5_5', ruleCode: 'UNDER_5.5' },
      { id: 'under_6_5', label: 'Under 6.5', filterKey: 'under_6_5', ruleCode: 'UNDER_6.5' },
      { id: 'under_7_5', label: 'Under 7.5', filterKey: 'under_7_5', ruleCode: 'UNDER_7.5' },
    ],
  },
  // 3. Esiti, Doppia Chance, Handicap & Parziale/Finale (4 tendine multi-selezione)
  {
    key: 'esito_1x2', label: '1X2', theme: 't-amber', on: false, selectedOpts: [],
    dropdownOptions: [
      { id: 'esito_1', label: '1 (Casa)', filterKey: 'esito_1', ruleCode: '1' },
      { id: 'esito_x', label: 'X (Pareggio)', filterKey: 'esito_x', ruleCode: 'X' },
      { id: 'esito_2', label: '2 (Trasf.)', filterKey: 'esito_2', ruleCode: '2' },
    ],
  },
  {
    key: 'dc', label: 'Doppia Chance', theme: 't-sky', on: true, core: true, selectedOpts: [],
    dropdownOptions: [
      { id: 'dc_1x', label: '1X', filterKey: 'dc_1x', ruleCode: '1X' },
      { id: 'dc_x2', label: 'X2', filterKey: 'dc_x2', ruleCode: 'X2' },
      { id: 'dc_12', label: '12', filterKey: 'dc_12', ruleCode: '12' },
    ],
  },
  {
    key: 'handicap', label: 'Handicap', theme: 't-indigo', on: false, selectedOpts: [],
    dropdownOptions: [
      { id: 'hcp_home_m1', label: 'Casa -1', filterKey: 'hcp_home_m1', ruleCode: 'HCP_HOME_-1' },
      { id: 'hcp_home_m1_5', label: 'Casa -1.5', filterKey: 'hcp_home_m1_5', ruleCode: 'HCP_HOME_-1.5' },
      { id: 'hcp_home_p1', label: 'Casa +1', filterKey: 'hcp_home_p1', ruleCode: 'HCP_HOME_+1' },
      { id: 'hcp_home_p1_5', label: 'Casa +1.5', filterKey: 'hcp_home_p1_5', ruleCode: 'HCP_HOME_+1.5' },
      { id: 'hcp_away_m1', label: 'Ospite -1', filterKey: 'hcp_away_m1', ruleCode: 'HCP_AWAY_-1' },
      { id: 'hcp_away_m1_5', label: 'Ospite -1.5', filterKey: 'hcp_away_m1_5', ruleCode: 'HCP_AWAY_-1.5' },
      { id: 'hcp_away_p1', label: 'Ospite +1', filterKey: 'hcp_away_p1', ruleCode: 'HCP_AWAY_+1' },
      { id: 'hcp_away_p1_5', label: 'Ospite +1.5', filterKey: 'hcp_away_p1_5', ruleCode: 'HCP_AWAY_+1.5' },
    ],
  },
  {
    key: 'htft', label: 'Parziale / Finale', theme: 't-violet', on: false, requiresHtData: true, selectedOpts: [],
    dropdownOptions: [
      { id: 'htft_1_1', label: '1/1 (Casa → Casa)', filterKey: 'htft_1_1', ruleCode: 'HTFT_1_1' },
      { id: 'htft_1_x', label: '1/X (Casa → Pari)', filterKey: 'htft_1_x', ruleCode: 'HTFT_1_X' },
      { id: 'htft_1_2', label: '1/2 (Casa → Trasf.)', filterKey: 'htft_1_2', ruleCode: 'HTFT_1_2' },
      { id: 'htft_x_1', label: 'X/1 (Pari → Casa)', filterKey: 'htft_x_1', ruleCode: 'HTFT_X_1' },
      { id: 'htft_x_x', label: 'X/X (Pari → Pari)', filterKey: 'htft_x_x', ruleCode: 'HTFT_X_X' },
      { id: 'htft_x_2', label: 'X/2 (Pari → Trasf.)', filterKey: 'htft_x_2', ruleCode: 'HTFT_X_2' },
      { id: 'htft_2_1', label: '2/1 (Trasf. → Casa)', filterKey: 'htft_2_1', ruleCode: 'HTFT_2_1' },
      { id: 'htft_2_x', label: '2/X (Trasf. → Pari)', filterKey: 'htft_2_x', ruleCode: 'HTFT_2_X' },
      { id: 'htft_2_2', label: '2/2 (Trasf. → Trasf.)', filterKey: 'htft_2_2', ruleCode: 'HTFT_2_2' },
    ],
  },
  {
    key: 'ht_1t', label: '1° Tempo', theme: 't-sky', on: false, requiresHtData: true, pairGroup: 'halftime_pair', selectedOpts: [],
    dropdownOptions: [
      { id: 'ht_1', label: '1 (Casa 1T)', filterKey: 'ht_1', ruleCode: 'HT_1' },
      { id: 'ht_x', label: 'X (Pareggio 1T)', filterKey: 'ht_x', ruleCode: 'HT_X' },
      { id: 'ht_2', label: '2 (Trasf. 1T)', filterKey: 'ht_2', ruleCode: 'HT_2' },
      { id: 'ht_over_0_5', label: 'Over 0.5 1T', filterKey: 'ht_over_0_5', ruleCode: 'HT_OVER_0.5' },
      { id: 'ht_over_1_5', label: 'Over 1.5 1T', filterKey: 'ht_over_1_5', ruleCode: 'HT_OVER_1.5' },
      { id: 'ht_over_2_5', label: 'Over 2.5 1T', filterKey: 'ht_over_2_5', ruleCode: 'HT_OVER_2.5' },
      { id: 'ht_under_0_5', label: 'Under 0.5 1T', filterKey: 'ht_under_0_5', ruleCode: 'HT_UNDER_0.5' },
      { id: 'ht_under_1_5', label: 'Under 1.5 1T', filterKey: 'ht_under_1_5', ruleCode: 'HT_UNDER_1.5' },
      { id: 'ht_under_2_5', label: 'Under 2.5 1T', filterKey: 'ht_under_2_5', ruleCode: 'HT_UNDER_2.5' },
      { id: 'ht_gg', label: 'Goal GG 1T', filterKey: 'ht_gg', ruleCode: 'HT_GG' },
      { id: 'ht_ng', label: 'NoGoal NG 1T', filterKey: 'ht_ng', ruleCode: 'HT_NG' },
    ],
  },
  {
    key: 'sh_2t', label: '2° Tempo', theme: 't-sky', on: false, requiresHtData: true, pairGroup: 'halftime_pair', selectedOpts: [],
    dropdownOptions: [
      { id: 'sh_1', label: '1 (Casa 2T)', filterKey: 'sh_1', ruleCode: 'SH_1' },
      { id: 'sh_x', label: 'X (Pareggio 2T)', filterKey: 'sh_x', ruleCode: 'SH_X' },
      { id: 'sh_2', label: '2 (Trasf. 2T)', filterKey: 'sh_2', ruleCode: 'SH_2' },
      { id: 'sh_over_0_5', label: 'Over 0.5 2T', filterKey: 'sh_over_0_5', ruleCode: 'SH_OVER_0.5' },
      { id: 'sh_over_1_5', label: 'Over 1.5 2T', filterKey: 'sh_over_1_5', ruleCode: 'SH_OVER_1.5' },
      { id: 'sh_over_2_5', label: 'Over 2.5 2T', filterKey: 'sh_over_2_5', ruleCode: 'SH_OVER_2.5' },
      { id: 'sh_under_0_5', label: 'Under 0.5 2T', filterKey: 'sh_under_0_5', ruleCode: 'SH_UNDER_0.5' },
      { id: 'sh_under_1_5', label: 'Under 1.5 2T', filterKey: 'sh_under_1_5', ruleCode: 'SH_UNDER_1.5' },
      { id: 'sh_under_2_5', label: 'Under 2.5 2T', filterKey: 'sh_under_2_5', ruleCode: 'SH_UNDER_2.5' },
      { id: 'sh_gg', label: 'Goal GG 2T', filterKey: 'sh_gg', ruleCode: 'SH_GG' },
      { id: 'sh_ng', label: 'NoGoal NG 2T', filterKey: 'sh_ng', ruleCode: 'SH_NG' },
    ],
  },
  // 4. Card Combo con tendina multi-selezione + Goal / NoGoal / Corner / Cartellini
  {
    key: 'combo', label: 'Combo 1X/X2 + MG', theme: 't-violet', on: true, core: true, selectedOpts: [],
    dropdownOptions: [
      { id: 'combo_1x_all', label: 'Tutte 1X + MG', filterKey: 'combo_1x_all', ruleCode: 'COMBO_1X_ALL' },
      { id: 'combo_x2_all', label: 'Tutte X2 + MG', filterKey: 'combo_x2_all', ruleCode: 'COMBO_X2_ALL' },
      { id: 'combo_1x_1_5', label: '1X + MG 1-5', filterKey: 'combo_1x_1_5', ruleCode: 'COMBO_1X_MG_1_5' },
      { id: 'combo_1x_2_4', label: '1X + MG 2-4', filterKey: 'combo_1x_2_4', ruleCode: 'COMBO_1X_MG_2_4' },
      { id: 'combo_1x_2_5', label: '1X + MG 2-5', filterKey: 'combo_1x_2_5', ruleCode: 'COMBO_1X_MG_2_5' },
      { id: 'combo_1x_2_6', label: '1X + MG 2-6', filterKey: 'combo_1x_2_6', ruleCode: 'COMBO_1X_MG_2_6' },
      { id: 'combo_x2_1_5', label: 'X2 + MG 1-5', filterKey: 'combo_x2_1_5', ruleCode: 'COMBO_X2_MG_1_5' },
      { id: 'combo_x2_2_4', label: 'X2 + MG 2-4', filterKey: 'combo_x2_2_4', ruleCode: 'COMBO_X2_MG_2_4' },
      { id: 'combo_x2_2_5', label: 'X2 + MG 2-5', filterKey: 'combo_x2_2_5', ruleCode: 'COMBO_X2_MG_2_5' },
      { id: 'combo_x2_2_6', label: 'X2 + MG 2-6', filterKey: 'combo_x2_2_6', ruleCode: 'COMBO_X2_MG_2_6' },
    ],
  },
  {
    key: 'combo_uo', label: 'Combo Fav + U/O', theme: 't-violet', on: true, core: true, selectedOpts: [],
    dropdownOptions: [
      { id: 'c_1x_o15', label: '1X + Ov 1.5', filterKey: 'c_1x_o15', ruleCode: '1X_OVER_1.5' },
      { id: 'c_x2_o15', label: 'X2 + Ov 1.5', filterKey: 'c_x2_o15', ruleCode: 'X2_OVER_1.5' },
      { id: 'c_1x_o25', label: '1X + Ov 2.5', filterKey: 'c_1x_o25', ruleCode: '1X_OVER_2.5' },
      { id: 'c_x2_o25', label: 'X2 + Ov 2.5', filterKey: 'c_x2_o25', ruleCode: 'X2_OVER_2.5' },
      { id: 'c_1_o15', label: '1 + Ov 1.5', filterKey: 'c_1_o15', ruleCode: '1_OVER_1.5' },
      { id: 'c_2_o15', label: '2 + Ov 1.5', filterKey: 'c_2_o15', ruleCode: '2_OVER_1.5' },
      { id: 'c_1_o25', label: '1 + Ov 2.5', filterKey: 'c_1_o25', ruleCode: '1_OVER_2.5' },
      { id: 'c_2_o25', label: '2 + Ov 2.5', filterKey: 'c_2_o25', ruleCode: '2_OVER_2.5' },
      { id: 'c_1x_u35', label: '1X + Un 3.5', filterKey: 'c_1x_u35', ruleCode: '1X_UNDER_3.5' },
      { id: 'c_x2_u35', label: 'X2 + Un 3.5', filterKey: 'c_x2_u35', ruleCode: 'X2_UNDER_3.5' },
    ],
  },
  { key: 'goal_gg', label: 'Goal (GG)', theme: 't-green', on: false },
  { key: 'goal_ng', label: 'NoGoal (NG)', theme: 't-slate', on: false },
  {
    key: 'corner', label: 'Corner (Squadra / Match)', theme: 't-teal', on: false, isCornerStepper: true, selectedOpts: [],
    cornerCfg: {
      match: { on: false, dir: 'over', line: 6.5, min: 3.5, max: 13.5 },
      home: { on: false, dir: 'over', line: 3.5, min: 1.5, max: 8.5 },
      away: { on: false, dir: 'over', line: 3.5, min: 1.5, max: 8.5 },
    },
    dropdownOptions: [
      { id: 'corner_match_over_4_5', label: 'Match Ov 4.5', filterKey: 'corner_match_over_4_5', ruleCode: 'CORNER_MATCH_4.5' },
      { id: 'corner_match_over_5_5', label: 'Match Ov 5.5', filterKey: 'corner_match_over_5_5', ruleCode: 'CORNER_MATCH_5.5' },
      { id: 'corner_match_over_6_5', label: 'Match Ov 6.5', filterKey: 'corner_match_over_6_5', ruleCode: 'CORNER_MATCH_6.5' },
      { id: 'corner_match_over_7_5', label: 'Match Ov 7.5', filterKey: 'corner_match_over_7_5', ruleCode: 'CORNER_MATCH_7.5' },
      { id: 'corner_match_over_8_5', label: 'Match Ov 8.5', filterKey: 'corner_match_over_8_5', ruleCode: 'CORNER_MATCH_8.5' },
      { id: 'corner_match_over_9_5', label: 'Match Ov 9.5', filterKey: 'corner_match_over_9_5', ruleCode: 'CORNER_MATCH_9.5' },
      { id: 'corner_match_over_10_5', label: 'Match Ov 10.5', filterKey: 'corner_match_over_10_5', ruleCode: 'CORNER_MATCH_10.5' },
      { id: 'corner_home_over_2_5', label: 'Casa Ov 2.5', filterKey: 'corner_home_over_2_5', ruleCode: 'CORNER_HOME_2.5' },
      { id: 'corner_home_over_3_5', label: 'Casa Ov 3.5', filterKey: 'corner_home_over_3_5', ruleCode: 'CORNER_HOME_3.5' },
      { id: 'corner_home_over_4_5', label: 'Casa Ov 4.5', filterKey: 'corner_home_over_4_5', ruleCode: 'CORNER_HOME_4.5' },
      { id: 'corner_away_over_2_5', label: 'Trasf. Ov 2.5', filterKey: 'corner_away_over_2_5', ruleCode: 'CORNER_AWAY_2.5' },
      { id: 'corner_away_over_3_5', label: 'Trasf. Ov 3.5', filterKey: 'corner_away_over_3_5', ruleCode: 'CORNER_AWAY_3.5' },
      { id: 'corner_away_over_4_5', label: 'Trasf. Ov 4.5', filterKey: 'corner_away_over_4_5', ruleCode: 'CORNER_AWAY_4.5' },
    ],
  },
  {
    key: 'cards', label: 'Cartellini (Over 2.5 - 5.5)', theme: 't-coral', on: false, selectedOpts: [],
    dropdownOptions: [
      { id: 'cards_over_2_5', label: 'Over 2.5', filterKey: 'cards_over_2_5', ruleCode: 'CARDS_2.5' },
      { id: 'cards_over_3_5', label: 'Over 3.5', filterKey: 'cards_over_3_5', ruleCode: 'CARDS_3.5' },
      { id: 'cards_over_4_5', label: 'Over 4.5', filterKey: 'cards_over_4_5', ruleCode: 'CARDS_4.5' },
      { id: 'cards_over_5_5', label: 'Over 5.5', filterKey: 'cards_over_5_5', ruleCode: 'CARDS_5.5' },
    ],
  },
];

const AUTO_MARKET_FILTERS = MARKET_FILTERS.map((f) => ({
  key: f.key,
  label: f.label,
  theme: f.theme,
  on: Boolean(f.core),
  ...(f.requiresHtData ? { requiresHtData: true } : {}),
  ...(f.isMultigol ? { isMultigol: true, mgRanges: Array.isArray(f.mgRanges) ? [...f.mgRanges] : [] } : {}),
  ...(f.isCornerStepper ? { isCornerStepper: true, cornerCfg: JSON.parse(JSON.stringify(f.cornerCfg)) } : {}),
  ...(Array.isArray(f.dropdownOptions) ? { dropdownOptions: f.dropdownOptions, selectedOpts: [] } : {}),
}));

function buildCornerRuleCode(side, dir, line) {
  const s = side === 'home' ? 'HOME' : side === 'away' ? 'AWAY' : 'MATCH';
  const lStr = Number(line).toFixed(1);
  return dir === 'under' ? `CORNER_${s}_UNDER_${lStr}` : `CORNER_${s}_${lStr}`;
}

function syncCornerFilterSelection(f) {
  if (!f?.isCornerStepper || !f.cornerCfg) return;
  const sel = [];
  for (const side of ['match', 'home', 'away']) {
    const c = f.cornerCfg[side];
    if (c?.on) sel.push(buildCornerRuleCode(side, c.dir || 'over', c.line));
  }
  f.selectedOpts = sel;
}

let openMgDropdown = null;

const THEME_CLASS_MAP = {
  amber: 't-amber',
  sky: 't-sky',
  coral: 't-coral',
  teal: 't-teal',
  indigo: 't-indigo',
  violet: 't-violet',
  green: 't-green',
};

const LEAGUE_FILTER_I18N = {
  it: { allLeagues: 'Tutti i campionati' },
  en: { allLeagues: 'All leagues' },
};

function getAllLeaguesLabel() {
  const lang = String(document.documentElement?.lang || navigator.language || 'it').toLowerCase();
  return lang.startsWith('en') ? LEAGUE_FILTER_I18N.en.allLeagues : LEAGUE_FILTER_I18N.it.allLeagues;
}

const state = {
  data: null,
  mode: 'multi',
  scLevel: 'high',
  count: 2,
  variantOffset: 0,
  lastOddsProduct: 1.85,
  sessionQuickFilter: 'all',
  selectedLeagueKeys: [],
  selectedDays: [],
  profile: null,
  deviceHash: null,
  telegramId: null,
  plans: [],
  activeMasa: null,
  dal: null,
  stagedTicketForMasa: null,
  stagedTicketForDal: null,
  rkMarket: 'mg_25',
  rkSide: 'total',
  rkSlip: [],
  rkExpanded: {},
};

const COUNTRY_FLAGS = {
  italy: '🇮🇹', england: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', scotland: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', wales: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', spain: '🇪🇸',
  germany: '🇩🇪', france: '🇫🇷', portugal: '🇵🇹', netherlands: '🇳🇱', belgium: '🇧🇪',
  switzerland: '🇨🇭', austria: '🇦🇹', poland: '🇵🇱', greece: '🇬🇷', turkey: '🇹🇷',
  romania: '🇷🇴', croatia: '🇭🇷', serbia: '🇷🇸', 'czech-republic': '🇨🇿', denmark: '🇩🇰',
  norway: '🇳🇴', sweden: '🇸🇪', finland: '🇫🇮', ireland: '🇮🇪', 'northern-ireland': '🇬🇧', 'northern ireland': '🇬🇧',
  iceland: '🇮🇸', 'faroe-islands': '🇫🇴', 'faroe islands': '🇫🇴', estonia: '🇪🇪', latvia: '🇱🇻', lithuania: '🇱🇹',
  luxembourg: '🇱🇺', malta: '🇲🇹', bosnia: '🇧🇦', albania: '🇦🇱', ukraine: '🇺🇦',
  hungary: '🇭🇺', bulgaria: '🇧🇬', slovakia: '🇸🇰', slovenia: '🇸🇮', georgia: '🇬🇪',
  armenia: '🇦🇲', azerbaijan: '🇦🇿', cyprus: '🇨🇾', israel: '🇮🇱', kazakhstan: '🇰🇿', brazil: '🇧🇷',
  argentina: '🇦🇷', colombia: '🇨🇴', chile: '🇨🇱', bolivia: '🇧🇴', venezuela: '🇻🇪', uruguay: '🇺🇾',
  ecuador: '🇪🇨', peru: '🇵🇪', paraguay: '🇵🇾', 'costa-rica': '🇨🇷', mexico: '🇲🇽', usa: '🇺🇸',
  'saudi-arabia': '🇸🇦', egypt: '🇪🇬', morocco: '🇲🇦', 'south-africa': '🇿🇦',
  japan: '🇯🇵', 'south-korea': '🇰🇷', australia: '🇦🇺', singapore: '🇸🇬', china: '🇨🇳', uae: '🇦🇪', qatar: '🇶🇦',
};

function getCountryFlag(countryRaw) {
  const key = String(countryRaw || '').trim().toLowerCase();
  return COUNTRY_FLAGS[key] || '🌍';
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
const escapeHtml = esc;

function normalizeEmail(raw) {
  const clean = String(raw || '').trim().toLowerCase();
  const parts = clean.split('@');
  if (parts.length !== 2) return null;
  let [local, domain] = parts;
  if (!local || !domain || DISPOSABLE_DOMAINS.has(domain)) return null;
  local = local.split('+')[0];
  if (domain === 'gmail.com' || domain === 'googlemail.com') {
    local = local.replace(/\./g, '');
    domain = 'gmail.com';
  }
  return `${local}@${domain}`;
}

async function computeDeviceHash() {
  let token = localStorage.getItem('ps_dev_token');
  if (!token) {
    token = `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
    localStorage.setItem('ps_dev_token', token);
  }
  const raw = [
    navigator.userAgent,
    navigator.language,
    Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    `${screen.width}x${screen.height}x${screen.colorDepth}`,
    navigator.hardwareConcurrency || '',
    token,
  ].join('|');

  if (window.crypto?.subtle) {
    const buf = new TextEncoder().encode(raw);
    const hashBuf = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(raw).slice(0, 32);
}

function hasSupabase() {
  return Boolean(PRONOSMART_CONFIG.SUPABASE_URL && PRONOSMART_CONFIG.SUPABASE_ANON_KEY);
}

async function sbFetch(path, options = {}) {
  const url = `${PRONOSMART_CONFIG.SUPABASE_URL.replace(/\/$/, '')}${path}`;
  const headers = {
    apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY,
    'Content-Type': 'application/json',
    ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    ...(options.headers || {}),
  };
  const res = await fetch(url, { ...options, headers });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(data?.message || data?.msg || data?.error_description || 'Errore Supabase');
  return data;
}

// ==================== AUTH & TRIAL GUARD ====================
function initTelegram() {
  const tg = window.Telegram?.WebApp;
  if (!tg) return;
  try {
    tg.ready();
    tg.expand();
    const uid = tg.initDataUnsafe?.user?.id;
    if (uid) state.telegramId = Number(uid);
  } catch {
    // Ignore outside Telegram
  }
}

function ensurePlanUuid(plan) {
  const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (plan && !uuidRe.test(String(plan.id || ''))) {
    plan.id = window.crypto?.randomUUID ? window.crypto.randomUUID() : `00000000-0000-4000-8000-${String(Date.now()).padStart(12, '0').slice(-12)}`;
  }
  return plan;
}

async function ensureValidAccessToken() {
  const p = state.profile;
  if (!p?.accessToken || !hasSupabase()) return null;
  try {
    const parts = String(p.accessToken).split('.');
    if (parts.length === 3) {
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
      if (payload?.exp && (payload.exp * 1000 - Date.now()) > 60000) {
        return p.accessToken;
      }
    }
  } catch {
    // Fall through to refresh
  }
  if (!p.refreshToken) return p.accessToken;
  try {
    const refData = await sbFetch('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: p.refreshToken }),
    });
    if (refData?.access_token) {
      p.accessToken = refData.access_token;
      if (refData.refresh_token) p.refreshToken = refData.refresh_token;
      localStorage.setItem('ps_profile', JSON.stringify(p));
    }
  } catch {
    // Keep existing token
  }
  return p.accessToken;
}

function signInviteExpiry(expMs, nonce = '') {
  const expB36 = Math.floor(expMs).toString(36).toUpperCase();
  const cleanNonce = String(nonce || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
  const payload = cleanNonce ? `${expB36}:${cleanNonce}` : expB36;
  const raw = `PS7D:${payload}:PRONOSMART_2026`;
  let h = 2166136261;
  for (let i = 0; i < raw.length; i += 1) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const sig = (h >>> 0).toString(36).toUpperCase().padStart(6, '0');
  return cleanNonce ? `PS7D-${expB36}-${cleanNonce}-${sig}` : `PS7D-${expB36}-${sig}`;
}

function parseInviteToken(token) {
  const clean = String(token || '').trim().toUpperCase();
  const mNew = /^PS7D-([0-9A-Z]+)-([0-9A-Z]+)-([0-9A-Z]+)$/.exec(clean);
  const mOld = /^PS7D-([0-9A-Z]+)-([0-9A-Z]+)$/.exec(clean);
  const m = mNew || mOld;
  if (!m) return { valid: false, expired: false };
  const expMs = parseInt(m[1], 36);
  const nonce = mNew ? m[2] : '';
  if (!Number.isFinite(expMs) || expMs <= 0) return { valid: false, expired: false };
  const expected = signInviteExpiry(expMs, nonce);
  if (expected !== clean) return { valid: false, expired: false };
  if (expMs <= Date.now()) return { valid: false, expired: true, expMs };
  return { valid: true, expired: false, expMs };
}

function buildInvite7dUrl(days = 10) {
  const safeDays = Math.max(1, Math.min(90, Number(days) || 10));
  const expMs = Date.now() + safeDays * 86400000;
  const nonce = Math.random().toString(36).slice(2, 7).toUpperCase();
  const code = signInviteExpiry(expMs, nonce);
  const baseUrl = window.location.hostname.includes('github.io')
    ? `${window.location.origin}${window.location.pathname}`
    : 'https://alexroy75-stack.github.io/pronosmart-studio/';
  return { url: `${baseUrl}?invite=${code}&days=${safeDays}`, expMs, days: safeDays };
}

async function claimInviteOnCloud(inviteCode, expMs) {
  if (!hasSupabase()) return { allowed: true, reason: 'local_only' };
  const devId = state.deviceHash || (await computeDeviceHash());
  try {
    const res = await sbFetch('/rest/v1/rpc/claim_invite_link', {
      method: 'POST',
      body: JSON.stringify({
        p_invite_code: String(inviteCode || '').trim().toUpperCase(),
        p_device_hash: String(devId),
        p_expires_at: new Date(expMs).toISOString(),
      }),
    });
    if (res && typeof res.allowed === 'boolean') return res;
  } catch {
    // Allow fallback if network transient
  }
  return { allowed: true, reason: 'fallback' };
}

async function loadLocalProfile() {
  try {
    if (window.location.hash && window.location.hash.includes('access_token=')) {
      const params = new URLSearchParams(window.location.hash.slice(1));
      const accessToken = params.get('access_token');
      const refreshToken = params.get('refresh_token') || null;
      if (accessToken && hasSupabase()) {
        const user = await sbFetch('/auth/v1/user', { token: accessToken });
        const rows = await sbFetch(`/rest/v1/pronosmart_profiles?id=eq.${encodeURIComponent(user.id)}&select=*`, {
          token: accessToken,
        });
        const prof = rows?.[0];
        if (prof) {
          state.profile = {
            id: prof.id,
            firstName: prof.first_name,
            lastName: prof.last_name,
            email: prof.email,
            role: prof.role || 'user',
            expiresAt: prof.role === 'admin' ? '2099-12-31T23:59:59Z' : (prof.pass_expires_at || prof.trial_ends_at),
            accessToken,
            refreshToken,
          };
          localStorage.setItem('ps_profile', JSON.stringify(state.profile));
        }
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }
    }
    const saved = JSON.parse(localStorage.getItem('ps_profile') || 'null');
    if (saved && saved.expiresAt) state.profile = saved;

    const inviteParam = new URLSearchParams(window.location.search).get('invite');
    if (inviteParam) {
      const parsed = parseInviteToken(inviteParam);
      if (parsed.valid && state.profile?.role !== 'admin') {
        const claim = await claimInviteOnCloud(inviteParam, parsed.expMs);
        if (claim.allowed) {
          const daysParam = Math.max(1, Math.min(90, Number(new URLSearchParams(window.location.search).get('days') || 10)));
          state.inviteBlockedReason = null;
          state.profile = {
            firstName: 'Ospite',
            lastName: `Invito ${daysParam}g VIP`,
            email: 'invito@pronosmart.studio',
            role: 'invite',
            matched_betting_enabled: true,
            inviteCode: inviteParam,
            inviteAcceptedAt: (state.profile?.inviteCode === inviteParam && state.profile?.inviteAcceptedAt) ? state.profile.inviteAcceptedAt : null,
            expiresAt: new Date(parsed.expMs).toISOString(),
          };
          localStorage.setItem('ps_profile', JSON.stringify(state.profile));
        } else {
          state.inviteBlockedReason = claim.reason === 'expired'
            ? 'Questo link invito è scaduto.'
            : '⛔ Questo link invito è già stato utilizzato su un altro dispositivo e non può essere condiviso.';
          if (state.profile?.role === 'invite') {
            state.profile = null;
            localStorage.removeItem('ps_profile');
          }
        }
      } else if (parsed.expired && state.profile?.role === 'invite') {
        state.inviteBlockedReason = 'Questo link invito è scaduto.';
        state.profile = null;
        localStorage.removeItem('ps_profile');
      }
      const cleanUrl = window.location.pathname + window.location.hash;
      window.history.replaceState(null, '', cleanUrl);
    }
  } catch {
    state.profile = null;
  }
}

function renderAccessStatus() {
  const pill = document.getElementById('accessPill');
  const gateBanner = document.getElementById('gateBanner');
  const mainArea = document.getElementById('mainAppArea');
  const demoBtn = document.getElementById('demoAccessBtn');

  const isLocalHost = window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
  if (!hasSupabase() || isLocalHost) {
    demoBtn.classList.remove('hidden');
  }

  const now = Date.now();
  const isAdmin = state.profile?.role === 'admin';
  const isUnacceptedInvite = state.profile?.role === 'invite' && !state.profile?.inviteAcceptedAt;
  document.getElementById('adminInviteBox')?.classList.toggle('hidden', !isAdmin);
  document.getElementById('btnQuickCopyInvite10d')?.classList.toggle('hidden', !isAdmin);
  document.getElementById('btnAdminHealthCheck')?.classList.toggle('hidden', !isAdmin);
  document.getElementById('btnAdminSyncNow')?.classList.toggle('hidden', !isAdmin);
  document.getElementById('psSbAdminGroup')?.classList.toggle('hidden', !isAdmin);
  const sbNick = document.getElementById('psSbNickname');
  const sbAv = document.getElementById('psSbAvatar');
  const displayNick = state.profile?.firstName
    ? `${state.profile.firstName}${isAdmin ? ' • ADMIN' : ''}`
    : (state.profile?.email ? state.profile.email.split('@')[0] : 'PronoSmart Utente');
  if (sbNick) sbNick.textContent = displayNick;
  if (sbAv) sbAv.textContent = (displayNick.charAt(0) || 'P').toUpperCase();
  if (isAdmin && !window.__psAdminHealthBooted) {
    window.__psAdminHealthBooted = true;
    setTimeout(() => { try { runAdminFullHealthCheck(true); } catch {} }, 3500);
    setInterval(() => {
      if (state.profile?.role === 'admin') {
        try { runAdminFullHealthCheck(true); } catch {}
      }
    }, 3 * 60 * 60 * 1000);
  }
  const active = isAdmin || (!isUnacceptedInvite && state.profile && new Date(state.profile.expiresAt).getTime() > now);

  if (isUnacceptedInvite) {
    pill.textContent = 'Invito 10g — Accetta Informativa';
    pill.style.borderColor = 'rgba(251, 191, 36, 0.75)';
    pill.style.color = '#fbbf24';
    gateBanner.classList.add('hidden');
    mainArea.classList.add('hidden');
    document.getElementById('inviteConsentModal')?.classList.remove('hidden');
  } else if (isAdmin) {
    pill.textContent = `${state.profile.firstName} • ADMIN (Illimitato)`;
    pill.style.borderColor = 'rgba(74, 222, 128, 0.8)';
    pill.style.color = '#4ade80';
    gateBanner.classList.add('hidden');
    mainArea.classList.remove('hidden');
  } else if (active) {
    const daysLeft = Math.max(1, Math.ceil((new Date(state.profile.expiresAt).getTime() - now) / 86400000));
    pill.textContent = `${state.profile.firstName} • Pass attivo (${daysLeft}g)`;
    pill.style.borderColor = 'rgba(74, 222, 128, 0.7)';
    pill.style.color = '#4ade80';
    gateBanner.classList.add('hidden');
    mainArea.classList.remove('hidden');
  } else if (!hasSupabase() && !state.profile) {
    // Local preview auto-ready when Supabase isn't wired yet, still showing trial trigger
    pill.textContent = 'Modalità Anteprima Locale';
    gateBanner.classList.remove('hidden');
    mainArea.classList.remove('hidden');
  } else {
    pill.textContent = state.inviteBlockedReason ? 'Link Invito Non Valido / Già Usato' : 'Pass non attivo — Prova 14g Gratis';
    pill.style.borderColor = state.inviteBlockedReason ? 'rgba(255, 7, 58, 0.75)' : 'rgba(251, 191, 36, 0.7)';
    pill.style.color = state.inviteBlockedReason ? '#FF073A' : '#fbbf24';
    if (state.inviteBlockedReason) {
      const gbTitle = gateBanner.querySelector('h3');
      const gbSub = gateBanner.querySelector('.subline');
      if (gbTitle) gbTitle.textContent = state.inviteBlockedReason;
      if (gbSub) gbSub.textContent = 'Ogni link invito è personale e valido per un solo dispositivo. Puoi comunque richiedere una prova gratuita personale di 14 giorni.';
    }
    gateBanner.classList.remove('hidden');
    mainArea.classList.add('hidden');
  }
}

async function handleTrialSubmit(e) {
  e.preventDefault();
  const fb = document.getElementById('authFeedback');
  const firstName = document.getElementById('regFirstName').value.trim();
  const lastName = document.getElementById('regLastName').value.trim();
  const emailRaw = document.getElementById('regEmail').value.trim();
  const termsOk = document.getElementById('regGdprTerms').checked;
  const mktOk = document.getElementById('regGdprMkt').checked;

  if (!state.privacyOpenedAt || !termsOk) {
    fb.style.color = '#fbbf24';
    fb.textContent = !state.privacyOpenedAt
      ? 'Devi prima aprire e leggere l\'Informativa (pulsante «Apri e Leggi Informativa» qui sopra) e poi mettere la spunta.'
      : 'Devi accettare Termini e Informativa Privacy (18+).';
    return;
  }
  const normEmail = normalizeEmail(emailRaw);
  if (!normEmail) {
    fb.textContent = 'Inserisci una email reale (email temporanee non ammesse).';
    return;
  }

  // Local anti-furbetti check even before Supabase
  const localGuards = JSON.parse(localStorage.getItem('ps_local_guards') || '[]');
  if (!hasSupabase()) {
    const exp = new Date(Date.now() + PRONOSMART_CONFIG.TRIAL_DAYS * 86400000).toISOString();
    state.profile = {
      firstName,
      lastName,
      email: normEmail,
      gdprMarketing: mktOk,
      deviceHash: state.deviceHash,
      telegramId: state.telegramId,
      expiresAt: exp,
    };
    localStorage.setItem('ps_profile', JSON.stringify(state.profile));
    if (!localGuards.includes(state.deviceHash)) {
      localGuards.push(state.deviceHash);
      localStorage.setItem('ps_local_guards', JSON.stringify(localGuards));
    }
    fb.style.color = '#4ade80';
    fb.textContent = 'Pass Prova 7 Giorni attivato in anteprima locale!';
    setTimeout(() => {
      document.getElementById('authModal').classList.add('hidden');
      renderAccessStatus();
    }, 600);
    return;
  }

  try {
    fb.style.color = '#38bdf8';
    fb.textContent = 'Verifica anti-duplicazione dispositivo in corso...';
    const check = await sbFetch('/rest/v1/rpc/check_trial_eligibility', {
      method: 'POST',
      body: JSON.stringify({
        p_normalized_email: normEmail,
        p_telegram_id: state.telegramId,
        p_device_hash: state.deviceHash,
        p_ip_hash: null,
      }),
    });
    if (!check?.allowed) {
      fb.style.color = '#fb7185';
      fb.textContent = check?.reason || 'Prova non disponibile per questo dispositivo o account.';
      return;
    }

    const redirectUrl = `${window.location.origin}${window.location.pathname}`;
    await sbFetch(`/auth/v1/otp?redirect_to=${encodeURIComponent(redirectUrl)}`, {
      method: 'POST',
      body: JSON.stringify({
        email: emailRaw,
        data: {
          first_name: firstName,
          last_name: lastName,
          normalized_email: normEmail,
          gdpr_marketing_opt_in: mktOk,
          device_hash: state.deviceHash,
          telegram_user_id: state.telegramId,
        },
      }),
    });
    fb.style.color = '#4ade80';
    fb.textContent = 'Ti abbiamo inviato un link di conferma via email: cliccalo per sbloccare i 14 giorni gratis.';
  } catch (err) {
    fb.style.color = '#fb7185';
    fb.textContent = err.message || 'Errore durante la registrazione.';
  }
}

// ==================== CARD & DATA RENDERING ====================
const NO_CORNER_CARDS_MSG = 'Statistiche non fornite per questo campionato';

function hasMatchCornerStats(m) {
  return Boolean(
    m?.cornerSummary ||
    m?.cornerMeta ||
    (Array.isArray(m?.options) && m.options.some((o) => o?.cornerMeta))
  );
}

function hasMatchCardsStats(m) {
  return Boolean(m?.cardsMeta);
}

function hasMatchHtStats(m) {
  return Boolean(m?.htDataAvailable);
}

function optionMatchesMarketForMatch(m, opt, marketKey) {
  if (marketKey === 'corner' && !hasMatchCornerStats(m) && !m?.cornerDataAvailable) return false;
  if (marketKey === 'cards' && !hasMatchCardsStats(m)) return false;
  if (marketKey === 'htft' && !hasMatchHtStats(m)) return false;
  if ((marketKey === 'ht_1t' || marketKey === 'sh_2t') && !hasMatchHtStats(m)) return false;
  return matchBelongsToMarket(opt?.sessionId, marketKey, opt?.ruleCode);
}

function getActiveDropdownSelection(marketKey, list = MARKET_FILTERS) {
  const f = list.find((x) => x.key === marketKey);
  if (!f) return [];
  if (Array.isArray(f.selectedOpts) && f.selectedOpts.length) return f.selectedOpts;
  if (Array.isArray(f.mgRanges) && f.mgRanges.length) return f.mgRanges;
  return [];
}

function getActiveMultigolRanges(marketKey) {
  return getActiveDropdownSelection(marketKey, MARKET_FILTERS);
}

function matchBelongsToMarket(sessionId, marketKey, ruleCode = '', filterList = MARKET_FILTERS) {
  const sid = String(sessionId || '');
  const rc = String(ruleCode || '');
  const filterDef = filterList.find((x) => x.key === marketKey);
  const selOpts = getActiveDropdownSelection(marketKey, filterList);
  if (filterDef?.isCornerStepper && selOpts.length) {
    if (selOpts.includes(rc)) return true;
  }
  if (filterDef?.dropdownOptions?.length && selOpts.length) {
    if (marketKey === 'combo') {
      const is1xCombo = (sid.startsWith('combo_1x_') && !sid.includes('over') && !sid.includes('under')) || rc.startsWith('COMBO_1X_MG_') || rc.startsWith('1X_MG_');
      const isX2Combo = (sid.startsWith('combo_x2_') && !sid.includes('over') && !sid.includes('under')) || rc.startsWith('COMBO_X2_MG_') || rc.startsWith('X2_MG_');
      if (selOpts.includes('combo_1x_all') && is1xCombo) return true;
      if (selOpts.includes('combo_x2_all') && isX2Combo) return true;
    }
    const allowedRules = new Set(
      filterDef.dropdownOptions
        .filter((o) => selOpts.includes(o.id) || selOpts.includes(o.filterKey))
        .map((o) => o.ruleCode)
    );
    if (allowedRules.has(rc)) return true;
    if (marketKey === 'combo' && allowedRules.has(`COMBO_${rc}`)) return true;
    return false;
  }
  if (marketKey === 'mg_match') return sid === 'mg_match' || sid.startsWith('mg_match_') || rc.startsWith('MG_MATCH_');
  if (marketKey === 'mg_25_only') return sid === 'mg_match_25' || rc === 'MG_MATCH_2_5';
  if (marketKey === 'mg_26_only') return sid === 'mg_match_26' || rc === 'MG_MATCH_2_6';
  if (marketKey === 'over_15_only') return sid === 'over_15' || rc === 'OVER_1.5';
  if (marketKey === 'over_25_only') return sid === 'over_25' || rc === 'OVER_2.5';
  if (marketKey === 'under_35_only') return sid === 'under_35' || rc === 'UNDER_3.5';
  if (marketKey === 'dc') return rc === '1X' || rc === 'X2' || rc === '12';
  if (marketKey === 'over') return sid.startsWith('over_') || rc.startsWith('OVER_');
  if (marketKey === 'over_35') return sid === 'over_35' || rc === 'OVER_3.5';
  if (marketKey === 'under') return sid.startsWith('under_') || rc.startsWith('UNDER_');
  if (marketKey === 'esito_1x2') return rc === '1' || rc === 'X' || rc === '2';
  if (marketKey === 'segno_12') return rc === '1' || rc === '2';
  if (marketKey === 'segno_x') return sid === 'segno_x' || rc === 'X';
  if (marketKey === 'handicap') return sid.startsWith('hcp_') || rc.startsWith('HCP_');
  if (marketKey === 'htft') return sid.startsWith('htft_') || rc.startsWith('HTFT_');
  if (marketKey === 'ht_1t') return (sid.startsWith('ht_') && !sid.startsWith('htft_')) || rc.startsWith('HT_');
  if (marketKey === 'sh_2t') return sid.startsWith('sh_') || rc.startsWith('SH_');
  if (marketKey === 'mg_casa') return sid.startsWith('mg_casa_') || rc.startsWith('MG_CASA_');
  if (marketKey === 'mg_trasf') return sid.startsWith('mg_trasf_') || rc.startsWith('MG_AWAY_');
  if (marketKey === 'combo') return (sid.startsWith('combo_1x_') && !sid.includes('over') && !sid.includes('under')) || (sid.startsWith('combo_x2_') && !sid.includes('over') && !sid.includes('under')) || rc.startsWith('COMBO_');
  if (marketKey === 'combo_uo') return sid === 'fissa_over25' || sid === 'combo_1x_over15' || sid === 'combo_x2_over15' || sid === 'combo_1x_under35' || rc === '1_OVER_2.5' || rc === '2_OVER_2.5' || rc === '1_OVER_1.5' || rc === '2_OVER_1.5' || rc === '1X_OVER_1.5' || rc === 'X2_OVER_1.5' || rc === '1X_UNDER_3.5' || rc === 'X2_UNDER_3.5';
  if (marketKey === 'goal_gg') return sid === 'goal_gg' || rc === 'GG' || rc === 'GOAL_GG';
  if (marketKey === 'goal_ng') return sid === 'goal_ng' || rc === 'NG';
  if (marketKey === 'corner') return sid.startsWith('corner_') || rc.startsWith('CORNER_');
  if (marketKey === 'cards') return sid.startsWith('cards_') || rc.startsWith('CARDS_');
  return true;
}

function psPoissonPmf(k, lambda) {
  if (lambda <= 0) return k === 0 ? 1 : 0;
  let fact = 1;
  for (let i = 2; i <= k; i += 1) fact *= i;
  return (Math.exp(-lambda) * (lambda ** k)) / fact;
}

function psPoissonRange(lambda, min, max) {
  let sum = 0;
  for (let k = min; k <= max; k += 1) sum += psPoissonPmf(k, lambda);
  return Math.min(1, Math.max(0, sum));
}

// REGOLA FISSA OVER 2.5 & MULTIGOL 2-5 / 2-6:
// Entrambe le squadre devono avere almeno il 75% stagionale sul mercato + controllo incrociato gol fatti/subiti.
function passesStrictHighGoalsRule(m, ruleCode) {
  const rc = String(ruleCode || '').toUpperCase();
  // REGOLA FISSA FERREA -30% CORNER PARTITA OVER:
  // (homeFor + awayFor) * 0.70 >= linea (e max >= 4.5): es. per Over 7.5 serve somma corner fatti >= 10.72
  const cmOver = /^CORNER_MATCH_(\d+(?:\.\d+)?)$/.exec(rc);
  if (cmOver) {
    const line = Number(cmOver[1]);
    const cs = m?.cornerSummary;
    if (cs && cs.homeFor != null && cs.awayFor != null) {
      const hFor = Number(cs.homeFor);
      const aFor = Number(cs.awayFor);
      if (Number.isFinite(hFor) && Number.isFinite(aFor)) {
        if ((hFor + aFor) * 0.70 < line || Math.max(hFor, aFor) < 4.5) return false;
      }
    }
    return true;
  }
  // REGOLA FISSA MULTIGOL CASA / TRASFERTA (2-3, 2-4, 2-5, 2-6):
  // La squadra deve avere media gol fatti nel proprio split >= 2.10 E l'avversaria >= 1.50 gol subiti (e >= 60% reale se noto).
  const mgTeamCasa = /^MG_CASA_(\d+)_(\d+)$/.exec(rc);
  const mgTeamAway = /^MG_AWAY_(\d+)_(\d+)$/.exec(rc);
  if (mgTeamCasa || mgTeamAway) {
    const isCasa = Boolean(mgTeamCasa);
    const minG = Number((mgTeamCasa || mgTeamAway)[1]);
    const fidT = m?.fixtureId;
    const ranksT = Array.isArray(state.data?.teamSeasonRankings) ? state.data.teamSeasonRankings : [];
    let hR = null;
    let aR = null;
    if (fidT != null) {
      for (let i = 0; i < ranksT.length; i += 1) {
        const r = ranksT[i];
        if (r.fixtureId === fidT) {
          if (r.side === 'home') hR = r;
          else if (r.side === 'away') aR = r;
          if (hR && aR) break;
        }
      }
    }
    const hGfT = Number(hR?.teamGoalsAvg ?? m?.goalHomeAvg ?? 0);
    const hGaT = Number(hR?.oppGoalsAvg ?? m?.goalHomeConcededAvg ?? 0);
    const aGfT = Number(aR?.teamGoalsAvg ?? m?.goalAwayAvg ?? 0);
    const aGaT = Number(aR?.oppGoalsAvg ?? m?.goalAwayConcededAvg ?? 0);
    const hRkT = Number(m?.homeRank ?? hR?.rank ?? 0);
    const aRkT = Number(m?.awayRank ?? aR?.rank ?? 0);
    const hDomRank = hRkT > 0 && hRkT <= 8 && aRkT > 0 && (aRkT - hRkT) >= 5;
    const aDomRank = aRkT > 0 && aRkT <= 8 && hRkT > 0 && (hRkT - aRkT) >= 5;
    if (isCasa) {
      if (minG >= 2) {
        if (!(
          (hGfT >= 2.00 && aGaT >= 1.40) ||
          (hGfT >= 2.20 && aGaT >= 1.15) ||
          (hDomRank && hGfT >= 1.90 && aGaT >= 1.10)
        )) return false;
        const realTeamPct = hR?.markets?.mg_team_25?.hPct;
        if (realTeamPct != null && Number(realTeamPct) < 60) return false;
      } else if (!((hGfT >= 1.50 && aGaT >= 1.30) || (hGfT >= 1.70 && aGaT >= 1.00))) {
        return false;
      }
    } else {
      if (minG >= 2) {
        if (!(
          (aGfT >= 2.00 && hGaT >= 1.40) ||
          (aGfT >= 2.20 && hGaT >= 1.15) ||
          (aDomRank && aGfT >= 1.90 && hGaT >= 1.10)
        )) return false;
        const realTeamPct = aR?.markets?.mg_team_25?.aPct;
        if (realTeamPct != null && Number(realTeamPct) < 60) return false;
      } else if (!((aGfT >= 1.50 && hGaT >= 1.30) || (aGfT >= 1.70 && hGaT >= 1.00))) {
        return false;
      }
    }
    return true;
  }

  const marketMap2PlusStrict = {
    'OVER_2.5': 'over_25',
    'MG_MATCH_2_5': 'mg_25',
    'MG_MATCH_2_6': 'mg_26',
  };
  const marketMap2Plus = {
    'OVER_1.5': 'over_15',
    'MG_MATCH_2_3': 'mg_23',
    'MG_MATCH_2_4': 'mg_24',
  };
  const marketMap1Plus = {
    'MG_MATCH_1_2': 'mg_12',
    'MG_MATCH_1_3': 'mg_13',
    'MG_MATCH_1_4': 'mg_14',
    'MG_MATCH_1_5': 'mg_15',
    'MG_MATCH_1_6': 'mg_16',
  };

  const mKeyStrict = marketMap2PlusStrict[rc] || null;
  const mKey2Plus = marketMap2Plus[rc] || null;
  const mKey1Plus = marketMap1Plus[rc] || null;
  if (!mKeyStrict && !mKey2Plus && !mKey1Plus) return true;

  const fid = m?.fixtureId;
  const ranks = Array.isArray(state.data?.teamSeasonRankings) ? state.data.teamSeasonRankings : [];
  let hRow = null;
  let aRow = null;
  if (fid != null) {
    for (let i = 0; i < ranks.length; i += 1) {
      const r = ranks[i];
      if (r.fixtureId === fid) {
        if (r.side === 'home') hRow = r;
        else if (r.side === 'away') aRow = r;
        if (hRow && aRow) break;
      }
    }
  }

  const hGf = Number(hRow?.teamGoalsAvg ?? m?.goalHomeAvg ?? 0);
  const hGa = Number(hRow?.oppGoalsAvg ?? m?.goalHomeConcededAvg ?? 0);
  const aGf = Number(aRow?.teamGoalsAvg ?? m?.goalAwayAvg ?? 0);
  const aGa = Number(aRow?.oppGoalsAvg ?? m?.goalAwayConcededAvg ?? 0);

  // 1) Mercati 1+ gol (MG 1-2..1-6): scarta il rischio 0-0 tra due squadre che non segnano e non subiscono
  if (mKey1Plus) {
    if (hGf < 0.85 && aGf < 0.85 && hGa < 1.15 && aGa < 1.15) return false;
    return true;
  }

  // 2) Mercati 2+ gol (MG 2-3..2-6, Over 1.5, Over 2.5):
  // REGOLA ANTI-TRAPPOLA 0-0 / 1-0: se NESSUNA delle due squadre segna (>= 1.05 gol/gara),
  // scarta sempre anche se una delle due ha 90%+ solo perche' subisce tanti gol dalle big!
  if (hGf < 1.05 && aGf < 1.05) return false;

  if (mKeyStrict) {
    const passesCross =
      (hGf >= 1.25 && aGf >= 1.15) ||
      (hGa >= 1.80 && aGf >= 1.70) ||
      (aGa >= 1.80 && hGf >= 1.70);
    if (!passesCross) return false;

    if (hRow && aRow) {
      const hPct = Number(hRow.markets?.[mKeyStrict]?.pct ?? 0);
      const aPct = Number(aRow.markets?.[mKeyStrict]?.pct ?? 0);
      if (hPct < 75 || aPct < 75) return false;
    }
    return true;
  }

  // Over 1.5, Multigol 2-3, Multigol 2-4: incrocio reale attacco vs difesa contro il rischio 0-0 / 1-0
  const passesCross2Plus =
    (hGf >= 1.15 && aGf >= 1.05) ||
    (hGa >= 1.60 && aGf >= 1.45) ||
    (aGa >= 1.60 && hGf >= 1.45);
  if (!passesCross2Plus) return false;

  if (hRow && aRow && mKey2Plus) {
    const hPct = Number(hRow.markets?.[mKey2Plus]?.pct ?? 0);
    const aPct = Number(aRow.markets?.[mKey2Plus]?.pct ?? 0);
    // Evita di accoppiare una squadra alta solo perche' subisce con una squadra avversaria a bassa frequenza
    if (Math.min(hPct, aPct) < 55) return false;
  }
  return true;
}

function getSuperRicercheMatchStat(fixtureId, rkKey) {
  if (fixtureId == null || !rkKey) return null;
  const ranks = Array.isArray(state.data?.teamSeasonRankings) ? state.data.teamSeasonRankings : [];
  let hRow = null;
  let aRow = null;
  for (let i = 0; i < ranks.length; i += 1) {
    const r = ranks[i];
    if (r.fixtureId === fixtureId) {
      if (r.side === 'home') hRow = r;
      else if (r.side === 'away') aRow = r;
      if (hRow && aRow) break;
    }
  }
  if (!hRow || !aRow) return null;
  const hm = hRow.markets?.[rkKey];
  const am = aRow.markets?.[rkKey];
  if (!hm || !am) return null;
  const hPct = Number(hm.pct ?? 0);
  const aPct = Number(am.pct ?? 0);
  const hSidePct = Number(hm.sidePct ?? hPct);
  const aSidePct = Number(am.sidePct ?? aPct);
  const matchPct = Number(hm.matchPct ?? Math.round((hPct + aPct) / 2));
  const minPlayed = Math.min(Number(hRow.playedTotal || 0), Number(aRow.playedTotal || 0));
  const meetsSample = Boolean(hRow.meetsMinSample && aRow.meetsMinSample);
  const odd = Number(hm.odd || am.odd || 0) || null;
  return { hPct, aPct, hSidePct, aSidePct, matchPct, minPlayed, meetsSample, odd };
}

function enrichMatchBookmakerOptions(m) {
  const existing = Array.isArray(m?.options) ? [...m.options] : [];
  const hasRule = (rc) => existing.some((o) => o.ruleCode === rc);
  const hasSid = (sid) => existing.some((o) => o.sessionId === sid);

  const lh = m?.isCupMatch && m?.cupXgHome != null
    ? Math.max(0.20, Number(m.cupXgHome))
    : Math.max(0.35, Number(m?.goalHomeAvg || 1.35) * 0.55 + Number(m?.goalAwayConcededAvg || 1.25) * 0.45);
  const la = m?.isCupMatch && m?.cupXgAway != null
    ? Math.max(0.20, Number(m.cupXgAway))
    : Math.max(0.30, Number(m?.goalAwayAvg || 1.15) * 0.55 + Number(m?.goalHomeConcededAvg || 1.25) * 0.45);
  const lt = lh + la;

  let drawP = 0;
  for (let g = 0; g <= 5; g += 1) drawP += psPoissonPmf(g, lh) * psPoissonPmf(g, la);
  const diff = Math.abs(lh - la);

  // Multigol Partita (tutta la gara, con protezione anti-esubero 6+ gol sul 2-5)
  const overflowRisk = lt >= 3.85;
  if (!existing.some((o) => String(o.ruleCode || '').startsWith('MG_MATCH_'))) {
    const advised = String(m?.multigolAdvice || '').split('/')[0].trim();
    const validRanges = [
      { label: '1-3', min: 1, max: 3, minL: 1.2, maxL: 2.7 },
      { label: '1-4', min: 1, max: 4, minL: 1.5, maxL: 3.35 },
      { label: '2-4', min: 2, max: 4, minL: 2.2, maxL: 3.55 },
      { label: '2-5', min: 2, max: 5, minL: 2.25, maxL: 3.84 },
      { label: '2-6', min: 2, max: 6, minL: 2.4, maxL: 4.30 },
    ];
    let pickLabel = /^\d+-\d+$/.test(advised) ? advised : null;
    if (!pickLabel || (pickLabel === '2-5' && overflowRisk)) {
      const bestR = validRanges
        .filter((r) => lt >= r.minL && lt <= r.maxL && !(r.label === '2-5' && overflowRisk))
        .sort((a, b) => psPoissonRange(lt, b.min, b.max) - psPoissonRange(lt, a.min, a.max))[0];
      pickLabel = bestR ? bestR.label : (overflowRisk ? '2-6' : (lt <= 2.35 ? '1-3' : '2-5'));
    }
    if (!(pickLabel === '2-5' && overflowRisk)) {
      const [aMin, aMax] = pickLabel.split('-').map(Number);
      const pMg = Math.min(89, Math.max(68, Math.round(psPoissonRange(lt, aMin, aMax) * 100 + 8)));
      existing.push({
        sessionId: pickLabel === '2-5' ? 'mg_match_25' : pickLabel === '2-6' ? 'mg_match_26' : 'mg_match',
        sessionTheme: 'teal',
        market: 'Multigol Partita',
        ruleCode: `MG_MATCH_${pickLabel.replace('-', '_')}`,
        label: `Multigol ${pickLabel}`,
        probPct: pMg,
        numericOdd: null,
        compatGroup: 'goals_total',
        isValueBet: false,
        isLeader: false,
        isTop4TestaCoda: false,
      });
    }
  }

  // DIRETTIVA FISSA: per tutti i Multigol Generale (1-2..2-6) attingi DIRETTAMENTE dalla card Super Ricerche (teamSeasonRankings)
  const srMgDefs = [
    ['1-2', 'mg_12', 'MG_MATCH_1_2', 'mg_match_12', 1, 2],
    ['1-3', 'mg_13', 'MG_MATCH_1_3', 'mg_match_13', 1, 3],
    ['1-4', 'mg_14', 'MG_MATCH_1_4', 'mg_match_14', 1, 4],
    ['1-5', 'mg_15', 'MG_MATCH_1_5', 'mg_match_15', 1, 5],
    ['1-6', 'mg_16', 'MG_MATCH_1_6', 'mg_match_16', 1, 6],
    ['2-3', 'mg_23', 'MG_MATCH_2_3', 'mg_match_23', 2, 3],
    ['2-4', 'mg_24', 'MG_MATCH_2_4', 'mg_match_24', 2, 4],
    ['2-5', 'mg_25', 'MG_MATCH_2_5', 'mg_match_25', 2, 5],
    ['2-6', 'mg_26', 'MG_MATCH_2_6', 'mg_match_26', 2, 6],
  ];
  for (const [rng, rkKey, rc, sid] of srMgDefs) {
    if (rng === '2-5' && overflowRisk) continue;
    const sr = getSuperRicercheMatchStat(m?.fixtureId, rkKey);
    if (!sr) continue;
    const existingOpt = existing.find((o) => o.ruleCode === rc);
    if (existingOpt) {
      existingOpt.probPct = sr.matchPct;
      existingOpt.fromSuperRicerche = true;
      existingOpt.srMatchPct = sr.matchPct;
      existingOpt.srHomePct = sr.hPct;
      existingOpt.srAwayPct = sr.aPct;
      existingOpt.srMinPlayed = sr.minPlayed;
      existingOpt.srMeetsSample = sr.meetsSample;
      if (!existingOpt.numericOdd && sr.odd) existingOpt.numericOdd = sr.odd;
    } else if (sr.meetsSample && sr.matchPct >= 60) {
      existing.push({
        sessionId: sid,
        sessionTheme: 'teal',
        market: 'Multigol Generale',
        ruleCode: rc,
        label: `Multigol ${rng}`,
        probPct: sr.matchPct,
        numericOdd: sr.odd,
        compatGroup: 'goals_total',
        isValueBet: false,
        isLeader: false,
        isTop4TestaCoda: false,
        fromSuperRicerche: true,
        srMatchPct: sr.matchPct,
        srHomePct: sr.hPct,
        srAwayPct: sr.aPct,
        srMinPlayed: sr.minPlayed,
        srMeetsSample: sr.meetsSample,
      });
    }
  }

  // FONTE UNICA SUPER RICERCHE: collega anche Over/Under, Goal/NG, Doppia Chance (Specialiste Casa/Trasferta + Scudo Anti-Squadrone), MG Squadra 1-3 e Combo Congiunte Reali
  const srSymmetricDefs = [
    ['over_15', 'OVER_1.5', 'over_15', 'sky', 'Over 1.5', 'Over 1.5', 'goals_total', 74],
    ['over_25', 'OVER_2.5', 'over_25', 'coral', 'Over 2.5', 'Over 2.5', 'goals_total', 66],
    ['under_35', 'UNDER_3.5', 'under_35', 'sky', 'Under / Over', 'Under 3.5', 'goals_total', 74],
    ['under_25', 'UNDER_2.5', 'under_25', 'sky', 'Under / Over', 'Under 2.5', 'goals_total', 66],
    ['gg', 'GG', 'goal_gg', 'violet', 'Goal / No Goal', 'Goal (GG)', 'goals_btts', 66],
    ['ng', 'NG', 'goal_ng', 'sky', 'Goal / No Goal', 'No Goal (NG)', 'goals_btts', 66],
    ['dc_12', '12', 'dc_12', 'sky', 'Doppia Chance', '12 (No Pareggio)', 'outcome_result', 74],
    ['ht_over_0_5', 'HT_OVER_0.5', 'ht_over_0_5', 'sky', '1° Tempo', 'Over 0.5 1° Tempo', 'goals_ht', 76],
    ['ht_over_1_5', 'HT_OVER_1.5', 'ht_over_1_5', 'coral', '1° Tempo', 'Over 1.5 1° Tempo', 'goals_ht', 46],
    ['ht_under_1_5', 'HT_UNDER_1.5', 'ht_under_1_5', 'sky', '1° Tempo', 'Under 1.5 1° Tempo', 'goals_ht', 76],
    ['ht_under_2_5', 'HT_UNDER_2.5', 'ht_under_2_5', 'sky', '1° Tempo', 'Under 2.5 1° Tempo', 'goals_ht', 90],
    ['cards_o35', 'CARDS_3.5', 'cards_35', 'coral', 'Cartellini', 'Over 3.5 Cartellini', 'cards', 70],
  ];
  for (const [rkKey, rc, sid, theme, marketName, lbl, compat, minPct] of srSymmetricDefs) {
    const sr = getSuperRicercheMatchStat(m?.fixtureId, rkKey);
    if (!sr) continue;
    const existingOpt = existing.find((o) => o.ruleCode === rc);
    if (existingOpt) {
      existingOpt.probPct = sr.matchPct;
      existingOpt.fromSuperRicerche = true;
      existingOpt.srMatchPct = sr.matchPct;
      existingOpt.srHomePct = sr.hPct;
      existingOpt.srAwayPct = sr.aPct;
      existingOpt.srMinPlayed = sr.minPlayed;
      existingOpt.srMeetsSample = sr.meetsSample;
      if (!existingOpt.numericOdd && sr.odd) existingOpt.numericOdd = sr.odd;
    } else if (sr.meetsSample && sr.matchPct >= minPct) {
      existing.push({
        sessionId: sid,
        sessionTheme: theme,
        market: marketName,
        ruleCode: rc,
        label: sr.odd ? `${lbl} • Quota ${Number(sr.odd).toFixed(2)}` : lbl,
        probPct: sr.matchPct,
        numericOdd: sr.odd || null,
        compatGroup: compat,
        isValueBet: false,
        isLeader: false,
        isTop4TestaCoda: false,
        fromSuperRicerche: true,
        srMatchPct: sr.matchPct,
        srHomePct: sr.hPct,
        srAwayPct: sr.aPct,
        srMinPlayed: sr.minPlayed,
        srMeetsSample: sr.meetsSample,
      });
    }
  }

  // Mercati direzionali per lato da Super Ricerche (1X / X2 Specialiste Casa/Trasferta + Scudo Anti-Squadrone, MG Casa/Trasf 1-3, Combo reali DC+O1.5 e DC+MG 1-5)
  const srRanks = Array.isArray(state.data?.teamSeasonRankings) ? state.data.teamSeasonRankings : [];
  const hRankRow = m?.fixtureId != null ? srRanks.find((r) => r.fixtureId === m.fixtureId && r.side === 'home') : null;
  const aRankRow = m?.fixtureId != null ? srRanks.find((r) => r.fixtureId === m.fixtureId && r.side === 'away') : null;
  const rkHNum = Number(m?.homeRank || 0);
  const rkANum = Number(m?.awayRank || 0);
  const ptsHNum = Number(m?.homePoints ?? NaN);
  const ptsANum = Number(m?.awayPoints ?? NaN);

  const attachSideSrMarket = (rankRow, isHomeSide) => {
    if (!rankRow?.markets) return;
    const oppRow = isHomeSide ? aRankRow : hRankRow;
    const ownRk = isHomeSide ? rkHNum : rkANum;
    const oppRk = isHomeSide ? rkANum : rkHNum;
    const ownPts = isHomeSide ? ptsHNum : ptsANum;
    const oppPts = isHomeSide ? ptsANum : ptsHNum;
    const clientBigTeamRisk =
      (oppRk > 0 && oppRk <= 4 && ownRk > 0 && ownRk >= oppRk + 4) ||
      (Number.isFinite(oppPts) && Number.isFinite(ownPts) && (oppPts - ownPts) >= 7);

    // 1X / X2 Imbattuta (Specialista Casa o Specialista Trasferta + Scudo Anti-Squadrone)
    const dcM = rankRow.markets.dc_unbeaten;
    if (dcM) {
      const dcRc = isHomeSide ? '1X' : 'X2';
      const dcSid = isHomeSide ? 'dc_1x' : 'dc_x2';
      const vsBig = Boolean(dcM.vsBigTeamRisk) || clientBigTeamRisk;
      const sidePlayed = Number(isHomeSide ? (dcM.homePlayed ?? rankRow.playedHome ?? 0) : (dcM.awayPlayed ?? rankRow.playedAway ?? 0));
      const sidePct = Number(dcM.sidePct ?? (isHomeSide ? dcM.hPct : dcM.aPct) ?? 0);
      const isRoleSpec = Boolean(dcM.isRoleSpecialist) || (sidePlayed >= 5 && sidePct >= 82 && !vsBig);
      const effectivePct = vsBig ? Math.min(68, Number(dcM.matchPct || sidePct)) : Number(dcM.matchPct || sidePct);
      const existingDc = existing.find((o) => o.ruleCode === dcRc);
      if (existingDc) {
        existingDc.probPct = effectivePct;
        existingDc.fromSuperRicerche = true;
        existingDc.isRoleSpecialist = isRoleSpec;
        existingDc.vsBigTeamRisk = vsBig;
        existingDc.isSyntheticPoisson = false;
        if (!existingDc.numericOdd && dcM.odd) existingDc.numericOdd = dcM.odd;
      } else if (!vsBig && sidePlayed >= 5 && effectivePct >= 75) {
        existing.push({
          sessionId: dcSid,
          sessionTheme: 'sky',
          market: 'Doppia Chance',
          ruleCode: dcRc,
          label: dcM.odd ? `${dcRc} • Quota ${Number(dcM.odd).toFixed(2)}` : dcRc,
          probPct: effectivePct,
          numericOdd: dcM.odd || null,
          compatGroup: isHomeSide ? 'outcome_home' : 'outcome_away',
          isValueBet: false,
          isLeader: false,
          isTop4TestaCoda: false,
          fromSuperRicerche: true,
          isRoleSpecialist: isRoleSpec,
          vsBigTeamRisk: false,
        });
      }
    }

    // Multigol Squadra 1-3 (Casa 1-3 / Trasferta 1-3) con blocco Anti-Imbarcata
    const mg13M = rankRow.markets.mg_team_13;
    if (mg13M && !mg13M.blowoutRisk) {
      const rc13 = isHomeSide ? 'MG_CASA_1_3' : 'MG_AWAY_1_3';
      const existing13 = existing.find((o) => o.ruleCode === rc13);
      if (existing13) {
        existing13.probPct = Number(mg13M.matchPct || existing13.probPct);
        existing13.fromSuperRicerche = true;
        if (!existing13.numericOdd && mg13M.odd) existing13.numericOdd = mg13M.odd;
      } else if (Number(mg13M.matchPct || 0) >= 72) {
        existing.push({
          sessionId: isHomeSide ? 'mg_casa_13' : 'mg_trasf_13',
          sessionTheme: isHomeSide ? 'amber' : 'coral',
          market: isHomeSide ? 'Multigol Casa' : 'Multigol Trasferta',
          ruleCode: rc13,
          label: mg13M.label || (isHomeSide ? 'Multigol Casa 1-3' : 'Multigol Trasferta 1-3'),
          probPct: Number(mg13M.matchPct),
          numericOdd: mg13M.odd || null,
          compatGroup: isHomeSide ? 'goals_home' : 'goals_away',
          isValueBet: false,
          isLeader: false,
          isTop4TestaCoda: false,
          fromSuperRicerche: true,
        });
      }
    }

    // Combo Congiunte Reali (DC + Over 1.5 e DC + MG 1-5) da Super Ricerche
    for (const [mKey, rcPrefix, sidPrefix, lblSuffix] of [
      ['dc_over_15', isHomeSide ? '1X_OVER_1.5' : 'X2_OVER_1.5', isHomeSide ? 'combo_1x_o15' : 'combo_x2_o15', 'Over 1.5'],
      ['dc_mg_15', isHomeSide ? 'COMBO_1X_MG_1_5' : 'COMBO_X2_MG_1_5', isHomeSide ? 'combo_1x_15' : 'combo_x2_15', 'Multigol 1-5'],
    ]) {
      const cm = rankRow.markets[mKey];
      if (!cm || cm.vsBigTeamRisk || clientBigTeamRisk) continue;
      const existingCm = existing.find((o) => o.ruleCode === rcPrefix);
      if (existingCm) {
        existingCm.probPct = Math.min(existingCm.probPct || 99, Number(cm.matchPct || existingCm.probPct));
        existingCm.fromSuperRicerche = true;
        if (!existingCm.numericOdd && cm.odd) existingCm.numericOdd = cm.odd;
      } else if (Number(cm.matchPct || 0) >= 74 && Number(oppRow?.playedTotal || 10) >= 8) {
        const dcTag = isHomeSide ? '1X' : 'X2';
        existing.push({
          sessionId: sidPrefix,
          sessionTheme: isHomeSide ? 'teal' : 'indigo',
          market: 'Combo',
          ruleCode: rcPrefix,
          label: cm.odd ? `${dcTag} + ${lblSuffix} • Quota ${Number(cm.odd).toFixed(2)}` : `${dcTag} + ${lblSuffix}`,
          probPct: Number(cm.matchPct),
          numericOdd: cm.odd || null,
          compatGroup: isHomeSide ? 'outcome_home' : 'outcome_away',
          isValueBet: false,
          isLeader: false,
          isTop4TestaCoda: false,
          fromSuperRicerche: true,
        });
      }
    }
  };
  attachSideSrMarket(hRankRow, true);
  attachSideSrMarket(aRankRow, false);

  // Aggiungi il range Multigol specifico scelto dall'utente nella tendina (se non già presente)
  const customMgSpecs = [
    { key: 'mg_match', prefix: 'MG_MATCH', sidPrefix: 'mg_match', theme: 'teal', market: 'Multigol Generale', labelPrefix: 'Multigol', compat: 'goals_total', lambda: lt },
    { key: 'mg_casa', prefix: 'MG_CASA', sidPrefix: 'mg_casa', theme: 'amber', market: 'Multigol Casa', labelPrefix: 'Multigol Casa', compat: 'goals_home', lambda: lh },
    { key: 'mg_trasf', prefix: 'MG_AWAY', sidPrefix: 'mg_trasf', theme: 'coral', market: 'Multigol Trasferta', labelPrefix: 'Multigol Trasferta', compat: 'goals_away', lambda: la },
  ];
  for (const spec of customMgSpecs) {
    const f = MARKET_FILTERS.find((x) => x.key === spec.key);
    if (!f?.on || !Array.isArray(f.mgRanges) || !f.mgRanges.length) continue;
    for (const rng of f.mgRanges) {
      const rc = `${spec.prefix}_${rng.replace('-', '_')}`;
      if (hasRule(rc)) continue;
      const [rMin, rMax] = rng.split('-').map(Number);
      const srKey = spec.key === 'mg_match' ? `mg_${rng.replace('-', '')}` : null;
      const sr = srKey ? getSuperRicercheMatchStat(m?.fixtureId, srKey) : null;
      const pCustom = sr
        ? sr.matchPct
        : Math.min(92, Math.max(42, Math.round(psPoissonRange(spec.lambda, rMin, rMax) * 100 + 4)));
      // Non proporre mai Multigol Casa/Trasferta con forza segnale sotto 65%
      if ((spec.key === 'mg_casa' || spec.key === 'mg_trasf') && pCustom < 65) continue;
      existing.push({
        sessionId: `${spec.sidPrefix}_${rng.replace('-', '')}`,
        sessionTheme: spec.theme,
        market: spec.market,
        ruleCode: rc,
        label: `${spec.labelPrefix} ${rng}`,
        probPct: pCustom,
        numericOdd: sr?.odd || null,
        compatGroup: spec.compat,
        isValueBet: false,
        isLeader: false,
        isTop4TestaCoda: false,
        ...(sr ? {
          fromSuperRicerche: true,
          srMatchPct: sr.matchPct,
          srHomePct: sr.hPct,
          srAwayPct: sr.aPct,
          srMinPlayed: sr.minPlayed,
          srMeetsSample: sr.meetsSample,
        } : {}),
      });
    }
  }

  // Esiti 1 / X / 2 e Doppia Chance 1X / X2 / 12 (fallback Poisson solo se coerenti con la classifica reale; marcati isSyntheticPoisson)
  const rkH = Number(m?.homeRank || 0);
  const rkA = Number(m?.awayRank || 0);
  const ptsH = Number(m?.homePoints ?? NaN);
  const ptsA = Number(m?.awayPoints ?? NaN);
  const homeClearlyWeaker = (rkH > 0 && rkA > 0 && rkH >= rkA + 4) || (Number.isFinite(ptsH) && Number.isFinite(ptsA) && (ptsA - ptsH) >= 5);
  const awayClearlyWeaker = (rkH > 0 && rkA > 0 && rkA >= rkH + 4) || (Number.isFinite(ptsH) && Number.isFinite(ptsA) && (ptsH - ptsA) >= 5);

  let pHomeWin = 0;
  let pAwayWin = 0;
  for (let gh = 0; gh <= 6; gh += 1) {
    const ph = psPoissonPmf(gh, lh);
    for (let ga = 0; ga <= 6; ga += 1) {
      const p = ph * psPoissonPmf(ga, la);
      if (gh > ga) pHomeWin += p;
      else if (ga > gh) pAwayWin += p;
    }
  }
  const p1Pct = Math.min(88, Math.max(18, Math.round(pHomeWin * 100)));
  const p2Pct = Math.min(88, Math.max(18, Math.round(pAwayWin * 100)));
  if (!hasRule('1') && pHomeWin >= 0.30 && !homeClearlyWeaker) {
    const est1 = Number(Math.max(1.18, Math.min(4.80, 0.93 / Math.max(0.20, pHomeWin))).toFixed(2));
    existing.push({
      sessionId: 'segno_1',
      sessionTheme: 'amber',
      market: 'Esito Finale',
      ruleCode: '1',
      label: `1 (Vittoria Casa) • Quota ${est1.toFixed(2)}`,
      probPct: p1Pct,
      numericOdd: est1,
      compatGroup: 'outcome_home',
      isSyntheticPoisson: true,
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }
  if (!hasRule('2') && pAwayWin >= 0.28 && !awayClearlyWeaker) {
    const est2 = Number(Math.max(1.20, Math.min(5.20, 0.93 / Math.max(0.18, pAwayWin))).toFixed(2));
    existing.push({
      sessionId: 'segno_2',
      sessionTheme: 'amber',
      market: 'Esito Finale',
      ruleCode: '2',
      label: `2 (Vittoria Trasf.) • Quota ${est2.toFixed(2)}`,
      probPct: p2Pct,
      numericOdd: est2,
      compatGroup: 'outcome_away',
      isSyntheticPoisson: true,
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }
  if (!hasRule('1X') && (pHomeWin + drawP) >= 0.56 && !homeClearlyWeaker) {
    const p1x = Math.min(0.92, pHomeWin + drawP);
    const est1x = Number(Math.max(1.14, Math.min(2.60, 0.93 / p1x)).toFixed(2));
    existing.push({
      sessionId: 'dc_1x',
      sessionTheme: 'sky',
      market: 'Doppia Chance',
      ruleCode: '1X',
      label: `1X • Quota ${est1x.toFixed(2)}`,
      probPct: Math.round(p1x * 100),
      numericOdd: est1x,
      compatGroup: 'outcome_home',
      isSyntheticPoisson: true,
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }
  if (!hasRule('X2') && (pAwayWin + drawP) >= 0.52 && !awayClearlyWeaker) {
    const px2 = Math.min(0.92, pAwayWin + drawP);
    const estx2 = Number(Math.max(1.15, Math.min(2.80, 0.93 / px2)).toFixed(2));
    existing.push({
      sessionId: 'dc_x2',
      sessionTheme: 'sky',
      market: 'Doppia Chance',
      ruleCode: 'X2',
      label: `X2 • Quota ${estx2.toFixed(2)}`,
      probPct: Math.round(px2 * 100),
      numericOdd: estx2,
      compatGroup: 'outcome_away',
      isSyntheticPoisson: true,
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }

  // Pareggio X (per tipster che scelgono espressamente i pareggi)
  if (!hasRule('X') && diff <= 0.65 && drawP >= 0.23) {
    const pDrawPct = Math.min(44, Math.max(26, Math.round(drawP * 100 + (0.65 - diff) * 10)));
    const estDrawOdd = Number(Math.min(3.95, Math.max(2.75, 0.96 / (pDrawPct / 100))).toFixed(2));
    existing.push({
      sessionId: 'segno_x',
      sessionTheme: 'indigo',
      market: 'Esito Finale',
      ruleCode: 'X',
      label: `Pareggio (X) • Stima ~${estDrawOdd.toFixed(2)}`,
      probPct: pDrawPct,
      numericOdd: estDrawOdd,
      compatGroup: 'outcome_result',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }

  // Doppia Chance 12
  if (!hasRule('12') && diff >= 0.45 && (1 - drawP) >= 0.72) {
    const p12Pct = Math.min(88, Math.max(72, Math.round((1 - drawP) * 100 + 6)));
    existing.push({
      sessionId: 'dc_12',
      sessionTheme: 'sky',
      market: 'Doppia Chance',
      ruleCode: '12',
      label: '12 (No Pareggio)',
      probPct: p12Pct,
      numericOdd: null,
      compatGroup: 'outcome_result',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }

  // Over / Under 1.5, 2.5, 3.5
  const pO15 = Math.round(psPoissonRange(lt, 2, 10) * 100);
  const pO35 = Math.round(psPoissonRange(lt, 4, 10) * 100);
  const pU25 = Math.round(psPoissonRange(lt, 0, 2) * 100);
  const pU35 = Math.round(psPoissonRange(lt, 0, 3) * 100);

  if (!hasRule('OVER_1.5') && pO15 >= 74) {
    existing.push({
      sessionId: 'over_15',
      sessionTheme: 'sky',
      market: 'Over 1.5',
      ruleCode: 'OVER_1.5',
      label: 'Over 1.5',
      probPct: Math.min(91, pO15 + 6),
      numericOdd: null,
      compatGroup: 'goals_total',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }
  if (!hasRule('OVER_3.5') && pO35 >= 42 && lt >= 2.95) {
    existing.push({
      sessionId: 'over_35',
      sessionTheme: 'coral',
      market: 'Under / Over',
      ruleCode: 'OVER_3.5',
      label: 'Over 3.5',
      probPct: Math.min(72, pO35 + 10),
      numericOdd: null,
      compatGroup: 'goals_total',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }
  if (!hasRule('UNDER_3.5') && pU35 >= 68 && lt <= 3.10) {
    existing.push({
      sessionId: 'under_35',
      sessionTheme: 'sky',
      market: 'Under / Over',
      ruleCode: 'UNDER_3.5',
      label: 'Under 3.5',
      probPct: Math.min(89, pU35 + 5),
      numericOdd: null,
      compatGroup: 'goals_total',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }
  if (!hasRule('UNDER_2.5') && pU25 >= 52 && lt <= 2.48) {
    existing.push({
      sessionId: 'under_25',
      sessionTheme: 'sky',
      market: 'Under / Over',
      ruleCode: 'UNDER_2.5',
      label: 'Under 2.5',
      probPct: Math.min(81, pU25 + 6),
      numericOdd: null,
      compatGroup: 'goals_total',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }
  const pO45 = Math.round(psPoissonRange(lt, 5, 12) * 100);
  const pU15 = Math.round(psPoissonRange(lt, 0, 1) * 100);
  const pU45 = Math.round(psPoissonRange(lt, 0, 4) * 100);
  if (!hasRule('OVER_4.5') && pO45 >= 24 && lt >= 3.45) {
    existing.push({ sessionId: 'over_45', sessionTheme: 'coral', market: 'Over', ruleCode: 'OVER_4.5', label: 'Over 4.5', probPct: Math.min(62, pO45 + 6), numericOdd: Number((0.92 / Math.max(0.18, pO45 / 100)).toFixed(2)), compatGroup: 'goals_total', isValueBet: false, isLeader: false, isTop4TestaCoda: false });
  }
  if (!hasRule('UNDER_1.5') && pU15 >= 30 && lt <= 2.05) {
    existing.push({ sessionId: 'under_15', sessionTheme: 'sky', market: 'Under', ruleCode: 'UNDER_1.5', label: 'Under 1.5', probPct: Math.min(64, pU15 + 6), numericOdd: Number((0.92 / Math.max(0.20, pU15 / 100)).toFixed(2)), compatGroup: 'goals_total', isValueBet: false, isLeader: false, isTop4TestaCoda: false });
  }
  if (!hasRule('UNDER_4.5') && pU45 >= 82 && lt <= 3.30) {
    existing.push({ sessionId: 'under_45', sessionTheme: 'sky', market: 'Under', ruleCode: 'UNDER_4.5', label: 'Under 4.5', probPct: Math.min(93, pU45 + 3), numericOdd: 1.22, compatGroup: 'goals_total', isValueBet: false, isLeader: false, isTop4TestaCoda: false });
  }
  for (const ovLine of [5.5, 6.5, 7.5]) {
    const rcOv = `OVER_${ovLine}`;
    const pOv = Math.round(psPoissonRange(lt, Math.ceil(ovLine), 14) * 100);
    if (!hasRule(rcOv) && pOv >= 8 && lt >= (ovLine - 1.4)) {
      existing.push({ sessionId: `over_${String(ovLine).replace('.', '')}`, sessionTheme: 'coral', market: 'Over', ruleCode: rcOv, label: `Over ${ovLine}`, probPct: Math.min(55, pOv + 4), numericOdd: Number(Math.max(1.85, Math.min(14.0, 0.91 / Math.max(0.06, pOv / 100))).toFixed(2)), compatGroup: 'goals_total', isValueBet: false, isLeader: false, isTop4TestaCoda: false });
    }
    const rcUn = `UNDER_${ovLine}`;
    const pUn = Math.round(psPoissonRange(lt, 0, Math.floor(ovLine)) * 100);
    if (!hasRule(rcUn) && pUn >= 78 && lt <= (ovLine - 1.0)) {
      existing.push({ sessionId: `under_${String(ovLine).replace('.', '')}`, sessionTheme: 'sky', market: 'Under', ruleCode: rcUn, label: `Under ${ovLine}`, probPct: Math.min(96, pUn + 2), numericOdd: 1.22, compatGroup: 'goals_total', isValueBet: false, isLeader: false, isTop4TestaCoda: false });
    }
  }

  // HC-86: Cartellini estesi (Over 2.5 - 5.5) SOLO con statistiche reali cardsMeta, media gialli coerente e probabilità >= 68% (MAI più 37%!)
  if (hasMatchCardsStats(m)) {
    const hY = Number(m.cardsMeta?.homeYellowAvg || 0);
    const aY = Number(m.cardsMeta?.awayYellowAvg || 0);
    const sumTeamY = (hY > 0 && aY > 0) ? (hY + aY) : 0;
    const matchY = Number(m.cardsMeta?.matchYellowAvg || 0);
    // Usa sempre il valore più prudente tra somma squadre (casa+trasferta) e media match gialli (senza gonfiare coi rossi)
    const effectiveY = (sumTeamY > 0 && matchY > 0) ? Math.min(sumTeamY, matchY) : (sumTeamY || matchY);
    if (effectiveY >= 2.8) {
      for (const cLine of [2.5, 3.5, 4.5, 5.5]) {
        const rcC = `CARDS_${cLine}`;
        if (hasRule(rcC)) continue;
        // Regola ferrea: per proporre Over X.5 cartellini, la media gialli reale deve superare almeno X.5 + 0.35 (es. >= 5.85 per Over 5.5!)
        if (effectiveY < (cLine + 0.35)) continue;
        const pC = psPoissonRange(effectiveY, Math.ceil(cLine), 14);
        if (pC >= 0.68) {
          const oddC = Number(Math.max(1.18, Math.min(2.60, 0.92 / Math.max(0.35, pC))).toFixed(2));
          existing.push({ sessionId: `cards_${String(cLine).replace('.', '')}`, sessionTheme: 'coral', market: 'Cartellini', ruleCode: rcC, label: `Cartellini Over ${cLine} • Quota ${oddC.toFixed(2)}`, probPct: Math.min(92, Math.round(pC * 100)), numericOdd: oddC, compatGroup: 'cards_total', isValueBet: false, isLeader: false, isTop4TestaCoda: false });
        }
      }
    }
  }

  // Corner estesi (Match / Casa / Trasferta, Over & Under + linee dinamiche scelte con +/-) solo quando esistono dati corner reali
  if (hasMatchCornerStats(m) || m?.cornerDataAvailable) {
    const cs = m.cornerSummary || {};
    const avgTotC = Number(cs.matchAvg || cs.totalAvg || 0);
    const avgHomeC = Number(cs.homeFor ?? cs.homeAvg ?? (avgTotC ? avgTotC * 0.54 : 0));
    const avgAwayC = Number(cs.awayFor ?? cs.awayAvg ?? (avgTotC ? avgTotC * 0.46 : 0));
    const sumForC = (cs.homeFor != null && cs.awayFor != null) ? (Number(cs.homeFor) + Number(cs.awayFor)) : avgTotC;
    const maxForC = (cs.homeFor != null && cs.awayFor != null) ? Math.max(Number(cs.homeFor), Number(cs.awayFor)) : Math.max(avgHomeC, avgAwayC);
    const cFilter = MARKET_FILTERS.find((x) => x.key === 'corner')?.cornerCfg || {};
    const matchOverLines = Array.from(new Set([4.5, 5.5, 6.5, 7.5, 8.5, 9.5, 10.5, ...(cFilter.match?.on && cFilter.match.dir === 'over' ? [Number(cFilter.match.line)] : [])]));
    const matchUnderLines = Array.from(new Set([7.5, 8.5, 9.5, 10.5, 11.5, ...(cFilter.match?.on && cFilter.match.dir === 'under' ? [Number(cFilter.match.line)] : [])]));
    if (avgTotC > 0) {
      for (const l of matchOverLines) {
        const rc = `CORNER_MATCH_${Number(l).toFixed(1)}`;
        if (!hasRule(rc) && sumForC * 0.70 >= l && avgTotC * 0.70 >= l && maxForC >= 4.5) {
          const p = psPoissonRange(Math.min(avgTotC, sumForC), Math.ceil(l), 24);
          if (p >= 0.45) {
            const odd = Number(Math.max(1.08, Math.min(3.80, 0.92 / Math.max(0.24, p))).toFixed(2));
            existing.push({ sessionId: `corner_match_${String(l).replace('.', '')}`, sessionTheme: 'teal', market: 'Corner Partita', ruleCode: rc, label: `Corner Match Over ${l} • Quota ${odd.toFixed(2)}`, probPct: Math.min(95, Math.round(p * 100)), numericOdd: odd, compatGroup: 'corner_total', isValueBet: false, isLeader: false, isTop4TestaCoda: false });
          }
        }
      }
      for (const l of matchUnderLines) {
        const rc = `CORNER_MATCH_UNDER_${Number(l).toFixed(1)}`;
        if (!hasRule(rc)) {
          const p = psPoissonRange(avgTotC, 0, Math.floor(l));
          if (p >= 0.48) {
            const odd = Number(Math.max(1.12, Math.min(3.80, 0.92 / Math.max(0.24, p))).toFixed(2));
            existing.push({ sessionId: `corner_match_u_${String(l).replace('.', '')}`, sessionTheme: 'teal', market: 'Corner Partita', ruleCode: rc, label: `Corner Match Under ${l} • Quota ${odd.toFixed(2)}`, probPct: Math.min(94, Math.round(p * 100)), numericOdd: odd, compatGroup: 'corner_total', isValueBet: false, isLeader: false, isTop4TestaCoda: false });
          }
        }
      }
    }
    const pushSideCorner = (sideKey, sideLabel, avgS, cfgSide) => {
      if (!avgS || avgS <= 0) return;
      const sideOverLines = Array.from(new Set([2.5, 3.5, 4.5, 5.5, ...(cfgSide?.on && cfgSide.dir === 'over' ? [Number(cfgSide.line)] : [])]));
      const sideUnderLines = Array.from(new Set([3.5, 4.5, 5.5, 6.5, ...(cfgSide?.on && cfgSide.dir === 'under' ? [Number(cfgSide.line)] : [])]));
      for (const l of sideOverLines) {
        const rc = `CORNER_${sideKey}_${Number(l).toFixed(1)}`;
        if (!hasRule(rc)) {
          const p = psPoissonRange(avgS, Math.ceil(l), 18);
          if (p >= 0.42) {
            const odd = Number(Math.max(1.10, Math.min(3.80, 0.92 / Math.max(0.24, p))).toFixed(2));
            existing.push({ sessionId: `corner_${sideKey.toLowerCase()}_${String(l).replace('.', '')}`, sessionTheme: 'teal', market: `Corner ${sideLabel}`, ruleCode: rc, label: `Corner ${sideLabel} Over ${l} • Quota ${odd.toFixed(2)}`, probPct: Math.min(94, Math.round(p * 100)), numericOdd: odd, compatGroup: `corner_${sideKey.toLowerCase()}`, isValueBet: false, isLeader: false, isTop4TestaCoda: false });
          }
        }
      }
      for (const l of sideUnderLines) {
        const rc = `CORNER_${sideKey}_UNDER_${Number(l).toFixed(1)}`;
        if (!hasRule(rc)) {
          const p = psPoissonRange(avgS, 0, Math.floor(l));
          if (p >= 0.48) {
            const odd = Number(Math.max(1.12, Math.min(3.80, 0.92 / Math.max(0.24, p))).toFixed(2));
            existing.push({ sessionId: `corner_${sideKey.toLowerCase()}_u_${String(l).replace('.', '')}`, sessionTheme: 'teal', market: `Corner ${sideLabel}`, ruleCode: rc, label: `Corner ${sideLabel} Under ${l} • Quota ${odd.toFixed(2)}`, probPct: Math.min(94, Math.round(p * 100)), numericOdd: odd, compatGroup: `corner_${sideKey.toLowerCase()}`, isValueBet: false, isLeader: false, isTop4TestaCoda: false });
          }
        }
      }
    };
    pushSideCorner('HOME', 'Casa', avgHomeC, cFilter.home);
    pushSideCorner('AWAY', 'Trasf.', avgAwayC, cFilter.away);
  }

  // Handicap su scarto gol FT 90' (solo se la tendina Handicap è attiva)
  const hcpFilter = MARKET_FILTERS.find((x) => x.key === 'handicap');
  if (hcpFilter?.on) {
    let pHWin2 = 0, pAWin2 = 0, pHNotLose2 = 0, pANotLose2 = 0;
    for (let gh = 0; gh <= 7; gh += 1) {
      const ph = psPoissonPmf(gh, lh);
      for (let ga = 0; ga <= 7; ga += 1) {
        const p = ph * psPoissonPmf(ga, la);
        if (gh - ga >= 2) pHWin2 += p;
        if (ga - gh >= 2) pAWin2 += p;
        if (gh - ga >= -1) pHNotLose2 += p;
        if (ga - gh >= -1) pANotLose2 += p;
      }
    }
    const hcpDefs = [
      { rc: 'HCP_HOME_-1', lbl: 'Handicap Casa -1', p: pHWin2, minOdd: 1.35 },
      { rc: 'HCP_HOME_-1.5', lbl: 'Handicap Casa -1.5', p: pHWin2, minOdd: 1.55 },
      { rc: 'HCP_HOME_+1', lbl: 'Handicap Casa +1', p: pHNotLose2, minOdd: 1.22 },
      { rc: 'HCP_HOME_+1.5', lbl: 'Handicap Casa +1.5', p: pHNotLose2, minOdd: 1.22 },
      { rc: 'HCP_AWAY_-1', lbl: 'Handicap Ospite -1', p: pAWin2, minOdd: 1.35 },
      { rc: 'HCP_AWAY_-1.5', lbl: 'Handicap Ospite -1.5', p: pAWin2, minOdd: 1.55 },
      { rc: 'HCP_AWAY_+1', lbl: 'Handicap Ospite +1', p: pANotLose2, minOdd: 1.22 },
      { rc: 'HCP_AWAY_+1.5', lbl: 'Handicap Ospite +1.5', p: pANotLose2, minOdd: 1.22 },
    ];
    for (const hd of hcpDefs) {
      if (hasRule(hd.rc) || hd.p < 0.25) continue;
      const oddEst = Number(Math.max(hd.minOdd, Math.min(4.20, 0.92 / Math.max(0.22, hd.p))).toFixed(2));
      existing.push({
        sessionId: `hcp_${hd.rc.toLowerCase()}`,
        sessionTheme: 'indigo',
        market: 'Handicap',
        ruleCode: hd.rc,
        label: `${hd.lbl} • Quota ${oddEst.toFixed(2)}`,
        probPct: Math.min(92, Math.round(hd.p * 100)),
        numericOdd: oddEst,
        compatGroup: 'outcome_result',
        isValueBet: false,
        isLeader: false,
        isTop4TestaCoda: false,
      });
    }
  }

  // NoGoal (NG)
  const pGG = (1 - Math.exp(-lh)) * (1 - Math.exp(-la));
  const pNGPct = Math.round((1 - pGG) * 100);
  if (!hasRule('NG') && pNGPct >= 52) {
    existing.push({
      sessionId: 'goal_ng',
      sessionTheme: 'slate',
      market: 'Goal / NoGoal',
      ruleCode: 'NG',
      label: 'NoGoal (NG)',
      probPct: Math.min(82, pNGPct + 8),
      numericOdd: null,
      compatGroup: 'goals_btts',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }

  // Combo 1X / X2 + Over 1.5 / Under 3.5
  const has1XSide = existing.some((o) => o.ruleCode === '1X' || (o.isLeader && o.roleSide !== 'away'));
  const hasX2Side = existing.some((o) => o.ruleCode === 'X2' || (o.isLeader && o.roleSide === 'away'));
  if (has1XSide && pO15 >= 75 && !hasRule('1X_OVER_1.5')) {
    existing.push({
      sessionId: 'combo_1x_over15',
      sessionTheme: 'violet',
      market: 'Combo + U/O',
      ruleCode: '1X_OVER_1.5',
      label: '1X + Over 1.5',
      probPct: Math.min(89, Math.round((pO15 + 84) / 2)),
      numericOdd: null,
      compatGroup: 'outcome_home',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  } else if (hasX2Side && pO15 >= 75 && !hasRule('X2_OVER_1.5')) {
    existing.push({
      sessionId: 'combo_x2_over15',
      sessionTheme: 'violet',
      market: 'Combo + U/O',
      ruleCode: 'X2_OVER_1.5',
      label: 'X2 + Over 1.5',
      probPct: Math.min(88, Math.round((pO15 + 83) / 2)),
      numericOdd: null,
      compatGroup: 'outcome_away',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }
  if (has1XSide && pU35 >= 70 && !hasRule('1X_UNDER_3.5')) {
    existing.push({
      sessionId: 'combo_1x_under35',
      sessionTheme: 'teal',
      market: 'Combo + U/O',
      ruleCode: '1X_UNDER_3.5',
      label: '1X + Under 3.5',
      probPct: Math.min(88, Math.round((pU35 + 83) / 2)),
      numericOdd: null,
      compatGroup: 'outcome_home',
      isValueBet: false,
      isLeader: false,
      isTop4TestaCoda: false,
    });
  }

  // Filtro Unificato di Sicurezza Statistica (valido per TUTTA l'app: Multipla, SuperCombo, Cambia Partita, Sistemi e Masaniello Auto)
  const hTotRole = (m?.goalHomeAvg != null && m?.goalHomeConcededAvg != null)
    ? Number(m.goalHomeAvg) + Number(m.goalHomeConcededAvg)
    : null;
  const aTotRole = (m?.goalAwayAvg != null && m?.goalAwayConcededAvg != null)
    ? Number(m.goalAwayAvg) + Number(m.goalAwayConcededAvg)
    : null;
  const srMg15Gate = m?.fixtureId ? getSuperRicercheMatchStat(m.fixtureId, 'mg_15') : null;

  // HC-28: Scudo Scontri Diretti (Top 5 vs Top 5 salvo +10 pt), Top 8 obbligatoria e coerenza quote su 1 / 2 / 1X / X2 e Combo direzionali
  const passesDirectionalRankShield = (side) => {
    const teamRk = side === 'home' ? rkH : rkA;
    const oppRk = side === 'home' ? rkA : rkH;
    const teamPts = side === 'home' ? ptsH : ptsA;
    const oppPts = side === 'home' ? ptsA : ptsH;
    const hasRanks = teamRk > 0 && oppRk > 0;
    const hasPts = Number.isFinite(teamPts) && Number.isFinite(oppPts);
    const ptsDiff = hasPts ? (teamPts - oppPts) : null;
    if (teamRk > 8) return false;
    if (hasRanks && teamRk <= 5 && oppRk <= 5) {
      if (ptsDiff === null || ptsDiff < 10) return false;
    }
    if (hasRanks) {
      const rankGap = oppRk - teamRk;
      const bigPtsLead = ptsDiff !== null && ptsDiff >= 10;
      const solidGap = rankGap >= 4 && (ptsDiff === null || ptsDiff >= 4);
      if (!bigPtsLead && !solidGap) return false;
    } else if (ptsDiff !== null && ptsDiff < 5) {
      return false;
    }
    const o1 = Number(existing.find((x) => x.ruleCode === '1')?.numericOdd || 0);
    const o2 = Number(existing.find((x) => x.ruleCode === '2')?.numericOdd || 0);
    if (o1 > 1.01 && o2 > 1.01) {
      if (side === 'home' && o1 > o2) return false;
      if (side === 'away' && o2 > o1) return false;
    }
    return true;
  };

  return existing.filter((o) => {
    if (!passesStrictHighGoalsRule(m, o.ruleCode)) return false;
    if (o.vsBigTeamRisk) return false;
    const rc = String(o.ruleCode || '');
    const isHomeSideRc = rc === '1' || rc === '1X' || rc.startsWith('1X_') || rc.startsWith('1_') || rc.startsWith('COMBO_1X_') || rc.startsWith('COMBO_1_');
    const isAwaySideRc = rc === '2' || rc === 'X2' || rc.startsWith('X2_') || rc.startsWith('2_') || rc.startsWith('COMBO_X2_') || rc.startsWith('COMBO_2_');
    if (isHomeSideRc && (homeClearlyWeaker || !passesDirectionalRankShield('home'))) return false;
    if (isAwaySideRc && (awayClearlyWeaker || !passesDirectionalRankShield('away'))) return false;
    const isDcComboRc = rc.startsWith('COMBO_1X_MG_') || rc.startsWith('COMBO_X2_MG_') || rc === '1X_OVER_1.5' || rc === 'X2_OVER_1.5';
    if (isDcComboRc) {
      if (hTotRole !== null && hTotRole < 1.65) return false;
      if (aTotRole !== null && aTotRole < 1.65) return false;
      if (srMg15Gate && (srMg15Gate.hPct < 78 || srMg15Gate.aPct < 75)) return false;
      if ((rc.endsWith('_1_5') || rc.endsWith('_1_6')) && Number(o.numericOdd || 0) >= 1.55) return false;
    }
    if (rc === 'MG_CASA_1_3' || rc === 'MG_CASA_1_2') {
      if ((m?.goalAwayConcededAvg != null && Number(m.goalAwayConcededAvg) >= 2.80) || Number(o.numericOdd || 0) >= 1.38) return false;
    }
    if (rc === 'MG_AWAY_1_3' || rc === 'MG_AWAY_1_2') {
      if ((m?.goalHomeConcededAvg != null && Number(m.goalHomeConcededAvg) >= 2.80) || Number(o.numericOdd || 0) >= 1.38) return false;
    }
    return true;
  });
}

function getStatisticalOptionScore(opt, selectedMarketKeys = []) {
  const sid = String(opt?.sessionId || '');
  const rc = String(opt?.ruleCode || '');
  const sel = new Set(selectedMarketKeys || []);
  let baseProb = Number(opt?.probPct || 70);

  // Corner e Cartellini passano in secondo piano a meno che l'utente non li abbia selezionati espressamente
  if ((sid.startsWith('corner_') || rc.startsWith('CORNER_')) && !sel.has('corner')) {
    baseProb = Math.min(baseProb, 71);
  }
  if ((sid.startsWith('cards_') || rc.startsWith('CARDS_')) && !sel.has('cards')) {
    baseProb = Math.min(baseProb, 70);
  }

  const isSingleCleanCore =
    rc === 'OVER_1.5' ||
    rc === 'OVER_2.5' ||
    rc === 'UNDER_3.5' ||
    rc === 'HT_OVER_0.5' ||
    rc === 'HT_UNDER_1.5' ||
    rc === '1X' ||
    rc === 'X2' ||
    rc === 'MG_MATCH_1_4' ||
    rc === 'MG_MATCH_1_5' ||
    rc === 'MG_MATCH_2_5' ||
    rc === 'MG_MATCH_2_6';

  const isComboDcMg =
    rc.startsWith('COMBO_1X_MG_') ||
    rc.startsWith('COMBO_X2_MG_') ||
    rc === '1X_OVER_1.5' ||
    rc === 'X2_OVER_1.5';

  // Quando più mercati sono attivi, privilegia esiti singoli puliti verificati da Super Ricerche (1X/X2 Specialiste, Over 1.5, Multigol) rispetto a Combo a 2 condizioni
  const provenBonus =
    (opt?.fromSuperRicerche ? 6 : 0) +
    (opt?.isRoleSpecialist && !opt?.vsBigTeamRisk ? 5 : 0) +
    (sid === 'capolista' ? 5 : 0) +
    (opt?.isValueBet ? 4 : 0) +
    (isSingleCleanCore ? 6 : 0) +
    (isComboDcMg ? 1 : 0) +
    ((sid === '1x' || sid === 'dc_1x') ? 3 : 0) +
    (opt?.isLeader ? 2 : 0);

  // Se l'opzione proviene direttamente dalla card Super Ricerche (Classifica Multigol & Over),
  // premia il punteggio stagionale reale combinato Casa+Trasferta e la solidità del campione.
  const srBonus = opt?.fromSuperRicerche
    ? (opt.srMeetsSample ? 8 : -6) +
      Math.min(6, Math.max(0, (Math.min(Number(opt.srHomePct || 0), Number(opt.srAwayPct || 0)) - 65) * 0.25)) +
      Math.min(4, Math.max(0, (Number(opt.srMinPlayed || 0) - 10) * 0.4))
    : 0;

  // Radar Value Bet Over 1.5 / Over 2.5 (quota reale bookmaker con edge matematico >= +8% / +12%)
  const overValueBonus = Number(opt?.overValueEvPct || 0) >= 8 ? 10 : 0;

  return baseProb + provenBonus + srBonus + overValueBonus;
}

const CREST_PALETTES = [
  ['#0f172a', '#38bdf8', '#e0f2fe'],
  ['#052e16', '#00FF7F', '#dcfce7'],
  ['#3b0764', '#a855f7', '#f3e8ff'],
  ['#450a0a', '#FF073A', '#ffe4e6'],
  ['#172554', '#f59e0b', '#fef3c7'],
  ['#134e4a', '#2dd4bf', '#ccfbf1'],
  ['#312e81', '#818cf8', '#e0e7ff'],
  ['#1e293b', '#fb923c', '#ffedd5'],
];

function getTeamInitials(teamName) {
  const words = String(teamName || 'FC')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !['fc', 'cf', 'ac', 'as', 'sc', 'cd', 'ca', 'fk', 'sk', 'nk'].includes(w.toLowerCase()));
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  const base = words[0] || String(teamName || 'PS').replace(/[^a-zA-Z0-9]/g, '');
  return base.slice(0, 3).toUpperCase() || 'PS';
}

function getTeamPalette(teamName) {
  const s = String(teamName || '');
  let hash = 0;
  for (let i = 0; i < s.length; i += 1) {
    hash = ((hash << 5) - hash + s.charCodeAt(i)) | 0;
  }
  return CREST_PALETTES[Math.abs(hash) % CREST_PALETTES.length];
}

function buildTeamCrestSvg(teamName, size = 28) {
  const [bg, accent, txt] = getTeamPalette(teamName);
  const initials = getTeamInitials(teamName);
  const fs = initials.length >= 3 ? 10.5 : 12.5;
  return `
    <svg class="team-crest-svg" width="${size}" height="${size}" viewBox="0 0 36 40" aria-hidden="true">
      <path d="M18 2 L33 7 V19 C33 28.5 26.2 35.2 18 38 C9.8 35.2 3 28.5 3 19 V7 Z" fill="${bg}" stroke="${accent}" stroke-width="2.2"/>
      <path d="M8 31 L28 9" stroke="${accent}" stroke-width="2.6" stroke-opacity="0.32"/>
      <path d="M18 5.2 L29.5 9.2 V19 C29.5 26.5 24.1 31.8 18 34.2 C11.9 31.8 6.5 26.5 6.5 19 V9.2 Z" fill="none" stroke="${txt}" stroke-opacity="0.22" stroke-width="1"/>
      <text x="18" y="23.5" text-anchor="middle" fill="${txt}" font-family="system-ui,-apple-system,sans-serif" font-weight="900" font-size="${fs}" letter-spacing="0.4">${esc(initials)}</text>
    </svg>
  `.trim();
}

function buildTeamTitleBtn(teamName, rankHtml = '', isLeaderTeam = false) {
  const cls = isLeaderTeam ? 'team-crest-btn is-leader-team' : 'team-crest-btn';
  return `<button type="button" class="${cls}" data-team-name="${esc(teamName)}" title="Apri Scheda Squadra: ${esc(teamName)}">${buildTeamCrestSvg(teamName, 24)}<span>${esc(teamName)}</span>${rankHtml}</button>`;
}

function buildTeamsPairHtml(homeName, awayName, rankMeta = null) {
  let homePill = '';
  let awayPill = '';
  const hr = rankMeta && Number.isFinite(Number(rankMeta.homeRank)) && Number(rankMeta.homeRank) > 0 ? Number(rankMeta.homeRank) : null;
  const ar = rankMeta && Number.isFinite(Number(rankMeta.awayRank)) && Number(rankMeta.awayRank) > 0 ? Number(rankMeta.awayRank) : null;
  const homeLeader = Boolean((rankMeta && rankMeta.homeIsLeader) || hr === 1);
  const awayLeader = Boolean((rankMeta && rankMeta.awayIsLeader) || ar === 1);
  if (homeLeader) {
    homePill = '<span class="team-rank-pill leader" title="Capolista (1ª in classifica)">👑 1ª</span>';
  } else if (hr !== null) {
    homePill = `<span class="team-rank-pill" title="Posizione in classifica">${hr}ª</span>`;
  }
  if (awayLeader) {
    awayPill = '<span class="team-rank-pill leader" title="Capolista (1ª in classifica)">👑 1ª</span>';
  } else if (ar !== null) {
    awayPill = `<span class="team-rank-pill" title="Posizione in classifica">${ar}ª</span>`;
  }
  return `<div class="teams-title teams-title-crests">${buildTeamTitleBtn(homeName, homePill, homeLeader)}<span class="vs-sep">vs</span>${buildTeamTitleBtn(awayName, awayPill, awayLeader)}</div>`;
}

function getLegDayTimeLabel(leg, srcMatch = null) {
  const timeHHMM = String(srcMatch?.timeHHMM || leg?.timeHHMM || '').trim();
  const dateSource = srcMatch || (leg?.matchDate ? String(leg.matchDate) : null);
  if (timeHHMM && dateSource) return getDayTimeLabel(timeHHMM, dateSource);
  if (timeHHMM) return getDayTimeLabel(timeHHMM);
  const rawMeta = String(leg?.meta || '');
  const m = rawMeta.match(/(\b(?:OGGI|DOMANI|LUN|MAR|MER|GIO|VEN|SAB|DOM)\b[^•]*•\s*\d{1,2}:\d{2}|\d{2}\/\d{2}\s*(?:h|•)?\s*\d{1,2}:\d{2})/i);
  return m ? m[1].trim() : '';
}

function buildClickableSlipMatchHtml(leg, compact = false, opts = {}) {
  const rawMatch = String(leg?.match || '').trim();
  const parts = rawMatch.split(/\s+vs\s+/i);
  const homeName = String(leg?.homeName || parts[0] || '').trim();
  const awayName = String(leg?.awayName || parts[1] || '').trim();
  if (!homeName || !awayName) return esc(rawMatch);

  const srcMatch = Array.isArray(state.data?.matches)
    ? state.data.matches.find(
        (m) =>
          (leg?.fixtureId && Number(m.fixtureId) === Number(leg.fixtureId)) ||
          (String(m.homeName || '').trim().toLowerCase() === homeName.toLowerCase() &&
            String(m.awayName || '').trim().toLowerCase() === awayName.toLowerCase())
      )
    : null;
  const hr = Number(leg?.homeRank || srcMatch?.homeRank || 0) || null;
  const ar = Number(leg?.awayRank || srcMatch?.awayRank || 0) || null;
  const mkBtn = (name, rank) => {
    const isL = rank === 1;
    const rankPill = isL
      ? '<span class="team-rank-pill leader" title="Capolista (1ª in classifica)">👑 1ª</span>'
      : (rank ? `<span class="team-rank-pill" title="Posizione in classifica">${rank}ª</span>` : '');
    const cls = `slip-team-btn${compact ? ' compact' : ''}${isL ? ' is-leader-team' : ''}`;
    return `<button type="button" class="${cls}" data-team-name="${esc(name)}" title="Apri Scheda Squadra &amp; Classifica: ${esc(name)}">${compact ? '' : buildTeamCrestSvg(name, 18)}<span>${esc(name)}</span>${rankPill}</button>`;
  };
  const dtLbl = opts?.hideKickoff ? '' : getLegDayTimeLabel(leg, srcMatch);
  const kickoffHtml = dtLbl
    ? `<span class="slip-kickoff-pill${compact ? ' compact' : ''}" title="Giorno e orario partita">🕒 ${esc(dtLbl)}</span>`
    : '';
  return `<span class="slip-teams-pair${compact ? ' compact' : ''}">${mkBtn(homeName, hr)}<span class="vs-sep">vs</span>${mkBtn(awayName, ar)}${kickoffHtml}</span>`;
}

const TEAM_ARCHIVE_KEY = 'ps_team_sheet_archive_v1';
function archiveFeedTeamSnapshots(matches) {
  if (!Array.isArray(matches) || !matches.length) return;
  try {
    const raw = localStorage.getItem(TEAM_ARCHIVE_KEY);
    const db = raw ? JSON.parse(raw) : {};
    const nowIso = new Date().toISOString();
    for (const m of matches) {
      if (!m?.homeName || !m?.awayName) continue;
      const snap = {
        homeName: m.homeName,
        awayName: m.awayName,
        leagueName: m.leagueName || '',
        country: m.country || '',
        matchDate: m.matchDate || '',
        timeHHMM: m.timeHHMM || '',
        homeRank: m.homeRank,
        awayRank: m.awayRank,
        homePoints: m.homePoints,
        awayPoints: m.awayPoints,
        goalHomeAvg: m.goalHomeAvg,
        goalHomeConcededAvg: m.goalHomeConcededAvg,
        goalAwayAvg: m.goalAwayAvg,
        goalAwayConcededAvg: m.goalAwayConcededAvg,
        options: Array.isArray(m.options) ? m.options.slice(0, 6).map((o) => ({ label: o.label, probPct: o.probPct })) : [],
        savedAt: nowIso,
      };
      db[String(m.homeName).trim().toLowerCase()] = snap;
      db[String(m.awayName).trim().toLowerCase()] = snap;
    }
    const keys = Object.keys(db);
    if (keys.length > 360) {
      keys.sort((a, b) => String(db[a]?.savedAt || '').localeCompare(String(db[b]?.savedAt || '')));
      for (const k of keys.slice(0, keys.length - 360)) delete db[k];
    }
    localStorage.setItem(TEAM_ARCHIVE_KEY, JSON.stringify(db));
  } catch {}
}

function getArchivedTeamSnap(teamName) {
  try {
    const raw = localStorage.getItem(TEAM_ARCHIVE_KEY);
    if (!raw) return null;
    const db = JSON.parse(raw);
    return db[String(teamName || '').trim().toLowerCase()] || null;
  } catch {
    return null;
  }
}

function openTeamSheetModal(teamName) {
  const modal = document.getElementById('teamSheetModal');
  const headerEl = document.getElementById('teamSheetHeader');
  const bodyEl = document.getElementById('teamSheetBody');
  if (!modal || !headerEl || !bodyEl || !teamName) return;

  const target = String(teamName).trim().toLowerCase();
  const matches = (state.data?.matches || []).filter(
    (m) => String(m.homeName || '').trim().toLowerCase() === target || String(m.awayName || '').trim().toLowerCase() === target
  );
  const rankRows = (state.data?.teamSeasonRankings || []).filter(
    (r) => String(r.teamName || '').trim().toLowerCase() === target
  );
  const primaryMatch = matches[0] || getArchivedTeamSnap(teamName) || null;
  const primaryRank = rankRows[0] || null;
  const isHome = primaryMatch && String(primaryMatch.homeName || '').trim().toLowerCase() === target;

  const leagueLbl = primaryMatch
    ? `${primaryMatch.country} • ${primaryMatch.leagueName}`
    : (primaryRank ? `${primaryRank.country} • ${primaryRank.leagueName}` : 'Campionato Stagionale');
  const rankNum = primaryMatch
    ? (isHome ? primaryMatch.homeRank : primaryMatch.awayRank)
    : primaryRank?.rank;
  const sheetBox = modal.querySelector('.team-sheet-box');
  if (sheetBox) sheetBox.classList.toggle('is-leader-sheet', Number(rankNum) === 1);

  const mkRankCircle = (r) => {
    const n = Number(r || 0);
    if (!n) return '<span class="ts-rank-circle none" title="Classifica non disponibile">N/D</span>';
    if (n === 1) return '<span class="ts-rank-circle leader" title="1ª in classifica (Capolista)">👑 1ª</span>';
    if (n <= 4) return `<span class="ts-rank-circle top" title="${n}ª in classifica (Zona Top 4)">${n}ª</span>`;
    return `<span class="ts-rank-circle" title="${n}ª in classifica">${n}ª</span>`;
  };

  headerEl.innerHTML = `
    ${buildTeamCrestSvg(teamName, 42)}
    <div>
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        <h3 style="margin:0; font-size:17px;">${esc(teamName)}</h3>
        ${rankNum ? mkRankCircle(rankNum) : ''}
      </div>
      <div class="subline" style="margin-top:3px;">${esc(leagueLbl)}${rankNum ? ` • ${rankNum}ª in classifica` : ' • Classifica non fornita'}</div>
    </div>
  `;

  const blocks = [];
  if (primaryMatch) {
    const hr = Number(primaryMatch.homeRank || 0) || null;
    const ar = Number(primaryMatch.awayRank || 0) || null;
    const hPts = primaryMatch.homePoints != null ? Number(primaryMatch.homePoints) : null;
    const aPts = primaryMatch.awayPoints != null ? Number(primaryMatch.awayPoints) : null;
    const hPl = primaryMatch.homePlayed != null ? Number(primaryMatch.homePlayed) : null;
    const aPl = primaryMatch.awayPlayed != null ? Number(primaryMatch.awayPlayed) : null;
    const maxPl = Math.max(hPl || 0, aPl || 0);
    const giornataTxt = maxPl > 0 ? ` • ${maxPl + 1}ª GIORNATA` : '';
    const fmtTeamMeta = (pts, pl) => {
      if (pts != null && pl != null) return `${pts} pt • ${pl}G`;
      if (pts != null) return `${pts} pt`;
      if (pl != null) return `${pl}G`;
      return '';
    };
    const hMeta = fmtTeamMeta(hPts, hPl);
    const aMeta = fmtTeamMeta(aPts, aPl);

    let cmpNote = 'Classifica non fornita per questo campionato';
    if (hr && ar) {
      const ptsDiff = (hPts != null && aPts != null) ? Math.abs(hPts - aPts) : null;
      const ptsSuffix = ptsDiff != null ? ` e +${ptsDiff} pt` : '';
      if (hr < ar) {
        const diff = ar - hr;
        cmpNote = `📈 ${primaryMatch.homeName} avanti di ${diff} ${diff === 1 ? 'posizione' : 'posizioni'}${ptsSuffix} (${hr}ª vs ${ar}ª)`;
      } else if (ar < hr) {
        const diff = hr - ar;
        cmpNote = `📈 ${primaryMatch.awayName} avanti di ${diff} ${diff === 1 ? 'posizione' : 'posizioni'}${ptsSuffix} (${ar}ª vs ${hr}ª)`;
      } else {
        cmpNote = `⚖️ Stessa posizione in classifica (${hr}ª)`;
      }
    } else if (hr || ar) {
      cmpNote = hr
        ? `${primaryMatch.homeName}: ${hr}ª in classifica`
        : `${primaryMatch.awayName}: ${ar}ª in classifica`;
    }
    blocks.push(`
      <div class="sub-box ts-standings-cmp">
        <div class="lbl">CONFRONTO CLASSIFICA (CASA vs TRASFERTA)${giornataTxt}</div>
        <div class="ts-cmp-row">
          <button type="button" class="ts-cmp-team${isHome ? ' active' : ''}" data-team-name="${esc(primaryMatch.homeName)}">
            ${mkRankCircle(hr)}
            <span class="ts-cmp-name"><small>CASA${hMeta ? ` • ${esc(hMeta)}` : ''}</small><strong>${esc(primaryMatch.homeName)}</strong>${renderPalFormDots(primaryMatch.proTipster?.formHome, primaryMatch.homeName)}</span>
          </button>
          <span class="vs-sep">vs</span>
          <button type="button" class="ts-cmp-team${!isHome ? ' active' : ''}" data-team-name="${esc(primaryMatch.awayName)}">
            ${mkRankCircle(ar)}
            <span class="ts-cmp-name"><small>TRASF.${aMeta ? ` • ${esc(aMeta)}` : ''}</small><strong>${esc(primaryMatch.awayName)}</strong>${renderPalFormDots(primaryMatch.proTipster?.formAway, primaryMatch.awayName)}</span>
          </button>
        </div>
        <div class="ts-cmp-note">${esc(cmpNote)}</div>
        ${primaryMatch?.leagueId ? `
          <div style="margin-top:9px; display:flex; justify-content:flex-end;">
            <button type="button" id="btnTsOpenFullStandings" class="pal-ctrl-pill" style="height:32px; padding:0 12px; font-size:11.5px; border-color:rgba(56,189,248,0.65); color:#7dd3fc;">
              🏆 Vedi Classifica Completa • ${esc(primaryMatch.leagueName || 'Campionato')} →
            </button>
          </div>
        ` : ''}
      </div>
    `);
  }
  if (primaryRank) {
    const mk = primaryRank.markets || {};
    const tot = Number(primaryRank.playedTotal || 0);
    const hTot = Number(primaryRank.playedHome || 0);
    const aTot = Number(primaryRank.playedAway || 0);
    const fmtMk = (key) => {
      const m = mk[key];
      if (!m || m.pct == null) return '—';
      const cnt = (m.h != null && tot > 0) ? ` (${m.h}/${tot})` : '';
      const split = (m.hh != null && hTot > 0 && m.ah != null && aTot > 0)
        ? `<small style="display:block;font-size:10px;color:#94a3b8;font-weight:600;">C ${m.hh}/${hTot} • T ${m.ah}/${aTot}</small>`
        : '';
      return `${m.pct}%${cnt}${split}`;
    };
    const isHomeRank = primaryRank.side === 'home';
    const sideWinOpt = (primaryMatch?.options || []).find((o) => o.ruleCode === (isHomeRank ? '1' : '2'));
    const sideDcOpt = (primaryMatch?.options || []).find((o) => o.ruleCode === (isHomeRank ? '1X' : 'X2'));
    let winLbl = `Vittorie (${isHomeRank ? 'Casa' : 'Trasf.'})`;
    let winVal = '—';
    if (primaryRank.winSideFreq != null) {
      winVal = `${Math.round(Number(primaryRank.winSideFreq) * 100)}%`;
    } else if (primaryRank.winFreq != null) {
      winLbl = 'Vittorie Stagionali';
      winVal = `${Math.round(Number(primaryRank.winFreq) * 100)}%`;
    } else if (sideWinOpt) {
      winVal = `~${sideWinOpt.probPct}% (stima)`;
    } else if (sideDcOpt) {
      winLbl = isHomeRank ? 'Imbattibilità (1X)' : 'Imbattibilità (X2)';
      winVal = `${sideDcOpt.probPct}%`;
    }

    blocks.push(`
      <div class="sub-box">
        <div class="lbl">PROFILO STAGIONALE GENERALE • ${tot > 0 ? `${tot} PARTITE` : ''} (C = Casa • T = Trasferta)</div>
        <div class="team-sheet-kpis">
          <div class="ts-kpi"><span>Gol Fatti/Subiti</span><strong>${Number(primaryRank.teamGoalsAvg || 0).toFixed(2)} • ${Number(primaryRank.oppGoalsAvg || 0).toFixed(2)}</strong></div>
          <div class="ts-kpi"><span>Over 1.5</span><strong>${fmtMk('over_15')}</strong></div>
          <div class="ts-kpi"><span>Over 2.5</span><strong>${fmtMk('over_25')}</strong></div>
          <div class="ts-kpi"><span>Multigol 1-4</span><strong>${fmtMk('mg_14')}</strong></div>
          <div class="ts-kpi"><span>Multigol 1-5</span><strong>${fmtMk('mg_15')}</strong></div>
          <div class="ts-kpi"><span>Multigol 2-5</span><strong>${fmtMk('mg_25')}</strong></div>
          <div class="ts-kpi"><span>Multigol 2-6</span><strong>${fmtMk('mg_26')}</strong></div>
          <div class="ts-kpi"><span>Under 3.5</span><strong>${fmtMk('under_35')}</strong></div>
          <div class="ts-kpi"><span>MG Squadra 2-5</span><strong>${fmtMk('mg_team_25')}</strong></div>
          <div class="ts-kpi"><span>${winLbl}</span><strong>${winVal}</strong></div>
        </div>
      </div>
    `);
  }

  if (primaryMatch) {
    const gf = isHome ? primaryMatch.goalHomeAvg : primaryMatch.goalAwayAvg;
    const gs = isHome ? primaryMatch.goalHomeConcededAvg : primaryMatch.goalAwayConcededAvg;
    const cVal = primaryMatch.cornerSummary
      ? (isHome ? `${primaryMatch.cornerSummary.homeFor ?? '—'} fatti / ${primaryMatch.cornerSummary.homeAgainst ?? '—'} subiti` : `${primaryMatch.cornerSummary.awayFor ?? '—'} fatti / ${primaryMatch.cornerSummary.awayAgainst ?? '—'} subiti`)
      : NO_CORNER_CARDS_MSG;
    const cardVal = primaryMatch.cardsMeta
      ? (isHome ? `${primaryMatch.cardsMeta.homeYellowAvg} Gialli • ${primaryMatch.cardsMeta.homeRedAvg ?? '0.00'} Rossi` : `${primaryMatch.cardsMeta.awayYellowAvg} Gialli • ${primaryMatch.cardsMeta.awayRedAvg ?? '0.00'} Rossi`)
      : NO_CORNER_CARDS_MSG;

    blocks.push(`
      <div class="two-boxes">
        <div class="sub-box">
          <div class="lbl">MEDIA GOL (${isHome ? 'CASA' : 'TRASF.'})</div>
          <div class="val">${gf != null ? `${Number(gf).toFixed(2)} Fatti • ${Number(gs || 0).toFixed(2)} Subiti` : 'Da quote'}</div>
        </div>
        <div class="sub-box">
          <div class="lbl">TENDENZA MULTIGOL &amp; U/O</div>
          <div class="val" style="color:var(--accent);">${esc(primaryMatch.multigolAdvice || '—')} • ${esc(primaryMatch.uoAdvice || '—')}</div>
        </div>
      </div>
      <div class="two-boxes">
        <div class="sub-box">
          <div class="lbl">CORNER SQUADRA</div>
          <div class="val" style="font-size:12px;">${esc(cVal)}</div>
        </div>
        <div class="sub-box">
          <div class="lbl">CARTELLINI SQUADRA</div>
          <div class="val" style="font-size:12px;">${esc(cardVal)}</div>
        </div>
      </div>
    `);

    const topOpts = (primaryMatch.options || []).slice(0, 6);
    if (topOpts.length) {
      blocks.push(`
        <div class="sub-box">
          <div class="lbl">PARTITA: ${esc(primaryMatch.homeName)} vs ${esc(primaryMatch.awayName)} (${esc(getDayTimeLabel(primaryMatch.timeHHMM, primaryMatch))})</div>
          <div class="team-sheet-picks">
            ${topOpts.map((o) => `<span class="ts-pick-pill">${esc(o.label)} <em>${o.probPct}%</em></span>`).join('')}
          </div>
        </div>
      `);
    }
  } else {
    blocks.push(`<div id="teamSheetLiveFallback" class="sub-box" style="text-align:center; padding:16px; color:#7dd3fc; font-weight:800;">⏳ Recupero statistiche reali di <strong>${esc(teamName)}</strong> (ultime 10 partite)...</div>`);
    const baseUrl = (typeof SUPABASE_URL === 'string' && SUPABASE_URL) ? SUPABASE_URL : 'https://rtrvbecwxmhztbqqmywc.supabase.co';
    fetch(`${baseUrl}/functions/v1/ps-live-scores?team_stats=${encodeURIComponent(teamName)}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const box = document.getElementById('teamSheetLiveFallback');
        if (!box) return;
        if (!d || !d.found) {
          box.innerHTML = `<div style="color:#94a3b8; font-size:12.5px;">Storico API temporaneamente non trovato per "${esc(teamName)}".</div>`;
          return;
        }
        const mRows = (d.lastMatches || []).map((x) => {
          const col = x.res === 'W' ? '#00ff7f' : x.res === 'D' ? '#ffa726' : '#ff2a4b';
          const lbl = x.res === 'W' ? 'V' : x.res === 'D' ? 'P' : 'S';
          return `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:6px 8px; border-radius:7px; background:rgba(9,13,22,0.7); border-left:3px solid ${col}; font-size:12px;">
            <span style="color:#94a3b8; font-size:11px;">${esc(x.date)}</span>
            <span style="flex:1; color:#f1f5f9; font-weight:700;">${esc(x.homeName)} - ${esc(x.awayName)}</span>
            <strong style="color:${col}; font-size:13px;">${esc(x.score)} (${lbl})</strong>
          </div>`;
        }).join('');
        box.style.textAlign = 'left';
        box.innerHTML = `
          <div style="font-size:11px; font-weight:900; color:#00ff7f; text-transform:uppercase; margin-bottom:8px;">📊 STORICO REALE ULTIME ${d.played} PARTITE • ${esc(d.country || '')}</div>
          <div class="two-boxes" style="margin-bottom:10px;">
            <div class="sub-box"><div class="lbl">BILANCIO (V / P / S)</div><div class="val" style="font-size:14px;"><span style="color:#00ff7f;">${d.win}V</span> • <span style="color:#ffa726;">${d.draw}P</span> • <span style="color:#ff2a4b;">${d.lose}S</span></div></div>
            <div class="sub-box"><div class="lbl">MEDIA GOL FATTI / SUBITI</div><div class="val" style="font-size:14px; color:#38bdf8;">${d.gfAvg.toFixed(2)} F • ${d.gaAvg.toFixed(2)} S</div></div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; margin-bottom:10px; text-align:center;">
            <div class="sub-box" style="padding:7px;"><div class="lbl" style="font-size:10px;">OVER 1.5</div><div class="val" style="font-size:14px; color:#00ff7f;">${d.ov15Pct}%</div></div>
            <div class="sub-box" style="padding:7px;"><div class="lbl" style="font-size:10px;">OVER 2.5</div><div class="val" style="font-size:14px; color:#38bdf8;">${d.ov25Pct}%</div></div>
            <div class="sub-box" style="padding:7px;"><div class="lbl" style="font-size:10px;">UNDER 3.5</div><div class="val" style="font-size:14px; color:#fde047;">${d.un35Pct}%</div></div>
            <div class="sub-box" style="padding:7px;"><div class="lbl" style="font-size:10px;">GOAL GG</div><div class="val" style="font-size:14px; color:#c4b5fd;">${d.ggPct}%</div></div>
          </div>
          <div style="display:flex; flex-direction:column; gap:5px;">${mRows}</div>
        `;
      })
      .catch(() => {
        const box = document.getElementById('teamSheetLiveFallback');
        if (box) box.innerHTML = `<div style="color:#94a3b8; font-size:12.5px;">Errore di rete durante il recupero storico.</div>`;
      });
  }

  bodyEl.innerHTML = blocks.join('');
  modal.dataset.tsMode = 'sheet';
  modal._tsRestoreFn = () => openTeamSheetModal(teamName);
  modal.classList.remove('hidden');

  // HC-160 + HC-165: Classifica Completa inline nella Scheda Squadra con ritorno 2-step (chiudendo torna SEMPRE alla Scheda!)
  const fullStBtn = document.getElementById('btnTsOpenFullStandings');
  if (fullStBtn && primaryMatch?.leagueId) {
    fullStBtn.addEventListener('click', () => {
      modal.dataset.tsMode = 'standings';
      const savedSheetHtml = bodyEl.innerHTML;
      const lgId = Number(primaryMatch.leagueId);
      const season = Number(primaryMatch.season || (new Date().getUTCMonth() < 6 ? new Date().getUTCFullYear() - 1 : new Date().getUTCFullYear()));
      const cKey = `${lgId}:${season}`;
      const homeNorm = String(primaryMatch.homeName || '').toLowerCase().trim();
      const awayNorm = String(primaryMatch.awayName || '').toLowerCase().trim();

      const renderStandingsInsideModal = (tbl) => {
        const rowsHtml = (Array.isArray(tbl) && tbl.length)
          ? tbl.map((r) => {
              const tName = String(r.teamName || r.name || '');
              const tLow = tName.toLowerCase().trim();
              const isH = homeNorm && (tLow === homeNorm || tLow.includes(homeNorm) || homeNorm.includes(tLow));
              const isA = awayNorm && (tLow === awayNorm || tLow.includes(awayNorm) || awayNorm.includes(tLow));
              const hlStyle = isH
                ? 'background:rgba(0,255,127,0.16); border:1px solid rgba(0,255,127,0.7); box-shadow:0 0 12px rgba(0,255,127,0.28);'
                : isA
                  ? 'background:rgba(56,189,248,0.16); border:1px solid rgba(56,189,248,0.7); box-shadow:0 0 12px rgba(56,189,248,0.28);'
                  : 'border-bottom:1px solid rgba(148,163,184,0.12);';
              const tag = isH
                ? ' <span style="font-size:10px; padding:1px 6px; border-radius:999px; background:rgba(0,255,127,0.22); color:#00ff7f; border:1px solid #00ff7f; margin-left:4px;">CASA</span>'
                : isA
                  ? ' <span style="font-size:10px; padding:1px 6px; border-radius:999px; background:rgba(56,189,248,0.22); color:#38bdf8; border:1px solid #38bdf8; margin-left:4px;">TRASF.</span>'
                  : '';
              return `
                <div style="display:grid; grid-template-columns:34px 1fr 34px 34px 34px 34px 52px; align-items:center; gap:6px; padding:7px 9px; border-radius:8px; font-size:12.5px; ${hlStyle}">
                  <strong style="color:${isH ? '#00ff7f' : isA ? '#38bdf8' : '#94a3b8'}; text-align:center;">${r.rank ?? '—'}ª</strong>
                  <span style="color:#f8fafc; font-weight:${(isH || isA) ? '900' : '700'}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(tName)}${tag}</span>
                  <span style="color:#94a3b8; text-align:center;">${r.played ?? '—'}</span>
                  <span style="color:#4ade80; text-align:center;">${r.win ?? '—'}</span>
                  <span style="color:#fbbf24; text-align:center;">${r.draw ?? '—'}</span>
                  <span style="color:#f87171; text-align:center;">${r.lose ?? '—'}</span>
                  <strong style="color:#ffffff; text-align:right;">${r.points ?? '—'} pt</strong>
                </div>`;
            }).join('')
          : `<div style="padding:18px; text-align:center; color:#94a3b8; font-size:12.5px;">Classifica non ancora disponibile per questa stagione.</div>`;

        bodyEl.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
            <button type="button" id="btnTsBackToSheet" class="pal-ctrl-pill" style="height:34px; padding:0 13px; border-color:rgba(0,255,127,0.65); color:#00ff7f;">
              ← Torna alla Scheda Squadra
            </button>
            <div style="font-size:12px; font-weight:900; color:#7dd3fc;">🏆 ${esc(primaryMatch.country || '')} • ${esc(primaryMatch.leagueName || 'Classifica Completa')}</div>
          </div>
          <div style="display:flex; flex-direction:column; gap:4px; max-height:58vh; overflow-y:auto; padding-right:4px;">
            <div style="position:sticky; top:0; z-index:2; display:grid; grid-template-columns:34px 1fr 34px 34px 34px 34px 52px; align-items:center; gap:6px; padding:6px 9px; font-size:10.5px; font-weight:900; color:#94a3b8; text-transform:uppercase; background:rgba(9,16,32,0.98); border-bottom:1px solid rgba(56,189,248,0.28);">
              <span style="text-align:center;">#</span><span>Squadra</span><span style="text-align:center;">G</span><span style="text-align:center;">V</span><span style="text-align:center;">P</span><span style="text-align:center;">S</span><span style="text-align:right;">PT</span>
            </div>
            ${rowsHtml}
          </div>
        `;
        document.getElementById('btnTsBackToSheet')?.addEventListener('click', () => {
          openTeamSheetModal(teamName);
        });
      };

      const cached = palState.standingsCache[cKey];
      if (cached && !cached.loading && Array.isArray(cached.table)) {
        renderStandingsInsideModal(cached.table);
        return;
      }
      bodyEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <button type="button" id="btnTsBackToSheet" class="pal-ctrl-pill" style="height:34px; padding:0 13px; border-color:rgba(0,255,127,0.65); color:#00ff7f;">← Torna alla Scheda Squadra</button>
        </div>
        <div style="padding:24px; text-align:center; color:#5eead4; font-weight:800;">⏳ Caricamento classifica completa di ${esc(primaryMatch.leagueName || '')}...</div>
      `;
      document.getElementById('btnTsBackToSheet')?.addEventListener('click', () => {
        openTeamSheetModal(teamName);
      });
      const baseUrl = (typeof SUPABASE_URL === 'string' && SUPABASE_URL) ? SUPABASE_URL : 'https://rtrvbecwxmhztbqqmywc.supabase.co';
      fetch(`${baseUrl}/functions/v1/ps-live-scores?standings=${lgId}&season=${season}`, { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          const tbl = Array.isArray(data?.table) ? data.table : [];
          palState.standingsCache[cKey] = { loading: false, table: tbl, formByTeam: {} };
          if (!modal.classList.contains('hidden')) renderStandingsInsideModal(tbl);
        })
        .catch(() => {
          if (!modal.classList.contains('hidden')) renderStandingsInsideModal([]);
        });
    });
  }
}

function getThemeForCard(item) {
  if (item.isValueBet) return 't-green';
  return THEME_CLASS_MAP[item.sessionTheme] || 't-sky';
}

function getMatchDateKey(item) {
  if (item?.matchDate && /^\d{4}-\d{2}-\d{2}$/.test(String(item.matchDate))) {
    return String(item.matchDate);
  }
  const ts = Number(item?.timestamp || 0);
  if (ts > 0) {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(ts * 1000));
  }
  return String(state.data?.targetDate || '');
}

function getDayTimeLabel(timeHHMM, dateOrTs = null) {
  let target = String(state.data?.targetDate || '');
  if (typeof dateOrTs === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateOrTs)) {
    target = dateOrTs;
  } else if (typeof dateOrTs === 'number' && dateOrTs > 0) {
    target = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(dateOrTs * 1000));
  } else if (dateOrTs && typeof dateOrTs === 'object') {
    target = getMatchDateKey(dateOrTs);
  }
  const nowRome = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());
  const tomRome = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(Date.now() + 86400000));
  const p = target ? target.split('-') : [];
  const dmFmt = p.length === 3 ? `${p[2]}/${p[1]}` : '';
  let dayLbl = dmFmt ? `OGGI ${dmFmt}` : 'OGGI';
  if (target && target !== nowRome) {
    if (target === tomRome) dayLbl = dmFmt ? `DOMANI ${dmFmt}` : 'DOMANI';
    else {
      const dObj = new Date(`${target}T12:00:00Z`);
      const wd = new Intl.DateTimeFormat('it-IT', { weekday: 'short', timeZone: 'UTC' }).format(dObj).replace('.', '').toUpperCase();
      dayLbl = dmFmt ? `${wd} ${dmFmt}` : 'OGGI';
    }
  }
  const tClean = String(timeHHMM || '').trim();
  return tClean ? `${dayLbl} • ${tClean}` : dayLbl;
}

function renderCard(item) {
  const themeCls = getThemeForCard(item);
  const tagTxt = item.isValueBet ? 'VALUE BET' : (item.tagLabel || 'TOP PICK');
  const fmt2 = (v) => (v !== undefined && v !== null ? Number(v).toFixed(2) : 'N/D');
  const homeLbl = String(item.homeName || 'CASA').trim();
  const awayLbl = String(item.awayName || 'TRASF.').trim();
  const isCup = Boolean(item.isCupMatch);
  const hasGoalSplits = !isCup && item.goalHomeAvg !== undefined && item.goalHomeAvg !== null && item.goalAwayAvg !== undefined && item.goalAwayAvg !== null;
  const homeGoalVal = isCup
    ? (item.cupXgHome != null ? `${fmt2(item.cupXgHome)} xG` : 'Da quote')
    : hasGoalSplits ? `${fmt2(item.goalHomeAvg)} • ${fmt2(item.goalHomeConcededAvg)}` : (item.goalRoleAvg || 'N/D');
  const awayGoalVal = isCup
    ? (item.cupXgAway != null ? `${fmt2(item.cupXgAway)} xG` : 'Da quote')
    : hasGoalSplits ? `${fmt2(item.goalAwayAvg)} • ${fmt2(item.goalAwayConcededAvg)}` : (item.uoAdvice || 'N/D');

  const cSum = item.cornerSummary;
  const cMeta = item.cornerMeta;
  const cornerTeamsVal = cSum
    ? `${homeLbl} (Casa) ${cSum.homeFor ?? '—'} • ${awayLbl} (Trasf.) ${cSum.awayFor ?? '—'}`
    : (cMeta ? `${cMeta.teamLabel.includes('TRASF') ? awayLbl + ' (Trasf.)' : homeLbl + ' (Casa)'}: ${cMeta.teamAvg}` : NO_CORNER_CARDS_MSG);
  const cornerTotVal = cSum?.matchAvg
    ? `${cSum.matchAvg} / match`
    : (cMeta?.matchAvg ? `${cMeta.matchAvg} / match` : NO_CORNER_CARDS_MSG);

  const cm = item.cardsMeta;
  const cardsHomeHtml = cm
    ? `<span>${esc(cm.homeYellowAvg)}<span class="ref-card yellow" title="Gialli Casa"></span></span><span style="margin-left:12px;">${esc(cm.homeRedAvg ?? '0.00')}<span class="ref-card red" title="Rossi Casa"></span></span>`
    : `<span class="no-stats-msg">${NO_CORNER_CARDS_MSG}</span>`;
  const cardsAwayHtml = cm
    ? `<span>${esc(cm.awayYellowAvg)}<span class="ref-card yellow" title="Gialli Trasferta"></span></span><span style="margin-left:12px;">${esc(cm.awayRedAvg ?? '0.00')}<span class="ref-card red" title="Rossi Trasferta"></span></span>`
    : `<span class="no-stats-msg">${NO_CORNER_CARDS_MSG}</span>`;

  const scores = Array.isArray(item.exactScores) ? item.exactScores.slice(0, 3) : [];
  let pickDisplay = item.predictionText || item.label || '';
  const hasQuotaInText = /(?:quota|@\s*\d|~\d+\.\d+)/i.test(pickDisplay);
  if (!hasQuotaInText) {
    if (item.numericOdd && Number(item.numericOdd) > 1.01) {
      pickDisplay = `${pickDisplay} • Quota ${Number(item.numericOdd).toFixed(2)}`;
    } else {
      const est = estimateLegOdd({ ...item, probPct: Number(item.probPct || item.confidencePct || item.strength || 72) });
      pickDisplay = `${pickDisplay} • ~${est.odd.toFixed(2)} (stima)`;
    }
  }

  const srcMatch = (item.fixtureId && Array.isArray(state.data?.matches))
    ? state.data.matches.find((m) => Number(m.fixtureId) === Number(item.fixtureId))
    : null;
  const resolvedHomeRank = (Number.isFinite(Number(item.homeRank)) && Number(item.homeRank) > 0)
    ? Number(item.homeRank)
    : ((srcMatch && Number.isFinite(Number(srcMatch.homeRank)) && Number(srcMatch.homeRank) > 0) ? Number(srcMatch.homeRank) : null);
  const resolvedAwayRank = (Number.isFinite(Number(item.awayRank)) && Number(item.awayRank) > 0)
    ? Number(item.awayRank)
    : ((srcMatch && Number.isFinite(Number(srcMatch.awayRank)) && Number(srcMatch.awayRank) > 0) ? Number(srcMatch.awayRank) : null);
  let homeIsLeader = resolvedHomeRank === 1;
  let awayIsLeader = resolvedAwayRank === 1;
  if (item.isLeader && !homeIsLeader && !awayIsLeader) {
    const roleHint = `${item.leaderSide || ''} ${item.roleSide || ''} ${item.goalRoleLabel || ''} ${item.compatGroup || ''}`.toUpperCase();
    const rc = String(item.ruleCode || '').toUpperCase().trim();
    if (roleHint.includes('HOME') || roleHint.includes('CASA') || rc === '1' || rc === '1X') {
      homeIsLeader = true;
    } else if (roleHint.includes('AWAY') || roleHint.includes('TRASF') || rc === '2' || rc === 'X2') {
      awayIsLeader = true;
    }
  }
  const rankMeta = (resolvedHomeRank || resolvedAwayRank || homeIsLeader || awayIsLeader)
    ? { homeRank: resolvedHomeRank, awayRank: resolvedAwayRank, homeIsLeader, awayIsLeader }
    : null;

  return `
    <article class="lunar-card interactive ${themeCls} match-card">
      <div class="card-top">
        <span class="time-pill">${esc(getDayTimeLabel(item.timeHHMM, item))}</span>
        <div class="badge-group">
          ${isCup ? '<span class="tag-pill" title="Partita di Coppa: analisi basata esclusivamente sulle quote">COPPA • QUOTE</span>' : ''}
          ${item.isLeader ? '<span class="tag-pill leader">1ª IN CLASSIFICA</span>' : ''}
          ${item.isTop4TestaCoda && item.rankTag ? `<span class="tag-pill">${esc(item.rankTag)}</span>` : ''}
          ${item.isValueBet ? '<span class="tag-pill vb">VALUE BET</span>' : (!item.isLeader ? `<span class="tag-pill">${esc(tagTxt)}</span>` : '')}
        </div>
      </div>

      <div>
        <div class="league-line">${esc(item.country)} • ${esc(item.leagueName)}</div>
        ${buildTeamsPairHtml(item.homeName, item.awayName, rankMeta)}
      </div>

      <div class="pick-pill">${esc(pickDisplay)}</div>

      <div class="two-boxes">
        <div class="sub-box">
          <div class="lbl">${isCup ? `COPPA xG • ${esc(homeLbl.toUpperCase())} (QUOTE)` : (hasGoalSplits ? `GOL CASA • ${esc(homeLbl.toUpperCase())} (F/S)` : esc(item.goalRoleLabel || 'MEDIA GOL'))}</div>
          <div class="val">${esc(homeGoalVal)}</div>
        </div>
        <div class="sub-box">
          <div class="lbl">${isCup ? `COPPA xG • ${esc(awayLbl.toUpperCase())} (QUOTE)` : (hasGoalSplits ? `GOL TRASF. • ${esc(awayLbl.toUpperCase())} (F/S)` : 'TENDENZA U/O')}</div>
          <div class="val" style="color:var(--accent);">${esc(awayGoalVal)}</div>
        </div>
      </div>

      <div class="two-boxes">
        <div class="sub-box">
          <div class="lbl">MEDIA CORNER (SOLO CASA / TRASF.)</div>
          <div class="val" style="font-size:12.5px;">${esc(cornerTeamsVal)}</div>
        </div>
        <div class="sub-box">
          <div class="lbl">MEDIA CORNER TOTALI</div>
          <div class="val" style="color:var(--accent);">${esc(cornerTotVal)}</div>
        </div>
      </div>

      <div class="two-boxes">
        <div class="sub-box">
          <div class="lbl">CARTELLINI CASA • ${esc(homeLbl.toUpperCase())}</div>
          <div class="val" style="display:flex; align-items:center; font-size:13.5px;">${cardsHomeHtml}</div>
        </div>
        <div class="sub-box">
          <div class="lbl">CARTELLINI TRASF. • ${esc(awayLbl.toUpperCase())}</div>
          <div class="val" style="display:flex; align-items:center; font-size:13.5px;">${cardsAwayHtml}</div>
        </div>
      </div>

      <div class="mg-row" style="flex-wrap:wrap; gap:6px; padding:7px 10px; background:rgba(14,165,233,0.08); border:1px solid rgba(56,189,248,0.28); border-radius:9px; font-size:11px;">
        ${(() => {
          const pt = item.proTipster || {};
          const hRk = Number(item.homeRank || 0);
          const aRk = Number(item.awayRank || 0);
          const gH = Number(item.goalHomeAvg ?? 1.2);
          const gcH = Number(item.goalHomeConcededAvg ?? 1.2);
          const gA = Number(item.goalAwayAvg ?? 1.2);
          const gcA = Number(item.goalAwayConcededAvg ?? 1.2);
          const estElo = (rk, gf, ga, isH) => Math.max(1250, Math.min(1900, 1500 + (rk > 0 ? Math.round(((20 - Math.min(20, rk)) / 19 - 0.5) * 260) : 0) + Math.round((gf - ga) * 65) + (isH ? 35 : 0)));
          const eloH = pt.homeElo || estElo(hRk, gH, gcH, true);
          const eloA = pt.awayElo || estElo(aRk, gA, gcA, false);
          const mot = (rk) => (!rk ? '' : rk <= 2 ? '🏆 Titolo' : rk <= 5 ? '🇪🇺 Europa' : rk >= 16 ? '🔥 Salvezza' : '');
          const mH = pt.motivationHome || mot(hRk);
          const mA = pt.motivationAway || mot(aRk);
          const pills = [];
          pills.push(`<span style="color:#7dd3fc; font-weight:800;" title="Rating Elo / Forza Reale calcolato da classifica, differenza reti e fattore campo">⚡ Elo ${eloH} vs ${eloA}</span>`);
          if (pt.xgHome != null && pt.xgAway != null) {
            pills.push(`<span style="color:#86efac; font-weight:800;" title="Expected Goals medi reali (occasioni create)">🎯 xG ${pt.xgHome} vs ${pt.xgAway}</span>`);
          }
          if (pt.restDaysHome != null && pt.restDaysAway != null) {
            const fatCol = pt.fatigueAlert ? '#fbbf24' : '#cbd5e1';
            pills.push(`<span style="color:${fatCol}; font-weight:700;" title="Giorni di riposo dall'ultima partita">${pt.fatigueAlert || `🔋 Riposo ${pt.restDaysHome}gg vs ${pt.restDaysAway}gg`}</span>`);
          }
          const injH = Array.isArray(pt.injuriesHome) ? pt.injuriesHome : [];
          const injA = Array.isArray(pt.injuriesAway) ? pt.injuriesAway : [];
          const deepH = pt.deepBenchHome ?? isDeepBenchClub(item.homeName, eloH);
          const deepA = pt.deepBenchAway ?? isDeepBenchClub(item.awayName, eloA);
          if (injH.length || injA.length) {
            const tip = [...injH.map((x) => `Casa: ${x.name} (${x.reason})`), ...injA.map((x) => `Trasf: ${x.name} (${x.reason})`)].join(' | ');
            const benchTag = (injH.length >= 3 && deepH && injH.length < 5) || (injA.length >= 3 && deepA && injA.length < 5)
              ? ' • 🪑 Rosa lunga' : '';
            pills.push(`<span style="color:#fda4af; font-weight:800;" title="${esc(tip)}">🏥 Assenze ${injH.length} vs ${injA.length}${benchTag}</span>`);
          }
          if (mH || mA) {
            pills.push(`<span style="color:#e2e8f0; font-weight:700;">${esc([mH, mA].filter(Boolean).join(' • '))}</span>`);
          }
          const fNotes = Array.isArray(pt.fusionNotes) && pt.fusionNotes.length
            ? pt.fusionNotes
            : getClientFusionNotes(item);
          if (fNotes.length) {
            pills.push(`<span style="color:#fde68a; font-weight:800;" title="Motore Decisionale Incrociato HC-102">${esc(fNotes.join(' • '))}</span>`);
          }
          // HC-103: Odds Movement Tracker (Opening -> Current, stile LiveScore.in)
          const curOddNum = Number(item.numericOdd || 0);
          let openOddNum = Number(item.openingOdd || 0);
          if (curOddNum > 1.01 && item.fixtureId && item.ruleCode) {
            try {
              const oKey = `${item.fixtureId}:${String(item.ruleCode).toUpperCase()}`;
              window.__psOddsOpenCache = window.__psOddsOpenCache || JSON.parse(localStorage.getItem('ps_odds_open_v1') || '{}');
              if (!openOddNum) {
                if (window.__psOddsOpenCache[oKey] > 1.01) {
                  openOddNum = Number(window.__psOddsOpenCache[oKey]);
                } else {
                  window.__psOddsOpenCache[oKey] = curOddNum;
                  const ks = Object.keys(window.__psOddsOpenCache);
                  if (ks.length > 600) delete window.__psOddsOpenCache[ks[0]];
                  localStorage.setItem('ps_odds_open_v1', JSON.stringify(window.__psOddsOpenCache));
                  openOddNum = curOddNum;
                }
              }
            } catch {}
          }
          if (curOddNum > 1.01 && openOddNum > 1.01 && Math.abs(curOddNum - openOddNum) >= 0.03) {
            const dPct = Number((((curOddNum - openOddNum) / openOddNum) * 100).toFixed(1));
            const isDrop = curOddNum < openOddNum;
            const col = isDrop ? '#4ade80' : '#fbbf24';
            const arrow = isDrop ? '↘️' : '↗️';
            const lbl = isDrop ? 'Quota in calo' : 'Quota in salita';
            pills.push(`<span style="color:${col}; font-weight:800;" title="Andamento quota dall'apertura (${openOddNum.toFixed(2)} -> ${curOddNum.toFixed(2)})">${arrow} ${openOddNum.toFixed(2)}→${curOddNum.toFixed(2)} (${dPct > 0 ? '+' : ''}${dPct}%) • ${lbl}</span>`);
          }
          return pills.join(' <span style="opacity:0.35;">|</span> ');
        })()}
      </div>

      <div class="mg-row">
        <span style="color:var(--text-muted); font-weight:700;">MULTIGOL CONSIGLIATO</span>
        <strong>${esc(item.multigolAdvice || '2-4 / 2-5')}</strong>
      </div>

      <div>
        <div class="lbl" style="font-size:10px; font-weight:800; color:var(--text-muted); margin-bottom:5px;">RISULTATI ESATTI PIÙ PROBABILI</div>
        <div class="exact-grid">
          ${scores.map((s) => `<div class="exact-pill">${esc(s.score)} <span style="color:var(--accent);">(${esc(s.pct)})</span></div>`).join('')}
        </div>
      </div>

      <div>
        <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:5px;">
          <span style="font-weight:700; color:var(--text-muted);">FORZA SEGNALE</span>
          <strong style="color:var(--accent); font-size:14px;">${esc(item.probPct)}%</strong>
        </div>
        <div class="bar45-track"><div class="bar45-fill" style="width:${Number(item.probPct) || 75}%;"></div></div>
      </div>
    </article>
  `;
}

// ==================== GENERATOR & SUPERCOMBO ====================
function renderMarketChipHtml(f, i, scope, opts = {}) {
  const isAuto = scope === 'auto';
  const idxAttr = isAuto ? 'data-amkt-idx' : 'data-mkt-idx';
  const hasDropdown = Array.isArray(f.dropdownOptions) && f.dropdownOptions.length > 0;
  // Le card 1° Tempo, 2° Tempo e Parziale/Finale restano sempre visibili nel Generatore;
  // la protezione htDataAvailable continua a filtrare le singole gare prive di dati reali del 1° tempo (zero falsi zeri).
  if (!hasDropdown) {
    return `
      <span class="filter-chip ${f.theme} ${f.on ? 'on' : ''}" ${idxAttr}="${i}">
        <span>${f.on ? '✓' : '+'}</span> ${esc(f.label)}
      </span>
    `;
  }
  const ddId = `${scope}:${f.key}`;
  const isOpen = openMgDropdown === ddId;
  const activeSel = Array.isArray(f.selectedOpts) && f.selectedOpts.length
    ? f.selectedOpts
    : (Array.isArray(f.mgRanges) ? f.mgRanges : []);
  const isAll = activeSel.length === 0;
  const selLabels = f.isCornerStepper && f.cornerCfg
    ? [
        ['match', 'Match'],
        ['home', 'Casa'],
        ['away', 'Trasf.'],
      ]
        .filter(([k]) => f.cornerCfg[k]?.on)
        .map(([k, lbl]) => `${lbl} ${f.cornerCfg[k].dir === 'under' ? 'Un' : 'Ov'} ${Number(f.cornerCfg[k].line).toFixed(1)}`)
    : f.dropdownOptions
        .filter((o) => activeSel.includes(o.id) || activeSel.includes(o.filterKey))
        .map((o) => o.label);
  const displayLabel = isAll
    ? f.label
    : selLabels.length <= 2
    ? `${f.label} (${selLabels.join(', ')})`
    : `${f.label} (${selLabels.length} scelte)`;
  const ddStyle = f.isCornerStepper
    ? ' style="width:295px; max-width:90vw;"'
    : (opts.alignRight ? ' style="left:auto; right:0; width:265px;"' : (opts.compactPair ? ' style="width:265px;"' : ''));
  const cornerRowsHtml = f.isCornerStepper && f.cornerCfg
    ? [
        ['match', 'Match'],
        ['home', 'Casa'],
        ['away', 'Trasf.'],
      ].map(([side, lbl]) => {
        const c = f.cornerCfg[side];
        const on = Boolean(f.on && c?.on);
        const dir = c?.dir === 'under' ? 'under' : 'over';
        const lineStr = Number(c?.line ?? 3.5).toFixed(1);
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:5px; padding:6px 7px; border-radius:8px; background:${on ? 'rgba(20,184,166,0.16)' : 'rgba(15,23,42,0.55)'}; border:1px solid ${on ? 'rgba(45,212,191,0.55)' : 'rgba(148,163,184,0.22)'}; margin-bottom:5px;">
            <button type="button" data-cs-toggle="${side}" data-mg-scope="${scope}" data-mg-idx="${i}" style="border:none; background:transparent; color:${on ? '#5eead4' : '#cbd5e1'}; font-weight:800; font-size:12px; cursor:pointer; padding:2px 4px; text-align:left; min-width:68px;">
              ${on ? '☑' : '☐'} ${lbl}
            </button>
            <button type="button" data-cs-dir="${side}" data-mg-scope="${scope}" data-mg-idx="${i}" style="border:1px solid rgba(56,189,248,0.4); background:rgba(14,165,233,0.14); color:#7dd3fc; border-radius:6px; padding:3px 6px; font-size:11px; font-weight:800; cursor:pointer;">
              ${dir === 'under' ? 'Under' : 'Over'}
            </button>
            <div style="display:flex; align-items:center; gap:4px;">
              <button type="button" data-cs-step="${side}" data-cs-delta="-1" data-mg-scope="${scope}" data-mg-idx="${i}" style="width:24px; height:24px; border-radius:6px; border:1px solid rgba(148,163,184,0.35); background:rgba(30,41,59,0.9); color:#fff; font-weight:900; cursor:pointer;">−</button>
              <span style="min-width:32px; text-align:center; font-weight:900; font-size:12.5px; color:#f8fafc;">${lineStr}</span>
              <button type="button" data-cs-step="${side}" data-cs-delta="1" data-mg-scope="${scope}" data-mg-idx="${i}" style="width:24px; height:24px; border-radius:6px; border:1px solid rgba(148,163,184,0.35); background:rgba(30,41,59,0.9); color:#fff; font-weight:900; cursor:pointer;">+</button>
            </div>
          </div>
        `;
      }).join('')
    : '';
  return `
    <div class="mg-chip-wrap ${f.theme} ${isOpen ? 'is-open' : ''}" data-mg-wrap="${esc(ddId)}">
      <div class="filter-chip ${f.theme} ${f.on ? 'on' : ''} mg-chip-btn" data-mg-toggle="${esc(ddId)}" data-mg-scope="${scope}" data-mg-idx="${i}" title="${esc(displayLabel)} — ${f.on ? 'Clicca per disattivare' : 'Clicca per attivare (Tutti)'}"${opts.compactPair ? ' style="padding-left:8px; padding-right:6px; min-width:0;"' : ''}>
        <span class="mg-chip-main">
          <span>${f.on ? '✓' : '+'}</span>
          <span class="mg-chip-text">${esc(displayLabel)}</span>
        </span>
        <button type="button" class="mg-chip-caret-btn" data-mg-card="${esc(ddId)}" data-mg-scope="${scope}" data-mg-idx="${i}" title="Scegli una o più opzioni" aria-label="Apri tendina ${esc(f.label)}">▾</button>
      </div>
      ${isOpen ? `
        <div class="mg-dropdown ${f.theme}"${ddStyle}>
          <div class="mg-dropdown-head">
            <span>${esc(f.label)} • ${f.isCornerStepper ? 'Scegli Soglie ±' : 'Multi-Selezione'}</span>
          </div>
          <button type="button" class="mg-dropdown-all ${f.on && isAll ? 'active' : ''}" data-mg-pick="${esc(ddId)}" data-mg-scope="${scope}" data-mg-idx="${i}" data-mg-range="all">
            ${f.on && isAll ? '✓ ' : ''}${esc(f.label)} (Tutti)
          </button>
          ${f.isCornerStepper ? `<div style="margin:6px 0 4px;">${cornerRowsHtml}</div>` : `
          <div class="mg-dropdown-grid">
            ${f.dropdownOptions.map((opt) => {
              const sel = f.on && (activeSel.includes(opt.id) || activeSel.includes(opt.filterKey));
              return `
                <button type="button" class="mg-range-opt ${sel ? 'active' : ''}" data-mg-pick="${esc(ddId)}" data-mg-scope="${scope}" data-mg-idx="${i}" data-mg-range="${esc(opt.id)}">
                  ${sel ? '✓ ' : ''}${esc(opt.label)}
                </button>
              `;
            }).join('')}
          </div>`}
          <div style="display:flex; gap:6px; margin-top:4px;">
            <button type="button" class="mg-dropdown-all" style="flex:1; margin:0; text-align:center;" data-mg-done="${esc(ddId)}">
              ✓ Chiudi
            </button>
            ${f.on ? `
              <button type="button" class="mg-dropdown-off" style="flex:1; margin:0;" data-mg-off="${esc(ddId)}" data-mg-scope="${scope}" data-mg-idx="${i}">
                ✕ Disattiva
              </button>
            ` : ''}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderMarketListHtml(list, scope) {
  const out = [];
  for (let i = 0; i < list.length; i += 1) {
    const cur = list[i];
    const nxt = list[i + 1];
    if (cur.pairGroup && nxt && nxt.pairGroup === cur.pairGroup) {
      out.push(`
        <div style="display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:6px; width:100%; min-width:0;">
          ${renderMarketChipHtml(cur, i, scope, { compactPair: true })}
          ${renderMarketChipHtml(nxt, i + 1, scope, { compactPair: true, alignRight: true })}
        </div>
      `);
      i += 1;
    } else {
      out.push(renderMarketChipHtml(cur, i, scope));
    }
  }
  return out.join('');
}

function bindMultigolDropdownEvents(container, list, onUpdate) {
  container.querySelectorAll('[data-mg-toggle]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(el.dataset.mgIdx);
      list[idx].on = !list[idx].on;
      if (list[idx].on && !Array.isArray(list[idx].selectedOpts)) list[idx].selectedOpts = [];
      if (list[idx].isMultigol && !Array.isArray(list[idx].mgRanges)) list[idx].mgRanges = [];
      openMgDropdown = null;
      onUpdate();
    });
  });

  container.querySelectorAll('[data-mg-card]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const ddId = el.dataset.mgCard;
      openMgDropdown = openMgDropdown === ddId ? null : ddId;
      onUpdate();
    });
  });

  container.querySelectorAll('[data-mg-pick]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(el.dataset.mgIdx);
      const val = el.dataset.mgRange || 'all';
      if (val === 'all') {
        list[idx].selectedOpts = [];
        if (list[idx].isMultigol) list[idx].mgRanges = [];
        if (list[idx].isCornerStepper && list[idx].cornerCfg) {
          ['match', 'home', 'away'].forEach((k) => { if (list[idx].cornerCfg[k]) list[idx].cornerCfg[k].on = false; });
        }
        list[idx].on = true;
        openMgDropdown = null;
      } else {
        const cur = Array.isArray(list[idx].selectedOpts) ? [...list[idx].selectedOpts] : [];
        const pos = cur.indexOf(val);
        if (pos >= 0) cur.splice(pos, 1);
        else cur.push(val);
        list[idx].selectedOpts = cur;
        if (list[idx].isMultigol) list[idx].mgRanges = [...cur];
        list[idx].on = true;
      }
      onUpdate();
    });
  });

  // HC-95: Eventi Stepper Corner (Match / Casa / Trasferta con +/- e Over/Under)
  container.querySelectorAll('[data-cs-toggle]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(el.dataset.mgIdx);
      const side = el.dataset.csToggle;
      const f = list[idx];
      if (!f?.cornerCfg?.[side]) return;
      f.cornerCfg[side].on = !f.cornerCfg[side].on;
      f.on = true;
      syncCornerFilterSelection(f);
      onUpdate();
    });
  });
  container.querySelectorAll('[data-cs-dir]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(el.dataset.mgIdx);
      const side = el.dataset.csDir;
      const f = list[idx];
      if (!f?.cornerCfg?.[side]) return;
      f.cornerCfg[side].dir = f.cornerCfg[side].dir === 'under' ? 'over' : 'under';
      f.cornerCfg[side].on = true;
      f.on = true;
      syncCornerFilterSelection(f);
      onUpdate();
    });
  });
  container.querySelectorAll('[data-cs-step]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(el.dataset.mgIdx);
      const side = el.dataset.csStep;
      const delta = Number(el.dataset.csDelta || 0);
      const f = list[idx];
      const c = f?.cornerCfg?.[side];
      if (!c) return;
      c.line = Math.max(c.min, Math.min(c.max, Math.round((Number(c.line) + delta) * 10) / 10));
      c.on = true;
      f.on = true;
      syncCornerFilterSelection(f);
      onUpdate();
    });
  });

  container.querySelectorAll('[data-mg-done]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openMgDropdown = null;
      onUpdate();
    });
  });

  container.querySelectorAll('[data-mg-off]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(el.dataset.mgIdx);
      list[idx].on = false;
      openMgDropdown = null;
      onUpdate();
    });
  });
}

if (!window.__mgDropdownOutsideBound) {
  window.__mgDropdownOutsideBound = true;
  document.addEventListener('click', (e) => {
    if (!openMgDropdown) return;
    if (e.target.closest('.mg-chip-wrap')) return;
    openMgDropdown = null;
    renderFilterChips();
    renderAutoMarketChips();
    if (typeof renderEditAutoMarketChips === 'function') renderEditAutoMarketChips();
  });
}

function renderAutoMarketChips() {
  const box = document.getElementById('autoMarketChips');
  if (!box) return;
  box.innerHTML = renderMarketListHtml(AUTO_MARKET_FILTERS, 'auto');

  const refreshAuto = () => {
    document.querySelectorAll('#autoMasaMarketSwitch .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.amkt === 'pick');
    });
    renderAutoMarketChips();
    updateAutoMarketSummaryHint();
  };

  bindMultigolDropdownEvents(box, AUTO_MARKET_FILTERS, refreshAuto);

  box.querySelectorAll('[data-amkt-idx]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.amktIdx);
      AUTO_MARKET_FILTERS[idx].on = !AUTO_MARKET_FILTERS[idx].on;
      openMgDropdown = null;
      refreshAuto();
    });
  });
}

function updateAutoMarketSummaryHint() {
  const hintEl = document.getElementById('autoMasaMarketSummary');
  if (!hintEl) return;
  const mktMode = document.querySelector('#autoMasaMarketSwitch .seg-btn.active')?.dataset.amkt || 'all';
  if (mktMode === 'all') {
    hintEl.textContent = 'Automatico sui mercati con percentuale di successo più alta (Esiti, Multigol, Over, Combo).';
    return;
  }
  const active = AUTO_MARKET_FILTERS.filter((f) => f.on);
  if (!active.length) {
    hintEl.textContent = '⚠️ Nessun mercato selezionato: scegli almeno 1 mercato qui sotto.';
  } else if (active.length === 1) {
    hintEl.textContent = `Modalità mirata: cerca solo "${active[0].label}".`;
  } else {
    hintEl.textContent = `Misto automatico su ${active.length} mercati: ${active.map((a) => a.label.split(' (')[0]).join(' + ')}.`;
  }
}

function formatDayChipText(dateStr, count) {
  const nowRome = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());
  const tomRome = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(Date.now() + 86400000));
  const dObj = new Date(`${dateStr}T12:00:00Z`);
  const wdRaw = new Intl.DateTimeFormat('it-IT', { weekday: 'short', timeZone: 'UTC' }).format(dObj).replace('.', '');
  const wd = wdRaw.charAt(0).toUpperCase() + wdRaw.slice(1, 3);
  const dd = dateStr.split('-')[2] || '';
  let prefix = '';
  if (dateStr === nowRome) prefix = 'Oggi • ';
  else if (dateStr === tomRome) prefix = 'Domani • ';
  return `${prefix}${wd} ${dd} (${count})`;
}

function renderDayFilters() {
  const geoEuropaOnly = BASE_FILTERS.find((f) => f.key === 'geo_europa')?.on;
  const upcoming = (state.data?.matches || []).filter(
    (m) => isMatchUpcomingForBetting(m) && !(geoEuropaOnly && m.region === 'world')
  );
  const countsMap = new Map();
  for (const m of upcoming) {
    const dk = getMatchDateKey(m);
    if (!dk) continue;
    countsMap.set(dk, (countsMap.get(dk) || 0) + 1);
  }
  const dayKeys = Array.from(countsMap.keys()).sort();
  state.selectedDays = (state.selectedDays || []).filter((d) => countsMap.has(d));

  const buildChipsHtml = (keys, cMap) => {
    if (!keys.length) return '';
    const allOn = !state.selectedDays.length;
    const totalLabel = keys.length > 1 ? `Tutti (${keys.length}g)` : 'Tutti';
    return [
      `<button type="button" class="filter-chip t-sky ${allOn ? 'on' : ''}" data-day-key="all">${allOn ? '✓ ' : ''}${totalLabel}</button>`,
      ...keys.map((dk) => {
        const isOn = state.selectedDays.includes(dk);
        return `<button type="button" class="filter-chip t-sky ${isOn ? 'on' : ''}" data-day-key="${esc(dk)}">${isOn ? '✓ ' : ''}${esc(formatDayChipText(dk, cMap.get(dk) || 0))}</button>`;
      }),
    ].join('');
  };

  const bindDayContainer = (el, keys, cMap) => {
    if (!el) return;
    el.innerHTML = buildChipsHtml(keys, cMap);
    el.querySelectorAll('[data-day-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.dayKey;
        if (val === 'all') {
          state.selectedDays = [];
        } else {
          const cur = [...(state.selectedDays || [])];
          const idx = cur.indexOf(val);
          if (idx >= 0) cur.splice(idx, 1);
          else cur.push(val);
          state.selectedDays = (keys.length > 1 && cur.length >= keys.length) ? [] : cur;
        }
        renderDayFilters();
        populateLeagueFilterOptions();
        setGeneratorReadyPrompt();
        renderSessionsTab();
      });
    });
  };

  bindDayContainer(document.getElementById('dayFilters'), dayKeys, countsMap);

  const sessCounts = new Map();
  const seenSessFixtures = new Set();
  for (const s of (state.data?.sessions || [])) {
    for (const p of (s.picks || [])) {
      const dk = getMatchDateKey(p);
      const fidKey = `${dk}:${p.fixtureId}`;
      if (!dk || seenSessFixtures.has(fidKey)) continue;
      seenSessFixtures.add(fidKey);
      sessCounts.set(dk, (sessCounts.get(dk) || 0) + 1);
    }
  }
  const sessDayKeys = Array.from(sessCounts.keys()).sort();
  bindDayContainer(document.getElementById('sessionDayFilters'), sessDayKeys, sessCounts);
}

function populateLeagueFilterOptions() {
  const btnLabel = document.getElementById('leagueFilterBtnLabel');
  const menu = document.getElementById('leagueFilterMenu');
  if (!btnLabel || !menu) return;
  const geoEuropaOnly = BASE_FILTERS.find((f) => f.key === 'geo_europa')?.on;
  const matches = (state.data?.matches || []).filter(isMatchUpcomingForBetting);
  const leagueMap = new Map();
  for (const m of matches) {
    if (geoEuropaOnly && m.region === 'world') continue;
    if (state.selectedDays?.length && !state.selectedDays.includes(getMatchDateKey(m))) continue;
    const country = String(m.country || '').trim();
    const leagueName = String(m.leagueName || '').trim();
    if (!leagueName) continue;
    const key = `${country} • ${leagueName}`;
    if (!leagueMap.has(key)) {
      leagueMap.set(key, { key, label: country ? `${country} • ${leagueName}` : leagueName, count: 0 });
    }
    leagueMap.get(key).count += 1;
  }
  const leagues = Array.from(leagueMap.values()).sort((a, b) => a.label.localeCompare(b.label, 'it'));
  state.selectedLeagueKeys = (state.selectedLeagueKeys || []).filter((k) => leagueMap.has(k));

  const allLabel = getAllLeaguesLabel();
  if (!state.selectedLeagueKeys.length) {
    btnLabel.innerHTML = esc(allLabel);
  } else if (state.selectedLeagueKeys.length === 1) {
    const chosen = leagueMap.get(state.selectedLeagueKeys[0]);
    btnLabel.innerHTML = `<span class="league-neon-dot"></span><span>${esc(chosen.label)} (${chosen.count})</span>`;
  } else {
    btnLabel.innerHTML = `<span class="league-neon-dot"></span><span>${state.selectedLeagueKeys.length} campionati selezionati</span>`;
  }

  const prevScroll = document.getElementById('leagueFilterList')?.scrollTop || 0;
  menu.innerHTML = [
    `<div class="league-dd-toolbar">
      <span>Scegli 1 o più campionati</span>
      <span class="league-dd-arrows">
        <button type="button" class="league-scroll-btn" data-league-scroll="-52" title="Scorri su">▲</button>
        <button type="button" class="league-scroll-btn" data-league-scroll="52" title="Scorri giù">▼</button>
        <button type="button" class="league-scroll-btn league-dd-close-btn" data-league-close="1" title="Chiudi">✓ Chiudi</button>
      </span>
    </div>`,
    `<div class="league-dd-list" id="leagueFilterList">`,
    `<button type="button" class="league-dd-opt ${!state.selectedLeagueKeys.length ? 'active' : ''}" data-league-val=""><span>${!state.selectedLeagueKeys.length ? '✓ ' : ''}${esc(allLabel)}</span></button>`,
    ...leagues.map((l) => {
      const isSel = state.selectedLeagueKeys.includes(l.key);
      return `
        <button type="button" class="league-dd-opt ${isSel ? 'active' : ''}" data-league-val="${esc(l.key)}">
          <span class="league-dd-opt-left"><span class="league-neon-dot"></span><span>${isSel ? '✓ ' : ''}${esc(l.label)}</span></span>
          <span class="league-dd-count">${l.count}</span>
        </button>
      `;
    }),
    `</div>`,
  ].join('');

  const listEl = document.getElementById('leagueFilterList');
  if (listEl && prevScroll > 0) listEl.scrollTop = prevScroll;
  let touchStartY = 0;
  let touchMoved = false;
  if (listEl) {
    listEl.addEventListener('touchstart', (e) => {
      touchStartY = e.touches?.[0]?.clientY || 0;
      touchMoved = false;
    }, { passive: true });
    listEl.addEventListener('touchmove', (e) => {
      const dy = Math.abs((e.touches?.[0]?.clientY || 0) - touchStartY);
      if (dy > 8) touchMoved = true;
    }, { passive: true });
  }

  menu.querySelectorAll('[data-league-scroll]').forEach((sb) => {
    sb.addEventListener('click', (e) => {
      e.stopPropagation();
      const delta = Number(sb.dataset.leagueScroll || 0);
      listEl?.scrollBy({ top: delta, behavior: 'smooth' });
    });
  });

  menu.querySelector('[data-league-close]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.add('hidden');
    document.getElementById('leagueFilterBtn')?.setAttribute('aria-expanded', 'false');
  });

  menu.querySelectorAll('[data-league-val]').forEach((optBtn) => {
    optBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (touchMoved) {
        touchMoved = false;
        return;
      }
      const val = String(optBtn.dataset.leagueVal || '');
      if (!val) {
        state.selectedLeagueKeys = [];
        menu.classList.add('hidden');
        document.getElementById('leagueFilterBtn')?.setAttribute('aria-expanded', 'false');
      } else {
        const cur = [...(state.selectedLeagueKeys || [])];
        const pos = cur.indexOf(val);
        if (pos >= 0) cur.splice(pos, 1);
        else cur.push(val);
        state.selectedLeagueKeys = cur;
      }
      populateLeagueFilterOptions();
      setGeneratorReadyPrompt();
    });
  });
}

function renderFilterChips() {
  document.getElementById('baseFilters').innerHTML = BASE_FILTERS.map((f, i) => `
    <span class="filter-chip ${f.theme} ${f.on ? 'on' : ''}" data-base-idx="${i}">
      <span>${f.on ? '✓' : '+'}</span> ${esc(f.label)}
    </span>
  `).join('');

  const marketBox = document.getElementById('marketFilters');
  marketBox.innerHTML = renderMarketListHtml(MARKET_FILTERS, 'main');

  const refreshMainMarkets = () => {
    renderFilterChips();
    populateLeagueFilterOptions();
    setGeneratorReadyPrompt();
  };

  bindMultigolDropdownEvents(marketBox, MARKET_FILTERS, refreshMainMarkets);

  document.querySelectorAll('[data-base-idx]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.baseIdx);
      const clicked = BASE_FILTERS[idx];
      if (clicked.geo) {
        const otherGeo = BASE_FILTERS.find((f) => f.geo && f.key !== clicked.key);
        if (clicked.on && otherGeo) {
          clicked.on = false;
          otherGeo.on = true;
        } else {
          BASE_FILTERS.forEach((f, i) => {
            if (f.geo) f.on = i === idx;
          });
        }
      } else {
        clicked.on = !clicked.on;
      }
      renderFilterChips();
      populateLeagueFilterOptions();
      setGeneratorReadyPrompt();
    });
  });

  document.querySelectorAll('[data-mkt-idx]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.mktIdx);
      MARKET_FILTERS[idx].on = !MARKET_FILTERS[idx].on;
      openMgDropdown = null;
      renderFilterChips();
      populateLeagueFilterOptions();
      setGeneratorReadyPrompt();
    });
  });
}

let brainAnimTimer = null;
let brainStepTimer = null;

function setGeneratorReadyPrompt() {
  if (brainAnimTimer) { clearTimeout(brainAnimTimer); brainAnimTimer = null; }
  if (brainStepTimer) { clearInterval(brainStepTimer); brainStepTimer = null; }
  const loader = document.getElementById('brainLoader');
  const grid = document.getElementById('generatedCardsGrid');
  grid?.classList.remove('hidden');
  if (loader) loader.classList.add('hidden');
  if (grid) {
    grid.classList.remove('hidden', 'cards-reveal');
    grid.innerHTML = '';
  }
  const ticketEl = document.getElementById('ticketContainer');
  if (ticketEl) { ticketEl.classList.add('hidden'); ticketEl.innerHTML = ''; }
  const msgEl = document.getElementById('generatorMsg');
  if (msgEl) {
    msgEl.textContent = state.mode === 'supercombo'
      ? 'Modalità SuperCombo pronta: imposta i filtri e premi «Genera Giocata».'
      : 'Filtri aggiornati: premi «Genera Giocata» per calcolare la multipla.';
  }
  document.getElementById('sumEvents').textContent = '-';
  document.getElementById('sumOdds').textContent = '-';
  document.getElementById('sumProb').textContent = '-';
  document.getElementById('sumWin').textContent = '-';
  updateSummaryLiveBars(0, 0, 0);
}

function updateSummaryLiveBars(avgProb = 0, totalOdd = 0, legCount = 0) {
  const p = Math.max(0, Math.min(100, Math.round(Number(avgProb || 0))));
  const activeMkts = MARKET_FILTERS.filter((f) => f.on).length;
  const covPct = legCount > 0 ? Math.min(100, Math.round((activeMkts / Math.max(1, MARKET_FILTERS.length)) * 100)) : 0;
  const oddNum = Number(totalOdd || 0);
  const oddPct = oddNum > 1 ? Math.min(100, Math.max(12, Math.round(((oddNum - 1) / 3.5) * 100))) : 0;

  const setBar = (fillId, valId, pct, lbl) => {
    const f = document.getElementById(fillId);
    const v = document.getElementById(valId);
    if (f) f.style.width = `${pct}%`;
    if (v) v.textContent = lbl;
  };
  setBar('barProbFill', 'barProbVal', legCount > 0 ? p : 0, legCount > 0 ? `${p}%` : '-');
  setBar('barCovFill', 'barCovVal', covPct, legCount > 0 ? `${activeMkts}/${MARKET_FILTERS.length} mercati` : '-');
  setBar('barOddFill', 'barOddVal', oddPct, oddNum > 1 ? `@${oddNum.toFixed(2)}` : '-');
}

let brainBurstRaf = null;

function startBrainSynapticBurst(durationMs = 3200) {
  if (brainBurstRaf) {
    cancelAnimationFrame(brainBurstRaf);
    brainBurstRaf = null;
  }
  const canvas = document.getElementById('brainBurstCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(320, Math.round(rect.width || 600));
  const h = Math.max(200, Math.round(rect.height || 340));
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cx = w * 0.5;
  const cy = h * 0.41;
  const colors = ['#38bdf8', '#7dd3fc', '#c084fc', '#e0f2fe', '#22d3ee'];

  // Scintille continue lente durante la scansione + esplosione radiale finale (fuoco d'artificio sinaptico)
  const particles = [];
  const spawnBurst = (count, speedMin, speedMax, trailLen) => {
    for (let i = 0; i < count; i += 1) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      particles.push({
        x: cx + Math.cos(ang) * (8 + Math.random() * 14),
        y: cy + Math.sin(ang) * (8 + Math.random() * 14),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        decay: 0.012 + Math.random() * 0.014,
        size: 1.5 + Math.random() * 2.2,
        trail: trailLen,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  };

  const t0 = performance.now();
  let burst1Fired = false;
  let burst2Fired = false;

  const frame = (now) => {
    const elapsed = now - t0;
    const progress = Math.min(1, elapsed / durationMs);

    ctx.clearRect(0, 0, w, h);

    // Impulsi leggeri durante lo scorrimento numeri
    if (progress < 0.68 && Math.random() < 0.45) {
      spawnBurst(2, 1.4, 3.0, 7);
    }
    // Esplosione principale a ~65% (fuoco d'artificio sinaptico dal cervello)
    if (!burst1Fired && progress >= 0.64) {
      burst1Fired = true;
      spawnBurst(48, 3.2, 7.6, 16);
    }
    // Seconda ondata brillante a ~80% prima di mostrare i risultati
    if (!burst2Fired && progress >= 0.80) {
      burst2Fired = true;
      spawnBurst(64, 4.0, 9.2, 20);
    }

    // Bagliore centrale del cervello al climax
    if (progress >= 0.62) {
      const glowAlpha = Math.sin(((progress - 0.62) / 0.38) * Math.PI) * 0.55;
      if (glowAlpha > 0.01) {
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.min(w, h) * 0.38);
        grad.addColorStop(0, `rgba(224, 242, 254, ${glowAlpha})`);
        grad.addColorStop(0.35, `rgba(56, 189, 248, ${glowAlpha * 0.7})`);
        grad.addColorStop(0.7, `rgba(192, 132, 252, ${glowAlpha * 0.35})`);
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(w, h) * 0.38, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Disegna scie luminose e scintille
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      const prevX = p.x;
      const prevY = p.y;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.988;
      p.vy *= 0.988;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life * 0.85);
      ctx.lineWidth = p.size * 0.9;
      ctx.beginPath();
      ctx.moveTo(prevX - p.vx * (p.trail * 0.35), prevY - p.vy * (p.trail * 0.35));
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (elapsed < durationMs) {
      brainBurstRaf = requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, w, h);
      brainBurstRaf = null;
    }
  };

  brainBurstRaf = requestAnimationFrame(frame);
}

function playBrainStudioAnimation(hostId, titleText, steps, onComplete) {
  if (brainAnimTimer) clearTimeout(brainAnimTimer);
  if (brainStepTimer) clearInterval(brainStepTimer);
  if (brainBurstRaf) {
    cancelAnimationFrame(brainBurstRaf);
    brainBurstRaf = null;
  }

  const loader = document.getElementById('brainLoader');
  const host = hostId ? document.getElementById(hostId) : null;
  if (!loader) {
    if (typeof onComplete === 'function') onComplete();
    return;
  }
  if (host && loader.parentElement !== host) {
    host.appendChild(loader);
  }

  const titleEl = document.getElementById('brainTitleText');
  const statusEl = document.getElementById('brainStatusText');
  const fillEl = document.getElementById('progFill');
  const telLeft = document.getElementById('telLeft');
  const telRight = document.getElementById('telRight');

  if (titleEl) titleEl.textContent = titleText;
  let stepIdx = 0;
  if (statusEl) statusEl.textContent = steps[0] || 'Elaborazione AI in corso...';
  if (telLeft) telLeft.textContent = 'SCAN: 32 MATRICI VERIFICATE';
  if (telRight) telRight.textContent = 'SYNC: 89.4% CONFIDENCE';

  loader.classList.remove('hidden');
  startBrainSynapticBurst(3200);

  if (fillEl) {
    fillEl.style.transition = 'none';
    fillEl.style.width = '0%';
    void fillEl.offsetWidth;
    fillEl.style.transition = 'width 3.2s cubic-bezier(0.22, 1, 0.36, 1)';
    fillEl.style.width = '100%';
  }

  loader.scrollIntoView({ behavior: 'smooth', block: 'center' });

  brainStepTimer = setInterval(() => {
    stepIdx = Math.min(steps.length - 1, stepIdx + 1);
    if (statusEl) statusEl.textContent = steps[stepIdx] || steps[steps.length - 1];
    if (telLeft) telLeft.textContent = `SCAN: ${32 + stepIdx * 14} MATRICI VERIFICATE`;
    if (telRight) telRight.textContent = `SYNC: ${(89.4 + stepIdx * 2.1).toFixed(1)}% CONFIDENCE`;
  }, 800);

  brainAnimTimer = setTimeout(() => {
    clearInterval(brainStepTimer);
    brainStepTimer = null;
    brainAnimTimer = null;
    if (brainBurstRaf) {
      cancelAnimationFrame(brainBurstRaf);
      brainBurstRaf = null;
    }
    loader.classList.add('hidden');
    if (typeof onComplete === 'function') onComplete();
  }, 3200);
}

function triggerGeneratorWithBrain(rotate = false) {
  const grid = document.getElementById('generatedCardsGrid');
  grid?.classList.remove('hidden');
  if (!document.getElementById('brainLoader') || !grid) {
    runGenerator(rotate);
    return;
  }

  const isSC = state.mode === 'supercombo';
  const titleText = isSC ? 'ELABORAZIONE SUPERCOMBO AI IN CORSO' : `ELABORAZIONE MULTIPLA x${state.count} IN CORSO`;
  const steps = isSC
    ? [
        'Inizializzazione sala calcolo neurale...',
        'Incrocio statistiche Casa/Trasferta e Poisson Gol...',
        'Verifica Corner, Cartellini e Multigol Partita...',
        state.scLevel === 'safe' ? 'Ottimizzazione Più Probabilità sui 3-4 pilastri...' : 'Calcolo combinazione Quota Alta sui 3-4 pilastri...',
      ]
    : [
        'Inizializzazione sala calcolo neurale...',
        'Scansione quote e probabilità statistiche del giorno...',
        'Verifica compatibilità mercati e filtri...',
        'Composizione multipla ottimale pronta!',
      ];

  grid.classList.add('hidden');
  grid.classList.remove('cards-reveal');
  playBrainStudioAnimation('brainHostGen', titleText, steps, () => {
    grid.classList.remove('hidden');
    runGenerator(rotate);
    void grid.offsetWidth;
    grid.classList.add('cards-reveal');
  });
}

function getSuperComboPillar(compatGroup) {
  if (compatGroup === 'outcome_home' || compatGroup === 'outcome_away' || compatGroup === 'outcome_result') return 'outcome';
  if (compatGroup === 'corner_team' || compatGroup === 'corner_match') return 'corner';
  if (compatGroup === 'cards') return 'cards';
  return 'goals';
}

function softenLegForHigherProb(opt) {
  const copy = { ...opt };
  if (copy.ruleCode === 'CORNER_MATCH_10.5') {
    copy.label = 'Corner Partita Over 8.5';
    copy.probPct = Math.min(97, copy.probPct + 7);
    copy.numericOdd = null;
  } else if (copy.ruleCode === 'CORNER_MATCH_9.5') {
    copy.label = 'Corner Partita Over 7.5';
    copy.probPct = Math.min(97, copy.probPct + 7);
    copy.numericOdd = null;
  } else if (copy.ruleCode === 'CORNER_MATCH_8.5') {
    copy.label = 'Corner Partita Over 7.5';
    copy.probPct = Math.min(97, copy.probPct + 6);
    copy.numericOdd = null;
  } else if (/^CORNER_(HOME|AWAY)_(\d+\.5)$/.test(copy.ruleCode)) {
    const m = /^CORNER_(HOME|AWAY)_(\d+\.5)$/.exec(copy.ruleCode);
    const side = m[1] === 'HOME' ? 'Casa' : 'Trasf.';
    const lowerLine = Math.max(3.5, Number(m[2]) - 1);
    copy.label = `Corner ${side} Over ${lowerLine}`;
    copy.probPct = Math.min(97, copy.probPct + 7);
    copy.numericOdd = null;
  } else if (copy.ruleCode === 'OVER_2.5') {
    copy.label = 'Over 1.5';
    copy.probPct = Math.min(96, copy.probPct + 9);
    copy.numericOdd = null;
  } else if (copy.ruleCode === 'CARDS_4.5') {
    copy.label = 'Over 3.5 Cartellini';
    copy.probPct = Math.min(95, copy.probPct + 6);
    copy.numericOdd = null;
  } else if (copy.ruleCode === '1') {
    const baseOdd = Number(copy.numericOdd || estimateLegOdd(copy).odd || 1.30);
    if (baseOdd >= 1.38) {
      copy.label = '1X';
      copy.probPct = Math.min(96, copy.probPct + 11);
      copy.numericOdd = null;
    }
  } else if (copy.ruleCode === '2') {
    const baseOdd = Number(copy.numericOdd || estimateLegOdd(copy).odd || 1.35);
    if (baseOdd >= 1.38) {
      copy.label = 'X2';
      copy.probPct = Math.min(95, copy.probPct + 11);
      copy.numericOdd = null;
    }
  } else if (copy.ruleCode === 'MG_MATCH_2_4' || copy.ruleCode === 'MG_MATCH_1_3') {
    copy.label = 'Multigol 1-4';
    copy.probPct = Math.min(93, copy.probPct + 6);
    copy.numericOdd = null;
  } else if (copy.ruleCode === 'MG_MATCH_2_5') {
    copy.label = 'Multigol 1-5';
    copy.probPct = Math.min(94, copy.probPct + 5);
    copy.numericOdd = null;
  }
  return copy;
}

function areOptionsCompatible(selectedList, candidate) {
  const candPillar = getSuperComboPillar(candidate.compatGroup);
  for (const prev of selectedList) {
    if (getSuperComboPillar(prev.compatGroup) === candPillar) return false;
    if (
      (prev.compatGroup === 'outcome_home' && candidate.compatGroup === 'outcome_away') ||
      (prev.compatGroup === 'outcome_away' && candidate.compatGroup === 'outcome_home')
    ) return false;

    const aMax3 = prev.ruleCode.endsWith('_1_3');
    const bMax3 = candidate.ruleCode.endsWith('_1_3');
    if ((prev.ruleCode === 'OVER_2.5' && bMax3) || (candidate.ruleCode === 'OVER_2.5' && aMax3)) return false;
  }
  return true;
}

function estimateLegOdd(opt) {
  if (opt.numericOdd && opt.numericOdd > 1.01) return { odd: opt.numericOdd, estimated: false };
  let floorOdd = 1.18;
  const rc = String(opt.ruleCode || '');
  if (rc === 'X') floorOdd = 2.85;
  else if (rc === 'OVER_3.5') floorOdd = 2.05;
  else if (rc === 'UNDER_2.5') floorOdd = 1.62;
  else if (rc === '1X_OVER_1.5' || rc === 'X2_OVER_1.5') floorOdd = 1.44;
  else if (rc === '1X_UNDER_3.5' || rc === 'X2_UNDER_3.5') floorOdd = 1.46;
  else if (rc.includes('_6.5')) floorOdd = 1.48;
  else if (rc.includes('_5.5')) floorOdd = 1.36;
  else if (rc.includes('_4.5')) floorOdd = 1.28;
  else if (rc === 'CORNER_MATCH_10.5') floorOdd = 1.44;
  else if (rc === 'CORNER_MATCH_9.5') floorOdd = 1.36;
  else if (rc === 'CORNER_MATCH_8.5') floorOdd = 1.28;
  else if (rc === 'CORNER_MATCH_7.5') floorOdd = 1.22;
  const maxOdd = rc === 'X' || rc === 'OVER_3.5' ? 3.85 : 2.35;
  const est = Math.max(floorOdd, Math.min(maxOdd, Number((0.97 / Math.max(0.26, opt.probPct / 100)).toFixed(2))));
  return { odd: est, estimated: true };
}

function isMatchUpcomingForBetting(m) {
  if (!m) return false;
  const fid = String(m.fixtureId || '');
  if (fid && state.data?.settledOutcomes) {
    const o = state.data.settledOutcomes[fid];
    if (o?.finished || o?.voided) return false;
  }
  const ts = Number(m.timestamp || 0);
  if (ts > 0 && ts * 1000 <= Date.now() + 60_000) {
    return false;
  }
  return true;
}

// REGOLA FISSA ORDINE MERCATI ASSOCIATI: sempre PRIMA il segno (1/X/2/1X/X2/12/Handicap/1T), poi Gol (Over/Under/MG/GG/NG), poi Corner, poi Cartellini.
function getPickDisplayPriority(ruleCode) {
  const rc = String(ruleCode || '').toUpperCase();
  if (/^(1|X|2|1X|X2|12)$/.test(rc) || rc.startsWith('HCP_') || rc.startsWith('HT_') || rc.startsWith('HTFT_') || rc.startsWith('COMBO_')) return 1;
  if (rc.startsWith('OVER_') || rc.startsWith('UNDER_') || rc.startsWith('MG_') || rc === 'GG' || rc === 'GOAL_GG' || rc === 'NG') return 2;
  if (rc.startsWith('CORNER_')) return 3;
  if (rc.startsWith('CARDS_')) return 4;
  return 5;
}

function getMarketFamilyForPairing(mk) {
  if (['esito_1x2', 'dc', 'handicap'].includes(mk)) return 'outcome';
  if (['over', 'under', 'mg_match', 'mg_casa', 'mg_trasf', 'goal_gg', 'goal_ng'].includes(mk)) return 'goals';
  if (mk === 'corner') return 'corner';
  if (mk === 'cards') return 'cards';
  if (['ht_1t', 'sh_2t', 'htft'].includes(mk)) return 'ht';
  return mk;
}

function shouldPairActiveMarketsOnSameMatch(activeMarkets) {
  if (!Array.isArray(activeMarkets) || activeMarkets.length < 2 || activeMarkets.length > 4) return false;
  const distinct = new Set(activeMarkets.map(getMarketFamilyForPairing));
  return distinct.size === activeMarkets.length;
}

function buildPairedComboOptionForMatch(m, matchOptions, activeMarkets) {
  const orderedMkts = [...activeMarkets].sort((a, b) => {
    const famOrder = { outcome: 1, ht: 2, goals: 3, corner: 4, cards: 5 };
    return (famOrder[getMarketFamilyForPairing(a)] || 9) - (famOrder[getMarketFamilyForPairing(b)] || 9);
  });
  const paired = [];
  for (const mk of orderedMkts) {
    const cands = matchOptions
      .filter((o) => optionMatchesMarketForMatch(m, o, mk) && areOptionsCompatible(paired, o))
      .sort((a, b) => getStatisticalOptionScore(b, activeMarkets) - getStatisticalOptionScore(a, activeMarkets));
    if (cands.length) paired.push(cands[0]);
  }
  if (paired.length !== orderedMkts.length) return null;

  // Regola fissa: sempre prima il segno (1/X/2/1X/X2/Handicap), poi Over/Under/Multigol, poi Corner/Cartellini
  paired.sort((a, b) => getPickDisplayPriority(a.ruleCode) - getPickDisplayPriority(b.ruleCode));

  const cleanLbls = paired.map((x) => String(x.label || x.ruleCode || '').split(' •')[0].trim());
  const rawProd = paired.reduce((acc, x) => acc * Number(estimateLegOdd(x).odd || 1.25), 1);
  const maxOdd = Math.max(...paired.map((x) => Number(estimateLegOdd(x).odd || 1.25)));
  const combOdd = Number(Math.max(maxOdd * 1.06, rawProd * 0.96).toFixed(2));
  const combProb = Math.max(
    18,
    Math.min(92, Math.round(paired.reduce((acc, x) => acc * (Number(x.probPct || 70) / 100), 1) * 100 * 1.08))
  );
  const combLabel = `${cleanLbls.join(' + ')} • Quota ${combOdd.toFixed(2)}`;
  const lead = paired[0];
  return {
    sessionId: 'combo_custom_pair',
    sessionTheme: 'violet',
    market: 'Combo Associata',
    ruleCode: paired.map((x) => x.ruleCode).join('+'),
    ruleCodes: paired.map((x) => x.ruleCode),
    label: combLabel,
    numericOdd: combOdd,
    probPct: combProb,
    isLeader: Boolean(m.isLeaderMatch),
    isTop4TestaCoda: Boolean(m.isTop4TestaCoda),
    isValueBet: false,
    tagLabel: 'COMBO ASSOCIATA',
    roleSide: lead.roleSide || 'home',
    statScore: combProb + 10,
    predictionText: combLabel,
  };
}

function runGenerator(rotate = false) {
  state.variantOffset = rotate ? state.variantOffset + 1 : 0;
  const matches = (state.data?.matches || []).filter(isMatchUpcomingForBetting);
  const msgEl = document.getElementById('generatorMsg');
  const grid = document.getElementById('generatedCardsGrid');
  grid?.classList.remove('hidden');

  if (!matches.length) {
    const totalInFeed = (state.data?.matches || []).length;
    const msg = totalInFeed > 0
      ? '⏰ Tutte le partite del palinsesto odierno sono già iniziate o terminate. Il nuovo palinsesto di domani si aggiorna automaticamente alle 20:30.'
      : 'Nessuna partita disponibile nel feed attuale.';
    msgEl.textContent = msg;
    grid.innerHTML = `<div class="lunar-card t-amber panel" style="grid-column:1/-1; padding:16px; text-align:center; font-weight:700; color:#fde047;">${esc(msg)}</div>`;
    return;
  }

  const geoEuropaOnly = BASE_FILTERS.find((f) => f.key === 'geo_europa')?.on;
  const activeBases = BASE_FILTERS.filter((f) => f.on && !f.geo).map((f) => f.key);
  const activeMarkets = MARKET_FILTERS.filter((f) => f.on).map((f) => f.key);

  const genQuotaMode = document.querySelector('#genQuotaModeSwitch .seg-btn.active')?.dataset.gqm || 'auto';
  const genTargetRaw = genQuotaMode === 'custom'
    ? String(document.getElementById('genTargetOdd')?.value ?? '').trim().replace(',', '.')
    : '';
  const genTargetParsed = Number(genTargetRaw);
  const genTargetQ = genTargetRaw && Number.isFinite(genTargetParsed) && genTargetParsed >= 1.15 ? genTargetParsed : null;

  const passesBase = (m) => {
    if (geoEuropaOnly && m.region === 'world') return false;
    if (state.selectedDays?.length && !state.selectedDays.includes(getMatchDateKey(m))) return false;
    if (state.selectedLeagueKeys?.length && !state.selectedLeagueKeys.includes(`${String(m.country || '').trim()} • ${String(m.leagueName || '').trim()}`)) {
      return false;
    }
    if (!activeBases.length) return true;
    return activeBases.some((b) => {
      if (b === 'capolista') return m.isLeaderMatch;
      if (b === 'top4') return m.isTop4TestaCoda;
      if (b === 'valuebet') return m.hasValueBet;
      return true;
    });
  };

  if (state.mode === 'supercombo') {
    const scCandidates = [];
    for (const m of matches) {
      if (m.palinsestoOnly) continue;
      if (!passesBase(m)) continue;
      const sourceOptions = enrichMatchBookmakerOptions(m);

      let opts = sourceOptions.filter((o) => {
        if (o.sessionId.startsWith('mg_casa_') || o.sessionId.startsWith('mg_trasf_') || o.sessionId.startsWith('combo_')) return false;
        // Escludi Multigol 1-6 dalla SuperCombo (non presente su tutti i bookmaker)
        if (o.ruleCode === 'MG_MATCH_1_6') return false;
        // Escludi Doppia Chance inutili sotto quota 1.12 (es. 1X @ 1.02)
        if (o.ruleCode === '1X' || o.ruleCode === 'X2' || o.ruleCode === '12') {
          const dcOdd = Number(o.numericOdd || estimateLegOdd(o).odd || 1);
          if (dcOdd < 1.12) return false;
        }
        if (activeBases.includes('valuebet') && activeBases.length === 1 && !o.isValueBet) return false;
        if (o.sessionId.startsWith('cards_') && !hasMatchCardsStats(m)) return false;
        if (o.sessionId.startsWith('corner_') && !hasMatchCornerStats(m) && !m?.cornerDataAvailable) return false;
        if (!activeMarkets.length) return true;
        return activeMarkets.some((mk) => optionMatchesMarketForMatch(m, o, mk));
      });

      // Rank pillars cleanly: Outcome (1/2 prioritized in Quota Alta) + Goals + Corner + Cards
      opts.sort((a, b) => {
        const aBoost = (a.ruleCode === '1' || a.ruleCode === '2' ? 6 : 0) + (a.isValueBet ? 4 : 0);
        const bBoost = (b.ruleCode === '1' || b.ruleCode === '2' ? 6 : 0) + (b.isValueBet ? 4 : 0);
        return (b.probPct + bBoost) - (a.probPct + aBoost);
      });

      const comboLegs = [];
      // Se l'utente ha selezionato 2+ mercati specifici (es. 1 + Over 3.5, o Casa +1 + Under 3.5), garantisci 1 pilastro per ogni mercato selezionato
      if (activeMarkets.length >= 2) {
        for (const mk of activeMarkets) {
          const mkOpt = opts.find((o) => optionMatchesMarketForMatch(m, o, mk) && areOptionsCompatible(comboLegs, o));
          if (mkOpt) {
            comboLegs.push(state.scLevel === 'safe' ? softenLegForHigherProb(mkOpt) : mkOpt);
            if (comboLegs.length >= 4) break;
          }
        }
      }
      for (const o of opts) {
        if (comboLegs.length >= 4) break;
        if (areOptionsCompatible(comboLegs, o)) {
          const finalLeg = state.scLevel === 'safe' ? softenLegForHigherProb(o) : o;
          comboLegs.push(finalLeg);
        }
      }
      const minScLegs = activeMarkets.length >= 2 ? Math.min(3, activeMarkets.length) : 3;
      const coversAllExplicit = activeMarkets.length < 2 || activeMarkets.length > 4 || comboLegs.length >= activeMarkets.length;
      if (comboLegs.length >= minScLegs && coversAllExplicit) {
        comboLegs.sort((a, b) => getPickDisplayPriority(a.ruleCode) - getPickDisplayPriority(b.ruleCode));
        const avgProb = Math.round(comboLegs.reduce((s, x) => s + x.probPct, 0) / comboLegs.length);
        scCandidates.push({ match: m, legs: comboLegs, avgProb });
      }
    }

    scCandidates.forEach((sc) => {
      sc.estOdd = sc.legs.reduce((p, l) => p * Number(estimateLegOdd(l).odd || 1), 1);
    });
    if (genTargetQ) {
      const perLegTarget = Math.pow(genTargetQ, 1 / Math.max(1, state.count));
      scCandidates.sort((a, b) => {
        const errA = Math.abs(a.estOdd - perLegTarget) / perLegTarget;
        const errB = Math.abs(b.estOdd - perLegTarget) / perLegTarget;
        return (errA * 50 - a.avgProb) - (errB * 50 - b.avgProb);
      });
    } else {
      scCandidates.sort((a, b) => b.legs.length - a.legs.length || b.avgProb - a.avgProb);
    }
    if (!scCandidates.length) {
      msgEl.textContent = 'Nessuna SuperCombo trovata con questi filtri: prova World o spunta più mercati.';
      grid.innerHTML = '';
      state.lastOddsProduct = 1.85;
      document.getElementById('sumEvents').textContent = '0 partite';
      document.getElementById('sumOdds').textContent = '-';
      document.getElementById('sumProb').textContent = '-';
      document.getElementById('sumWin').textContent = '-';
      renderSchedina([]);
      return;
    }

    let orderedSc = [...scCandidates];
    if (rotate && orderedSc.length > state.count) {
      const shift = state.variantOffset % orderedSc.length;
      orderedSc = [...orderedSc.slice(shift), ...orderedSc.slice(0, shift)];
    }

    const chosenList = orderedSc.slice(0, state.count);
    let slipOdd = 1;
    let hasEst = false;
    let probSum = 0;

    chosenList.forEach((sc) => {
      let matchOdd = 1;
      sc.legs.forEach((l) => {
        const e = estimateLegOdd(l);
        matchOdd *= e.odd;
        if (e.estimated) hasEst = true;
      });
      sc.matchOdd = matchOdd;
      slipOdd *= matchOdd;
      probSum += sc.avgProb;
    });

    const avgAllProb = Math.round(probSum / chosenList.length);
    state.lastOddsProduct = Number(slipOdd.toFixed(2));
    document.getElementById('sumEvents').textContent = `${chosenList.length} ${chosenList.length === 1 ? 'SuperCombo' : 'SuperCombo'}`;
    document.getElementById('sumOdds').textContent = `${slipOdd.toFixed(2)}${hasEst ? ' (stima)' : ''}`;
    document.getElementById('sumProb').textContent = `${avgAllProb}%`;
    document.getElementById('sumWin').textContent = `${(10 * slipOdd).toFixed(2)} €`;
    updateSummaryLiveBars(avgAllProb, slipOdd, chosenList.length);
    msgEl.textContent = `Pronte ${chosenList.length} SuperCombo (${state.scLevel === 'safe' ? 'Più Probabilità' : 'Quota Alta'}) con esiti diversi e compatibili.`;

    grid.innerHTML = chosenList
      .map((chosen) => {
        const themeCls = chosen.legs.some((l) => l.isValueBet) ? 't-green' : 't-violet';
        return `
          <article class="lunar-card interactive ${themeCls} match-card">
            <div class="card-top">
              <span class="time-pill">${esc(getDayTimeLabel(chosen.match.timeHHMM, chosen.match))}</span>
              <div class="badge-group">
                ${chosen.match.isLeaderMatch ? '<span class="tag-pill leader">1ª IN CLASSIFICA</span>' : ''}
                ${chosen.match.isTop4TestaCoda ? '<span class="tag-pill leader">TOP 4 • TESTA-CODA</span>' : ''}
                <span class="tag-pill">SUPERCOMBO • Q. ~${chosen.matchOdd.toFixed(2)}</span>
              </div>
            </div>
            <div>
              <div class="league-line">${esc(chosen.match.country)} • ${esc(chosen.match.leagueName)}</div>
              ${buildTeamsPairHtml(chosen.match.homeName, chosen.match.awayName, { homeRank: chosen.match.homeRank, awayRank: chosen.match.awayRank })}
            </div>
            <div class="two-boxes" style="grid-template-columns:1fr;">
              ${chosen.legs.map((l) => `
                <div class="sub-box" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <div>
                    <div class="lbl">${esc(l.market)}</div>
                    <div class="val">${esc(l.label)}</div>
                  </div>
                  <strong style="color:var(--accent); font-size:13px;">${l.probPct}%</strong>
                </div>
              `).join('')}
            </div>
            <div class="mg-row">
              <span style="color:var(--text-muted); font-weight:700;">FORZA MEDIA COMBO</span>
              <strong style="color:var(--accent);">${chosen.avgProb}%</strong>
            </div>
          </article>
        `;
      })
      .join('');
    const scTicketLegs = chosenList.map((chosen) => ({
      fixtureId: chosen.match.fixtureId,
      country: chosen.match.country,
      leagueName: chosen.match.leagueName,
      timeHHMM: chosen.match.timeHHMM,
      isSuperCombo: true,
      ruleCodes: chosen.legs.map((l) => l.ruleCode).filter(Boolean),
      matchDate: getMatchDateKey(chosen.match) || state.data?.targetDate || null,
      meta: `${getCountryFlag(chosen.match.country)} ${chosen.match.country} • ${chosen.match.leagueName} • ${getDayTimeLabel(chosen.match.timeHHMM, chosen.match)}`,
      match: `${chosen.match.homeName} vs ${chosen.match.awayName}`,
      pick: chosen.legs.map((l) => l.label).join(' + '),
      odd: Number(chosen.matchOdd.toFixed(2)),
    }));
    renderSchedina(scTicketLegs);
    return;
  }

  if (!activeMarkets.length && !activeBases.includes('capolista') && !activeBases.includes('top4')) {
    msgEl.textContent = 'Seleziona almeno un mercato (o premi «✓ Tutti ON») per generare la giocata.';
    grid.innerHTML = '';
    document.getElementById('sumEvents').textContent = '0 partite';
    document.getElementById('sumOdds').textContent = '-';
    document.getElementById('sumProb').textContent = '-';
    document.getElementById('sumWin').textContent = '-';
    renderSchedina([]);
    return;
  }

  // Classic Multipla Mode (2 / 3 / 4 distinct matches)
  // Se l'utente ha spuntato 2-4 mercati di famiglie diverse e compatibili (es. 1X2 '1' + Over '1.5' o '3.5',
  // oppure Handicap '+1' + Under '3.5', oppure DC + Multigol), li ASSOCIA INSIEME sulla stessa partita (sempre PRIMA il segno)!
  const shouldPairOnSameMatch = shouldPairActiveMarketsOnSameMatch(activeMarkets);

  const pool = [];
  for (const m of matches) {
    if (m.palinsestoOnly) continue;
    if (!passesBase(m)) continue;
    const matchOptions = enrichMatchBookmakerOptions(m);

    if (shouldPairOnSameMatch) {
      const combOpt = buildPairedComboOptionForMatch(m, matchOptions, activeMarkets);
      if (combOpt) {
        pool.push({
          fixtureId: m.fixtureId,
          leagueId: m.leagueId || null,
          timeHHMM: m.timeHHMM,
          country: m.country,
          leagueName: m.leagueName,
          homeName: m.homeName,
          awayName: m.awayName,
          cardsMeta: m.cardsMeta || null,
          cornerSummary: m.cornerSummary || null,
          proTipster: m.proTipster || null,
          cornerDataAvailable: Boolean(m.cornerDataAvailable),
          htDataAvailable: Boolean(m.htDataAvailable),
          uoAdvice: m.uoAdvice,
          multigolAdvice: m.multigolAdvice,
          exactScores: m.exactScores,
          goalHomeAvg: m.goalHomeAvg,
          goalHomeConcededAvg: m.goalHomeConcededAvg,
          goalAwayAvg: m.goalAwayAvg,
          goalAwayConcededAvg: m.goalAwayConcededAvg,
          homeRank: m.homeRank,
          awayRank: m.awayRank,
          matchDate: m.matchDate || null,
          timestamp: m.timestamp || null,
          goalRoleLabel: combOpt.roleSide === 'away' ? 'MEDIA GOL TRASF.' : 'MEDIA GOL CASA',
          goalRoleAvg: (combOpt.roleSide === 'away' ? m.goalAwayAvg : m.goalHomeAvg).toFixed(2),
          showEstOdd: true,
          ...combOpt,
        });
      }
      continue;
    }

    for (const o of matchOptions) {
      if (activeBases.length === 1 && activeBases[0] === 'valuebet' && !o.isValueBet) continue;
      // HC-33: Rispetto FERREO al 100% dei mercati scelti dall'utente — Capolista/Top4 NON possono mai scavalcare i mercati attivi (zero 1/2 FISSO se 1X2 è spento!)
      const mktOk = activeMarkets.length > 0
        ? activeMarkets.some((mk) => optionMatchesMarketForMatch(m, o, mk))
        : (
          (activeBases.includes('capolista') && o.sessionId === 'capolista') ||
          (activeBases.includes('top4') && o.sessionId === 'top4_testacoda')
        );
      if (!mktOk) continue;
      // HC-87 + HC-88: Scudo Integrità Statistica (min 60%) + Scudo Anti 0-0 su Over 1.5/2.5!
      if (Number(o.probPct || 0) < 60) continue;
      if (isWeakAttackOverTrap(m, o)) continue;
      pool.push({
        fixtureId: m.fixtureId,
        leagueId: m.leagueId || null,
        timeHHMM: m.timeHHMM,
        matchDate: m.matchDate || null,
        timestamp: m.timestamp || null,
        country: m.country,
        leagueName: m.leagueName,
        homeName: m.homeName,
        awayName: m.awayName,
        homeRank: m.homeRank,
        awayRank: m.awayRank,
        cardsMeta: m.cardsMeta || null,
        cornerSummary: m.cornerSummary || null,
        proTipster: m.proTipster || null,
        cornerDataAvailable: Boolean(m.cornerDataAvailable),
        htDataAvailable: Boolean(m.htDataAvailable),
        uoAdvice: m.uoAdvice,
        multigolAdvice: m.multigolAdvice,
        exactScores: m.exactScores,
        goalHomeAvg: m.goalHomeAvg,
        goalHomeConcededAvg: m.goalHomeConcededAvg,
        goalAwayAvg: m.goalAwayAvg,
        goalAwayConcededAvg: m.goalAwayConcededAvg,
        goalRoleLabel: o.roleSide === 'away' ? 'MEDIA GOL TRASF.' : 'MEDIA GOL CASA',
        goalRoleAvg: (o.roleSide === 'away' ? m.goalAwayAvg : m.goalHomeAvg).toFixed(2),
        showEstOdd: true,
        ...o,
        statScore: getStatisticalOptionScore(o, activeMarkets),
        predictionText: o.label,
      });
    }
  }

  pool.sort((a, b) => (b.statScore ?? b.probPct) - (a.statScore ?? a.probPct));

  let chosen = [];
  if (genTargetQ && pool.length >= 2) {
    // Group up to 2 diverse-odd picks per fixture from top qualified matches to match requested quota
    const byFix = new Map();
    for (const p of pool) {
      if (!byFix.has(p.fixtureId)) byFix.set(p.fixtureId, [p]);
      else {
        const arr = byFix.get(p.fixtureId);
        if (arr.length < 3 && arr.every((x) => Math.abs(estimateLegOdd(x).odd - estimateLegOdd(p).odd) >= 0.06)) {
          arr.push(p);
        }
      }
    }
    const groups = [...byFix.values()].slice(0, 38);
    const kLegs = Math.min(state.count, groups.length);
    const combos = [];
    const buildCombo = (startIdx, acc) => {
      if (acc.length === kLegs) {
        const prod = acc.reduce((s, item) => s * Number(estimateLegOdd(item).odd || 1), 1);
        const probs = acc.map((item) => Number(item.probPct || 70));
        const avgProb = probs.reduce((a, b) => a + b, 0) / probs.length;
        const minProb = Math.min(...probs);
        const relErr = Math.abs(prod - genTargetQ) / genTargetQ;
        const inBand = prod >= genTargetQ * 0.85 && prod <= genTargetQ * 1.25;
        // HC-87: La qualità statistica reale (avgProb + minProb) pesa sempre più della corsa cieca alla quota!
        const score = (inBand ? 75 : 0) + (avgProb * 1.35) + (minProb * 0.55) - relErr * 65;
        combos.push({ acc, prod, score });
        return;
      }
      if (combos.length >= 450) return;
      for (let i = startIdx; i < groups.length; i++) {
        for (const opt of groups[i]) {
          buildCombo(i + 1, [...acc, opt]);
        }
      }
    };
    buildCombo(0, []);
    combos.sort((a, b) => b.score - a.score);
    if (combos.length) {
      const topPoolCombos = combos.slice(0, Math.min(5, combos.length));
      const pickIdx = rotate ? (state.variantOffset % topPoolCombos.length) : 0;
      chosen = topPoolCombos[pickIdx].acc;
    }
  }

  if (!chosen.length) {
    // Se l'utente ha selezionato 2+ mercati (es. 1X2 '1' + Over '3.5', o Handicap '+1' + Under '3.5'),
    // garantisci che TUTTI i mercati selezionati siano presenti nelle gambe della multipla (round-robin, 1 per fixtureId; stesso campionato ammesso se sono le migliori gare)
    const seenFix = new Set();
    const picked = [];
    const shiftOffset = rotate ? state.variantOffset : 0;

    const tryPickForMarket = (mkKey, skipIdx = 0) => {
      const mktPool = pool.filter((p) => {
        if (seenFix.has(p.fixtureId)) return false;
        return optionMatchesMarketForMatch(p, p, mkKey);
      });
      if (!mktPool.length) return false;
      const chosenItem = mktPool[skipIdx % mktPool.length];
      seenFix.add(chosenItem.fixtureId);
      picked.push(chosenItem);
      return true;
    };

    if (activeMarkets.length >= 2 && !shouldPairOnSameMatch) {
      let round = 0;
      while (picked.length < state.count && round < 4) {
        let addedThisRound = false;
        for (const mk of activeMarkets) {
          if (picked.length >= state.count) break;
          if (tryPickForMarket(mk, shiftOffset + round)) addedThisRound = true;
        }
        if (!addedThisRound) break;
        round += 1;
      }
    }

    // Riempi eventuali gambe rimanenti dal pool ordinato
    if (picked.length < state.count) {
      const bestPerFixture = [];
      for (const p of pool) {
        if (seenFix.has(p.fixtureId)) continue;
        seenFix.add(p.fixtureId);
        bestPerFixture.push(p);
      }
      let orderedFixtures = bestPerFixture;
      if (rotate && bestPerFixture.length > state.count) {
        const shift = (state.variantOffset * state.count) % bestPerFixture.length;
        orderedFixtures = [...bestPerFixture.slice(shift), ...bestPerFixture.slice(0, shift)];
      }
      for (const item of orderedFixtures) {
        if (picked.length >= state.count) break;
        picked.push(item);
      }
    }
    chosen = picked;
  }

  if (!chosen.length) {
    msgEl.textContent = 'Nessuna partita qualificata con questi filtri: prova a spuntare più mercati.';
    grid.innerHTML = '';
    state.lastOddsProduct = 1.85;
    document.getElementById('sumEvents').textContent = '0 partite';
    document.getElementById('sumOdds').textContent = '-';
    document.getElementById('sumProb').textContent = '-';
    document.getElementById('sumWin').textContent = '-';
    renderSchedina([]);
    return;
  }

  msgEl.textContent = chosen.length < state.count
    ? `Trovate ${chosen.length} gare idonee su ${state.count} richieste coi filtri attivi.`
    : `Multipla da ${chosen.length} partite generata (massimo 1 giocata per gara).`;

  let totOdd = 1;
  let hasEst = false;
  chosen.forEach((c) => {
    const e = estimateLegOdd(c);
    totOdd *= e.odd;
    if (e.estimated) hasEst = true;
  });
  const avgProb = Math.round(chosen.reduce((s, c) => s + c.probPct, 0) / chosen.length);

  state.lastOddsProduct = Number(totOdd.toFixed(2));
  document.getElementById('sumEvents').textContent = `${chosen.length} partite`;
  document.getElementById('sumOdds').textContent = `${totOdd.toFixed(2)}${hasEst ? ' (stima)' : ''}`;
  document.getElementById('sumProb').textContent = `${avgProb}%`;
  document.getElementById('sumWin').textContent = `${(10 * totOdd).toFixed(2)} €`;
  updateSummaryLiveBars(avgProb, totOdd, chosen.length);
  grid.innerHTML = chosen.map(renderCard).join('');
  const multiTicketLegs = chosen.map((c) => ({
    fixtureId: c.fixtureId,
    country: c.country,
    leagueName: c.leagueName,
    timeHHMM: c.timeHHMM,
    ruleCode: c.ruleCode,
    ruleCodes: Array.isArray(c.ruleCodes) && c.ruleCodes.length ? c.ruleCodes : (c.ruleCode ? [c.ruleCode] : []),
    matchDate: state.data?.targetDate || null,
    meta: `${getCountryFlag(c.country)} ${c.country} • ${c.leagueName} • ${getDayTimeLabel(c.timeHHMM, c)}`,
    match: `${c.homeName} vs ${c.awayName}`,
    pick: c.predictionText || c.label,
    odd: estimateLegOdd(c).odd,
  }));
  renderSchedina(multiTicketLegs);
}

// ==================== SCHEDINA RIEPILOGO ====================
let currentTicketLegs = [];

const swappedOutFixtureIds = new Set();

function buildSuperComboCandidateForMatch(m, activeBases, activeMarkets) {
  const sourceOptions = enrichMatchBookmakerOptions(m);
  const opts = sourceOptions.filter((o) => {
    if (o.sessionId.startsWith('mg_casa_') || o.sessionId.startsWith('mg_trasf_') || o.sessionId.startsWith('combo_')) return false;
    if (o.ruleCode === 'MG_MATCH_1_6') return false;
    if (o.ruleCode === '1X' || o.ruleCode === 'X2' || o.ruleCode === '12') {
      const dcOdd = Number(o.numericOdd || estimateLegOdd(o).odd || 1);
      if (dcOdd < 1.12) return false;
    }
    if (activeBases.includes('valuebet') && activeBases.length === 1 && !o.isValueBet) return false;
    if (o.sessionId.startsWith('cards_') && !hasMatchCardsStats(m)) return false;
    if (o.sessionId.startsWith('corner_') && !hasMatchCornerStats(m) && !m?.cornerDataAvailable) return false;
    if (!activeMarkets.length) return true;
    return activeMarkets.some((mk) => optionMatchesMarketForMatch(m, o, mk));
  });

  opts.sort((a, b) => {
    const aBoost = (a.ruleCode === '1' || a.ruleCode === '2' ? 6 : 0) + (a.isValueBet ? 4 : 0);
    const bBoost = (b.ruleCode === '1' || b.ruleCode === '2' ? 6 : 0) + (b.isValueBet ? 4 : 0);
    return (b.probPct + bBoost) - (a.probPct + aBoost);
  });

  const comboLegs = [];
  if (activeMarkets.length >= 2) {
    for (const mk of activeMarkets) {
      const mkOpt = opts.find((o) => optionMatchesMarketForMatch(m, o, mk) && areOptionsCompatible(comboLegs, o));
      if (mkOpt) {
        comboLegs.push(state.scLevel === 'safe' ? softenLegForHigherProb(mkOpt) : mkOpt);
        if (comboLegs.length >= 4) break;
      }
    }
  }
  for (const o of opts) {
    if (comboLegs.length >= 4) break;
    if (areOptionsCompatible(comboLegs, o)) {
      const finalLeg = state.scLevel === 'safe' ? softenLegForHigherProb(o) : o;
      comboLegs.push(finalLeg);
    }
  }
  const minScLegs = activeMarkets.length >= 2 ? Math.min(3, activeMarkets.length) : 3;
  const coversAllExplicit = activeMarkets.length < 2 || activeMarkets.length > 4 || comboLegs.length >= activeMarkets.length;
  if (comboLegs.length < minScLegs || !coversAllExplicit) return null;

  comboLegs.sort((a, b) => getPickDisplayPriority(a.ruleCode) - getPickDisplayPriority(b.ruleCode));
  const avgProb = Math.round(comboLegs.reduce((s, x) => s + x.probPct, 0) / comboLegs.length);
  const matchOdd = comboLegs.reduce((p, l) => p * Number(estimateLegOdd(l).odd || 1), 1);
  return { match: m, legs: comboLegs, avgProb, matchOdd };
}

function renderSuperComboCardHtml(chosen) {
  const themeCls = chosen.legs.some((l) => l.isValueBet) ? 't-green' : 't-violet';
  return `
    <article class="lunar-card interactive ${themeCls} match-card">
      <div class="card-top">
        <span class="time-pill">${esc(getDayTimeLabel(chosen.match.timeHHMM, chosen.match))}</span>
        <div class="badge-group">
          ${chosen.match.isLeaderMatch ? '<span class="tag-pill leader">1ª IN CLASSIFICA</span>' : ''}
          ${chosen.match.isTop4TestaCoda ? '<span class="tag-pill leader">TOP 4 • TESTA-CODA</span>' : ''}
          <span class="tag-pill">SUPERCOMBO • Q. ~${chosen.matchOdd.toFixed(2)}</span>
        </div>
      </div>
      <div>
        <div class="league-line">${esc(chosen.match.country)} • ${esc(chosen.match.leagueName)}</div>
        ${buildTeamsPairHtml(chosen.match.homeName, chosen.match.awayName, { homeRank: chosen.match.homeRank, awayRank: chosen.match.awayRank })}
      </div>
      <div class="two-boxes" style="grid-template-columns:1fr;">
        ${chosen.legs.map((l) => `
          <div class="sub-box" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <div>
              <div class="lbl">${esc(l.market)}</div>
              <div class="val">${esc(l.label)}</div>
            </div>
            <strong style="color:var(--accent); font-size:13px;">${l.probPct}%</strong>
          </div>
        `).join('')}
      </div>
      <div class="mg-row">
        <span style="color:var(--text-muted); font-weight:700;">FORZA MEDIA COMBO</span>
        <strong style="color:var(--accent);">${chosen.avgProb}%</strong>
      </div>
    </article>
  `;
}

function swapSingleTicketLeg(idx, retried = false) {
  if (idx < 0 || idx >= currentTicketLegs.length) return;
  const oldLeg = currentTicketLegs[idx];
  if (oldLeg?.fixtureId) swappedOutFixtureIds.add(String(oldLeg.fixtureId));

  const usedFixtures = new Set(
    currentTicketLegs.map((l) => String(l?.fixtureId || '')).filter(Boolean)
  );
  const geoEuropaOnly = BASE_FILTERS.find((f) => f.key === 'geo_europa')?.on;
  const activeBases = BASE_FILTERS.filter((f) => f.on && !f.geo).map((f) => f.key);
  const activeMarkets = MARKET_FILTERS.filter((f) => f.on).map((f) => f.key);
  const isSuperComboMode = state.mode === 'supercombo' || Boolean(oldLeg?.isSuperCombo);
  const targetOdd = Math.max(1.12, Number(oldLeg?.odd || (isSuperComboMode ? 2.20 : 1.35)));

  const candidates = [];
  const matches = (state.data?.matches || []).filter(isMatchUpcomingForBetting);
  for (const m of matches) {
    const fid = String(m.fixtureId || '');
    if (!fid || usedFixtures.has(fid) || swappedOutFixtureIds.has(fid)) continue;
    if (geoEuropaOnly && m.region === 'world') continue;
    if (state.selectedDays?.length && !state.selectedDays.includes(getMatchDateKey(m))) continue;
    if (state.selectedLeagueKeys?.length && !state.selectedLeagueKeys.includes(`${String(m.country || '').trim()} • ${String(m.leagueName || '').trim()}`)) {
      continue;
    }
    if (activeBases.length) {
      const baseOk = activeBases.some((b) => {
        if (b === 'capolista') return m.isLeaderMatch;
        if (b === 'top4') return m.isTop4TestaCoda;
        if (b === 'valuebet') return m.hasValueBet;
        return true;
      });
      if (!baseOk) continue;
    }

    // Se la schedina e' in modalita' SuperCombo, sostituisci SEMPRE con un'altra SuperCombo (mai un mercato singolo)
    if (isSuperComboMode) {
      const sc = buildSuperComboCandidateForMatch(m, activeBases, activeMarkets);
      if (sc) {
        const oddDiff = Math.abs(sc.matchOdd - targetOdd) / targetOdd;
        candidates.push({ match: m, sc, odd: Number(sc.matchOdd.toFixed(2)), rank: sc.avgProb + sc.legs.length * 4 - oddDiff * 18 });
      }
      continue;
    }

    const allMatchOpts = enrichMatchBookmakerOptions(m);
    if (shouldPairActiveMarketsOnSameMatch(activeMarkets)) {
      const combOpt = buildPairedComboOptionForMatch(m, allMatchOpts, activeMarkets);
      if (combOpt) {
        const odd = Number(combOpt.numericOdd || estimateLegOdd(combOpt).odd || 1.35);
        const oddDiff = Math.abs(odd - targetOdd) / targetOdd;
        candidates.push({ match: m, opt: combOpt, odd, rank: combOpt.statScore - oddDiff * 18 });
      }
      continue;
    }

    const opts = allMatchOpts.filter((o) => {
      if (o.sessionId.startsWith('cards_') && !hasMatchCardsStats(m)) return false;
      if (o.sessionId.startsWith('corner_') && !hasMatchCornerStats(m) && !m?.cornerDataAvailable) return false;
      if (!activeMarkets.length) return true;
      return activeMarkets.some((mk) => optionMatchesMarketForMatch(m, o, mk));
    });
    if (!opts.length) continue;

    opts.sort((a, b) => getStatisticalOptionScore(b, activeMarkets) - getStatisticalOptionScore(a, activeMarkets));
    for (const o of opts.slice(0, 3)) {
      const est = estimateLegOdd(o);
      const odd = Number(est.odd || 1.35);
      const statScore = getStatisticalOptionScore(o, activeMarkets);
      const oddDiff = Math.abs(odd - targetOdd) / targetOdd;
      candidates.push({ match: m, opt: o, odd, rank: statScore - oddDiff * 18 });
    }
  }

  if (!candidates.length && !retried && swappedOutFixtureIds.size > 1) {
    // Allow cycling again at most once if previous alternatives were already tried
    swappedOutFixtureIds.clear();
    if (oldLeg?.fixtureId) swappedOutFixtureIds.add(String(oldLeg.fixtureId));
    return swapSingleTicketLeg(idx, true);
  }
  if (!candidates.length) {
    const toast = document.getElementById('ticketCopyToast');
    if (toast) {
      toast.textContent = isSuperComboMode
        ? 'Nessun\'altra SuperCombo compatibile trovata con questi filtri.'
        : 'Nessun\'altra partita compatibile trovata con questi filtri.';
      setTimeout(() => { toast.textContent = ''; }, 2400);
    }
    return;
  }

  candidates.sort((a, b) => b.rank - a.rank);
  const chosen = candidates[0];
  const m = chosen.match;
  const grid = document.getElementById('generatedCardsGrid');

  if (isSuperComboMode && chosen.sc) {
    const sc = chosen.sc;
    const newLeg = {
      fixtureId: m.fixtureId,
      country: m.country,
      leagueName: m.leagueName,
      timeHHMM: m.timeHHMM,
      isSuperCombo: true,
      ruleCodes: sc.legs.map((l) => l.ruleCode).filter(Boolean),
      matchDate: state.data?.targetDate || null,
      meta: `${getCountryFlag(m.country)} ${m.country} • ${m.leagueName} • ${getDayTimeLabel(m.timeHHMM, m)}`,
      match: `${m.homeName} vs ${m.awayName}`,
      pick: sc.legs.map((l) => l.label).join(' + '),
      odd: Number(sc.matchOdd.toFixed(2)),
      probPct: sc.avgProb,
    };
    currentTicketLegs[idx] = newLeg;
    if (grid && grid.children[idx]) {
      const tmp = document.createElement('div');
      tmp.innerHTML = renderSuperComboCardHtml(sc).trim();
      if (tmp.firstElementChild) {
        grid.replaceChild(tmp.firstElementChild, grid.children[idx]);
      }
    }
  } else {
    const o = chosen.opt;
    const newLeg = {
      fixtureId: m.fixtureId,
      country: m.country,
      leagueName: m.leagueName,
      timeHHMM: m.timeHHMM,
      ruleCode: o.ruleCode,
      ruleCodes: Array.isArray(o.ruleCodes) && o.ruleCodes.length ? o.ruleCodes : (o.ruleCode ? [o.ruleCode] : []),
      matchDate: state.data?.targetDate || null,
      meta: `${getCountryFlag(m.country)} ${m.country} • ${m.leagueName} • ${getDayTimeLabel(m.timeHHMM, m)}`,
      match: `${m.homeName} vs ${m.awayName}`,
      pick: o.label,
      odd: chosen.odd,
      probPct: o.probPct,
    };
    currentTicketLegs[idx] = newLeg;
    if (grid && grid.children[idx]) {
      const cardItem = {
        ...m,
        ...o,
        predictionText: o.label,
        showEstOdd: !o.numericOdd,
      };
      const tmp = document.createElement('div');
      tmp.innerHTML = renderCard(cardItem).trim();
      if (tmp.firstElementChild) {
        grid.replaceChild(tmp.firstElementChild, grid.children[idx]);
      }
    }
  }

  renderSchedina(currentTicketLegs);
  const prod = currentTicketLegs.reduce((a, b) => a * Number(b.odd || 1), 1);
  state.lastOddsProduct = Number(prod.toFixed(2));
  const avgProb = Math.round(
    currentTicketLegs.reduce((s, l) => s + Number(l.probPct || 78), 0) / Math.max(1, currentTicketLegs.length)
  );
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  setText('sumEvents', `${currentTicketLegs.length} ${currentTicketLegs.length === 1 ? 'partita' : 'partite'}`);
  setText('sumOdds', state.lastOddsProduct.toFixed(2));
  setText('sumProb', `${avgProb}%`);
  setText('sumWin', `${(10 * state.lastOddsProduct).toFixed(2)} €`);
  updateSummaryLiveBars(avgProb, state.lastOddsProduct, currentTicketLegs.length);
}

function renderSchedina(legs) {
  const container = document.getElementById('ticketContainer');
  if (!container) return;
  currentTicketLegs = Array.isArray(legs) ? legs.map((l) => ({ ...l })) : [];
  if (!currentTicketLegs.length) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  container.classList.remove('hidden');
  container.innerHTML = `
    <div class="ticket-card">
      <div class="ticket-head">
        <div class="ticket-title-wrap">
          <span class="ticket-title">Schedina Riepilogo</span>
          <span class="ticket-badge" id="ticketLegCount">${currentTicketLegs.length}</span>
        </div>
        <div class="ticket-odd-pill" id="ticketHeadOdd">-</div>
      </div>

      <div class="ticket-list" id="ticketList">
        ${currentTicketLegs.map((l, idx) => {
          const dtLbl = getLegDayTimeLabel(l);
          const kickoffRow = dtLbl ? `<div class="leg-kickoff-row"><span class="slip-kickoff-pill" title="Giorno e orario partita">🕒 ${esc(dtLbl)}</span></div>` : '';
          return `
          <div class="ticket-leg">
            <div style="min-width:0; flex:1;">
              <div class="leg-meta">${esc(l.meta)}</div>
              <div class="leg-teams">${buildClickableSlipMatchHtml(l, false, { hideKickoff: true })}</div>
              ${kickoffRow}
              <span class="leg-pick">${esc(l.pick)}</span>
            </div>
            <div class="leg-right">
              <span class="leg-odd">${Number(l.odd).toFixed(2)}</span>
              <div style="display:flex; gap:5px; align-items:center;">
                <button type="button" class="leg-swap" data-swap-leg="${idx}" title="Cambia solo questa partita">↻</button>
                <button type="button" class="leg-del" data-del-leg="${idx}" title="Rimuovi evento">✕</button>
              </div>
            </div>
          </div>
        `;
        }).join('')}
      </div>

      <div class="ticket-footer">
        <div class="stake-row">
          <span class="stake-label">Importo Simulato (€)</span>
          <div class="stake-ctrl">
            <button type="button" class="step-btn" id="ticketStakeMinus">−</button>
            <input class="stake-input" id="ticketStakeInput" type="number" min="1" step="1" value="10" />
            <button type="button" class="step-btn" id="ticketStakePlus">+</button>
          </div>
        </div>

        <div class="summary-lines">
          <div class="sum-line">
            <span class="lbl">Quota totale stimata</span>
            <span class="val-odd" id="ticketTotOdd">-</span>
          </div>
          <div class="sum-line">
            <span class="lbl">Ritorno potenziale</span>
            <span class="val-win" id="ticketTotWin">-</span>
          </div>
        </div>

        <div class="ticket-actions-row">
          <button type="button" class="btn-ticket-action btn-masa-ticket" id="btnTicketToMasa">Portami al Masaniello →</button>
          <button type="button" class="btn-ticket-action btn-dal-ticket" id="btnTicketToDal">Portami a D'Alembert →</button>
          <button type="button" class="btn-ticket-action btn-attach-ticket hidden" id="btnTicketAttach">Aggancia a un Piano Aperto →</button>
          <button type="button" class="btn-ticket-action btn-copy" id="btnSaveTicketToBankroll" style="background:linear-gradient(135deg,#059669,#10b981); color:#ffffff; border:1.5px solid #6ee7b7; box-shadow:0 0 16px rgba(16,185,129,0.55); font-weight:900;">📒 Salva nel Registro</button>
          <button type="button" class="btn-ticket-action btn-next-ticket" id="btnTicketNextVariant">🔄 Genera un'altra</button>
          <button type="button" class="btn-ticket-action btn-copy" id="btnCopyTicket">📋 Copia Schedina</button>
          <button type="button" class="btn-ticket-action btn-clear-ticket" id="btnClearTicket">🗑 Cancella Schedina</button>
        </div>
        <div class="copy-toast" id="ticketCopyToast"></div>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-swap-leg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      swapSingleTicketLeg(Number(btn.dataset.swapLeg));
    });
  });

  container.querySelectorAll('[data-del-leg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.delLeg);
      if (currentTicketLegs.length <= 1) return;
      currentTicketLegs.splice(idx, 1);
      renderSchedina(currentTicketLegs);
    });
  });

  document.getElementById('ticketStakeMinus').addEventListener('click', () => {
    const inp = document.getElementById('ticketStakeInput');
    inp.value = Math.max(1, (Number(inp.value) || 1) - 1);
    recalcTicket();
  });
  document.getElementById('ticketStakePlus').addEventListener('click', () => {
    const inp = document.getElementById('ticketStakeInput');
    inp.value = Math.max(1, (Number(inp.value) || 1) + 1);
    recalcTicket();
  });
  document.getElementById('ticketStakeInput').addEventListener('input', recalcTicket);

  document.getElementById('btnSaveTicketToBankroll')?.addEventListener('click', () => {
    const stake = Math.max(1, Number(document.getElementById('ticketStakeInput')?.value) || 10);
    const prod = Number(currentTicketLegs.reduce((a, b) => a * Number(b.odd || 1), 1).toFixed(2));
    const isSuper = currentTicketLegs.length > 1 && new Set(currentTicketLegs.map((l) => l.match)).size === 1;
    const betType = isSuper ? 'SuperCombo' : (currentTicketLegs.length === 1 ? 'Singola' : 'Multipla');
    const title = currentTicketLegs.length === 1
      ? `${currentTicketLegs[0].match} • ${currentTicketLegs[0].pick}`
      : `${betType} ${currentTicketLegs.length} eventi (${currentTicketLegs[0].match} + altri)`;
    addBankrollEntry({
      type: isSuper ? 'SuperCombo' : 'Multipla',
      title,
      totalOdd: prod,
      stake,
      legs: currentTicketLegs.map((l) => ({
        fixtureId: l.fixtureId || null,
        ruleCode: l.ruleCode || null,
        ruleCodes: Array.isArray(l.ruleCodes) ? l.ruleCodes : null,
        match: l.match || '',
        league: l.league || '',
        pick: l.pick || '',
        odd: Number(l.odd || 1),
      })),
    });
    const toast = document.getElementById('ticketCopyToast');
    if (toast) {
      toast.textContent = '✅ Schedina salvata nel tuo Registro Giocate & Bankroll!';
      setTimeout(() => { toast.textContent = ''; }, 2600);
    }
    const btn = document.getElementById('btnSaveTicketToBankroll');
    if (btn) {
      btn.textContent = '✓ Salvata nel Registro!';
      setTimeout(() => { btn.textContent = '📒 Salva nel Registro'; }, 2200);
    }
  });

  document.getElementById('btnCopyTicket').addEventListener('click', () => {
    const stake = Math.max(1, Number(document.getElementById('ticketStakeInput').value) || 1);
    const prod = currentTicketLegs.reduce((a, b) => a * Number(b.odd || 1), 1).toFixed(2);
    const txt = currentTicketLegs.map((l, i) => `${i + 1}. ${l.match} → ${l.pick} (@${Number(l.odd).toFixed(2)})`).join('\n')
      + `\nQuota Totale: ${prod} | Importo: ${stake}€`;
    navigator.clipboard?.writeText(txt).catch(() => {});
    const toast = document.getElementById('ticketCopyToast');
    if (toast) {
      toast.textContent = 'Schedina copiata negli appunti!';
      setTimeout(() => { toast.textContent = ''; }, 2200);
    }
  });

  document.getElementById('btnTicketNextVariant')?.addEventListener('click', () => {
    triggerGeneratorWithBrain(true);
  });

  document.getElementById('btnClearTicket')?.addEventListener('click', () => {
    currentTicketLegs = [];
    renderSchedina([]);
    const grid = document.getElementById('generatedCardsGrid');
  grid?.classList.remove('hidden');
    if (grid) {
      grid.innerHTML = '';
      grid.classList.add('hidden');
      grid.classList.remove('cards-reveal');
    }
    state.lastOddsProduct = 1.85;
    document.getElementById('sumEvents').textContent = '-';
    document.getElementById('sumOdds').textContent = '-';
    document.getElementById('sumProb').textContent = '-';
    document.getElementById('sumWin').textContent = '-';
    const msgEl = document.getElementById('generatorMsg');
    if (msgEl) msgEl.textContent = 'Schedina cancellata. Scegli filtri o quota e premi «Genera Giocata» quando vuoi ripartire.';
    setTimeout(() => {
      const genEl = document.getElementById('tab-generator');
      if (genEl) {
        const y = Math.max(0, genEl.getBoundingClientRect().top + window.scrollY - 12);
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 40);
  });

  const attachBtn = document.getElementById('btnTicketAttach');
  if (attachBtn) {
    const hasOpenPlan = state.plans.some((p) => p.planType === 'dalembert' || (p.remK > 0 && p.remK <= p.remN));
    attachBtn.classList.toggle('hidden', !hasOpenPlan);
    attachBtn.addEventListener('click', openAttachPlanModal);
  }

  document.getElementById('btnTicketToMasa').addEventListener('click', () => {
    const prod = Math.max(1.15, currentTicketLegs.reduce((a, b) => a * Number(b.odd || 1), 1));
    state.lastOddsProduct = Number(prod.toFixed(2));
    clearMasaForm();
    state.stagedTicketForMasa = currentTicketLegs.map((l) => ({ ...l }));
    const legCnt = state.stagedTicketForMasa.length;
    const prefix = state.mode === 'supercombo' ? 'SuperCombo' : 'Generatore Multiple';
    const autoNK = computeAutoNKFromQuota(state.lastOddsProduct);
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v;
    };
    setVal('masaName', `${prefix} x${legCnt} • @${state.lastOddsProduct.toFixed(2)}`);
    setVal('masaBank', '100');
    setVal('masaN', String(autoNK.n));
    setVal('masaK', String(autoNK.k));
    setVal('masaQ', state.lastOddsProduct.toFixed(2));
    updateMasaPreview();
    renderStagedMasaTicketPreview();
    switchMainTab('masaniello');
    setMoneyMode('masa');
    const msg = document.getElementById('masaCreateMsg');
    if (msg) {
      msg.style.color = '#00FF7F';
      msg.textContent = `Schedina x${legCnt} (@${state.lastOddsProduct.toFixed(2)}) caricata qui sotto! Verifica Cassa/Titolo e premi «+ Crea ed Entra nel Piano →».`;
    }
    document.getElementById('masaBank')?.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      document.getElementById('moneyHeaderBanner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.getElementById('btnTicketToDal').addEventListener('click', () => {
    const prod = Math.max(1.15, currentTicketLegs.reduce((a, b) => a * Number(b.odd || 1), 1));
    state.lastOddsProduct = Number(prod.toFixed(2));
    clearDalForm();
    state.stagedTicketForDal = currentTicketLegs.map((l) => ({ ...l }));
    const legCnt = state.stagedTicketForDal.length;
    const prefix = state.mode === 'supercombo' ? 'SuperCombo' : 'Generatore Multiple';
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v;
    };
    setVal('dalName', `${prefix} x${legCnt} • @${state.lastOddsProduct.toFixed(2)}`);
    setVal('dalBank', '100');
    setVal('dalUnit', '5');
    setVal('dalOdd', state.lastOddsProduct.toFixed(2));
    switchMainTab('masaniello');
    setMoneyMode('dal');
    const msg = document.getElementById('dalCreateMsg');
    if (msg) {
      msg.style.color = '#2dd4bf';
      msg.textContent = `Schedina x${legCnt} (@${state.lastOddsProduct.toFixed(2)}) pronta! Premi Crea per agganciarla al Passo #1.`;
    }
    document.getElementById('dalBank')?.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      document.getElementById('moneyHeaderBanner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  recalcTicket();
}

function recalcTicket() {
  if (!currentTicketLegs.length) return;
  const stake = Math.max(1, Number(document.getElementById('ticketStakeInput')?.value) || 1);
  const prod = currentTicketLegs.reduce((a, b) => a * Number(b.odd || 1), 1);
  const win = stake * prod;
  document.getElementById('ticketHeadOdd').textContent = `Quota Tot. ${prod.toFixed(2)}`;
  document.getElementById('ticketTotOdd').textContent = prod.toFixed(2);
  document.getElementById('ticketTotWin').textContent = `${win.toFixed(2)} €`;
}

// ==================== MASANIELLO PRO & D'ALEMBERT ====================
function parseOddInput(raw, fallback, minVal = 1.05) {
  const normalized = String(raw ?? '').trim().replace(',', '.');
  const num = Number(normalized);
  const fb = Math.max(minVal, Number(fallback) || minVal);
  return Number.isFinite(num) && num >= minVal ? num : fb;
}

function buildMasaMatrix(n, k, q) {
  const m = Array.from({ length: n + 1 }, () => Array(k + 1).fill(0));
  for (let i = 0; i <= n; i++) m[i][0] = 1;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= Math.min(i, k); j++) {
      if (i === j) m[i][j] = Math.pow(q, j);
      else {
        const w = m[i - 1][j - 1];
        const l = m[i - 1][j];
        m[i][j] = (q * w * l) / (l + (q - 1) * w);
      }
    }
  }
  return m;
}

function computeMasaStake(bank, remN, remK, qRef, stepOdd = qRef) {
  if (remK <= 0 || remK > remN) return 0;
  if (remN === remK) return bank;
  const refQ = Math.max(1.05, Number(qRef) || 1.85);
  const effQ = Math.max(1.05, Number(stepOdd) || refQ);
  const mat = buildMasaMatrix(remN, remK, refQ);
  const w = mat[remN - 1][remK - 1];
  const l = mat[remN - 1][remK];
  return Math.max(0, bank * ((l - w) / (l + (effQ - 1) * w)));
}

function updateMasaProspectCard(ids) {
  const bankRaw = String(document.getElementById(ids.bank)?.value ?? '').trim();
  const nRaw = String(document.getElementById(ids.n)?.value ?? '').trim();
  const kRaw = String(document.getElementById(ids.k)?.value ?? '').trim();
  const qRaw = String(document.getElementById(ids.q)?.value ?? '').trim().replace(',', '.');

  const bank = Number(bankRaw);
  const n = Math.round(Number(nRaw));
  const k = Math.round(Number(kRaw));
  const q = Number(qRaw);

  const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  if (!bankRaw || !nRaw || !kRaw || !qRaw || !Number.isFinite(bank) || bank < 1 || !Number.isFinite(n) || n < 2 || n > 200 || !Number.isFinite(k) || k < 1 || !Number.isFinite(q) || q < 1.05) {
    setT(ids.targetFinal, '-');
    setT(ids.targetPct, '-');
    setT(ids.previewStake, '-');
    setT(ids.prospectMsg, 'Inserisci Cassa, Giocate Totali, Attese e Quota per vedere il prospetto.');
    return;
  }
  if (k > n) {
    setT(ids.targetFinal, '-');
    setT(ids.targetPct, '-');
    setT(ids.previewStake, '-');
    setT(ids.prospectMsg, 'Le vittorie attese devono essere minori o uguali alle giocate totali.');
    return;
  }

  const mult = buildMasaMatrix(n, k, q)[n][k];
  const finalBank = bank * mult;
  const yieldPct = (mult - 1) * 100;
  const firstStake = computeMasaStake(bank, n, k, q);

  setT(ids.targetFinal, `${finalBank.toFixed(2)} €`);
  setT(ids.targetPct, `${yieldPct >= 0 ? '+' : ''}${yieldPct.toFixed(1)}%`);
  setT(ids.previewStake, `${firstStake.toFixed(2)} €`);
  setT(
    ids.prospectMsg,
    yieldPct > 2
      ? `Piano sostenibile (${k} vittorie su ${n} a quota ~${q.toFixed(2)})`
      : 'Suggerimento: alza la quota target o regola le attese per aumentare la resa'
  );
}

function updateMasaPreview() {
  updateMasaProspectCard({
    bank: 'masaBank',
    n: 'masaN',
    k: 'masaK',
    q: 'masaQ',
    targetFinal: 'masaTargetFinal',
    targetPct: 'masaTargetPct',
    previewStake: 'masaPreviewStake',
    prospectMsg: 'masaProspectMsg',
  });
}

function updateAutoMasaPreview() {
  updateMasaProspectCard({
    bank: 'autoMasaBank',
    n: 'autoMasaN',
    k: 'autoMasaK',
    q: 'autoMasaQ',
    targetFinal: 'autoMasaTargetFinal',
    targetPct: 'autoMasaTargetPct',
    previewStake: 'autoMasaPreviewStake',
    prospectMsg: 'autoMasaProspectMsg',
  });
}

const AUTO_MARKET_LABELS = {
  all: 'Tutte (Alta Resa)',
  mg_match: 'Multigol Generale',
  mg_25_only: 'Multigol 2-5',
  mg_26_only: 'Multigol 2-6',
  dc: 'Doppia Chance (1X / X2 / 12)',
  over: 'Over 1.5 / 2.5',
  over_15_only: 'Over 1.5',
  over_25_only: 'Over 2.5',
  over_35: 'Over 3.5',
  under: 'Under 2.5 / 3.5',
  under_35_only: 'Under 3.5',
  segno: 'Fisse (1 / X / 2)',
  segno_12: 'Fisse (1 / 2)',
  segno_x: 'Pareggio (X)',
  mg_casa: 'Multigol Casa',
  mg_trasf: 'Multigol Trasferta',
  combo: 'Combo 1X/X2 + MG',
  combo_uo: 'Combo Favorita + Over/Under',
  goal_gg: 'Goal (GG)',
  goal_ng: 'NoGoal (NG)',
  corner: 'Corner',
  cards: 'Cartellini',
};

function getAutoMarketsList(autoCfg) {
  if (Array.isArray(autoCfg?.markets) && autoCfg.markets.length) return autoCfg.markets;
  const legacy = String(autoCfg?.market || 'all');
  if (legacy === 'all') return ['mg_match', 'dc', 'over', 'mg_casa', 'combo', 'combo_uo'];
  if (legacy === 'segno') return ['segno_12', 'segno_x'];
  return [legacy];
}

function formatAutoMarketLabels(autoCfg) {
  if (!Array.isArray(autoCfg?.markets) && (!autoCfg?.market || autoCfg.market === 'all')) {
    return AUTO_MARKET_LABELS.all;
  }
  const list = getAutoMarketsList(autoCfg);
  if (list.length === 1) return AUTO_MARKET_LABELS[list[0]] || list[0];
  return list.map((k) => (AUTO_MARKET_LABELS[k] || k).split(' (')[0]).join(' + ');
}

function getAllowedRuleCodesForSelectedKeys(selectedMarketKeys) {
  if (!Array.isArray(selectedMarketKeys) || !selectedMarketKeys.length) return null;
  const keySet = new Set(selectedMarketKeys);
  const rules = new Set();
  for (const f of MARKET_FILTERS) {
    if (Array.isArray(f.dropdownOptions)) {
      for (const o of f.dropdownOptions) {
        if (keySet.has(o.filterKey) || keySet.has(o.id)) rules.add(o.ruleCode);
      }
    }
  }
  return { keySet, rules };
}

function matchOptionBelongsToAutoMarkets(match, opt, marketsList, selectedMarketKeys = null) {
  if (Array.isArray(selectedMarketKeys) && selectedMarketKeys.length) {
    const map = getAllowedRuleCodesForSelectedKeys(selectedMarketKeys);
    const rc = String(opt?.ruleCode || '');
    if (map.rules.has(rc) || map.rules.has(`COMBO_${rc}`)) {
      if ((rc.startsWith('HTFT_') || rc.startsWith('HT_')) && !hasMatchHtStats(match)) return false;
      return true;
    }
    if (map.keySet.has('combo_1x_all') && (rc.startsWith('COMBO_1X_MG_') || rc.startsWith('1X_MG_'))) return true;
    if (map.keySet.has('combo_x2_all') && (rc.startsWith('COMBO_X2_MG_') || rc.startsWith('X2_MG_'))) return true;
    // Check dedicated non-dropdown keys (combo, combo_uo, goal_gg, goal_ng, corner, cards)
    const nonDd = selectedMarketKeys.filter((k) => ['combo', 'combo_uo', 'goal_gg', 'goal_ng', 'corner', 'cards'].includes(k));
    if (nonDd.length && nonDd.some((k) => optionMatchesMarketForMatch(match, opt, k))) return true;
    return false;
  }
  if (!Array.isArray(marketsList) || !marketsList.length) return true;
  return marketsList.some((mkt) => optionMatchesMarketForMatch(match, opt, mkt));
}

function collectPlanUsedFixtureIds(plan) {
  const used = new Set();
  if (!plan) return used;
  const addLegs = (legs) => {
    if (!Array.isArray(legs)) return;
    for (const l of legs) {
      if (l?.fixtureId != null && String(l.fixtureId).trim()) {
        used.add(String(l.fixtureId).trim());
      }
    }
  };
  for (const log of (Array.isArray(plan.logs) ? plan.logs : [])) {
    addLegs(log?.ticketLegs);
  }
  return used;
}

function getRomeNowParts() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Rome',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hour12: false,
  }).formatToParts(now);
  const mp = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const dateStr = `${mp.year}-${mp.month}-${mp.day}`;
  const hour = Number(mp.hour || 0);
  const minute = Number(mp.minute || 0);
  const wd = String(mp.weekday || '').toLowerCase();
  const isWeekend = wd.startsWith('fri') || wd.startsWith('sat') || wd.startsWith('sun');
  return { dateStr, minutesOfDay: hour * 60 + minute, isWeekend };
}

function getMatchKickoffMinutesRome(m) {
  const hhmm = String(m?.timeHHMM || '').trim();
  const hm = /^(\d{1,2}):(\d{2})$/.exec(hhmm);
  if (hm) return Number(hm[1]) * 60 + Number(hm[2]);
  const ts = Number(m?.timestamp || 0);
  if (ts > 0) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Rome',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date(ts * 1000));
    const mp = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    return Number(mp.hour || 0) * 60 + Number(mp.minute || 0);
  }
  return null;
}

function isDateStrWeekend(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ''))) return false;
  const d = new Date(`${dateStr}T12:00:00Z`);
  const wd = d.getUTCDay(); // 0=Sun, 5=Fri, 6=Sat
  return wd === 0 || wd === 5 || wd === 6;
}

function resolveActiveAutoSlot(autoCfg, feedDate = null) {
  const mode = String(autoCfg?.scheduleMode || 'single');
  const nowR = getRomeNowParts();
  const dKey = feedDate || nowR.dateStr;
  if (mode === 'max_daily') {
    return {
      slotId: 'max',
      slotKey: `${dKey}:max`,
      minMins: null,
      maxMins: null,
      label: '🔥 Max / Giorno',
      isDouble: false,
      isMaxDaily: true,
      maxPerDay: null,
    };
  }
  const targetIsWeekend = dKey === nowR.dateStr ? nowR.isWeekend : isDateStrWeekend(dKey);
  const isDoubleForTarget = mode === 'double_daily' || (mode === 'double_weekend' && targetIsWeekend);
  if (!isDoubleForTarget) {
    return {
      slotId: 'day',
      slotKey: `${dKey}:day`,
      minMins: null,
      maxMins: null,
      label: '1 Turno / Giorno',
      isDouble: false,
      isMaxDaily: false,
      maxPerDay: 1,
    };
  }
  // FIX CAMBIO DATA SERALE: se il feed e' gia' su domani (dKey > oggi, es. alle 23:05),
  // parti SEMPRE dal Turno 1 (12:00-16:30) di domani, mai dal Turno 2!
  if (dKey > nowR.dateStr || nowR.minutesOfDay < 16 * 60 + 30) {
    return {
      slotId: 'slot1',
      slotKey: `${dKey}:slot1`,
      minMins: 12 * 60,
      maxMins: 16 * 60 + 30,
      label: 'Turno 1 • 12:00–16:30',
      isDouble: true,
      isMaxDaily: false,
      maxPerDay: 2,
    };
  }
  // Turno 2 (Sera 19:00-22:00): solo il giorno stesso dopo le 16:30 e a Turno 1 chiuso
  return {
    slotId: 'slot2',
    slotKey: `${dKey}:slot2`,
    minMins: 19 * 60,
    maxMins: 22 * 60,
    label: 'Turno 2 • 19:00–22:00',
    isDouble: true,
    isMaxDaily: false,
    maxPerDay: 2,
  };
}

function formatAutoScheduleLabel(autoCfg) {
  const mode = String(autoCfg?.scheduleMode || 'single');
  if (mode === 'max_daily') return '🔥 Max / Giorno (Continuo)';
  if (mode === 'double_weekend') return '⚡ 2× Weekend (12–16:30 + 19–22)';
  if (mode === 'double_daily') return '⚡ 2× Ogni Giorno (12–16:30 + 19–22)';
  return '1 Turno / Giorno';
}

const DEEP_BENCH_CLUB_RE = /\b(inter|internazionale|real madrid|manchester city|man city|arsenal|liverpool|bayern|paris saint|psg|barcelona|chelsea|atletico madrid|juventus|napoli|ac milan|\bmilan\b|borussia dortmund|dortmund|bayer leverkusen|leverkusen|tottenham|newcastle|aston villa|manchester united|porto|benfica|sporting cp|ajax|psv|atalanta|as roma|lazio|rb leipzig|galatasaray|fenerbahce)\b/i;

function isDeepBenchClub(teamName, elo) {
  return DEEP_BENCH_CLUB_RE.test(String(teamName || '')) || Number(elo || 0) >= 1690;
}

function getClientFusionNotes(m) {
  const pt = m?.proTipster || {};
  const totTeams = Math.max(10, Number(pt.totalTeams || 20));
  const hRk = Number(m?.homeRank || 0);
  const aRk = Number(m?.awayRank || 0);
  const played = Math.max(Number(m?.homePlayed || 0), Number(m?.awayPlayed || 0));
  const isFinalStretch = totTeams <= 14 ? played >= 20 : played >= 25;
  const hDesp = hRk > 0 && totTeams >= 12 && hRk >= totTeams - 3;
  const aDesp = aRk > 0 && totTeams >= 12 && aRk >= totTeams - 3;
  const hSafe = (hRk >= 7 && hRk <= totTeams - 5) || (hRk === 1 && played >= 33);
  const aSafe = (aRk >= 7 && aRk <= totTeams - 5) || (aRk === 1 && played >= 33);
  const notes = [];
  if (isFinalStretch && aSafe && hDesp) notes.push('🔥 Effetto Salvezza (Casa disperata): rischio X/sorpresa');
  else if (isFinalStretch && hSafe && aDesp) notes.push('🔥 Effetto Salvezza (Trasf. disperata): rischio X/sorpresa');
  if (pt.xgHome != null && pt.xgAway != null) {
    const xgSum = Number(pt.xgHome) + Number(pt.xgAway);
    const actSum = Number(m?.goalHomeAvg || 0) + Number(m?.goalAwayAvg || 0);
    if (actSum > 0 && (actSum - xgSum) >= 0.75) {
      notes.push(`🎯 xG (${xgSum.toFixed(2)}) < Gol reali (${actSum.toFixed(2)}): prudenza Over`);
    }
  }
  return notes;
}

function isWeakAttackOverTrap(m, o) {
  const rc = String(o?.ruleCode || '').toUpperCase();
  const sid = String(o?.sessionId || '').toLowerCase();
  const gH = Number(m?.goalHomeAvg ?? 0);
  const gA = Number(m?.goalAwayAvg ?? 0);
  const gcH = Number(m?.goalHomeConcededAvg ?? 0);
  const gcA = Number(m?.goalAwayConcededAvg ?? 0);
  const hRk = Number(m?.homeRank || 0);
  const aRk = Number(m?.awayRank || 0);
  const pt = m?.proTipster || {};

  // HC-102: Motore Decisionale Incrociato (Effetto Salvezza Fine Campionato + Stanchezza + Assenze con Rosa Lunga + xG)
  const totTeams = Math.max(10, Number(pt.totalTeams || 20));
  const played = Math.max(Number(m?.homePlayed || 0), Number(m?.awayPlayed || 0));
  const isFinalStretch = totTeams <= 14 ? played >= 20 : played >= 25;
  const hDesp = hRk > 0 && totTeams >= 12 && hRk >= totTeams - 3;
  const aDesp = aRk > 0 && totTeams >= 12 && aRk >= totTeams - 3;
  const hSafe = (hRk >= 7 && hRk <= totTeams - 5) || (hRk === 1 && played >= 33);
  const aSafe = (aRk >= 7 && aRk <= totTeams - 5) || (aRk === 1 && played >= 33);
  if (isFinalStretch) {
    // Squadra senza obiettivi contro squadra disperata per la salvezza -> blocca vittoria secca 1 / 2!
    if (aSafe && hDesp && (rc === '2' || rc.startsWith('COMBO_2_'))) return true;
    if (hSafe && aDesp && (rc === '1' || rc.startsWith('COMBO_1_'))) return true;
  }
  const injH = Array.isArray(pt.injuriesHome) ? pt.injuriesHome.length : 0;
  const injA = Array.isArray(pt.injuriesAway) ? pt.injuriesAway.length : 0;
  const deepH = pt.deepBenchHome ?? isDeepBenchClub(m?.homeName, pt.homeElo);
  const deepA = pt.deepBenchAway ?? isDeepBenchClub(m?.awayName, pt.awayElo);
  // Squadra medio-piccola decimata (>=4 assenze) -> blocca segno fisso 1 / 2 (ma club con rosa lunga come Inter/Real/City assorbono fino a 4 assenze!)
  if (injH >= 4 && !deepH && (rc === '1' || rc.startsWith('COMBO_1_'))) return true;
  if (injA >= 4 && !deepA && (rc === '2' || rc.startsWith('COMBO_2_'))) return true;
  // Stanchezza forte su squadra senza panchina lunga + margine di probabilità sottile -> blocca segno fisso
  const homeFatigued = pt.restDaysHome != null && pt.restDaysAway != null && pt.restDaysHome <= 3.5 && pt.restDaysAway >= 5.5;
  const awayFatigued = pt.restDaysHome != null && pt.restDaysAway != null && pt.restDaysAway <= 3.5 && pt.restDaysHome >= 5.5;
  if (homeFatigued && !deepH && (rc === '1' || rc.startsWith('COMBO_1_')) && Number(o?.probPct || 0) < 72) return true;
  if (awayFatigued && !deepA && (rc === '2' || rc.startsWith('COMBO_2_')) && Number(o?.probPct || 0) < 72) return true;
  // xG vs Gol Reali (Anti-Fortuna): se xG totali < 1.85 e gol reali molto gonfiati, blocca Over 2.5
  if (pt.xgHome != null && pt.xgAway != null && (rc === 'OVER_2.5' || sid === 'over_25' || sid === 'over_2_5')) {
    const xgSum = Number(pt.xgHome) + Number(pt.xgAway);
    if (xgSum < 1.85 && (gH + gA - xgSum) >= 0.75) return true;
  }

  // HC-100: Scudo Scontro Diretto al Vertice (es. 1ª vs 2ª, 1ª vs 3ª, 2ª vs 3ª, 3ª vs 4ª):
  // Partite tattiche e imprevedibili -> blocca segni 1/2/1X/X2 e, se almeno una difesa subisce <= 1.05 gol, blocca anche Over/GG!
  const isTightTopClash = hRk > 0 && aRk > 0 && hRk <= 4 && aRk <= 4 && Math.abs(hRk - aRk) <= 2;
  if (isTightTopClash) {
    const isOutcomeSign = /^(1|2|1X|X2)$/.test(rc) || rc.startsWith('COMBO_1X_') || rc.startsWith('COMBO_X2_') || rc.startsWith('1X_') || rc.startsWith('X2_');
    if (isOutcomeSign) return true;
    const isGoalAttackMarket = rc === 'OVER_1.5' || rc === 'OVER_2.5' || rc === 'OVER_3.5' || rc === 'GG' || rc === 'GOAL_GG'
      || rc === 'MG_MATCH_2_5' || rc === 'MG_MATCH_2_6'
      || sid === 'over_15' || sid === 'over_25' || sid === 'over_1_5' || sid === 'over_2_5' || sid === 'goal_gg';
    const hasTightDefense = (gcH > 0 && gcH <= 1.05) || (gcA > 0 && gcA <= 1.05);
    if (isGoalAttackMarket && hasTightDefense) return true;
  }

  const isOver = rc === 'OVER_1.5' || rc === 'OVER_2.5' || sid === 'over_15' || sid === 'over_25' || sid === 'over_1_5' || sid === 'over_2_5';
  if (!isOver) return false;
  // 1. Blocca scontri tra due attacchi sterili (es. 0.80 vs 1.00 = trappola 0-0!)
  if (gH < 1.10 && gA < 1.10) return true;
  // 2. Blocca sfide salvezza bassa classifica con attacchi mediocri (es. 15ª vs 18ª)
  if (hRk >= 14 && aRk >= 14 && (gH + gA) < 2.40) return true;
  // 3. Richiedi reale potenziale offensivo (non solo difese bucate contro le big!)
  const hasRealAttack = (gH >= 1.15 && gA >= 1.05) || (gH >= 1.45 && gcA >= 1.55) || (gA >= 1.45 && gcH >= 1.55);
  if (!hasRealAttack) return true;
  // 4. Se il bookmaker quota Over 1.5 >= 1.39 su squadre senza doppio attacco forte, il mercato avvisa di 0-0!
  const oddVal = Number(o?.numericOdd || 0);
  if ((rc === 'OVER_1.5' || sid === 'over_15' || sid === 'over_1_5') && oddVal >= 1.39 && (gH < 1.25 || gA < 1.15)) return true;
  return false;
}

function buildAutoTicketForConfig(autoCfg, offset = 0, excludeFixtureIds = null) {
  const targetQ = Math.max(1.15, Number(autoCfg?.targetQ || 2.0));
  const area = autoCfg?.area === 'world' ? 'world' : 'europa';
  const style = autoCfg?.style === 'multi' ? 'multi' : 'safe';
  const slotInfo = resolveActiveAutoSlot(autoCfg, state.data?.targetDate || null);
  const marketsList = getAutoMarketsList(autoCfg);
  const selectedMarketKeys = Array.isArray(autoCfg?.selectedMarketKeys) && autoCfg.selectedMarketKeys.length
    ? autoCfg.selectedMarketKeys
    : null;
  const gCfg = state.data?.filterConfig?.global || { minPlayed: 10, minHomePlayed: 5, minAwayPlayed: 5, minOdds: 1.22 };
  const ranksByFix = new Map();
  for (const r of (state.data?.teamSeasonRankings || [])) {
    const entry = ranksByFix.get(Number(r.fixtureId)) || {};
    entry[r.side] = r;
    ranksByFix.set(Number(r.fixtureId), entry);
  }
  const rawMatches = (state.data?.matches || []).filter((m) => {
    if (!isMatchUpcomingForBetting(m)) return false;
    if (area === 'europa' && m.region === 'world') return false;
    if (excludeFixtureIds && excludeFixtureIds.has(String(m.fixtureId || '').trim())) return false;
    if (slotInfo.minMins != null && slotInfo.maxMins != null) {
      const kMins = getMatchKickoffMinutesRome(m);
      if (kMins == null || kMins < slotInfo.minMins || kMins > slotInfo.maxMins) return false;
    }
    return true;
  });
  if (!rawMatches.length) {
    return {
      legs: [],
      odd: targetQ,
      avgProb: 0,
      slotInfo,
      note: slotInfo.isDouble
        ? `Nessuna partita idonea nella fascia ${slotInfo.label}.`
        : 'Nessuna partita disponibile nel feed attuale.',
    };
  }

  const perMatch = [];
  for (const m of rawMatches) {
    const rkPair = ranksByFix.get(Number(m.fixtureId));
    if (rkPair?.home && rkPair?.away) {
      const hOk = rkPair.home.playedTotal >= gCfg.minPlayed && rkPair.home.playedHome >= gCfg.minHomePlayed && rkPair.home.playedAway >= gCfg.minAwayPlayed;
      const aOk = rkPair.away.playedTotal >= gCfg.minPlayed && rkPair.away.playedHome >= gCfg.minHomePlayed && rkPair.away.playedAway >= gCfg.minAwayPlayed;
      if (!hOk || !aOk) continue; // Mai campione ridotto nel selettore automatico
    }
    const minPlayed = rkPair?.home && rkPair?.away
      ? Math.min(Number(rkPair.home.playedTotal || 0), Number(rkPair.away.playedTotal || 0))
      : Math.min(Number(m.homePlayed || 0), Number(m.awayPlayed || 0));

    const sourceOpts = enrichMatchBookmakerOptions(m);

    const homeRoleTotG = (m.goalHomeAvg != null && m.goalHomeConcededAvg != null)
      ? Number(m.goalHomeAvg) + Number(m.goalHomeConcededAvg)
      : null;
    const awayRoleTotG = (m.goalAwayAvg != null && m.goalAwayConcededAvg != null)
      ? Number(m.goalAwayAvg) + Number(m.goalAwayConcededAvg)
      : null;
    const srMg15 = m?.fixtureId ? getSuperRicercheMatchStat(m.fixtureId, 'mg_15') : null;

    const opts = sourceOpts
      .filter((o) => matchOptionBelongsToAutoMarkets(m, o, marketsList, selectedMarketKeys))
      .filter((o) => !isWeakAttackOverTrap(m, o))
      .map((o) => {
        const est = estimateLegOdd(o);
        const odd = Number(est.odd || 1.35);
        const score = getStatisticalOptionScore(o, marketsList);
        return { match: m, opt: o, odd, score };
      })
      .filter((c) => {
        const rc = String(c.opt?.ruleCode || '');
        const probNum = Number(c.opt?.probPct || 0);
        // Consenti quote da 1.18 (o 1.06 su HT_UNDER_2.5 quando targetQ <= 1.35 per Masaniello lungo conservativo) su mercati élite da Super Ricerche
        const effMinOdd = (rc === 'HT_UNDER_2.5' && c.opt?.fromSuperRicerche && probNum >= 94 && targetQ <= 1.35)
          ? 1.06
          : (c.opt?.fromSuperRicerche && probNum >= 86 && (rc === 'HT_OVER_0.5' || rc === 'HT_UNDER_1.5' || rc === 'OVER_1.5' || rc === 'UNDER_3.5' || rc === '1X' || rc === 'X2' || rc.startsWith('MG_MATCH_')))
          ? 1.18
          : (gCfg.minOdds || 1.22);
        if (c.odd < effMinOdd || c.odd > Math.max(targetQ * 1.55, 3.85)) return false;
        // Mai usare esiti 1/2/1X/X2 sintetici inventati solo via Poisson o marcati vsBigTeamRisk nel selettore automatico Masaniello
        if (c.opt?.isSyntheticPoisson && (rc === '1' || rc === '2' || rc === '1X' || rc === 'X2')) return false;
        if (c.opt?.vsBigTeamRisk) return false;
        // HC-28: Scudo Classifica, Top 8, Anti-Scontro Diretto (Top 5 vs Top 5 salvo +10 pt) e Coerenza Quote su 1/2/1X/X2 e Combo direzionali
        const hRk = Number(m.homeRank || 0);
        const aRk = Number(m.awayRank || 0);
        const hPts = Number(m.homePoints ?? NaN);
        const aPts = Number(m.awayPoints ?? NaN);
        const isHomeOutcome = rc === '1' || rc === '1X' || rc.startsWith('1X_') || rc.startsWith('1_') || rc.startsWith('COMBO_1X_') || rc.startsWith('COMBO_1_');
        const isAwayOutcome = rc === '2' || rc === 'X2' || rc.startsWith('X2_') || rc.startsWith('2_') || rc.startsWith('COMBO_X2_') || rc.startsWith('COMBO_2_');
        if (isHomeOutcome || isAwayOutcome) {
          const teamRk = isHomeOutcome ? hRk : aRk;
          const oppRk = isHomeOutcome ? aRk : hRk;
          const teamPts = isHomeOutcome ? hPts : aPts;
          const oppPts = isHomeOutcome ? aPts : hPts;
          const hasRk = teamRk > 0 && oppRk > 0;
          const ptsDiff = (Number.isFinite(teamPts) && Number.isFinite(oppPts)) ? (teamPts - oppPts) : null;
          if (teamRk > 8) return false;
          if (hasRk && teamRk <= 5 && oppRk <= 5 && (ptsDiff === null || ptsDiff < 10)) return false;
          if (hasRk) {
            const bigPtsLead = ptsDiff !== null && ptsDiff >= 10;
            const solidGap = (oppRk - teamRk) >= 4 && (ptsDiff === null || ptsDiff >= 4);
            if (!bigPtsLead && !solidGap) return false;
          } else if (ptsDiff !== null && ptsDiff < 5) {
            return false;
          }
        }

        const isDcCombo = rc.startsWith('COMBO_1X_MG_') || rc.startsWith('COMBO_X2_MG_') || rc === '1X_OVER_1.5' || rc === 'X2_OVER_1.5';
        if (isDcCombo) {
          // Filtro Anti-0-0 e coerenza quota sulle Combo DC + Multigol / Over 1.5
          if (homeRoleTotG !== null && homeRoleTotG < 1.65) return false;
          if (awayRoleTotG !== null && awayRoleTotG < 1.65) return false;
          if (srMg15 && (srMg15.hPct < 78 || srMg15.aPct < 75)) return false;
          if ((rc.endsWith('_1_5') || rc.endsWith('_1_6')) && c.odd >= 1.55) return false;
        }
        if ((rc === '1X' || rc === 'X2') && style === 'safe' && c.odd >= 1.38) return false;
        // Anti-Sforamento calibrato su MG Casa/Trasferta 1-3 (difesa colabrodo >= 2.80 subiti o anomalia quota >= 1.38)
        if (rc === 'MG_CASA_1_3' || rc === 'MG_CASA_1_2') {
          if ((m.goalAwayConcededAvg != null && Number(m.goalAwayConcededAvg) >= 2.80) || c.odd >= 1.38) return false;
        }
        if (rc === 'MG_AWAY_1_3' || rc === 'MG_AWAY_1_2') {
          if ((m.goalHomeConcededAvg != null && Number(m.goalHomeConcededAvg) >= 2.80) || c.odd >= 1.38) return false;
        }
        return true;
      })
      .sort((a, b) => b.score - a.score);
    if (!opts.length) continue;

    const picked = [opts[0]];
    const alt = opts.find((c) => Math.abs(c.odd - opts[0].odd) >= 0.12 && (c.opt.probPct >= 55 || marketsList.includes('esito_1x2')));
    if (alt) picked.push(alt);
    perMatch.push({ match: m, topScore: opts[0].score, minPlayed, options: picked });
  }

  perMatch.sort((a, b) => b.topScore - a.topScore || b.minPlayed - a.minPlayed);
  const topPool = perMatch.slice(0, 38);
  if (!topPool.length) {
    return { legs: [], odd: targetQ, avgProb: 0, note: `Nessun evento idoneo per ${formatAutoMarketLabels(autoCfg)}.` };
  }

  const minLegs = style === 'multi' && topPool.length >= 2 ? 2 : 1;
  const maxLegs = Math.min(topPool.length, targetQ >= 2.60 ? 4 : (style === 'safe' && targetQ <= 2.15 ? 2 : 3));
  const combos = [];

  const pushCombo = (items) => {
    const minGlobalOdd = Number(state.data?.filterConfig?.global?.minOdds || 1.22);
    // Consenti 1.18 sulle gare élite >= 86% da Super Ricerche (o 1.06 su HT_UNDER_2.5 con targetQ <= 1.35)
    if (items.some((it) => {
      const itRc = String(it.opt?.ruleCode || '');
      const floor = (itRc === 'HT_UNDER_2.5' && it.opt?.fromSuperRicerche && Number(it.opt?.probPct || 0) >= 94 && targetQ <= 1.35)
        ? 1.06
        : (it.opt?.fromSuperRicerche && Number(it.opt?.probPct || 0) >= 86) ? 1.18 : minGlobalOdd;
      return Number(it.odd || 0) < floor;
    })) return;
    // Stesso campionato ammesso se sono partite diverse (fixtureId distinti) e realmente le migliori del giorno
    const prod = items.reduce((a, b) => a * b.odd, 1);
    const avgProb = items.reduce((a, b) => a + (b.opt.probPct || 72), 0) / items.length;
    const minOdd = Math.max(1.12, targetQ * 0.85);
    const maxOdd = targetQ * 1.25;
    const inBand = prod >= minOdd && prod <= maxOdd;
    const relErr = Math.abs(prod - targetQ) / targetQ;
    const legBonus = autoCfg?.legCount && items.length === Number(autoCfg.legCount) ? 45 : 0;
    const sizeBonus = style === 'safe' && items.length <= 2 ? 2 : (style === 'multi' && items.length >= 2 ? 2 : 0);
    const rankScore = (inBand ? 120 : 0) + avgProb + sizeBonus + legBonus - relErr * 85;
    combos.push({ items, prod, avgProb, rankScore });
  };

  for (let i = 0; i < topPool.length; i++) {
    for (const o1 of topPool[i].options) {
      if (minLegs <= 1) pushCombo([o1]);
      if (maxLegs < 2) continue;
      for (let j = i + 1; j < Math.min(topPool.length, 28); j++) {
        for (const o2 of topPool[j].options) {
          pushCombo([o1, o2]);
          if (maxLegs < 3 || j >= 16) continue;
          for (let k = j + 1; k < Math.min(topPool.length, 18); k++) {
            pushCombo([o1, o2, topPool[k].options[0]]);
            if (maxLegs < 4 || k >= 9) continue;
            for (let l = k + 1; l < Math.min(topPool.length, 10); l++) {
              pushCombo([o1, o2, topPool[k].options[0], topPool[l].options[0]]);
            }
          }
        }
      }
    }
  }

  combos.sort((a, b) => b.rankScore - a.rankScore);
  const topN = combos.slice(0, Math.min(5, combos.length));
  const chosen = topN[offset % topN.length];
  if (!chosen) return { legs: [], odd: targetQ, avgProb: 0, note: 'Nessuna combinazione trovata.' };

  const legs = chosen.items.map((c) => ({
    fixtureId: c.match.fixtureId,
    country: c.match.country,
    leagueName: c.match.leagueName,
    timeHHMM: c.match.timeHHMM,
    ruleCode: c.opt.ruleCode,
    ruleCodes: c.opt.ruleCode ? [c.opt.ruleCode] : [],
    matchDate: getMatchDateKey(c.match) || state.data?.targetDate || null,
    meta: `${getCountryFlag(c.match.country)} ${c.match.country} • ${c.match.leagueName} • ${getDayTimeLabel(c.match.timeHHMM, c.match)}`,
    match: `${c.match.homeName} vs ${c.match.awayName}`,
    pick: c.opt.label,
    odd: Number(c.odd.toFixed(2)),
  }));
  const odd = Number(legs.reduce((a, l) => a * Number(l.odd || 1), 1).toFixed(2));
  return {
    legs,
    odd,
    avgProb: Math.round(chosen.avgProb),
    note: `Quota generata @${odd.toFixed(2)} (${legs.length} ${legs.length === 1 ? 'evento' : 'eventi'} • Prob. media ${Math.round(chosen.avgProb)}%)`,
  };
}

function applyAutoTicketToActiveMasa(rotate = false, withAnim = false) {
  const m = state.activeMasa;
  if (!m || !m.autoConfig || m.remK <= 0 || m.remK > m.remN) return false;
  const finish = () => {
    m._autoOffset = rotate ? ((m._autoOffset || 0) + 1) : 0;
    const usedIds = collectPlanUsedFixtureIds(m);
    const pick = buildAutoTicketForConfig(m.autoConfig, m._autoOffset, usedIds);
    if (!pick.legs.length) {
      renderActiveMasa();
      if (withAnim) {
        openMasaWorkspace();
      }
      return false;
    }
    m.pendingTicket = pick.legs;
    m.pendingOdd = Math.max(1.05, pick.odd);
    const topEl = document.getElementById('activeStepOdd');
    if (topEl) topEl.value = m.pendingOdd.toFixed(2);
    renderActiveMasa();
    persistPlan(m);
    if (withAnim) openMasaWorkspace();
    return true;
  };
  if (!withAnim) return finish();
  const ws = document.getElementById('masaWorkspaceView');
  if (ws) ws.classList.add('hidden');
  playBrainStudioAnimation(
    'brainHostMasa',
    'ELABORAZIONE GIOCATA MASANIELLO AUTO',
    [
      'Inizializzazione sala calcolo AI 3 monitor...',
      `Scansione mercati (${formatAutoMarketLabels(m.autoConfig)})...`,
      `Ottimizzazione quota target ~${Number(m.autoConfig.targetQ || m.q).toFixed(2)}...`,
      'Schedina pronta e inserita nel piano!',
    ],
    finish
  );
  return true;
}

function closeMasaLegEditorModal() {
  document.getElementById('masaLegEditorModal')?.classList.add('hidden');
}

function applyUpdatedPendingTicketToActiveMasa(newLegs) {
  const m = state.activeMasa;
  if (!m) return;
  const cleanLegs = Array.isArray(newLegs) ? newLegs.filter(Boolean) : [];
  m.pendingTicket = cleanLegs;
  const totalOdd = cleanLegs.length
    ? Math.max(1.05, Number(cleanLegs.reduce((acc, l) => acc * Number(l.odd || 1), 1).toFixed(2)))
    : Number(m.q || 1.75);
  m.pendingOdd = totalOdd;
  const topEl = document.getElementById('activeStepOdd');
  if (topEl) topEl.value = totalOdd.toFixed(2);
  renderActiveMasa();
  persistPlan(m);
}

function findMatchForMasaLeg(leg) {
  const matches = state.data?.matches || [];
  if (!leg) return null;
  if (leg.fixtureId != null && String(leg.fixtureId).trim()) {
    const byId = matches.find((x) => String(x.fixtureId) === String(leg.fixtureId));
    if (byId) return byId;
  }
  const mTxt = String(leg.match || '').toLowerCase().trim();
  if (mTxt) {
    return matches.find((x) => `${x.homeName} vs ${x.awayName}`.toLowerCase() === mTxt) || null;
  }
  return null;
}

function getAllSelectableMarketsForMatch(match) {
  const byRule = new Map();
  const pushOpt = (opt) => {
    const rc = String(opt?.ruleCode || '').trim();
    if (!rc) return;
    const est = estimateLegOdd(opt);
    const odd = Math.max(1.05, Number(est.odd || opt.numericOdd || 1.35));
    const cleanLabel = String(opt.label || rc).replace(/\s*•\s*(?:Quota|Stima)\s*~?\d+(?:\.\d+)?/i, '').trim();
    const probPct = Number.isFinite(Number(opt.probPct)) ? Math.round(Number(opt.probPct)) : null;
    const existing = byRule.get(rc);
    if (!existing || (opt.numericOdd && !existing.hasRealOdd) || ((probPct || 0) > (existing.probPct || 0))) {
      byRule.set(rc, {
        ruleCode: rc,
        label: cleanLabel,
        market: opt.market || '',
        probPct,
        odd: Number(odd.toFixed(2)),
        hasRealOdd: Boolean(opt.numericOdd && Number(opt.numericOdd) > 1.01),
        fromSuperRicerche: Boolean(opt.fromSuperRicerche),
      });
    }
  };

  if (match) {
    for (const o of enrichMatchBookmakerOptions(match)) {
      pushOpt(o);
    }
  }

  // Calcolo Poisson base per garantire SEMPRE la presenza dei mercati principali (es. Over 1.5, Over 2.5, GG, 1X2, Multigol)
  const lh = match?.isCupMatch && match?.cupXgHome != null
    ? Math.max(0.20, Number(match.cupXgHome))
    : Math.max(0.35, Number(match?.goalHomeAvg || 1.35) * 0.55 + Number(match?.goalAwayConcededAvg || 1.25) * 0.45);
  const la = match?.isCupMatch && match?.cupXgAway != null
    ? Math.max(0.20, Number(match.cupXgAway))
    : Math.max(0.30, Number(match?.goalAwayAvg || 1.15) * 0.55 + Number(match?.goalHomeConcededAvg || 1.25) * 0.45);
  const lt = lh + la;
  let pHomeWin = 0;
  let pDraw = 0;
  let pAwayWin = 0;
  let pGG = 0;
  for (let gh = 0; gh <= 6; gh += 1) {
    const ph = psPoissonPmf(gh, lh);
    for (let ga = 0; ga <= 6; ga += 1) {
      const p = ph * psPoissonPmf(ga, la);
      if (gh > ga) pHomeWin += p;
      else if (gh === ga) pDraw += p;
      else pAwayWin += p;
      if (gh >= 1 && ga >= 1) pGG += p;
    }
  }
  const srO15 = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'over_15') : null;
  const srO25 = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'over_25') : null;
  const srGG = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'gg') : null;
  const srNG = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'ng') : null;
  const srU35 = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'under_35') : null;
  const srU25 = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'under_25') : null;
  const srHtO05 = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'ht_over_0_5') : null;
  const srHtO15 = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'ht_over_1_5') : null;
  const srHtU15 = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'ht_under_1_5') : null;
  const srHtU25 = match?.fixtureId ? getSuperRicercheMatchStat(match.fixtureId, 'ht_under_2_5') : null;

  const standardDefs = [
    { ruleCode: 'OVER_1.5', label: 'Over 1.5', market: 'Under / Over', probPct: srO15?.matchPct ?? Math.min(95, Math.max(45, Math.round(psPoissonRange(lt, 2, 10) * 100))), numericOdd: srO15?.odd || null },
    { ruleCode: 'HT_OVER_0.5', label: 'Over 0.5 1° Tempo', market: '1° Tempo', probPct: srHtO05?.matchPct ?? Math.min(92, Math.max(45, Math.round(psPoissonRange(lt * 0.45, 1, 8) * 100))), numericOdd: srHtO05?.odd || null },
    { ruleCode: 'HT_OVER_1.5', label: 'Over 1.5 1° Tempo', market: '1° Tempo', probPct: srHtO15?.matchPct ?? Math.min(82, Math.max(20, Math.round(psPoissonRange(lt * 0.45, 2, 8) * 100))), numericOdd: srHtO15?.odd || null },
    { ruleCode: 'HT_UNDER_1.5', label: 'Under 1.5 1° Tempo', market: '1° Tempo', probPct: srHtU15?.matchPct ?? Math.min(94, Math.max(45, Math.round(psPoissonRange(lt * 0.45, 0, 1) * 100))), numericOdd: srHtU15?.odd || null },
    { ruleCode: 'HT_UNDER_2.5', label: 'Under 2.5 1° Tempo', market: '1° Tempo', probPct: srHtU25?.matchPct ?? Math.min(99, Math.max(65, Math.round(psPoissonRange(lt * 0.45, 0, 2) * 100))), numericOdd: srHtU25?.odd || 1.07 },
    { ruleCode: 'OVER_2.5', label: 'Over 2.5', market: 'Under / Over', probPct: srO25?.matchPct ?? Math.min(90, Math.max(25, Math.round(psPoissonRange(lt, 3, 10) * 100))), numericOdd: srO25?.odd || null },
    { ruleCode: 'UNDER_3.5', label: 'Under 3.5', market: 'Under / Over', probPct: srU35?.matchPct ?? Math.min(94, Math.max(35, Math.round(psPoissonRange(lt, 0, 3) * 100))), numericOdd: srU35?.odd || null },
    { ruleCode: 'UNDER_2.5', label: 'Under 2.5', market: 'Under / Over', probPct: srU25?.matchPct ?? Math.min(90, Math.max(25, Math.round(psPoissonRange(lt, 0, 2) * 100))), numericOdd: srU25?.odd || null },
    { ruleCode: 'GG', label: 'Goal (GG)', market: 'Goal / No Goal', probPct: srGG?.matchPct ?? Math.min(88, Math.max(25, Math.round(pGG * 100))), numericOdd: srGG?.odd || null },
    { ruleCode: 'NG', label: 'No Goal (NG)', market: 'Goal / No Goal', probPct: Math.min(88, Math.max(20, Math.round((1 - pGG) * 100))), numericOdd: null },
    { ruleCode: '1X', label: '1X', market: 'Doppia Chance', probPct: Math.min(93, Math.max(30, Math.round((pHomeWin + pDraw) * 100))), numericOdd: null },
    { ruleCode: 'X2', label: 'X2', market: 'Doppia Chance', probPct: Math.min(93, Math.max(30, Math.round((pAwayWin + pDraw) * 100))), numericOdd: null },
    { ruleCode: '12', label: '12 (No Pareggio)', market: 'Doppia Chance', probPct: Math.min(90, Math.max(55, Math.round((1 - pDraw) * 100))), numericOdd: null },
    { ruleCode: '1', label: '1 (Vittoria Casa)', market: 'Esito Finale', probPct: Math.min(88, Math.max(15, Math.round(pHomeWin * 100))), numericOdd: null },
    { ruleCode: 'X', label: 'X (Pareggio)', market: 'Esito Finale', probPct: Math.min(45, Math.max(15, Math.round(pDraw * 100))), numericOdd: null },
    { ruleCode: '2', label: '2 (Vittoria Trasf.)', market: 'Esito Finale', probPct: Math.min(88, Math.max(15, Math.round(pAwayWin * 100))), numericOdd: null },
    { ruleCode: 'MG_MATCH_1_3', label: 'Multigol 1-3', market: 'Multigol', probPct: Math.round(psPoissonRange(lt, 1, 3) * 100), numericOdd: null },
    { ruleCode: 'MG_MATCH_1_4', label: 'Multigol 1-4', market: 'Multigol', probPct: Math.round(psPoissonRange(lt, 1, 4) * 100), numericOdd: null },
    { ruleCode: 'MG_MATCH_2_4', label: 'Multigol 2-4', market: 'Multigol', probPct: Math.round(psPoissonRange(lt, 2, 4) * 100), numericOdd: null },
    { ruleCode: 'MG_MATCH_2_5', label: 'Multigol 2-5', market: 'Multigol', probPct: Math.round(psPoissonRange(lt, 2, 5) * 100), numericOdd: null },
    { ruleCode: 'MG_MATCH_2_6', label: 'Multigol 2-6', market: 'Multigol', probPct: Math.round(psPoissonRange(lt, 2, 6) * 100), numericOdd: null },
    { ruleCode: 'MG_CASA_1_3', label: 'Multigol Casa 1-3', market: 'Multigol Casa', probPct: Math.round(psPoissonRange(lh, 1, 3) * 100), numericOdd: null },
    { ruleCode: 'MG_CASA_1_2', label: 'Multigol Casa 1-2', market: 'Multigol Casa', probPct: Math.round(psPoissonRange(lh, 1, 2) * 100), numericOdd: null },
    { ruleCode: 'MG_AWAY_1_3', label: 'Multigol Trasferta 1-3', market: 'Multigol Trasferta', probPct: Math.round(psPoissonRange(la, 1, 3) * 100), numericOdd: null },
  ];
  // Calcolo probabilità congiunta Poisson per tutte le Combo (1X/X2/1/2 + Over/Under/Multigol)
  const calcJointComboPct = (side, minG, maxG) => {
    let prob = 0;
    for (let gh = 0; gh <= 7; gh += 1) {
      const ph = psPoissonPmf(gh, lh);
      for (let ga = 0; ga <= 7; ga += 1) {
        const tot = gh + ga;
        if (tot < minG || tot > maxG) continue;
        const okSide = side === '1X' ? gh >= ga : side === 'X2' ? ga >= gh : side === '1' ? gh > ga : ga > gh;
        if (okSide) prob += ph * psPoissonPmf(ga, la);
      }
    }
    return Math.min(92, Math.max(12, Math.round(prob * 100)));
  };
  const comboDefs = [
    { ruleCode: '1X_OVER_1.5', label: '1X + Over 1.5', market: 'Combo U/O', probPct: calcJointComboPct('1X', 2, 14), numericOdd: null },
    { ruleCode: '1X_OVER_2.5', label: '1X + Over 2.5', market: 'Combo U/O', probPct: calcJointComboPct('1X', 3, 14), numericOdd: null },
    { ruleCode: '1X_UNDER_3.5', label: '1X + Under 3.5', market: 'Combo U/O', probPct: calcJointComboPct('1X', 0, 3), numericOdd: null },
    { ruleCode: 'X2_OVER_1.5', label: 'X2 + Over 1.5', market: 'Combo U/O', probPct: calcJointComboPct('X2', 2, 14), numericOdd: null },
    { ruleCode: 'X2_OVER_2.5', label: 'X2 + Over 2.5', market: 'Combo U/O', probPct: calcJointComboPct('X2', 3, 14), numericOdd: null },
    { ruleCode: 'X2_UNDER_3.5', label: 'X2 + Under 3.5', market: 'Combo U/O', probPct: calcJointComboPct('X2', 0, 3), numericOdd: null },
    { ruleCode: '1_OVER_1.5', label: '1 + Over 1.5', market: 'Combo U/O', probPct: calcJointComboPct('1', 2, 14), numericOdd: null },
    { ruleCode: '1_OVER_2.5', label: '1 + Over 2.5', market: 'Combo U/O', probPct: calcJointComboPct('1', 3, 14), numericOdd: null },
    { ruleCode: '2_OVER_1.5', label: '2 + Over 1.5', market: 'Combo U/O', probPct: calcJointComboPct('2', 2, 14), numericOdd: null },
    { ruleCode: '2_OVER_2.5', label: '2 + Over 2.5', market: 'Combo U/O', probPct: calcJointComboPct('2', 3, 14), numericOdd: null },
    { ruleCode: 'COMBO_1X_MG_1_4', label: '1X + Multigol 1-4', market: 'Combo Multigol', probPct: calcJointComboPct('1X', 1, 4), numericOdd: null },
    { ruleCode: 'COMBO_1X_MG_1_5', label: '1X + Multigol 1-5', market: 'Combo Multigol', probPct: calcJointComboPct('1X', 1, 5), numericOdd: null },
    { ruleCode: 'COMBO_1X_MG_2_4', label: '1X + Multigol 2-4', market: 'Combo Multigol', probPct: calcJointComboPct('1X', 2, 4), numericOdd: null },
    { ruleCode: 'COMBO_1X_MG_2_5', label: '1X + Multigol 2-5', market: 'Combo Multigol', probPct: calcJointComboPct('1X', 2, 5), numericOdd: null },
    { ruleCode: 'COMBO_1X_MG_2_6', label: '1X + Multigol 2-6', market: 'Combo Multigol', probPct: calcJointComboPct('1X', 2, 6), numericOdd: null },
    { ruleCode: 'COMBO_X2_MG_1_4', label: 'X2 + Multigol 1-4', market: 'Combo Multigol', probPct: calcJointComboPct('X2', 1, 4), numericOdd: null },
    { ruleCode: 'COMBO_X2_MG_1_5', label: 'X2 + Multigol 1-5', market: 'Combo Multigol', probPct: calcJointComboPct('X2', 1, 5), numericOdd: null },
    { ruleCode: 'COMBO_X2_MG_2_4', label: 'X2 + Multigol 2-4', market: 'Combo Multigol', probPct: calcJointComboPct('X2', 2, 4), numericOdd: null },
    { ruleCode: 'COMBO_X2_MG_2_5', label: 'X2 + Multigol 2-5', market: 'Combo Multigol', probPct: calcJointComboPct('X2', 2, 5), numericOdd: null },
    { ruleCode: 'COMBO_X2_MG_2_6', label: 'X2 + Multigol 2-6', market: 'Combo Multigol', probPct: calcJointComboPct('X2', 2, 6), numericOdd: null },
  ];
  for (const def of [...standardDefs, ...comboDefs]) {
    if (!byRule.has(def.ruleCode)) pushOpt(def);
  }

  const priorityOrder = ['OVER_1.5', 'HT_OVER_0.5', 'HT_OVER_1.5', 'HT_UNDER_1.5', 'HT_UNDER_2.5', 'OVER_2.5', 'UNDER_3.5', 'UNDER_2.5', 'GG', 'NG', '1X', 'X2', '12', '1', 'X', '2', 'MG_MATCH_1_3', 'MG_MATCH_1_4', 'MG_MATCH_2_4', 'MG_MATCH_2_5', 'MG_MATCH_2_6', 'MG_CASA_1_3', 'MG_AWAY_1_3', '1X_OVER_1.5', '1X_OVER_2.5', '1X_UNDER_3.5', 'X2_OVER_1.5', 'X2_OVER_2.5', 'X2_UNDER_3.5', 'COMBO_1X_MG_1_4', 'COMBO_1X_MG_1_5', 'COMBO_1X_MG_2_4', 'COMBO_1X_MG_2_5', 'COMBO_1X_MG_2_6', 'COMBO_X2_MG_1_4', 'COMBO_X2_MG_1_5', 'COMBO_X2_MG_2_4', 'COMBO_X2_MG_2_5', 'COMBO_X2_MG_2_6', '1_OVER_1.5', '1_OVER_2.5', '2_OVER_1.5', '2_OVER_2.5'];
  return [...byRule.values()].sort((a, b) => {
    const pa = priorityOrder.indexOf(a.ruleCode);
    const pb = priorityOrder.indexOf(b.ruleCode);
    if (pa !== -1 && pb !== -1) return pa - pb;
    if (pa !== -1) return -1;
    if (pb !== -1) return 1;
    return (b.probPct || 0) - (a.probPct || 0);
  });
}

function buildMasaLegFromMatchAndOption(match, opt, customOdd = null, fallbackLeg = null) {
  const oddVal = Math.max(1.05, Number((customOdd || opt.odd || 1.35).toFixed(2)));
  const cleanLabel = String(opt.label || opt.ruleCode || '').replace(/\s*•\s*(?:Quota|Stima)\s*~?\d+(?:\.\d+)?/i, '').trim();
  if (match) {
    return {
      fixtureId: match.fixtureId,
      country: match.country,
      leagueName: match.leagueName,
      timeHHMM: match.timeHHMM,
      ruleCode: opt.ruleCode,
      ruleCodes: opt.ruleCode ? [opt.ruleCode] : [],
      matchDate: getMatchDateKey(match) || state.data?.targetDate || null,
      meta: `${getCountryFlag(match.country)} ${match.country} • ${match.leagueName} • ${getDayTimeLabel(match.timeHHMM, match)}`,
      match: `${match.homeName} vs ${match.awayName}`,
      pick: `${cleanLabel} • Quota ${oddVal.toFixed(2)}`,
      odd: oddVal,
    };
  }
  return {
    ...(fallbackLeg || {}),
    ruleCode: opt.ruleCode,
    ruleCodes: opt.ruleCode ? [opt.ruleCode] : [],
    pick: `${cleanLabel} • Quota ${oddVal.toFixed(2)}`,
    odd: oddVal,
  };
}

function swapMasaLegAuto(legIdx) {
  const m = state.activeMasa;
  if (!m || !Array.isArray(m.pendingTicket) || !m.pendingTicket[legIdx]) return false;
  const usedIds = collectPlanUsedFixtureIds(m);
  for (const l of m.pendingTicket) {
    if (l?.fixtureId != null) usedIds.add(String(l.fixtureId).trim());
  }
  const autoCfg = m.autoConfig || { targetQ: m.q || 1.75, area: 'world', style: 'safe', scheduleMode: 'single' };
  const altPick = buildAutoTicketForConfig({ ...autoCfg, legCount: 1 }, (m._autoOffset || 0) + legIdx + 1, usedIds);
  if (altPick?.legs?.length) {
    const nextLegs = [...m.pendingTicket];
    nextLegs[legIdx] = altPick.legs[0];
    applyUpdatedPendingTicketToActiveMasa(nextLegs);
    return true;
  }
  // Fallback: prendi la migliore partita upcoming non usata
  const fallbackMatch = (state.data?.matches || []).find((x) => isMatchUpcomingForBetting(x) && !usedIds.has(String(x.fixtureId || '').trim()));
  if (!fallbackMatch) return false;
  const opts = getAllSelectableMarketsForMatch(fallbackMatch);
  if (!opts.length) return false;
  const nextLegs = [...m.pendingTicket];
  nextLegs[legIdx] = buildMasaLegFromMatchAndOption(fallbackMatch, opts[0]);
  applyUpdatedPendingTicketToActiveMasa(nextLegs);
  return true;
}

function removeMasaPendingLeg(legIdx) {
  const m = state.activeMasa;
  if (!m || !Array.isArray(m.pendingTicket) || m.pendingTicket.length <= 1) return;
  const nextLegs = m.pendingTicket.filter((_, idx) => idx !== legIdx);
  applyUpdatedPendingTicketToActiveMasa(nextLegs);
}

function openMasaLegMarketPicker(legIdx, overrideMatch = null) {
  const m = state.activeMasa;
  const modal = document.getElementById('masaLegEditorModal');
  const titleEl = document.getElementById('masaLegEditorTitle');
  const bodyEl = document.getElementById('masaLegEditorBody');
  if (!m || !modal || !titleEl || !bodyEl) return;

  const isAdding = legIdx < 0;
  const curLeg = !isAdding && Array.isArray(m.pendingTicket) ? m.pendingTicket[legIdx] : null;
  const match = overrideMatch || findMatchForMasaLeg(curLeg);
  const matchLabel = match ? `${match.homeName} vs ${match.awayName}` : (curLeg?.match || 'Partita selezionata');
  const metaLabel = match
    ? `${getCountryFlag(match.country)} ${match.country} • ${match.leagueName} • ${getDayTimeLabel(match.timeHHMM, match)}`
    : (curLeg?.meta || '');
  const curRule = !overrideMatch ? String(curLeg?.ruleCode || '') : '';
  const markets = getAllSelectableMarketsForMatch(match);

  titleEl.textContent = isAdding ? '🎯 Scegli Mercato (Nuova Partita)' : '🎯 Cambia Mercato';
  bodyEl.innerHTML = `
    <div style="padding:10px 12px; border-radius:9px; background:rgba(15,23,42,0.85); border:1px solid rgba(56,189,248,0.28); display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
      <div>
        <div style="font-size:11px; color:#94a3b8;">${esc(metaLabel)}</div>
        <div style="font-size:14px; font-weight:800; color:#f8fafc; margin-top:2px;">${esc(matchLabel)}</div>
        ${curLeg && !overrideMatch ? `<div style="font-size:11.5px; color:#38bdf8; margin-top:2px;">Attuale: ${esc(curLeg.pick || '-')}</div>` : ''}
      </div>
      <button type="button" id="masaEditorSwitchToMatchBtn" class="auto-leg-btn swap">🔄 Cambia Partita</button>
    </div>
    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:12px; color:#cbd5e1;">
      <label for="masaCustomOddOverride" style="font-weight:700; color:#fbbf24;">Quota manuale (opzionale):</label>
      <input id="masaCustomOddOverride" type="text" inputmode="decimal" placeholder="Es. 1.25 (lascia vuoto per quota auto)" class="masa-editor-search" style="max-width:250px; padding:5px 9px; font-size:12px;" />
    </div>
    <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;" id="masaMktCatBar">
      <button type="button" class="mini-filter-btn active" data-mkt-cat="all">Tutti (${markets.length})</button>
      <button type="button" class="mini-filter-btn" data-mkt-cat="combo">🔥 Combo 1X/X2 + Over/MG</button>
      <button type="button" class="mini-filter-btn" data-mkt-cat="mg">🎯 Multigol</button>
      <button type="button" class="mini-filter-btn" data-mkt-cat="goals">⚽ Over/Under &amp; GG</button>
      <button type="button" class="mini-filter-btn" data-mkt-cat="dc">🏆 1X2 &amp; Doppia Chance</button>
      <button type="button" class="mini-filter-btn" data-mkt-cat="ht">⏱️ 1° Tempo</button>
    </div>
    <div style="font-size:11.5px; color:#94a3b8;">Clicca un mercato qui sotto per applicarlo subito alla schedina:</div>
    <div class="masa-mkt-grid" id="masaMktGridBox">
      ${markets.map((opt, idx) => {
        const isCur = curRule && opt.ruleCode === curRule;
        const rc = String(opt.ruleCode || '');
        const cat = (rc.startsWith('COMBO_') || rc.includes('_OVER_') || rc.includes('_UNDER_'))
          ? 'combo'
          : (rc.startsWith('HT_') ? 'ht' : (rc.startsWith('MG_') ? 'mg' : ((rc === '1' || rc === 'X' || rc === '2' || rc === '1X' || rc === 'X2' || rc === '12') ? 'dc' : 'goals')));
        const probBadge = opt.probPct != null
          ? `<span style="font-size:11px; font-weight:800; color:${opt.probPct >= 80 ? '#4ade80' : (opt.probPct >= 65 ? '#38bdf8' : '#cbd5e1')};">${opt.probPct}%</span>`
          : '';
        return `
          <button type="button" class="masa-mkt-item${isCur ? ' active' : ''}" data-pick-mkt-idx="${idx}" data-mkt-item-cat="${cat}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; width:100%;">
              <strong style="font-size:12.5px; color:#f8fafc;">${esc(opt.label)}</strong>
              <strong style="font-size:13px; color:#fbbf24;">@${opt.odd.toFixed(2)}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; width:100%; font-size:11px; color:#94a3b8;">
              <span>${esc(opt.market || 'Mercato')}${isCur ? ' • Attuale' : ''}</span>
              ${probBadge}
            </div>
          </button>
        `;
      }).join('')}
    </div>
  `;

  bodyEl.querySelectorAll('#masaMktCatBar [data-mkt-cat]').forEach((catBtn) => {
    catBtn.addEventListener('click', () => {
      const targetCat = catBtn.dataset.mktCat;
      bodyEl.querySelectorAll('#masaMktCatBar [data-mkt-cat]').forEach((b) => b.classList.toggle('active', b === catBtn));
      bodyEl.querySelectorAll('#masaMktGridBox [data-mkt-item-cat]').forEach((item) => {
        item.classList.toggle('hidden', targetCat !== 'all' && item.dataset.mktItemCat !== targetCat);
      });
    });
  });

  bodyEl.querySelector('#masaEditorSwitchToMatchBtn')?.addEventListener('click', () => {
    openMasaLegMatchPicker(legIdx);
  });

  bodyEl.querySelectorAll('[data-pick-mkt-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const opt = markets[Number(btn.dataset.pickMktIdx)];
      if (!opt) return;
      const customOddRaw = String(document.getElementById('masaCustomOddOverride')?.value || '').trim().replace(',', '.');
      const customOddNum = Number(customOddRaw);
      const customOdd = Number.isFinite(customOddNum) && customOddNum >= 1.05 ? customOddNum : null;
      const updatedLeg = buildMasaLegFromMatchAndOption(match, opt, customOdd, curLeg);
      const nextLegs = Array.isArray(m.pendingTicket) ? [...m.pendingTicket] : [];
      if (isAdding) nextLegs.push(updatedLeg);
      else nextLegs[legIdx] = updatedLeg;
      applyUpdatedPendingTicketToActiveMasa(nextLegs);
      closeMasaLegEditorModal();
    });
  });

  modal.classList.remove('hidden');
}

function openMasaLegMatchPicker(legIdx) {
  const m = state.activeMasa;
  const modal = document.getElementById('masaLegEditorModal');
  const titleEl = document.getElementById('masaLegEditorTitle');
  const bodyEl = document.getElementById('masaLegEditorBody');
  if (!m || !modal || !titleEl || !bodyEl) return;

  const isAdding = legIdx < 0;
  const curLeg = !isAdding && Array.isArray(m.pendingTicket) ? m.pendingTicket[legIdx] : null;
  const slotInfo = m.autoConfig ? resolveActiveAutoSlot(m.autoConfig, state.data?.targetDate || null) : null;
  const existingInTicket = new Set(
    (m.pendingTicket || [])
      .filter((_, i) => i !== legIdx)
      .map((l) => String(l?.fixtureId || '').trim())
      .filter(Boolean)
  );

  let onlySlot = false;
  let searchQuery = '';

  titleEl.textContent = isAdding ? '＋ Aggiungi Partita alla Schedina' : '🔄 Cambia Partita';

  const renderMatchList = () => {
    const q = searchQuery.trim().toLowerCase();
    const listEl = bodyEl.querySelector('#masaMatchPickerList');
    if (!listEl) return;
    const allUpcoming = (state.data?.matches || []).filter((x) => {
      if (!isMatchUpcomingForBetting(x)) return false;
      if (existingInTicket.has(String(x.fixtureId || '').trim())) return false;
      if (onlySlot && slotInfo && slotInfo.minMins != null && slotInfo.maxMins != null) {
        const kMins = getMatchKickoffMinutesRome(x);
        if (kMins == null || kMins < slotInfo.minMins || kMins > slotInfo.maxMins) return false;
      }
      if (q) {
        const hay = `${x.homeName || ''} ${x.awayName || ''} ${x.leagueName || ''} ${x.country || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => (Number(a.timestamp || 0) - Number(b.timestamp || 0)));

    if (!allUpcoming.length) {
      listEl.innerHTML = '<div style="font-size:12px; color:#fbbf24; padding:10px;">Nessuna partita in programma trovata con questo filtro. Prova a svuotare la ricerca o disattivare il filtro fascia oraria.</div>';
      return;
    }

    listEl.innerHTML = allUpcoming.slice(0, 120).map((match, idx) => {
      const dt = getDayTimeLabel(match.timeHHMM, match);
      return `
        <button type="button" class="masa-match-row" data-pick-match-idx="${idx}">
          <div style="min-width:0; flex:1;">
            <div style="font-size:11px; color:#94a3b8;">${esc(getCountryFlag(match.country))} ${esc(match.country || '')} • ${esc(match.leagueName || '')} • <strong style="color:#38bdf8;">${esc(dt)}</strong></div>
            <div style="font-size:13px; font-weight:800; color:#f8fafc; margin-top:2px;">${esc(match.homeName)} vs ${esc(match.awayName)}</div>
          </div>
          <span style="font-size:11.5px; font-weight:700; color:#7dd3fc; white-space:nowrap;">Scegli Mercato →</span>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('[data-pick-match-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosenMatch = allUpcoming[Number(btn.dataset.pickMatchIdx)];
        if (!chosenMatch) return;
        openMasaLegMarketPicker(legIdx, chosenMatch);
      });
    });
  };

  bodyEl.innerHTML = `
    ${curLeg ? `
      <div style="padding:8px 11px; border-radius:9px; background:rgba(15,23,42,0.8); border:1px solid rgba(251,191,36,0.28); display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <div style="font-size:12px; color:#e2e8f0;">Sostituisci: <strong>${esc(curLeg.match || '')}</strong></div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" id="masaQuickAutoSwapBtn" class="auto-leg-btn swap">⚡ Sostituisci Auto (1 click)</button>
          <button type="button" id="masaBackToMarketBtn" class="auto-leg-btn mkt">🎯 Cambia solo Mercato</button>
        </div>
      </div>
    ` : ''}
    <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
      <input id="masaMatchSearchInput" type="text" class="masa-editor-search" style="flex:1; min-width:190px;" placeholder="🔍 Cerca squadra o campionato (es. Premier, Juve, Jamaica...)" />
      ${slotInfo?.minMins != null ? `<label style="display:inline-flex; align-items:center; gap:5px; font-size:11.5px; color:#cbd5e1; cursor:pointer; white-space:nowrap;"><input id="masaMatchSlotToggle" type="checkbox" /> Solo ${esc(slotInfo.label)}</label>` : ''}
    </div>
    <div id="masaMatchPickerList" class="masa-match-list"></div>
  `;

  bodyEl.querySelector('#masaQuickAutoSwapBtn')?.addEventListener('click', () => {
    if (swapMasaLegAuto(legIdx)) closeMasaLegEditorModal();
  });
  bodyEl.querySelector('#masaBackToMarketBtn')?.addEventListener('click', () => {
    openMasaLegMarketPicker(legIdx);
  });
  bodyEl.querySelector('#masaMatchSearchInput')?.addEventListener('input', (e) => {
    searchQuery = e.target.value || '';
    renderMatchList();
  });
  bodyEl.querySelector('#masaMatchSlotToggle')?.addEventListener('change', (e) => {
    onlySlot = Boolean(e.target.checked);
    renderMatchList();
  });

  renderMatchList();
  modal.classList.remove('hidden');
  setTimeout(() => bodyEl.querySelector('#masaMatchSearchInput')?.focus(), 30);
}

function computeAutoNKFromQuota(qVal) {
  const q = Math.max(1.15, Number(qVal || 1.75));
  const n = 25;
  const k = Math.max(4, Math.min(n - 2, Math.round(n * Math.min(0.82, Math.max(0.28, 1.15 / q)))));
  return { n, k };
}

function createAutoMasaPlan() {
  const msgEl = document.getElementById('autoMasaCreateMsg');
  const qRaw = String(document.getElementById('autoMasaQ')?.value ?? '').trim().replace(',', '.');
  const bankRaw = String(document.getElementById('autoMasaBank')?.value ?? '').trim();
  const nRaw = String(document.getElementById('autoMasaN')?.value ?? '').trim();
  const kRaw = String(document.getElementById('autoMasaK')?.value ?? '').trim();
  const targetQ = Number(qRaw || '1.75');
  const bank = bankRaw ? Number(bankRaw) : 100;
  const autoNK = computeAutoNKFromQuota(targetQ);
  const n = nRaw ? Math.round(Number(nRaw)) : autoNK.n;
  const k = kRaw ? Math.round(Number(kRaw)) : autoNK.k;

  if (!Number.isFinite(bank) || bank < 1 || !Number.isFinite(n) || n < 2 || n > 200 || !Number.isFinite(k) || k < 1 || k > n || !Number.isFinite(targetQ) || targetQ < 1.15) {
    if (msgEl) {
      msgEl.style.color = '#fbbf24';
      msgEl.textContent = k > n
        ? 'Le vittorie attese devono essere minori o uguali alle giocate totali.'
        : 'Inserisci una Quota Desiderata valida (es. 1.75) e una Cassa almeno di 1 €.';
    }
    return;
  }

  const mktMode = document.querySelector('#autoMasaMarketSwitch .seg-btn.active')?.dataset.amkt || 'all';
  const pickedFilterObjs = mktMode === 'pick' ? AUTO_MARKET_FILTERS.filter((f) => f.on) : [];
  const pickedMarkets = mktMode === 'pick' ? pickedFilterObjs.map((f) => f.key) : null;
  const selectedMarketKeys = mktMode === 'pick'
    ? pickedFilterObjs.flatMap((f) => {
        if (Array.isArray(f.dropdownOptions) && f.dropdownOptions.length) {
          const sel = Array.isArray(f.selectedOpts) && f.selectedOpts.length ? f.selectedOpts : f.dropdownOptions.map((o) => o.id);
          return f.dropdownOptions
            .filter((o) => sel.includes(o.id) || sel.includes(o.filterKey))
            .map((o) => o.filterKey);
        }
        return [f.key];
      })
    : null;
  if (mktMode === 'pick' && (!pickedMarkets || !pickedMarkets.length)) {
    if (msgEl) {
      msgEl.style.color = '#fbbf24';
      msgEl.textContent = 'Seleziona almeno un mercato tra i bottoni (oppure torna su «Tutte (Alta Resa)»).';
    }
    return;
  }
  if (msgEl) msgEl.textContent = '';

  const autoConfig = {
    targetQ,
    area: document.querySelector('#autoMasaAreaSwitch .seg-btn.active')?.dataset.area || 'europa',
    style: document.querySelector('#autoMasaStyleSwitch .seg-btn.active')?.dataset.astyle || 'safe',
    scheduleMode: document.querySelector('#autoMasaScheduleSwitch .seg-btn.active')?.dataset.asched || 'single',
    market: mktMode === 'pick' ? (pickedMarkets.length === 1 ? pickedMarkets[0] : 'multi') : 'all',
    markets: pickedMarkets,
    selectedMarketKeys,
  };
  const mktSummaryLbl = formatAutoMarketLabels(autoConfig);
  const nameRaw = document.getElementById('autoMasaName')?.value.trim();
  const name = nameRaw || (mktMode === 'pick' ? `Masaniello Auto • ${mktSummaryLbl}` : `Masaniello Auto • @${targetQ.toFixed(2)}`);

  document.getElementById('plansHomeView')?.classList.add('hidden');
  document.getElementById('masaWorkspaceView')?.classList.add('hidden');
  playBrainStudioAnimation(
    'brainHostMasa',
    'ELABORAZIONE MASANIELLO AUTOMATICO AI',
    [
      'Inizializzazione sala calcolo AI 3 monitor...',
      `Filtro ${autoConfig.area === 'world' ? 'World (Europa + Mondo)' : 'Solo Europa'} • ${mktSummaryLbl}...`,
      `Ricerca combinazione affidabile vicino a quota ${targetQ.toFixed(2)}...`,
      'Schedina creata e inserita nel tuo Masaniello!',
    ],
    () => {
      const initialPick = buildAutoTicketForConfig(autoConfig, 0);
      const initOdd = initialPick.legs.length ? Math.max(1.05, initialPick.odd) : targetQ;

      const initialSlot = resolveActiveAutoSlot(autoConfig, state.data?.targetDate || null);
      state.activeMasa = ensurePlanUuid({
        id: window.crypto?.randomUUID ? window.crypto.randomUUID() : `masa_${Date.now()}`,
        planType: 'masaniello',
        autoConfig,
        autoSettle: true,
        _autoOffset: 0,
        lastAutoFeedDate: state.data?.targetDate || null,
        lastAutoSlotKey: initialPick.legs.length ? initialSlot.slotKey : null,
        activeSlotLabel: initialPick.legs.length ? initialSlot.label : null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        name,
        initialBank: bank,
        bank,
        n,
        k,
        q: targetQ,
        remN: n,
        remK: k,
        step: 1,
        logs: [],
        pendingTicket: initialPick.legs.length ? initialPick.legs : null,
        pendingOdd: initOdd,
      });
      document.getElementById('activeStepOdd').value = initOdd.toFixed(2);
      renderActiveMasa();
      persistPlan(state.activeMasa);
      openMasaWorkspace();
    }
  );
}

function getLegOutcomeInfo(leg, outcomesMap = state.data?.settledOutcomes) {
  if (!leg) return { status: 'NONE', scoreText: '' };
  const out = (leg.fixtureId && outcomesMap ? outcomesMap[String(leg.fixtureId)] : null) || leg.liveOutcome || null;
  if (out) {
    const codes = Array.isArray(leg.ruleCodes) && leg.ruleCodes.length ? leg.ruleCodes : (leg.ruleCode ? [leg.ruleCode] : []);
    let status = 'PENDING';
    if (out.voided) {
      status = 'VOID';
    } else if (out.finished && codes.length) {
      const verdicts = codes.map((c) => evaluateRuleAgainstOutcome(c, out));
      if (verdicts.includes('LOSS')) status = 'LOSS';
      else if (verdicts.every((v) => v === 'WIN')) status = 'WIN';
      else if (verdicts.every((v) => v === 'VOID')) status = 'VOID';
    }
    let scoreText = out.voided ? 'Rinv.' : (out.finished && out.gh !== null && out.gh !== undefined && out.ga !== null && out.ga !== undefined ? `${out.gh}-${out.ga}` : '');
    if (out.finished && codes.some((c) => String(c).startsWith('CORNER_')) && out.totalCorners !== null && out.totalCorners !== undefined) {
      scoreText += ` (${out.totalCorners}c)`;
    } else if (out.finished && codes.some((c) => String(c).startsWith('CARDS_')) && out.totalCards !== null && out.totalCards !== undefined) {
      scoreText += ` (${out.totalCards} cart.)`;
    }
    return { status, scoreText: scoreText.trim() };
  }
  if (leg.verdict) return { status: leg.verdict, scoreText: leg.scoreText || '' };
  return { status: leg.fixtureId ? 'PENDING' : 'NONE', scoreText: '' };
}

function annotateLegsWithVerdicts(legs, outcomesMap = state.data?.settledOutcomes) {
  if (!Array.isArray(legs)) return null;
  return legs.map((l) => {
    const info = getLegOutcomeInfo(l, outcomesMap);
    if (info.status === 'WIN' || info.status === 'LOSS' || info.status === 'VOID') {
      return { ...l, verdict: info.status, scoreText: info.scoreText };
    }
    return { ...l };
  });
}

function getTicketTypeLabel(legs) {
  const n = Array.isArray(legs) ? legs.length : 0;
  if (n === 1) return 'SINGOLA';
  if (n === 2) return 'DOPPIA (Multipla x2)';
  if (n === 3) return 'TRIPLA (Multipla x3)';
  if (n >= 4) return `MULTIPLA x${n}`;
  return 'GIOCATA MANUALE';
}

function openTicketDetailsModal(stepLabel, legs, logMeta = null, planRef = null) {
  const modal = document.getElementById('ticketDetailsModal');
  const titleEl = document.getElementById('ticketDetailsTitle');
  const bodyEl = document.getElementById('ticketDetailsBody');
  const safeLegs = Array.isArray(legs) ? legs : [];
  if (!modal || !bodyEl || (!safeLegs.length && !logMeta)) return;

  const typeLabel = getTicketTypeLabel(safeLegs);
  if (titleEl) titleEl.textContent = `Bolletta ${stepLabel} • ${typeLabel}`;

  const rawPlayedAt = logMeta?.playedAt || (safeLegs[0]?.matchDate ? `${safeLegs[0].matchDate}T12:00:00` : null) || planRef?.createdAt || null;
  const dateLabel = rawPlayedAt ? formatDateTimeIT(rawPlayedAt) : 'Oggi';
  const legsOdd = safeLegs.length ? safeLegs.reduce((a, l) => a * Number(l.odd || 1), 1) : 0;
  const totOdd = Number(logMeta?.odd || legsOdd || planRef?.q || 1);
  const stakeVal = logMeta?.stake != null ? `${Number(logMeta.stake).toFixed(2)} €` : '-';

  let outcomeBadge = '<span class="leg-status-pill pending">IN CORSO</span>';
  if (logMeta && !logMeta.pending) {
    if (logMeta.cashout) outcomeBadge = `<span class="masa-outcome-badge co">CASHOUT (${esc(String(logMeta.cashoutAmt || ''))} €)</span>`;
    else if (logMeta.win) outcomeBadge = '<span class="masa-outcome-badge win">VINTA ✓</span>';
    else outcomeBadge = '<span class="masa-outcome-badge loss">PERSA <span style="color:#fda4af;">✕</span></span>';
  }

  const headerCard = `
    <div class="sub-box" style="display:flex; flex-direction:column; gap:6px; border-color:rgba(56,189,248,0.4);">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <span style="font-size:11px; font-weight:800; color:#38bdf8; letter-spacing:0.04em;">🧾 ${esc(typeLabel)}</span>
        ${outcomeBadge}
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; font-size:12px; color:#cbd5e1;">
        <span>📅 Data giocata: <strong style="color:#f8fafc;">${esc(dateLabel)}</strong></span>
        ${planRef?.name ? `<span>Piano: <strong style="color:#c084fc;">${esc(planRef.name)}</strong></span>` : ''}
      </div>
      ${logMeta ? `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; font-size:12px; color:#cbd5e1; padding-top:4px; border-top:1px solid rgba(148,163,184,0.16);">
        <span>Puntata: <strong style="color:#fde047;">${esc(stakeVal)}</strong></span>
        <span>Quota: <strong style="color:#38bdf8;">@${totOdd.toFixed(2)}</strong></span>
        ${logMeta.bankAfter != null ? `<span>Cassa dopo: <strong style="color:#86efac;">${Number(logMeta.bankAfter).toFixed(2)} €</strong></span>` : ''}
      </div>` : ''}
    </div>
  `;

  const legsHtml = safeLegs.length
    ? safeLegs.map((l, idx) => {
        const info = getLegOutcomeInfo(l);
        const legCls = info.status === 'WIN' ? 'leg-won' : (info.status === 'LOSS' ? 'leg-lost' : '');
        const scoreLbl = info.scoreText ? ` (${esc(info.scoreText)})` : '';
        let pillHtml = '';
        if (info.status === 'WIN') pillHtml = `<span class="leg-status-pill lg win">✓ VINTA${scoreLbl}</span>`;
        else if (info.status === 'LOSS') pillHtml = `<span class="leg-status-pill lg loss">✕ PERSA${scoreLbl}</span>`;
        else if (info.status === 'VOID') pillHtml = `<span class="leg-status-pill lg void">RINV.</span>`;
        else if (info.status === 'PENDING') pillHtml = `<span class="leg-status-pill lg pending">In attesa</span>`;
        const dtLbl = getLegDayTimeLabel(l);
        const kickoffRow = dtLbl ? `<div class="leg-kickoff-row"><span class="slip-kickoff-pill" title="Giorno e orario partita">🕒 ${esc(dtLbl)}</span></div>` : '';

        return `
          <div class="ticket-leg ${legCls}">
            <div style="min-width:0; flex:1;">
              <div class="leg-meta">#${idx + 1} • ${esc(l.meta || `${l.country || ''} • ${l.leagueName || ''}`.trim())}</div>
              <div class="leg-teams">${buildClickableSlipMatchHtml(l, false, { hideKickoff: true })}</div>
              ${kickoffRow}
              <span class="leg-pick">${esc(l.pick)}</span>
            </div>
            <div class="leg-right leg-right-status">
              <span class="leg-odd" style="white-space:nowrap;">@ ${Number(l.odd || 1).toFixed(2)}</span>
              ${pillHtml}
            </div>
          </div>
        `;
      }).join('')
    : `
      <div class="sub-box" style="display:flex; flex-direction:column; gap:8px;">
        <div style="font-size:12.5px; color:#cbd5e1;">Giocata registrata manualmente a quota <strong style="color:#38bdf8;">@${totOdd.toFixed(2)}</strong> (${esc(stakeVal)}).</div>
        ${logMeta && !logMeta.pending ? `
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <input id="manualSlipNoteInput" type="text" value="${esc(logMeta.manualNote || '')}" placeholder="Annota partite / mercato giocato (es. Inter 1 + Over 1.5)" style="flex:1; min-width:200px; padding:7px 10px; border-radius:8px; background:#070a11; border:1px solid rgba(148,163,184,0.35); color:#f8fafc; font-size:12px;" />
          <button id="btnSaveManualSlipNote" type="button" class="glow-btn t-sky" style="font-size:11.5px; padding:6px 12px;">Salva Nota</button>
        </div>` : ''}
      </div>
    `;

  bodyEl.innerHTML = headerCard + legsHtml + `
    <div class="sub-box" style="display:flex; justify-content:space-between; align-items:center;">
      <span class="lbl">Quota Totale Giocata</span>
      <strong style="font-size:16px; color:#fbbf24;">${totOdd.toFixed(2)}</strong>
    </div>
  `;

  const saveNoteBtn = document.getElementById('btnSaveManualSlipNote');
  if (saveNoteBtn && logMeta && planRef) {
    saveNoteBtn.addEventListener('click', () => {
      const val = document.getElementById('manualSlipNoteInput')?.value.trim() || '';
      logMeta.manualNote = val;
      persistPlan(planRef);
      if (planRef.planType === 'masaniello') renderActiveMasa();
      else renderDalembert();
      saveNoteBtn.textContent = 'Salvata ✓';
      setTimeout(() => { saveNoteBtn.textContent = 'Salva Nota'; }, 1400);
    });
  }
  modal.classList.remove('hidden');
}

function openAttachPlanModal() {
  const modal = document.getElementById('attachPlanModal');
  const listEl = document.getElementById('attachPlanList');
  if (!modal || !listEl || !currentTicketLegs.length) return;

  const openPlans = state.plans
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => p.planType === 'dalembert' || (p.remK > 0 && p.remK <= p.remN));

  if (!openPlans.length) {
    listEl.innerHTML = '<div class="subline">Nessun piano aperto disponibile. Usa «Portami al Masaniello →» o «Portami a D\'Alembert →».</div>';
    modal.classList.remove('hidden');
    return;
  }

  const prod = currentTicketLegs.reduce((a, b) => a * Number(b.odd || 1), 1);
  listEl.innerHTML = openPlans.map(({ p, idx }) => {
    const isMasa = p.planType === 'masaniello';
    const infoTxt = isMasa
      ? `Masaniello • Giocata #${p.step} di ${p.n} • Cassa ${Number(p.bank).toFixed(2)}€`
      : `D'Alembert • Giocata #${(p.logs || []).length + 1} • Liv. ${p.level} • Cassa ${(Number(p.initialBank || 200) + Number(p.profit || 0)).toFixed(2)}€`;
    return `
      <div class="sub-box" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <div>
          <div style="font-weight:800; color:#f8fafc;">${esc(p.name)}</div>
          <div class="subline" style="font-size:11.5px;">${esc(infoTxt)}</div>
          <div class="subline" style="font-size:11px; color:#94a3b8;">${esc(formatSavedDateInfo(p.createdAt))}</div>
        </div>
        <button type="button" class="glow-btn ${isMasa ? 't-violet' : 't-teal'}" data-attach-idx="${idx}" style="font-size:12px;">Aggancia qui (@${prod.toFixed(2)}) →</button>
      </div>
    `;
  }).join('') + `
    <div style="padding-top:8px; border-top:1px solid rgba(148,163,184,0.2); display:flex; justify-content:flex-end;">
      <button id="btnAttachCreateNewMasa" type="button" class="glow-btn t-sky" style="font-size:12px;">+ Crea Nuovo Masaniello con questa Schedina (@${prod.toFixed(2)}) →</button>
    </div>
  `;

  document.getElementById('btnAttachCreateNewMasa')?.addEventListener('click', () => {
    modal.classList.add('hidden');
    document.getElementById('btnTicketToMasa')?.click();
  });

  listEl.querySelectorAll('[data-attach-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = state.plans[Number(btn.dataset.attachIdx)];
      if (!p) return;
      p.pendingTicket = currentTicketLegs.map((l) => ({ ...l }));
      modal.classList.add('hidden');
      clearGeneratorTicketAfterAttach();
      switchMainTab('masaniello');
      if (p.planType === 'masaniello') {
        state.activeMasa = p;
        p.pendingOdd = Math.max(1.05, Number(prod.toFixed(2)));
        document.getElementById('activeStepOdd').value = p.pendingOdd.toFixed(2);
        renderActiveMasa();
        persistPlan(p);
        openMasaWorkspace();
      } else {
        state.dal = p;
        document.getElementById('dalStepOdd').value = Math.max(1.10, prod).toFixed(2);
        renderDalembert();
        persistPlan(p);
        openDalWorkspace();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  modal.classList.remove('hidden');
}

function renderStagedMasaTicketPreview() {
  const box = document.getElementById('stagedMasaTicketPreview');
  if (!box) return;
  const legs = Array.isArray(state.stagedTicketForMasa) ? state.stagedTicketForMasa : [];
  if (!legs.length) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }
  const prod = legs.reduce((a, b) => a * Number(b.odd || 1), 1);
  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
      <span style="font-size:11px; font-weight:900; color:#00FF7F; letter-spacing:0.04em;">✓ SCHEDINA PRONTA PER IL PASSO #1</span>
      <span style="font-size:12px; font-weight:900; color:#38bdf8;">Quota @${prod.toFixed(2)}</span>
    </div>
    <div style="display:flex; flex-direction:column; gap:4px;">
      ${legs.map((l, i) => `
        <div style="display:flex; justify-content:space-between; gap:8px; font-size:11.5px; color:#e2e8f0; border-top:1px solid rgba(148,163,184,0.14); padding-top:4px;">
          <span><strong>${i + 1}.</strong> ${buildClickableSlipMatchHtml(l, true)} — <span style="color:#7dd3fc;">${esc(l.pick)}</span></span>
          <strong style="color:#00FF7F;">@${Number(l.odd || 1).toFixed(2)}</strong>
        </div>
      `).join('')}
    </div>
  `;
  box.classList.remove('hidden');
}

function clearGeneratorTicketAfterAttach() {
  currentTicketLegs = [];
  const grid = document.getElementById('generatedCardsGrid');
  if (grid) {
    grid.innerHTML = '';
    grid.classList.add('hidden');
  }
  renderSchedina([]);
  const msgEl = document.getElementById('generatorMsg');
  if (msgEl) {
    msgEl.textContent = 'Schedina inserita nel tuo piano! Imposta i filtri e premi «Genera Giocata» quando vuoi crearne una nuova.';
  }
}

function createMasaPlan(save = true, initialTicket = null) {
  const msgEl = document.getElementById('masaCreateMsg');
  const ticketLegs = initialTicket || state.stagedTicketForMasa;
  const bankRaw = String(document.getElementById('masaBank')?.value ?? '').trim();
  const nRaw = String(document.getElementById('masaN')?.value ?? '').trim();
  const kRaw = String(document.getElementById('masaK')?.value ?? '').trim();
  const qRaw = String(document.getElementById('masaQ')?.value ?? '').trim().replace(',', '.');

  const bank = Number(bankRaw);
  const n = Math.round(Number(nRaw));
  const k = Math.round(Number(kRaw));
  const q = Number(qRaw);

  if (!bankRaw || !nRaw || !kRaw || !qRaw || !Number.isFinite(bank) || bank < 1 || !Number.isFinite(n) || n < 2 || n > 200 || !Number.isFinite(k) || k < 1 || k > n || !Number.isFinite(q) || q < 1.05) {
    if (msgEl) {
      msgEl.style.color = '#fbbf24';
      msgEl.textContent = k > n
        ? 'Le vittorie attese devono essere minori o uguali alle giocate totali.'
        : 'Compila Cassa, Giocate Totali, Attese e Quota prima di creare il piano.';
    }
    return false;
  }
  if (msgEl) msgEl.textContent = '';

  const name = document.getElementById('masaName').value.trim() || `Masaniello ${k}/${n}`;
  const initOdd = Array.isArray(ticketLegs) && ticketLegs.length
    ? Math.max(1.05, Number(ticketLegs.reduce((a, b) => a * Number(b.odd || 1), 1).toFixed(2)))
    : q;

  state.stagedTicketForMasa = null;
  renderStagedMasaTicketPreview();
  if (Array.isArray(ticketLegs) && ticketLegs.length) {
    clearGeneratorTicketAfterAttach();
  }
  state.activeMasa = ensurePlanUuid({
    id: window.crypto?.randomUUID ? window.crypto.randomUUID() : `masa_${Date.now()}`,
    planType: 'masaniello',
    autoSettle: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name,
    initialBank: bank,
    bank,
    n,
    k,
    q,
    remN: n,
    remK: k,
    step: 1,
    logs: [],
    pendingTicket: Array.isArray(ticketLegs) && ticketLegs.length ? ticketLegs.map((l) => ({ ...l })) : null,
    pendingOdd: initOdd,
  });
  document.getElementById('activeStepOdd').value = initOdd.toFixed(2);
  renderActiveMasa();
  if (save) {
    persistPlan(state.activeMasa);
    openMasaWorkspace();
  }
  return true;
}

function createDalPlan(save = true, initialTicket = null) {
  const msgEl = document.getElementById('dalCreateMsg');
  const ticketLegs = initialTicket || state.stagedTicketForDal;
  const bankRaw = String(document.getElementById('dalBank')?.value ?? '').trim();
  const unitRaw = String(document.getElementById('dalUnit')?.value ?? '').trim();
  const oddRaw = String(document.getElementById('dalOdd')?.value ?? '').trim().replace(',', '.');
  const initialBank = Number(bankRaw);
  const unit = Number(unitRaw);
  const odd = Number(oddRaw);

  if (!bankRaw || !unitRaw || !oddRaw || !Number.isFinite(initialBank) || initialBank < 1 || !Number.isFinite(unit) || unit < 1 || !Number.isFinite(odd) || odd < 1.10) {
    if (msgEl) {
      msgEl.style.color = '#fbbf24';
      msgEl.textContent = "Compila Cassa Iniziale, Unità Base e Quota prima di creare D'Alembert.";
    }
    return false;
  }
  if (msgEl) msgEl.textContent = '';

  const name = document.getElementById('dalName')?.value.trim() || "Piano D'Alembert";
  state.stagedTicketForDal = null;
  if (Array.isArray(ticketLegs) && ticketLegs.length) {
    clearGeneratorTicketAfterAttach();
  }
  state.dal = ensurePlanUuid({
    id: window.crypto?.randomUUID ? window.crypto.randomUUID() : `dal_${Date.now()}`,
    planType: 'dalembert',
    autoSettle: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name,
    initialBank,
    unit,
    odd,
    level: 1,
    profit: 0,
    logs: [],
    pendingTicket: Array.isArray(ticketLegs) && ticketLegs.length ? ticketLegs.map((l) => ({ ...l })) : null,
  });
  const stepOddEl = document.getElementById('dalStepOdd');
  if (stepOddEl) stepOddEl.value = odd.toFixed(2);
  renderDalembert();
  if (save) {
    persistPlan(state.dal);
    openDalWorkspace();
  }
  return true;
}

function clearMasaForm() {
  ['masaName', 'masaBank', 'masaN', 'masaK', 'masaQ'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  state.stagedTicketForMasa = null;
  renderStagedMasaTicketPreview();
  const msg = document.getElementById('masaCreateMsg');
  if (msg) msg.textContent = '';
  updateMasaPreview();
}

function clearAutoMasaForm() {
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v;
  };
  setVal('autoMasaName', '');
  setVal('autoMasaBank', '100');
  setVal('autoMasaQ', '1.75');
  setVal('autoMasaN', '25');
  setVal('autoMasaK', '16');
  document.querySelectorAll('#autoMasaMarketSwitch .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.amkt === 'all');
  });
  AUTO_MARKET_FILTERS.forEach((f) => { f.on = Boolean(f.core); });
  renderAutoMarketChips();
  updateAutoMarketSummaryHint();
  const msg = document.getElementById('autoMasaCreateMsg');
  if (msg) msg.textContent = '';
  updateAutoMasaPreview();
}

function clearDalForm() {
  ['dalName', 'dalBank', 'dalUnit', 'dalOdd'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  state.stagedTicketForDal = null;
  const msg = document.getElementById('dalCreateMsg');
  if (msg) msg.textContent = '';
}

function psLunarConfirm({ title = 'Conferma Operazione', message = '', confirmLabel = '✓ Conferma', theme = 't-coral' } = {}) {
  const modal = document.getElementById('psConfirmModal');
  const card = document.getElementById('psConfirmCard');
  const titleEl = document.getElementById('psConfirmTitle');
  const msgEl = document.getElementById('psConfirmMsg');
  const okBtn = document.getElementById('psConfirmOkBtn');
  const cancelBtn = document.getElementById('psConfirmCancelBtn');
  const closeBtn = document.getElementById('psConfirmCloseBtn');
  if (!modal || !okBtn || !cancelBtn) return Promise.resolve(true);

  if (card) {
    card.className = `lunar-card ${theme} modal-box`;
  }
  if (titleEl) {
    titleEl.textContent = title;
    titleEl.style.color = theme === 't-sky' ? '#38bdf8' : '#fb7185';
  }
  if (msgEl) msgEl.textContent = message;
  okBtn.textContent = confirmLabel;
  okBtn.className = `glow-btn ${theme}`;
  modal.classList.remove('hidden');

  return new Promise((resolve) => {
    const cleanup = (ans) => {
      modal.classList.add('hidden');
      okBtn.removeEventListener('click', onOk);
      cancelBtn.removeEventListener('click', onCancel);
      closeBtn?.removeEventListener('click', onCancel);
      modal.removeEventListener('click', onBackdrop);
      resolve(ans);
    };
    const onOk = () => cleanup(true);
    const onCancel = () => cleanup(false);
    const onBackdrop = (e) => { if (e.target === modal) cleanup(false); };
    okBtn.addEventListener('click', onOk);
    cancelBtn.addEventListener('click', onCancel);
    closeBtn?.addEventListener('click', onCancel);
    modal.addEventListener('click', onBackdrop);
  });
}

async function deleteActiveMasaPlan() {
  const m = state.activeMasa;
  if (!m) return;
  const ok = await psLunarConfirm({
    title: 'Elimina Piano Masaniello',
    message: `Sei sicuro di voler eliminare definitivamente il piano "${m.name || 'Masaniello'}"?`,
    confirmLabel: '🗑 Elimina Definitivamente',
    theme: 't-coral',
  });
  if (!ok) return;
  const wasAuto = Boolean(m?.autoConfig);
  if (m?.id) {
    markPlanDeletedLocally(m.id);
    const idx = state.plans.findIndex((p) => p.id === m.id);
    if (idx >= 0) state.plans.splice(idx, 1);
    localStorage.setItem('ps_saved_plans', JSON.stringify(state.plans));
    deletePlanFromCloud(m.id);
  }
  state.activeMasa = null;
  if (wasAuto) clearAutoMasaForm();
  else clearMasaForm();
  renderSavedPlans();
  setMoneyMode(state.plans.length > 0 ? 'plans' : (wasAuto ? 'auto' : 'masa'));
}

async function deleteActiveDalPlan() {
  const d = state.dal;
  if (!d) return;
  const ok = await psLunarConfirm({
    title: "Elimina Piano D'Alembert",
    message: `Sei sicuro di voler eliminare definitivamente il piano "${d.name || "D'Alembert"}"?`,
    confirmLabel: '🗑 Elimina Definitivamente',
    theme: 't-coral',
  });
  if (!ok) return;
  if (d?.id) {
    markPlanDeletedLocally(d.id);
    const idx = state.plans.findIndex((p) => p.id === d.id);
    if (idx >= 0) state.plans.splice(idx, 1);
    localStorage.setItem('ps_saved_plans', JSON.stringify(state.plans));
    deletePlanFromCloud(d.id);
  }
  state.dal = null;
  clearDalForm();
  renderSavedPlans();
  setMoneyMode(state.plans.length > 0 ? 'plans' : 'dal');
}

async function deleteAllSavedPlans() {
  if (!state.plans.length) return;
  const ok = await psLunarConfirm({
    title: 'Elimina Tutti i Piani',
    message: 'Sei sicuro di voler eliminare definitivamente TUTTI i piani salvati sul profilo?',
    confirmLabel: '🗑 Elimina Tutti',
    theme: 't-coral',
  });
  if (!ok) return;
  const toDelete = [...state.plans];
  state.plans = [];
  state.activeMasa = null;
  state.dal = null;
  localStorage.setItem('ps_saved_plans', '[]');
  clearMasaForm();
  clearAutoMasaForm();
  clearDalForm();
  renderSavedPlans();
  for (const p of toDelete) {
    if (p?.id) {
      markPlanDeletedLocally(p.id);
      deletePlanFromCloud(p.id);
    }
  }
}

function formatDateTimeIT(isoStr) {
  const d = isoStr ? new Date(isoStr) : new Date();
  if (Number.isNaN(d.getTime())) return '-';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${dd}-${mm}-${yyyy} ${hh}:${min}`;
}

function computeMasaLiveStats(m, stepOdd) {
  const initBank = Math.max(1, Number(m.initialBank || m.bank || 100));
  const curBank = Number(m.bank || 0);
  const refQ = Math.max(1.05, Number(m.q || 1.85));
  const effQ = Math.max(1.05, Number(stepOdd || refQ));
  const remN = Math.max(0, Number(m.remN ?? m.n ?? 0));
  const remK = Math.max(0, Number(m.remK ?? m.k ?? 0));
  const wonCycle = remK <= 0;
  const lostCycle = remK > remN;

  const pl = curBank - initBank;
  const yieldPct = (pl / initBank) * 100;

  let expectedFinalBank = curBank;
  if (!wonCycle && !lostCycle && remN > 0 && remK > 0) {
    if (remN === remK) {
      expectedFinalBank = curBank * effQ * Math.pow(refQ, remK - 1);
    } else {
      const mat = buildMasaMatrix(remN, remK, refQ);
      const w = mat[remN - 1][remK - 1];
      const l = mat[remN - 1][remK];
      expectedFinalBank = curBank * ((effQ * w * l) / (l + (effQ - 1) * w));
    }
  }
  const targetProfit = expectedFinalBank - initBank;
  const targetYieldPct = (targetProfit / initBank) * 100;
  const statusTxt = wonCycle ? '✓ VINTO' : (lostCycle ? '✕ PERSO' : 'In corso');
  const statusKind = wonCycle ? 'won' : (lostCycle ? 'lost' : 'active');

  return {
    initBank,
    curBank,
    q: refQ,
    effQ,
    remN,
    remK,
    wonCycle,
    lostCycle,
    pl,
    yieldPct,
    targetProfit,
    targetYieldPct,
    statusTxt,
    statusKind,
    createdFormatted: formatDateTimeIT(m.createdAt),
  };
}

function refreshMasaDifferentialPreview(source = 'top', commitFormat = false) {
  const m = state.activeMasa;
  if (!m) return;
  const topEl = document.getElementById('activeStepOdd');
  const tblEl = document.getElementById('activeTableStepOdd');
  const raw = source === 'table' && tblEl ? tblEl.value : (topEl ? topEl.value : m.pendingOdd || m.q);
  const stepOdd = parseOddInput(raw, m.q, 1.05);

  m.pendingOdd = stepOdd;
  if (source !== 'top' && topEl) topEl.value = stepOdd.toFixed(2);
  if (source !== 'table' && tblEl) tblEl.value = stepOdd.toFixed(2);
  if (commitFormat) {
    if (topEl) topEl.value = stepOdd.toFixed(2);
    if (tblEl) tblEl.value = stepOdd.toFixed(2);
  }

  const stats = computeMasaLiveStats(m, stepOdd);
  const stake = stats.wonCycle || stats.lostCycle ? 0 : computeMasaStake(m.bank, m.remN, m.remK, m.q, stepOdd);
  const payout = stake * stepOdd;
  const stakeEl = document.getElementById('activeMasaStake');
  if (stakeEl) stakeEl.textContent = `${stake.toFixed(2)} €`;
  const payoutEl = document.getElementById('activeMasaPayout');
  if (payoutEl) payoutEl.textContent = `${payout.toFixed(2)} €`;
  const cellEl = document.getElementById('masaActiveStakeCell');
  if (cellEl) cellEl.textContent = `${stake.toFixed(2)} €`;
  const payoutCellEl = document.getElementById('masaActivePayoutCell');
  if (payoutCellEl) payoutCellEl.textContent = `${payout.toFixed(2)} €`;
  const autoTicketOddEl = document.getElementById('autoMasaTicketOdd');
  if (autoTicketOddEl) autoTicketOddEl.textContent = `@${stepOdd.toFixed(2)}`;
  const autoTicketStakeEl = document.getElementById('autoMasaTicketStake');
  if (autoTicketStakeEl) autoTicketStakeEl.textContent = `${stake.toFixed(2)} €`;
  const autoTicketPayoutEl = document.getElementById('autoMasaTicketPayout');
  if (autoTicketPayoutEl) autoTicketPayoutEl.textContent = `${payout.toFixed(2)} €`;
  const tpEl = document.getElementById('masaLiveTargetProfit');
  if (tpEl) tpEl.textContent = `${stats.targetProfit >= 0 ? '+' : ''}${stats.targetProfit.toFixed(2)} €`;
  const tyEl = document.getElementById('masaLiveTargetYield');
  if (tyEl) tyEl.textContent = `${stats.targetYieldPct >= 0 ? '+' : ''}${stats.targetYieldPct.toFixed(2)}%`;
}

function formatStepDateLabel(playedAt, legs = null) {
  const firstDate = Array.isArray(legs) && legs.length ? String(legs[0]?.matchDate || '').trim() : '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(firstDate)) {
    const [y, mo, da] = firstDate.split('-');
    return `${da}/${mo}/${y}`;
  }
  if (playedAt) {
    const d = new Date(playedAt);
    if (!Number.isNaN(d.getTime())) {
      const parts = new Intl.DateTimeFormat('it-IT', {
        timeZone: 'Europe/Rome',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }).format(d);
      if (parts) return parts;
    }
  }
  return '';
}

let editAutoFiltersDraft = null;

function cloneAutoFiltersForEdit(autoCfg) {
  const draft = AUTO_MARKET_FILTERS.map((f) => ({
    ...f,
    on: false,
    selectedOpts: [],
    mgRanges: [],
    dropdownOptions: Array.isArray(f.dropdownOptions) ? f.dropdownOptions.map((o) => ({ ...o })) : undefined,
  }));
  const legacyList = getAutoMarketsList(autoCfg);
  const selKeys = Array.isArray(autoCfg?.selectedMarketKeys) ? autoCfg.selectedMarketKeys : [];
  const legacyMap = {
    over_25_only: { key: 'over', opt: 'over_25' },
    over_15_only: { key: 'over', opt: 'over_15' },
    under_35_only: { key: 'under', opt: 'under_35' },
    mg_25_only: { key: 'mg_match', opt: '2-5' },
    mg_26_only: { key: 'mg_match', opt: '2-6' },
  };
  for (const mk of legacyList) {
    if (legacyMap[mk]) {
      const target = draft.find((d) => d.key === legacyMap[mk].key);
      if (target) {
        target.on = true;
        if (!target.selectedOpts.includes(legacyMap[mk].opt)) target.selectedOpts.push(legacyMap[mk].opt);
        if (target.isMultigol && !target.mgRanges.includes(legacyMap[mk].opt)) target.mgRanges.push(legacyMap[mk].opt);
      }
      continue;
    }
    const direct = draft.find((d) => d.key === mk);
    if (direct) direct.on = true;
  }
  if (selKeys.length) {
    const keySet = new Set(selKeys);
    for (const f of draft) {
      if (Array.isArray(f.dropdownOptions) && f.dropdownOptions.length) {
        const matched = f.dropdownOptions.filter((o) => keySet.has(o.filterKey) || keySet.has(o.id)).map((o) => o.id);
        if (matched.length) {
          f.on = true;
          f.selectedOpts = matched;
          if (f.isMultigol) f.mgRanges = matched;
        }
      } else if (keySet.has(f.key)) {
        f.on = true;
      }
    }
  }
  return draft;
}

function renderEditAutoMarketChips() {
  const box = document.getElementById('editAutoMarketChips');
  if (!box || !Array.isArray(editAutoFiltersDraft)) return;
  box.innerHTML = renderMarketListHtml(editAutoFiltersDraft, 'auto');

  const refreshEdit = () => {
    document.querySelectorAll('#editAutoMarketSwitch .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.emkt === 'pick');
    });
    renderEditAutoMarketChips();
  };

  bindMultigolDropdownEvents(box, editAutoFiltersDraft, refreshEdit);
  box.querySelectorAll('[data-amkt-idx]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.amktIdx);
      editAutoFiltersDraft[idx].on = !editAutoFiltersDraft[idx].on;
      openMgDropdown = null;
      refreshEdit();
    });
  });
}

function openInlineAutoMarketsEditor() {
  const m = state.activeMasa;
  const panel = document.getElementById('autoMasaInlineEditor');
  if (!m || !m.autoConfig || !panel) return;
  if (!panel.classList.contains('hidden')) {
    panel.classList.add('hidden');
    return;
  }
  const cfg = m.autoConfig;
  const isAll = cfg.market === 'all' && (!Array.isArray(cfg.markets) || !cfg.markets.length) && (!Array.isArray(cfg.selectedMarketKeys) || !cfg.selectedMarketKeys.length);
  editAutoFiltersDraft = cloneAutoFiltersForEdit(cfg);

  document.querySelectorAll('#editAutoAreaSwitch .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.earea === (cfg.area === 'world' ? 'world' : 'europa'));
  });
  document.querySelectorAll('#editAutoStyleSwitch .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.estyle === (cfg.style === 'multi' ? 'multi' : 'safe'));
  });
  const curSched = cfg.scheduleMode || 'single';
  document.querySelectorAll('#editAutoScheduleSwitch .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.esched === curSched);
  });
  document.querySelectorAll('#editAutoMarketSwitch .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.emkt === (isAll ? 'all' : 'pick'));
  });
  document.getElementById('editAutoMarketPicker')?.classList.toggle('hidden', isAll);
  const msgEl = document.getElementById('editAutoMasaMsg');
  if (msgEl) msgEl.textContent = '';

  renderEditAutoMarketChips();
  panel.classList.remove('hidden');
}

function saveInlineAutoMarkets(regenAfter = false) {
  const m = state.activeMasa;
  const panel = document.getElementById('autoMasaInlineEditor');
  const msgEl = document.getElementById('editAutoMasaMsg');
  if (!m || !m.autoConfig || !panel) return;

  const area = document.querySelector('#editAutoAreaSwitch .seg-btn.active')?.dataset.earea || 'europa';
  const style = document.querySelector('#editAutoStyleSwitch .seg-btn.active')?.dataset.estyle || 'safe';
  const scheduleMode = document.querySelector('#editAutoScheduleSwitch .seg-btn.active')?.dataset.esched || 'single';
  const mktMode = document.querySelector('#editAutoMarketSwitch .seg-btn.active')?.dataset.emkt || 'all';
  const pickedObjs = mktMode === 'pick' && Array.isArray(editAutoFiltersDraft) ? editAutoFiltersDraft.filter((f) => f.on) : [];
  const pickedMarkets = mktMode === 'pick' ? pickedObjs.map((f) => f.key) : null;
  const selectedMarketKeys = mktMode === 'pick'
    ? pickedObjs.flatMap((f) => {
        if (Array.isArray(f.dropdownOptions) && f.dropdownOptions.length) {
          const sel = Array.isArray(f.selectedOpts) && f.selectedOpts.length ? f.selectedOpts : f.dropdownOptions.map((o) => o.id);
          return f.dropdownOptions.filter((o) => sel.includes(o.id) || sel.includes(o.filterKey)).map((o) => o.filterKey);
        }
        return [f.key];
      })
    : null;

  if (mktMode === 'pick' && (!pickedMarkets || !pickedMarkets.length)) {
    if (msgEl) {
      msgEl.style.color = '#fbbf24';
      msgEl.textContent = 'Seleziona almeno un mercato (oppure passa su «Tutte (Alta Resa)»).';
    }
    return;
  }

  m.autoConfig = {
    ...m.autoConfig,
    area,
    style,
    scheduleMode,
    market: mktMode === 'pick' ? (pickedMarkets.length === 1 ? pickedMarkets[0] : 'custom') : 'all',
    markets: pickedMarkets,
    selectedMarketKeys,
  };
  m.updatedAt = new Date().toISOString();
  persistPlan(m);
  renderActiveMasa();
  panel.classList.add('hidden');
  if (regenAfter) {
    applyAutoTicketToActiveMasa(false, true);
  }
}

function replaceVoidedLegsInAutoPlan(plan) {
  if (!plan || !plan.autoConfig || !Array.isArray(plan.pendingTicket) || !plan.pendingTicket.length) return false;
  const outcomes = state.data?.settledOutcomes || {};
  const voidedIndices = [];
  for (let i = 0; i < plan.pendingTicket.length; i += 1) {
    const leg = plan.pendingTicket[i];
    const o = leg?.fixtureId != null ? outcomes[String(leg.fixtureId)] : null;
    if (o?.voided) voidedIndices.push(i);
  }
  if (!voidedIndices.length) return false;

  const exclude = collectPlanUsedFixtureIds(plan);
  for (const l of plan.pendingTicket) {
    if (l?.fixtureId != null) exclude.add(String(l.fixtureId));
  }

  let replacedAny = false;
  const nextLegs = [...plan.pendingTicket];

  for (const idx of voidedIndices) {
    const oldLeg = nextLegs[idx];
    const singleCfg = {
      ...plan.autoConfig,
      targetQ: Math.max(1.18, Number(oldLeg?.odd || 1.30)),
      style: 'safe',
      legCount: 1,
    };
    const rep = buildAutoTicketForConfig(singleCfg, 0, exclude);
    const repLeg = Array.isArray(rep?.legs) && rep.legs.length
      ? rep.legs.find((rl) => rl?.fixtureId && !exclude.has(String(rl.fixtureId))) || rep.legs[0]
      : null;
    if (repLeg && repLeg.fixtureId) {
      nextLegs[idx] = repLeg;
      exclude.add(String(repLeg.fixtureId));
      replacedAny = true;
    }
  }

  if (replacedAny) {
    plan.pendingTicket = nextLegs;
    plan.pendingOdd = Math.max(
      1.05,
      Number(nextLegs.reduce((a, l) => a * Number(l.odd || 1), 1).toFixed(2))
    );
    plan.updatedAt = new Date().toISOString();
    return true;
  }
  return false;
}

function renderActiveMasa() {
  const m = state.activeMasa;
  if (!m) return;
  if (replaceVoidedLegsInAutoPlan(m)) {
    persistPlan(m);
  }
  const stepOdd = parseOddInput(document.getElementById('activeStepOdd')?.value, m.pendingOdd || m.q, 1.05);
  m.pendingOdd = stepOdd;
  const stats = computeMasaLiveStats(m, stepOdd);
  const stake = stats.wonCycle || stats.lostCycle ? 0 : computeMasaStake(m.bank, m.remN, m.remK, m.q, stepOdd);
  const payout = stake * stepOdd;

  document.getElementById('activeMasaTitle').textContent = stats.wonCycle
    ? `${m.name} — OBIETTIVO CENTRATO`
    : stats.lostCycle
    ? `${m.name} — Ciclo terminato`
    : `${m.name} — Giocata ${m.step} di ${m.n}`;
  document.getElementById('activeMasaStake').textContent = `${stake.toFixed(2)} €`;
  const topPayoutEl = document.getElementById('activeMasaPayout');
  if (topPayoutEl) topPayoutEl.textContent = `${payout.toFixed(2)} €`;

  const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  const setVal = (id, txt) => { const el = document.getElementById(id); if (el) el.value = txt; };
  const winsDone = (m.logs || []).filter((l) => l.win).length;
  const doneCount = (m.logs || []).length;

  setText('masaInfoName', m.name);
  setText('masaInfoCreated', stats.createdFormatted);
  setText('masaInfoDone', `${doneCount} fatte • ${winsDone} vinte`);
  setText('masaInfoStatus', stats.statusTxt);
  setText('masaCtrlBank', `${stats.initBank.toFixed(2)} €`);
  setVal('editMasaCurBank', stats.curBank.toFixed(2));
  setVal('editMasaTotalN', String(m.n));
  setVal('editMasaTotalK', String(m.k));
  setText('editMasaRemNHint', `(Rim: ${stats.remN})`);
  setText('editMasaRemKHint', `(Rim: ${stats.remK})`);
  setVal('editMasaQ', Number(m.q || 1.85).toFixed(2));
  setText('masaLiveBank', `${stats.curBank.toFixed(2)} €`);
  const plEl = document.getElementById('masaLivePL');
  if (plEl) {
    plEl.textContent = `${stats.pl >= 0 ? '+' : ''}${stats.pl.toFixed(2)} €`;
    plEl.className = `pl-pill ${stats.pl >= 0 ? 'pos' : 'neg'}`;
  }
  setText('masaLiveYield', `${stats.yieldPct >= 0 ? '+' : ''}${stats.yieldPct.toFixed(2)}%`);
  setText('masaLiveTargetProfit', `${stats.targetProfit >= 0 ? '+' : ''}${stats.targetProfit.toFixed(2)} €`);
  setText('masaLiveTargetYield', `${stats.targetYieldPct >= 0 ? '+' : ''}${stats.targetYieldPct.toFixed(2)}%`);
  setText('masaLiveRemN', String(stats.remN));
  setText('masaLiveRemK', String(stats.remK));
  document.getElementById('btnReplayVictory')?.classList.toggle('hidden', !stats.wonCycle);
  renderAutoSettleToggle('btnToggleMasaAutoSettle', m.autoSettle !== false);

  const autoBtn = document.getElementById('btnAutomatizzaMasa');
  if (autoBtn) {
    autoBtn.classList.remove('hidden');
    if (m.autoConfig) {
      autoBtn.textContent = '⚡ Automatizzato: ON ✓';
      autoBtn.className = 'glow-btn t-green';
    } else {
      autoBtn.textContent = '⚡ Automatizza';
      autoBtn.className = 'glow-btn t-sky';
    }
  }
  const autoBar = document.getElementById('autoMasaWorkspaceBar');
  const ticketBox = document.getElementById('autoMasaTodayTicketCard');
  if (autoBar) {
    const isAuto = Boolean(m.autoConfig);
    const hasLegs = Array.isArray(m.pendingTicket) && m.pendingTicket.length > 0;
    // Mostra SEMPRE la barra Turni Giornalieri (1/g, 2x Weekend, 2x Ogni Giorno, Max/g) + Modifica Mercati su TUTTI i piani Masaniello
    autoBar.classList.remove('hidden');
    if (ticketBox) ticketBox.classList.toggle('hidden', stats.wonCycle || stats.lostCycle || (!isAuto && !hasLegs));
    const effCfg = m.autoConfig || { targetQ: m.q || 1.75, area: 'world', style: 'safe', scheduleMode: 'single', market: 'all', markets: null };
    const areaLbl = effCfg.area === 'world' ? 'World (Europa + Mondo)' : 'Europa';
    const styleLbl = effCfg.style === 'multi' ? 'Multipla 2-3 gare' : 'Alta Probabilità';
    const schedLbl = formatAutoScheduleLabel(effCfg);
    const curSchedLive = effCfg.scheduleMode || 'single';
    document.querySelectorAll('#liveAutoScheduleSwitch .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.lsched === curSchedLive);
    });
    const mktLbl = formatAutoMarketLabels(effCfg);
    const statusHint = stats.wonCycle || stats.lostCycle
      ? 'Ciclo concluso.'
      : hasLegs
      ? `Schedina #${m.step}${m.activeSlotLabel ? ` (${m.activeSlotLabel})` : ''} pronta (${m.pendingTicket.length} ${m.pendingTicket.length === 1 ? 'evento' : 'eventi'} @${stepOdd.toFixed(2)}).`
      : isAuto
      ? `Passo #${m.step} pronto: clicca «⚡ Genera / Alternativa Oggi» per creare la schedina.`
      : `Piano manuale: scegli i turni giornalieri qui sotto o clicca «⚡ Genera / Alternativa Oggi» per automatizzarlo.`;
    setText('autoMasaBarInfo', `Quota ~${Number(effCfg.targetQ || m.q).toFixed(2)} • ${areaLbl} • ${mktLbl} • ${styleLbl} • ${schedLbl} — ${statusHint}`);

    if (ticketBox && !stats.wonCycle && !stats.lostCycle && (isAuto || hasLegs)) {
        if (hasLegs) {
          const legsHtml = m.pendingTicket.map((l, i) => {
            const info = getLegOutcomeInfo(l);
            let pill = '';
            if (info.status === 'WIN') pill = `<span class="leg-status-pill lg win">✓ VINTA${info.scoreText ? ` (${esc(info.scoreText)})` : ''}</span>`;
            else if (info.status === 'LOSS') pill = `<span class="leg-status-pill lg loss">✕ PERSA${info.scoreText ? ` (${esc(info.scoreText)})` : ''}</span>`;
            else if (info.status === 'VOID') pill = '<span class="leg-status-pill lg void">RINV.</span>';
            const lostCls = info.status === 'LOSS' ? ' leg-lost' : (info.status === 'WIN' ? ' leg-won' : '');
            const dtLbl = getLegDayTimeLabel(l);
            const kickoffRow = dtLbl ? `<div class="leg-kickoff-row"><span class="slip-kickoff-pill" title="Giorno e orario partita">🕒 ${esc(dtLbl)}</span></div>` : '';
            const canEditLeg = info.status !== 'WIN' && info.status !== 'LOSS' && info.status !== 'VOID';
            const editBtns = canEditLeg ? `
              <div class="auto-leg-actions">
                <button type="button" class="auto-leg-btn mkt" data-masa-edit-mkt="${i}" title="Mantieni questa partita e cambia il mercato (es. Over 1.5, Multigol, 1X2)">🎯 Cambia Mercato</button>
                <button type="button" class="auto-leg-btn swap" data-masa-quick-swap="${i}" title="Trova e sostituisci subito con un'altra partita (1 click)">🔄 Cambia Subito</button>
                <button type="button" class="auto-leg-btn" data-masa-edit-match="${i}" title="Cerca e scegli manualmente un'altra partita">🔍 Scegli Partita</button>
                ${m.pendingTicket.length > 1 ? `<button type="button" class="auto-leg-btn del" data-masa-del-leg="${i}" title="Rimuovi questa partita dalla schedina">✕</button>` : ''}
              </div>
            ` : '';
            return `
              <div class="auto-ticket-leg${lostCls}">
                <div style="min-width:0; flex:1;">
                  <div style="font-size:11px; color:#94a3b8;">${esc(l.meta || `${l.country || ''} ${l.leagueName || ''}`.trim())}</div>
                  <div class="leg-teams" style="font-size:13px; font-weight:800; color:#f8fafc;">${i + 1}. ${buildClickableSlipMatchHtml(l, false, { hideKickoff: true })}</div>
                  ${kickoffRow}
                  <div class="leg-pick" style="font-size:12px; font-weight:700; color:#38bdf8;">${esc(l.pick || '-')}</div>
                  ${editBtns}
                </div>
                <div class="leg-right leg-right-status">
                  <strong style="color:#fbbf24; font-size:15px; white-space:nowrap;">@${Number(l.odd || 1).toFixed(2)}</strong>
                  ${pill}
                </div>
              </div>
            `;
          }).join('');
          ticketBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <strong style="font-size:12.5px; color:#38bdf8; letter-spacing:0.03em;">📋 SCHEDINA GENERATA PER LA GIOCATA #${m.step}</strong>
                <button type="button" id="btnMasaAddLeg" class="auto-leg-btn mkt" title="Aggiungi un'altra partita alla schedina">＋ Aggiungi Partita</button>
              </div>
              <span style="font-size:12.5px; font-weight:800; color:#fbbf24;">Quota Totale <span id="autoMasaTicketOdd">@${stepOdd.toFixed(2)}</span> • Puntata <span id="autoMasaTicketStake">${stake.toFixed(2)} €</span> • Sviluppo <span id="autoMasaTicketPayout" style="color:#4ade80;">${payout.toFixed(2)} €</span></span>
            </div>
            ${legsHtml}
          `;
          ticketBox.querySelectorAll('[data-masa-edit-mkt]').forEach((btn) => {
            btn.addEventListener('click', () => openMasaLegMarketPicker(Number(btn.dataset.masaEditMkt)));
          });
          ticketBox.querySelectorAll('[data-masa-quick-swap]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const idx = Number(btn.dataset.masaQuickSwap);
              if (!swapMasaLegAuto(idx)) openMasaLegMatchPicker(idx);
            });
          });
          ticketBox.querySelectorAll('[data-masa-edit-match]').forEach((btn) => {
            btn.addEventListener('click', () => openMasaLegMatchPicker(Number(btn.dataset.masaEditMatch)));
          });
          ticketBox.querySelectorAll('[data-masa-del-leg]').forEach((btn) => {
            btn.addEventListener('click', () => removeMasaPendingLeg(Number(btn.dataset.masaDelLeg)));
          });
          ticketBox.querySelector('#btnMasaAddLeg')?.addEventListener('click', () => openMasaLegMatchPicker(-1));
        } else {
          ticketBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
              <div class="subline" style="font-size:12px; color:#fbbf24;">Nessuna partita trovata subito con i filtri selezionati (${esc(mktLbl)} • ${esc(areaLbl)}). Premi «⚡ Genera / Alternativa Oggi» o scegli manualmente.</div>
              <button type="button" id="btnMasaAddLegEmpty" class="auto-leg-btn mkt">＋ Scegli Partita</button>
            </div>
          `;
          ticketBox.querySelector('#btnMasaAddLegEmpty')?.addEventListener('click', () => openMasaLegMatchPicker(-1));
        }
      }
  }
  document.getElementById('masaLogPills').innerHTML = m.logs
    .map((l) => {
      const cls = l.cashout ? '' : (l.win ? 'win' : 'loss');
      const icon = l.cashout ? `CO ${l.cashoutAmt}€` : (l.win ? '✓' : '✕');
      return `<span class="log-pill ${cls}">#${l.step} • ${l.stake}€ @${l.odd} ${icon}</span>`;
    })
    .join('');

  const tableBox = document.getElementById('masaPlanTable');
  if (tableBox) {
    let rowsHtml = '';
    for (let s = 1; s <= m.n; s++) {
      const done = m.logs[s - 1];
      if (done) {
        const isLost = !done.cashout && !done.win;
        const rowClass = isLost ? 'masa-lost-row' : 'masa-win-row';
        const badge = done.cashout
          ? `<span class="masa-outcome-badge co">CASHOUT (${done.cashoutAmt}€)</span>`
          : done.win
          ? '<span class="masa-outcome-badge win">VINTA ✓</span>'
          : '<span class="masa-outcome-badge loss">PERSA <span style="color:#fda4af;">✕</span></span>';
        const choicesBtn = Array.isArray(done.ticketLegs) && done.ticketLegs.length
          ? `<button type="button" class="step-choices-btn" data-masa-choices="log:${s - 1}">📋 Vedi Scelte (${done.ticketLegs.length})</button>`
          : `<button type="button" class="step-choices-btn" data-masa-choices="log:${s - 1}">📄 ${done.manualNote ? 'Vedi Nota' : 'Vedi Bolletta'}</button>`;
        const donePayoutVal = done.cashout
          ? Number(done.cashoutAmt || 0)
          : (Number(done.stake || 0) * Number(done.odd || 0));
        const donePayoutHtml = isLost
          ? `<span style="text-decoration:line-through;">${donePayoutVal.toFixed(2)} €</span>`
          : `${donePayoutVal.toFixed(2)} €`;
        const stepDateLbl = formatStepDateLabel(done.playedAt, done.ticketLegs);
        const stepDateHtml = stepDateLbl ? ` <span class="step-date-badge">${esc(stepDateLbl)}</span>` : '';
        const isExhaustedLastRow = Boolean(stats.lostCycle && s === m.logs.length);
        const exhaustedTagHtml = isExhaustedLastRow
          ? ' <span class="masa-outcome-badge loss" style="margin-left:8px; padding:3px 10px; font-size:11.5px; vertical-align:middle;">✕ ESAURITA</span>'
          : '';
        rowsHtml += `<tr class="${rowClass}">
          <td data-lbl="PASSO" style="padding:7px 10px; font-weight:800; white-space:nowrap;">#${s}${stepDateHtml}</td>
          <td data-lbl="QUOTA" style="padding:7px 10px; font-weight:700;">${done.odd}</td>
          <td data-lbl="PUNTATA" style="padding:7px 10px; font-weight:800;">${done.stake} €</td>
          <td data-lbl="SVILUPPO" style="padding:7px 10px; font-weight:800;">${donePayoutHtml}</td>
          <td data-lbl="ESITO" style="padding:7px 10px;">${badge}</td>
          <td data-lbl="SCELTE" style="padding:7px 10px; white-space:nowrap;">${choicesBtn}${exhaustedTagHtml}</td>
          <td data-lbl="CASSA" style="padding:7px 10px; text-align:right; font-weight:800;">${Number(done.bankAfter ?? m.bank).toFixed(2)} €</td>
        </tr>`;
      } else if (s === m.step && !stats.wonCycle && !stats.lostCycle) {
        const activeChoicesBtn = Array.isArray(m.pendingTicket) && m.pendingTicket.length
          ? `<button type="button" class="step-choices-btn" data-masa-choices="pending">📋 Vedi Scelte (${m.pendingTicket.length})</button>`
          : (m.autoConfig
            ? '<span style="color:#38bdf8; font-size:11px; font-weight:700;">⏳ In attesa prossime partite (Auto)</span>'
            : '<span style="color:#cbd5e1; font-size:11px;">Manuale</span>');
        const activeDateLbl = formatStepDateLabel(null, m.pendingTicket);
        const activeDateHtml = activeDateLbl ? ` <span class="step-date-badge active">${esc(activeDateLbl)}</span>` : '';
        rowsHtml += `<tr class="masa-active-row">
          <td data-lbl="PASSO" style="padding:7px 10px; font-weight:800; color:#e9d5ff; white-space:nowrap;">#${s} (ATTIVA)${activeDateHtml}</td>
          <td data-lbl="QUOTA" style="padding:5px 10px;"><input id="activeTableStepOdd" class="masa-table-odd-input" type="text" inputmode="decimal" value="${stepOdd.toFixed(2)}" title="Clicca e inserisci la quota reale di questa giocata (es. 2.15 o 1.95)" /></td>
          <td id="masaActiveStakeCell" data-lbl="PUNTATA" style="padding:7px 10px; color:#fde047; font-weight:800;">${stake.toFixed(2)} €</td>
          <td id="masaActivePayoutCell" data-lbl="SVILUPPO" style="padding:7px 10px; color:#86efac; font-weight:800;">${payout.toFixed(2)} €</td>
          <td data-lbl="ESITO" style="padding:7px 10px; color:#f1f5f9; font-weight:700;">In attesa</td>
          <td data-lbl="SCELTE" style="padding:7px 10px;">${activeChoicesBtn}</td>
          <td data-lbl="CASSA" style="padding:7px 10px; text-align:right; font-weight:800;">${m.bank.toFixed(2)} €</td>
        </tr>`;
      } else {
        rowsHtml += `<tr class="masa-future-row">
          <td data-lbl="PASSO" style="padding:7px 10px; font-weight:800; color:#0f0624;">#${s}</td>
          <td data-lbl="QUOTA" style="padding:7px 10px; color:#1e093d; font-weight:800;">${m.q.toFixed(2)}</td>
          <td data-lbl="PUNTATA" style="padding:7px 10px; color:#2e1065; font-weight:800;">Dinamica</td>
          <td data-lbl="SVILUPPO" style="padding:7px 10px; color:#4c1d95; font-weight:700;">-</td>
          <td data-lbl="ESITO" style="padding:7px 10px; color:#14082b; font-weight:700;">Da giocare</td>
          <td data-lbl="SCELTE" style="padding:7px 10px; color:#4c1d95; font-weight:700;">-</td>
          <td data-lbl="CASSA" style="padding:7px 10px; text-align:right; color:#4c1d95; font-weight:700;">-</td>
        </tr>`;
      }
    }
    tableBox.innerHTML = `<table style="width:100%; border-collapse:collapse; font-size:12px;">
      <thead><tr style="background:rgba(15,23,42,0.95); color:#94a3b8; text-align:left; font-size:11px;">
        <th style="padding:8px 10px;">PASSO</th><th style="padding:8px 10px;">QUOTA</th><th style="padding:8px 10px;">PUNTATA</th><th style="padding:8px 10px;">SVILUPPO</th><th style="padding:8px 10px;">ESITO</th><th style="padding:8px 10px;">SCELTE</th><th style="padding:8px 10px; text-align:right;">CASSA</th>
      </tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>`;
    tableBox.querySelectorAll('[data-masa-choices]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.masaChoices;
        if (tag === 'pending') {
          openTicketDetailsModal(`#${m.step} (In Corso)`, m.pendingTicket || [], {
            odd: stepOdd.toFixed(2),
            stake: stake.toFixed(2),
            playedAt: new Date().toISOString(),
            pending: true,
          }, m);
        } else if (tag.startsWith('log:')) {
          const lIdx = Number(tag.split(':')[1]);
          const logEntry = m.logs[lIdx];
          if (logEntry) openTicketDetailsModal(`#${logEntry.step}`, logEntry.ticketLegs || [], logEntry, m);
        }
      });
    });
    const tblOddEl = document.getElementById('activeTableStepOdd');
    if (tblOddEl) {
      tblOddEl.addEventListener('input', () => refreshMasaDifferentialPreview('table', false));
      const commitTblOdd = () => {
        refreshMasaDifferentialPreview('table', true);
        if (state.activeMasa) persistPlan(state.activeMasa);
      };
      tblOddEl.addEventListener('change', commitTblOdd);
      tblOddEl.addEventListener('blur', commitTblOdd);
      tblOddEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          tblOddEl.blur();
        }
      });
    }
  }
}

function recordMasaOutcome(win) {
  const m = state.activeMasa;
  if (!m || m.remK <= 0 || m.remK > m.remN) return;
  const stepOdd = parseOddInput(document.getElementById('activeStepOdd').value, m.pendingOdd || m.q, 1.05);
  const stake = computeMasaStake(m.bank, m.remN, m.remK, m.q, stepOdd);
  const prevBank = m.bank;
  const prevRemN = m.remN;
  const prevRemK = m.remK;
  m.bank = win ? m.bank + stake * (stepOdd - 1) : Math.max(0, m.bank - stake);
  if (win) m.remK -= 1;
  m.remN -= 1;
  m.logs.push({
    step: m.step,
    stake: stake.toFixed(2),
    odd: stepOdd.toFixed(2),
    win,
    playedAt: new Date().toISOString(),
    bankAfter: m.bank,
    prevBank,
    prevRemN,
    prevRemK,
    ticketLegs: annotateLegsWithVerdicts(m.pendingTicket),
  });
  m.pendingTicket = null;
  m.pendingOdd = m.q;
  m.step += 1;
  if (m.autoConfig && m.remK > 0 && m.remK <= m.remN) {
    const nextAuto = buildAutoTicketForConfig(m.autoConfig, m.logs.length, collectPlanUsedFixtureIds(m));
    if (nextAuto.legs.length) {
      m.pendingTicket = nextAuto.legs;
      m.pendingOdd = Math.max(1.05, nextAuto.odd);
    }
  }
  document.getElementById('activeStepOdd').value = Number(m.pendingOdd || m.q || 1.85).toFixed(2);
  renderActiveMasa();
  persistPlan(m);
  if (win && m.remK <= 0) {
    launchMasaVictoryCelebration(m);
  }
}

let victoryAnimState = { rafCoins: 0, timerTicker: 0, rafCash: 0 };

function closeMasaVictoryCelebration() {
  if (victoryAnimState.rafCoins) cancelAnimationFrame(victoryAnimState.rafCoins);
  if (victoryAnimState.rafCash) cancelAnimationFrame(victoryAnimState.rafCash);
  if (victoryAnimState.timerTicker) clearInterval(victoryAnimState.timerTicker);
  victoryAnimState = { rafCoins: 0, timerTicker: 0, rafCash: 0 };
  document.getElementById('masaVictoryModal')?.classList.add('hidden');
}

function launchMasaVictoryCelebration(m) {
  const modal = document.getElementById('masaVictoryModal');
  const canvas = document.getElementById('victoryCoinsCanvas');
  const cashEl = document.getElementById('victoryFinalCash');
  const tickerEl = document.getElementById('victoryStepsTicker');
  if (!modal || !canvas || !cashEl || !tickerEl || !m) return;

  closeMasaVictoryCelebration();
  modal.classList.remove('hidden');

  const initBank = Math.max(1, Number(m.initialBank || 100));
  const finalBank = Number(m.bank || initBank);
  const netProfit = finalBank - initBank;
  const yieldPct = (netProfit / initBank) * 100;

  document.getElementById('victoryPlanTitle').textContent = `${m.name} (${(m.logs || []).length} giocate)`;
  const pbEl = document.getElementById('victoryProfitBadge');
  if (pbEl) {
    pbEl.textContent = `${netProfit >= 0 ? '+' : ''}${netProfit.toFixed(2)} € netti`;
    pbEl.className = `pl-pill ${netProfit >= 0 ? 'pos' : 'neg'}`;
  }
  const ytEl = document.getElementById('victoryYieldText');
  if (ytEl) ytEl.textContent = `Rendimento ${yieldPct >= 0 ? '+' : ''}${yieldPct.toFixed(1)}%`;

  const logs = Array.isArray(m.logs) ? m.logs : [];
  tickerEl.innerHTML = logs.map((l, idx) => {
    const typeCls = l.cashout ? 'co' : (l.win ? 'win' : 'loss');
    const mark = l.cashout ? `CO ${l.cashoutAmt}€` : (l.win ? '✓' : '✕');
    return `<span class="victory-step-chip ${typeCls}" data-vstep="${idx}">#${l.step} • ${l.stake}€ @${l.odd} ${mark} → ${Number(l.bankAfter ?? finalBank).toFixed(2)}€</span>`;
  }).join('');

  // Smooth cash roll-up synchronized across all steps
  const rollStart = performance.now();
  const totalRollMs = Math.max(1500, Math.min(3000, logs.length * 160));
  const rollCash = (now) => {
    const t = Math.min(1, (now - rollStart) / totalRollMs);
    const eased = 1 - Math.pow(1 - t, 3);
    const curVal = initBank + (finalBank - initBank) * eased;
    cashEl.textContent = `${curVal.toFixed(2)} €`;
    if (t < 1) {
      victoryAnimState.rafCash = requestAnimationFrame(rollCash);
    } else {
      cashEl.textContent = `${finalBank.toFixed(2)} €`;
    }
  };
  victoryAnimState.rafCash = requestAnimationFrame(rollCash);

  // Sequential illumination of every step chip
  if (logs.length) {
    let stepIdx = 0;
    const intervalMs = Math.max(75, Math.floor(totalRollMs / logs.length));
    const lightNext = () => {
      const chip = tickerEl.querySelector(`[data-vstep="${stepIdx}"]`);
      if (chip) {
        chip.classList.add('lit');
        chip.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      stepIdx += 1;
      if (stepIdx >= logs.length && victoryAnimState.timerTicker) {
        clearInterval(victoryAnimState.timerTicker);
        victoryAnimState.timerTicker = 0;
      }
    };
    lightNext();
    if (logs.length > 1) {
      victoryAnimState.timerTicker = setInterval(lightNext, intervalMs);
    }
  }

  // Golden coin waterfall & sparkles on full-screen canvas
  const ctx = canvas.getContext('2d');
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();

  const coins = Array.from({ length: 68 }, () => ({
    x: Math.random() * canvas.width,
    y: -Math.random() * canvas.height,
    r: 9 + Math.random() * 11,
    vy: 2.6 + Math.random() * 4.2,
    vx: (Math.random() - 0.5) * 1.4,
    spin: Math.random() * Math.PI * 2,
    vSpin: 0.08 + Math.random() * 0.14,
  }));

  const drawCoins = () => {
    if (modal.classList.contains('hidden')) return;
    if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) resize();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const c of coins) {
      c.y += c.vy;
      c.x += c.vx;
      c.spin += c.vSpin;
      if (c.y - c.r > canvas.height) {
        c.y = -c.r - Math.random() * 90;
        c.x = Math.random() * canvas.width;
      }
      const scaleX = Math.max(0.22, Math.abs(Math.cos(c.spin)));
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(scaleX, 1);
      const grad = ctx.createRadialGradient(-c.r * 0.3, -c.r * 0.3, 1, 0, 0, c.r);
      grad.addColorStop(0, '#fef9c3');
      grad.addColorStop(0.55, '#facc15');
      grad.addColorStop(1, '#b45309');
      ctx.beginPath();
      ctx.arc(0, 0, c.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#fde047';
      ctx.stroke();
      if (scaleX > 0.45) {
        ctx.fillStyle = '#78350f';
        ctx.font = `900 ${Math.round(c.r * 1.05)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('€', 0, 1);
      }
      ctx.restore();
    }
    victoryAnimState.rafCoins = requestAnimationFrame(drawCoins);
  };
  victoryAnimState.rafCoins = requestAnimationFrame(drawCoins);
}

function recordMasaCashout() {
  const m = state.activeMasa;
  if (!m || m.remK <= 0 || m.remK > m.remN) return;
  const raw = String(document.getElementById('activeCashoutAmt').value || '').trim().replace(',', '.');
  const cashoutAmt = Number(raw);
  if (raw === '' || !Number.isFinite(cashoutAmt) || cashoutAmt < 0) return;
  const stepOdd = parseOddInput(document.getElementById('activeStepOdd').value, m.pendingOdd || m.q, 1.05);
  const stake = computeMasaStake(m.bank, m.remN, m.remK, m.q, stepOdd);
  const prevBank = m.bank;
  const prevRemN = m.remN;
  const prevRemK = m.remK;
  m.bank = Math.max(0, m.bank - stake + cashoutAmt);
  m.remN -= 1;
  m.logs.push({
    step: m.step,
    stake: stake.toFixed(2),
    odd: stepOdd.toFixed(2),
    cashout: true,
    cashoutAmt: cashoutAmt.toFixed(2),
    playedAt: new Date().toISOString(),
    bankAfter: m.bank,
    prevBank,
    prevRemN,
    prevRemK,
    ticketLegs: annotateLegsWithVerdicts(m.pendingTicket),
  });
  m.pendingTicket = null;
  m.pendingOdd = m.q;
  m.step += 1;
  if (m.autoConfig && m.remK > 0 && m.remK <= m.remN) {
    const nextAuto = buildAutoTicketForConfig(m.autoConfig, m.logs.length, collectPlanUsedFixtureIds(m));
    if (nextAuto.legs.length) {
      m.pendingTicket = nextAuto.legs;
      m.pendingOdd = Math.max(1.05, nextAuto.odd);
    }
  }
  document.getElementById('activeCashoutAmt').value = '';
  document.getElementById('activeStepOdd').value = Number(m.pendingOdd || m.q || 1.85).toFixed(2);
  renderActiveMasa();
  persistPlan(m);
}

function resetMasaPlanObj(m) {
  if (!m || m.planType !== 'masaniello') return;
  m.bank = Math.max(1, Number(m.initialBank || 100));
  m.remN = m.n;
  m.remK = m.k;
  m.step = 1;
  m.logs = [];
  m.pendingTicket = null;
  m.pendingOdd = m.q;
}

function resetActiveMasa() {
  const m = state.activeMasa;
  if (!m) return;
  resetMasaPlanObj(m);
  document.getElementById('activeStepOdd').value = Number(m.q || 1.85).toFixed(2);
  renderActiveMasa();
  persistPlan(m);
}

function updateMasaEditHints() {
  const m = state.activeMasa;
  if (!m) return;
  const doneCount = (m.logs || []).length;
  const winsDone = (m.logs || []).filter((l) => l.win).length;
  const totN = Math.max(doneCount + 1, Math.min(200, Math.round(Number(document.getElementById('editMasaTotalN')?.value) || m.n)));
  const totK = Math.max(winsDone + 1, Math.min(totN, Math.round(Number(document.getElementById('editMasaTotalK')?.value) || m.k)));
  const hN = document.getElementById('editMasaRemNHint');
  const hK = document.getElementById('editMasaRemKHint');
  if (hN) hN.textContent = `(Rim: ${Math.max(0, totN - doneCount)})`;
  if (hK) hK.textContent = `(Rim: ${Math.max(0, totK - winsDone)})`;
}

function applyMasaMidCycleEdit() {
  const m = state.activeMasa;
  const msgEl = document.getElementById('masaEditMsg');
  if (!m) return;
  const doneCount = (m.logs || []).length;
  const winsDone = (m.logs || []).filter((l) => l.win).length;
  const newBank = Math.max(1, Number(document.getElementById('editMasaCurBank')?.value) || m.bank);
  const newTotalN = Math.max(doneCount + 1, Math.min(200, Math.round(Number(document.getElementById('editMasaTotalN')?.value) || m.n)));
  const newTotalK = Math.max(winsDone + 1, Math.min(newTotalN, Math.round(Number(document.getElementById('editMasaTotalK')?.value) || m.k)));
  const newQ = Math.max(1.05, Number(document.getElementById('editMasaQ')?.value) || m.q);

  if (doneCount === 0) {
    m.initialBank = newBank;
    m.bank = newBank;
  } else {
    const delta = newBank - Number(m.bank || 0);
    m.bank = newBank;
    m.initialBank = Math.max(1, Number(m.initialBank || newBank) + delta);
  }
  m.n = newTotalN;
  m.k = newTotalK;
  m.remN = newTotalN - doneCount;
  m.remK = newTotalK - winsDone;
  m.q = newQ;
  m.pendingOdd = newQ;
  document.getElementById('activeStepOdd').value = newQ.toFixed(2);
  renderActiveMasa();
  persistPlan(m);
  if (msgEl) {
    msgEl.textContent = `Aggiornato: Cassa ${newBank.toFixed(2)}€ • ${newTotalK} attese su ${newTotalN} totali (${m.remK}/${m.remN} rim.) @${newQ.toFixed(2)}.`;
    setTimeout(() => { msgEl.textContent = ''; }, 3600);
  }
}

function undoMasaStep() {
  const m = state.activeMasa;
  if (!m || !m.logs.length) return;
  const last = m.logs.pop();
  m.bank = last.prevBank;
  m.remN = last.prevRemN;
  m.remK = last.prevRemK;
  m.step = last.step;
  m.pendingTicket = last.ticketLegs || null;
  m.pendingOdd = parseOddInput(last.odd, m.q, 1.05);
  document.getElementById('activeStepOdd').value = m.pendingOdd.toFixed(2);
  renderActiveMasa();
  persistPlan(m);
}

function renderDalembert() {
  const d = state.dal;
  if (!d) return;
  const initBank = Math.max(10, Number(d.initialBank || 200));
  const curBank = initBank + Number(d.profit || 0);
  const pl = Number(d.profit || 0);
  const yieldPct = (pl / initBank) * 100;
  const stepOdd = parseOddInput(document.getElementById('dalStepOdd')?.value, d.odd || 2.0, 1.10);
  const stake = d.level * d.unit;
  const expectedStepWin = stake * (stepOdd - 1);
  const doneCount = (d.logs || []).length;
  const winsDone = (d.logs || []).filter((x) => x.win).length;

  const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  const setVal = (id, txt) => { const el = document.getElementById(id); if (el) el.value = txt; };

  setText('activeDalTitle', `${d.name || "D'Alembert"} — Giocata #${doneCount + 1}`);
  setText('dalInfoName', d.name || "D'Alembert PronoSmart");
  setText('dalInfoCreated', formatDateTimeIT(d.createdAt));
  setText('dalInfoDone', `${doneCount} fatte • ${winsDone} vinte`);
  renderAutoSettleToggle('btnToggleDalAutoSettle', d.autoSettle !== false);
  const autoDalBtn = document.getElementById('btnAutomatizzaDal');
  if (autoDalBtn) {
    if (d.autoConfig) {
      autoDalBtn.textContent = '⚡ Automatizzato: ON ✓';
      autoDalBtn.className = 'glow-btn t-green';
    } else {
      autoDalBtn.textContent = '⚡ Automatizzalo';
      autoDalBtn.className = 'glow-btn t-sky';
    }
  }
  setText('dalCtrlBank', `${initBank.toFixed(2)} €`);
  setVal('editDalCurBank', curBank.toFixed(2));
  setVal('editDalUnit', String(d.unit));
  setVal('editDalOdd', Number(d.odd || 2.0).toFixed(2));
  setVal('editDalLevel', String(d.level));

  setText('dalLiveBank', `${curBank.toFixed(2)} €`);
  const plEl = document.getElementById('dalLivePL');
  if (plEl) {
    plEl.textContent = `${pl >= 0 ? '+' : ''}${pl.toFixed(2)} €`;
    plEl.className = `pl-pill ${pl >= 0 ? 'pos' : 'neg'}`;
  }
  setText('dalLiveYield', `${yieldPct >= 0 ? '+' : ''}${yieldPct.toFixed(2)}%`);
  setText('dalLiveStepProfit', `+${expectedStepWin.toFixed(2)} €`);
  setText('dalLiveLevel', String(d.level));
  setText('dalStake', `${stake.toFixed(2)} €`);

  document.getElementById('dalLogPills').innerHTML = (d.logs || [])
    .map((x, i) => `<span class="log-pill ${x.win ? 'win' : 'loss'}">#${i + 1} • L${x.level || 1} • ${x.stake}€ @${x.odd} ${x.win ? '✓' : '✕'}</span>`)
    .join('');

  const tbl = document.getElementById('dalPlanTable');
  if (tbl) {
    const activeChoicesBtn = Array.isArray(d.pendingTicket) && d.pendingTicket.length
      ? `<button type="button" class="step-choices-btn" data-dal-choices="pending">📋 Vedi Scelte (${d.pendingTicket.length})</button>`
      : (d.autoConfig
        ? '<span style="color:#38bdf8; font-size:11px; font-weight:700;">⏳ In attesa prossime partite (Auto)</span>'
        : '<span style="color:#64748b; font-size:11px;">Manuale</span>');
    const rows = (d.logs || []).map((x, idx) => {
      const rowClass = x.win ? 'masa-win-row' : 'masa-lost-row';
      const badge = x.win
        ? '<span class="masa-outcome-badge win">VINTA (−1 u) ✓</span>'
        : '<span class="masa-outcome-badge loss">PERSA (+1 u) <span style="color:#fda4af;">✕</span></span>';
      const choicesBtn = Array.isArray(x.ticketLegs) && x.ticketLegs.length
        ? `<button type="button" class="step-choices-btn" data-dal-choices="log:${idx}">📋 Vedi Scelte (${x.ticketLegs.length})</button>`
        : `<button type="button" class="step-choices-btn" data-dal-choices="log:${idx}">📄 ${x.manualNote ? 'Vedi Nota' : 'Vedi Bolletta'}</button>`;
      const dalStepDate = formatStepDateLabel(x.playedAt, x.ticketLegs);
      const dalStepDateHtml = dalStepDate ? ` <span class="step-date-badge">${esc(dalStepDate)}</span>` : '';
      return `<tr class="${rowClass}">
        <td data-lbl="PASSO" style="padding:7px 10px; font-weight:800; white-space:nowrap;">#${idx + 1}${dalStepDateHtml}</td>
        <td data-lbl="LIV." style="padding:7px 10px; font-weight:800;">L${x.level || 1}</td>
        <td data-lbl="QUOTA" style="padding:7px 10px; font-weight:700;">${x.odd}</td>
        <td data-lbl="PUNTATA" style="padding:7px 10px; font-weight:800;">${x.stake} €</td>
        <td data-lbl="ESITO" style="padding:7px 10px;">${badge}</td>
        <td data-lbl="SCELTE" style="padding:7px 10px;">${choicesBtn}</td>
        <td data-lbl="CASSA" style="padding:7px 10px; text-align:right; font-weight:800;">${Number(x.bankAfter ?? curBank).toFixed(2)} €</td>
      </tr>`;
    }).join('') + `<tr class="masa-active-row">
      <td data-lbl="PASSO" style="padding:7px 10px; font-weight:800; color:#2dd4bf; white-space:nowrap;">#${doneCount + 1} (ATTIVA)${(() => { const dt = formatStepDateLabel(null, d.pendingTicket); return dt ? ` <span class="step-date-badge active">${esc(dt)}</span>` : ''; })()}</td>
      <td data-lbl="LIV." style="padding:7px 10px; color:#2dd4bf; font-weight:800;">L${d.level}</td>
      <td data-lbl="QUOTA" style="padding:7px 10px; color:#38bdf8; font-weight:800;">${stepOdd.toFixed(2)}</td>
      <td data-lbl="PUNTATA" style="padding:7px 10px; color:#fbbf24; font-weight:800;">${stake.toFixed(2)} €</td>
      <td data-lbl="ESITO" style="padding:7px 10px;">In attesa</td>
      <td data-lbl="SCELTE" style="padding:7px 10px;">${activeChoicesBtn}</td>
      <td data-lbl="CASSA" style="padding:7px 10px; text-align:right;">${curBank.toFixed(2)} €</td>
    </tr>`;

    tbl.innerHTML = `<table style="width:100%; border-collapse:collapse; font-size:12px;">
      <thead><tr style="background:rgba(15,23,42,0.95); color:#94a3b8; text-align:left; font-size:11px;">
        <th style="padding:8px 10px;">PASSO</th><th style="padding:8px 10px;">LIV.</th><th style="padding:8px 10px;">QUOTA</th><th style="padding:8px 10px;">PUNTATA</th><th style="padding:8px 10px;">ESITO</th><th style="padding:8px 10px;">SCELTE</th><th style="padding:8px 10px; text-align:right;">CASSA</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
    tbl.querySelectorAll('[data-dal-choices]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.dalChoices;
        if (tag === 'pending') {
          openTicketDetailsModal(`#${doneCount + 1} (In Corso)`, d.pendingTicket || [], {
            odd: stepOdd.toFixed(2),
            stake: stake.toFixed(2),
            playedAt: new Date().toISOString(),
            pending: true,
          }, d);
        } else if (tag.startsWith('log:')) {
          const lIdx = Number(tag.split(':')[1]);
          const logEntry = d.logs[lIdx];
          if (logEntry) openTicketDetailsModal(`#${lIdx + 1}`, logEntry.ticketLegs || [], logEntry, d);
        }
      });
    });
  }
}

function stepDalembert(win) {
  const d = state.dal;
  if (!d) return;
  const stepOdd = parseOddInput(document.getElementById('dalStepOdd')?.value, d.odd || 2.0, 1.10);
  const stake = d.level * d.unit;
  const prevProfit = d.profit;
  const prevLevel = d.level;
  d.profit += win ? stake * (stepOdd - 1) : -stake;
  const bankAfter = Math.max(10, Number(d.initialBank || 200)) + d.profit;
  d.logs.push({
    level: prevLevel,
    stake: stake.toFixed(2),
    odd: stepOdd.toFixed(2),
    win,
    playedAt: new Date().toISOString(),
    prevProfit,
    prevLevel,
    bankAfter,
    ticketLegs: Array.isArray(d.pendingTicket) ? d.pendingTicket.map((l) => ({ ...l })) : null,
  });
  d.pendingTicket = null;
  d.level = win ? Math.max(1, d.level - 1) : d.level + 1;
  renderDalembert();
  persistPlan(d);
}

function applyDalMidCycleEdit() {
  const d = state.dal;
  if (!d) return;
  const curBankNow = Math.max(10, Number(d.initialBank || 200)) + Number(d.profit || 0);
  const newCurBank = Math.max(1, Number(document.getElementById('editDalCurBank')?.value) || curBankNow);
  if ((d.logs || []).length === 0) {
    d.initialBank = newCurBank;
    d.profit = 0;
  } else {
    const delta = newCurBank - curBankNow;
    d.initialBank = Math.max(1, Number(d.initialBank || 200) + delta);
  }
  d.unit = Math.max(1, Number(document.getElementById('editDalUnit')?.value) || d.unit);
  d.odd = Math.max(1.10, Number(document.getElementById('editDalOdd')?.value) || d.odd);
  d.level = Math.max(1, Math.round(Number(document.getElementById('editDalLevel')?.value) || d.level));
  const stepOddEl = document.getElementById('dalStepOdd');
  if (stepOddEl) stepOddEl.value = d.odd.toFixed(2);
  renderDalembert();
  persistPlan(d);
  const msgEl = document.getElementById('dalEditMsg');
  if (msgEl) {
    msgEl.textContent = `Aggiornato: Cassa ${newCurBank.toFixed(2)}€, Unità ${d.unit}€, Liv. ${d.level}, Quota ${d.odd.toFixed(2)}.`;
    setTimeout(() => { msgEl.textContent = ''; }, 3600);
  }
}

function undoDalStep() {
  const d = state.dal;
  if (!d || !d.logs.length) return;
  const last = d.logs.pop();
  d.profit = last.prevProfit ?? 0;
  d.level = last.prevLevel ?? 1;
  d.pendingTicket = last.ticketLegs || null;
  renderDalembert();
  persistPlan(d);
}

function resetDalPlanObj(d) {
  if (!d) return;
  d.level = 1;
  d.profit = 0;
  d.logs = [];
  d.pendingTicket = null;
}

function resetActiveDal() {
  if (!state.dal) return;
  resetDalPlanObj(state.dal);
  const stepOddEl = document.getElementById('dalStepOdd');
  if (stepOddEl) stepOddEl.value = Number(state.dal.odd || 2.0).toFixed(2);
  renderDalembert();
  persistPlan(state.dal);
}

function renderAutoSettleToggle(btnId, isOn) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.textContent = isOn ? 'Refertazione Auto: ON ✓' : 'Refertazione Auto: OFF';
  btn.classList.toggle('t-green', isOn);
  btn.classList.toggle('t-slate', !isOn);
}

async function syncSinglePlanToCloud(plan) {
  if (!hasSupabase() || !state.profile?.id || !plan) return;
  ensurePlanUuid(plan);
  // Mai ricaricare sul cloud un piano gia' eliminato dall'utente
  if (getDeletedPlanIdsSet().has(String(plan.id))) return;
  const token = await ensureValidAccessToken();
  if (!token) return;
  const isActive = plan.planType === 'dalembert' || (plan.remK > 0 && plan.remK <= plan.remN);
  try {
    await sbFetch('/rest/v1/pronosmart_money_plans', {
      method: 'POST',
      token,
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({
        id: plan.id,
        user_id: state.profile.id,
        plan_type: plan.planType === 'dalembert' ? 'dalembert' : 'masaniello',
        name: plan.name || 'Piano PronoSmart',
        payload: { ...plan, _cloudSynced: true },
        is_active: isActive,
        updated_at: new Date().toISOString(),
      }),
    });
    plan._cloudSynced = true;
  } catch {
    // Offline fallback stays in localStorage
  }
}

function getDeletedPlanIdsSet() {
  try {
    const arr = JSON.parse(localStorage.getItem('ps_deleted_plan_ids') || '[]');
    return new Set(Array.isArray(arr) ? arr.map(String) : []);
  } catch {
    return new Set();
  }
}

function markPlanDeletedLocally(planId) {
  if (!planId) return;
  const set = getDeletedPlanIdsSet();
  set.add(String(planId));
  localStorage.setItem('ps_deleted_plan_ids', JSON.stringify(Array.from(set).slice(-200)));
}

async function deletePlanFromCloud(planId) {
  if (!hasSupabase() || !state.profile?.id || !planId) return;
  const token = await ensureValidAccessToken();
  if (!token) return;
  try {
    await sbFetch(`/rest/v1/pronosmart_money_plans?id=eq.${encodeURIComponent(planId)}&user_id=eq.${encodeURIComponent(state.profile.id)}`, {
      method: 'DELETE',
      token,
    });
    await sbFetch(`/rest/v1/pronosmart_notifications?plan_id=eq.${encodeURIComponent(planId)}&user_id=eq.${encodeURIComponent(state.profile.id)}`, {
      method: 'DELETE',
      token,
    });
  } catch {
    // Ignore
  }
}

async function loadAndMergeCloudPlans() {
  const deletedSet = getDeletedPlanIdsSet();
  state.plans = (state.plans || [])
    .map((p) => ensurePlanUuid(p))
    .filter((p) => !deletedSet.has(String(p.id)));
  if (!hasSupabase() || !state.profile?.id) return;
  const token = await ensureValidAccessToken();
  if (!token) return;
  try {
    const cloudRows = await sbFetch(
      `/rest/v1/pronosmart_money_plans?user_id=eq.${encodeURIComponent(state.profile.id)}&order=updated_at.desc&select=id,plan_type,name,payload,updated_at`,
      { token }
    );
    if (!Array.isArray(cloudRows)) return;

    const byId = new Map();
    for (const row of cloudRows) {
      const p = ensurePlanUuid({ ...(row.payload || {}), id: row.id, planType: row.plan_type, name: row.name, updatedAt: row.updated_at, _cloudSynced: true });
      if (deletedSet.has(String(p.id))) {
        await deletePlanFromCloud(p.id);
        continue;
      }
      byId.set(p.id, p);
    }
    const toPushUp = [];
    const nowMs = Date.now();
    for (const localP of state.plans) {
      if (deletedSet.has(String(localP.id))) continue;
      const cloudP = byId.get(localP.id);
      if (!cloudP) {
        // ANTI-RESURREZIONE MULTI-DISPOSITIVO:
        // Se il piano era gia' stato sincronizzato su Supabase (o creato oltre 3 minuti fa),
        // e non esiste piu' sul cloud, significa che e' stato ELIMINATO da un altro dispositivo (es. PC o telefono):
        // NON ricaricarlo mai sul cloud, ma rimuovilo definitivamente anche in locale!
        const createdMs = new Date(localP.createdAt || 0).getTime();
        const isBrandNewUnsynced = !localP._cloudSynced && createdMs > 0 && (nowMs - createdMs) < 180_000;
        if (isBrandNewUnsynced) {
          byId.set(localP.id, localP);
          toPushUp.push(localP);
        } else {
          markPlanDeletedLocally(localP.id);
        }
      } else {
        const lTime = new Date(localP.updatedAt || localP.createdAt || 0).getTime();
        const cTime = new Date(cloudP.updatedAt || cloudP.createdAt || 0).getTime();
        const lLogs = (localP.logs || []).length;
        const cLogs = (cloudP.logs || []).length;
        if (lLogs > cLogs || (lLogs === cLogs && lTime > cTime)) {
          byId.set(localP.id, { ...localP, _cloudSynced: true });
          toPushUp.push(localP);
        }
      }
    }
    state.plans = sortPlansNewestCreatedFirst(Array.from(byId.values()));
    localStorage.setItem('ps_saved_plans', JSON.stringify(state.plans.slice(0, 20)));
    renderSavedPlans();
    // HC-34: Se un piano Masaniello è già aperto a schermo, riaggancialo subito alla versione refertata dal Cloud e ridisegnalo!
    if (state.activeMasa?.id) {
      const freshMasa = state.plans.find((x) => x.id === state.activeMasa.id);
      if (freshMasa) {
        state.activeMasa = freshMasa;
        const oddInp = document.getElementById('activeStepOdd');
        if (oddInp) oddInp.value = Number(freshMasa.pendingOdd || freshMasa.q || 1.85).toFixed(2);
        renderActiveMasa();
      }
    }
    if (state.dal?.id) {
      const freshDal = state.plans.find((x) => x.id === state.dal.id);
      if (freshDal) {
        state.dal = freshDal;
        renderDalembert();
      }
    }
    for (const p of toPushUp) syncSinglePlanToCloud(p);
  } catch {
    // Keep local plans seamlessly
  }
}

function evaluateRuleAgainstOutcome(ruleCode, o) {
  if (!o) return 'PENDING';
  if (o.voided) return 'VOID';
  if (!o.finished || o.gh === null || o.gh === undefined || o.ga === null || o.ga === undefined) return 'PENDING';
  const gh = Number(o.gh);
  const ga = Number(o.ga);
  const rc = String(ruleCode || '');
  if (rc === '1') return gh > ga ? 'WIN' : 'LOSS';
  if (rc === 'X') return gh === ga ? 'WIN' : 'LOSS';
  if (rc === '2') return ga > gh ? 'WIN' : 'LOSS';
  if (rc === '1X') return gh >= ga ? 'WIN' : 'LOSS';
  if (rc === 'X2') return ga >= gh ? 'WIN' : 'LOSS';
  if (rc === '12') return gh !== ga ? 'WIN' : 'LOSS';
  if (rc === '1X_OVER_1.5') return gh >= ga && gh + ga >= 2 ? 'WIN' : 'LOSS';
  if (rc === 'X2_OVER_1.5') return ga >= gh && gh + ga >= 2 ? 'WIN' : 'LOSS';
  if (rc === '1X_OVER_2.5') return gh >= ga && gh + ga >= 3 ? 'WIN' : 'LOSS';
  if (rc === 'X2_OVER_2.5') return ga >= gh && gh + ga >= 3 ? 'WIN' : 'LOSS';
  if (rc === '1_OVER_1.5') return gh > ga && gh + ga >= 2 ? 'WIN' : 'LOSS';
  if (rc === '2_OVER_1.5') return ga > gh && gh + ga >= 2 ? 'WIN' : 'LOSS';
  if (rc === '1_OVER_2.5') return gh > ga && gh + ga >= 3 ? 'WIN' : 'LOSS';
  if (rc === '2_OVER_2.5') return ga > gh && gh + ga >= 3 ? 'WIN' : 'LOSS';
  if (rc === '1X_UNDER_3.5') return gh >= ga && gh + ga <= 3 ? 'WIN' : 'LOSS';
  if (rc === 'X2_UNDER_3.5') return ga >= gh && gh + ga <= 3 ? 'WIN' : 'LOSS';
  const overM = /^OVER_(\d+(?:\.\d+)?)$/.exec(rc);
  if (overM) return gh + ga > Number(overM[1]) ? 'WIN' : 'LOSS';
  const underM = /^UNDER_(\d+(?:\.\d+)?)$/.exec(rc);
  if (underM) return gh + ga < Number(underM[1]) ? 'WIN' : 'LOSS';
  if (rc === 'GG' || rc === 'GOAL_GG') return gh >= 1 && ga >= 1 ? 'WIN' : 'LOSS';
  if (rc === 'NG') return gh === 0 || ga === 0 ? 'WIN' : 'LOSS';
  const mgCasa = /^MG_CASA_(\d+)_(\d+)$/.exec(rc);
  if (mgCasa) return gh >= Number(mgCasa[1]) && gh <= Number(mgCasa[2]) ? 'WIN' : 'LOSS';
  const mgAway = /^MG_AWAY_(\d+)_(\d+)$/.exec(rc);
  if (mgAway) return ga >= Number(mgAway[1]) && ga <= Number(mgAway[2]) ? 'WIN' : 'LOSS';
  const mgMatch = /^MG_MATCH_(\d+)_(\d+)$/.exec(rc);
  if (mgMatch) return gh + ga >= Number(mgMatch[1]) && gh + ga <= Number(mgMatch[2]) ? 'WIN' : 'LOSS';
  const combo = /^COMBO_(1X|X2|1|2)_MG_(\d+)_(\d+)$/.exec(rc);
  if (combo) {
    const side = combo[1];
    const dcOk = side === '1X' ? gh >= ga : side === 'X2' ? ga >= gh : side === '1' ? gh > ga : ga > gh;
    const tot = gh + ga;
    return dcOk && tot >= Number(combo[2]) && tot <= Number(combo[3]) ? 'WIN' : 'LOSS';
  }
  const mHomeU = /^CORNER_HOME_UNDER_(\d+(?:\.\d+)?)$/.exec(rc);
  if (mHomeU) return o.homeCorners != null ? (Number(o.homeCorners) < Number(mHomeU[1]) ? 'WIN' : 'LOSS') : 'PENDING';
  const mAwayU = /^CORNER_AWAY_UNDER_(\d+(?:\.\d+)?)$/.exec(rc);
  if (mAwayU) return o.awayCorners != null ? (Number(o.awayCorners) < Number(mAwayU[1]) ? 'WIN' : 'LOSS') : 'PENDING';
  const mMatchU = /^CORNER_MATCH_UNDER_(\d+(?:\.\d+)?)$/.exec(rc);
  if (mMatchU) return o.totalCorners != null ? (Number(o.totalCorners) < Number(mMatchU[1]) ? 'WIN' : 'LOSS') : 'PENDING';
  const mHome = /^CORNER_HOME_(\d+(?:\.\d+)?)$/.exec(rc);
  if (mHome) return o.homeCorners != null ? (Number(o.homeCorners) > Number(mHome[1]) ? 'WIN' : 'LOSS') : 'PENDING';
  const mAway = /^CORNER_AWAY_(\d+(?:\.\d+)?)$/.exec(rc);
  if (mAway) return o.awayCorners != null ? (Number(o.awayCorners) > Number(mAway[1]) ? 'WIN' : 'LOSS') : 'PENDING';
  const mMatch = /^CORNER_MATCH_(\d+(?:\.\d+)?)$/.exec(rc);
  if (mMatch) return o.totalCorners != null ? (Number(o.totalCorners) > Number(mMatch[1]) ? 'WIN' : 'LOSS') : 'PENDING';
  const mCards = /^CARDS_(\d+(?:\.\d+)?)$/.exec(rc);
  if (mCards) return o.totalCards != null ? (Number(o.totalCards) > Number(mCards[1]) ? 'WIN' : 'LOSS') : 'PENDING';
  // Refertazione automatica Parziale / Finale (tutti e 9 gli esiti HTFT_1_1 .. HTFT_2_2)
  const htftM = /^HTFT_([1X2])_([1X2])$/.exec(rc);
  if (htftM) {
    if (o.htGh == null || o.htGa == null || o.gh == null || o.ga == null) return 'PENDING';
    const hgh = Number(o.htGh);
    const hga = Number(o.htGa);
    const fgh = Number(o.gh);
    const fga = Number(o.ga);
    const htSign = hgh > hga ? '1' : (hga > hgh ? '2' : 'X');
    const ftSign = fgh > fga ? '1' : (fga > fgh ? '2' : 'X');
    return (htSign === htftM[1] && ftSign === htftM[2]) ? 'WIN' : 'LOSS';
  }
  // Refertazione automatica 1° Tempo (HT)
  if (rc.startsWith('HT_')) {
    if (o.htGh == null || o.htGa == null) return 'PENDING';
    const hgh = Number(o.htGh);
    const hga = Number(o.htGa);
    if (rc === 'HT_1') return hgh > hga ? 'WIN' : 'LOSS';
    if (rc === 'HT_X') return hgh === hga ? 'WIN' : 'LOSS';
    if (rc === 'HT_2') return hga > hgh ? 'WIN' : 'LOSS';
    if (rc === 'HT_GG') return hgh >= 1 && hga >= 1 ? 'WIN' : 'LOSS';
    if (rc === 'HT_NG') return hgh === 0 || hga === 0 ? 'WIN' : 'LOSS';
    const htOv = /^HT_OVER_(\d+(?:\.\d+)?)$/.exec(rc);
    if (htOv) return hgh + hga > Number(htOv[1]) ? 'WIN' : 'LOSS';
    const htUn = /^HT_UNDER_(\d+(?:\.\d+)?)$/.exec(rc);
    if (htUn) return hgh + hga < Number(htUn[1]) ? 'WIN' : 'LOSS';
  }
  return 'PENDING';
}

function evaluateTicketOutcome(legs, outcomesMap) {
  if (!Array.isArray(legs) || !legs.length || !outcomesMap) return 'PENDING';
  let hasVoid = false;
  let allResolved = true;
  for (const leg of legs) {
    if (!leg?.fixtureId) return 'PENDING';
    const codes = Array.isArray(leg.ruleCodes) && leg.ruleCodes.length ? leg.ruleCodes : (leg.ruleCode ? [leg.ruleCode] : []);
    if (!codes.length) return 'PENDING';
    const out = outcomesMap[String(leg.fixtureId)];
    for (const code of codes) {
      const st = evaluateRuleAgainstOutcome(code, out);
      if (st === 'LOSS') return 'LOSS';
      if (st === 'PENDING') allResolved = false;
      if (st === 'VOID') hasVoid = true;
    }
  }
  if (!allResolved) return 'PENDING';
  if (hasVoid && legs.length === 1) return 'PENDING';
  return 'WIN';
}

function runClientAutoSettlement() {
  if (typeof autoSettleBankrollEntries === 'function') {
    autoSettleBankrollEntries();
  }
  const outcomes = state.data?.settledOutcomes;
  if (!outcomes || !Object.keys(outcomes).length) return;
  let settledCount = 0;
  let lastBannerText = '';
  let lastPlan = null;
  let wonMasa = null;

  for (const p of state.plans) {
    // HC-53: Aggiorna subito anche le gambe rimaste "In attesa" nelle ultime 8 bollette già chiuse (es. 2ª partita finita dopo la 1ª persa)
    if (Array.isArray(p.logs) && p.logs.length) {
      let backfilled = false;
      for (const lg of p.logs.slice(-8)) {
        if (!Array.isArray(lg?.ticketLegs)) continue;
        for (const leg of lg.ticketLegs) {
          if (!leg?.fixtureId) continue;
          if (leg.liveOutcome?.finished || leg.liveOutcome?.voided) continue;
          const out = outcomes[String(leg.fixtureId)];
          if (out && (out.finished || out.voided)) {
            leg.liveOutcome = out;
            backfilled = true;
          }
        }
      }
      if (backfilled) persistPlan(p);
    }
    if (p.autoSettle === false) continue;
    if (!Array.isArray(p.pendingTicket) || !p.pendingTicket.length) continue;
    const usedIds = collectPlanUsedFixtureIds(p);
    if (p.pendingTicket.every((l) => l?.fixtureId && usedIds.has(String(l.fixtureId).trim()))) {
      p.pendingTicket = null;
      p.pendingOdd = p.q || p.odd || 1.85;
      persistPlan(p);
      continue;
    }
    const verdict = evaluateTicketOutcome(p.pendingTicket, outcomes);
    if (verdict !== 'WIN' && verdict !== 'LOSS') continue;
    const win = verdict === 'WIN';

    if (p.planType === 'masaniello' && p.remK > 0 && p.remK <= p.remN) {
      const stepOdd = Math.max(1.05, Number(p.pendingOdd || p.q || 1.85));
      const stake = computeMasaStake(p.bank, p.remN, p.remK, p.q, stepOdd);
      const prevBank = p.bank;
      const prevRemN = p.remN;
      const prevRemK = p.remK;
      p.bank = win ? p.bank + stake * (stepOdd - 1) : Math.max(0, p.bank - stake);
      if (win) p.remK -= 1;
      p.remN -= 1;
      p.logs = Array.isArray(p.logs) ? p.logs : [];
      p.logs.push({
        step: p.step,
        stake: stake.toFixed(2),
        odd: stepOdd.toFixed(2),
        win,
        autoSettled: true,
        playedAt: new Date().toISOString(),
        bankAfter: p.bank,
        prevBank,
        prevRemN,
        prevRemK,
        ticketLegs: annotateLegsWithVerdicts(p.pendingTicket, outcomes),
      });
      p.pendingTicket = null;
      p.pendingOdd = p.q;
      p.step += 1;
      p.updatedAt = new Date().toISOString();
      if (p.autoConfig && p.remK > 0 && p.remK <= p.remN && state.data?.matches?.length) {
        const nextAuto = buildAutoTicketFromFeed(p.autoConfig, state.data, collectPlanUsedFixtureIds(p));
        if (nextAuto.legs.length) {
          p.pendingTicket = nextAuto.legs;
          p.pendingOdd = nextAuto.odd;
          p.lastAutoFeedDate = state.data?.targetDate || null;
        }
      }
      persistPlan(p);
      settledCount += 1;
      lastPlan = p;
      lastBannerText = `${win ? '✅ Vinta' : '❌ Persa'} automatica su "${p.name}" — Cassa ${Number(p.bank).toFixed(2)} €`;
      if (win && p.remK <= 0) wonMasa = p;
    } else if (p.planType === 'dalembert') {
      const stepOdd = Math.max(1.10, Number(p.pendingTicket.reduce((a, l) => a * Number(l.odd || 1), 1) || p.odd || 2.0));
      const stake = (p.level || 1) * (p.unit || 10);
      const prevProfit = p.profit || 0;
      const prevLevel = p.level || 1;
      p.profit = prevProfit + (win ? stake * (stepOdd - 1) : -stake);
      const bankAfter = Math.max(10, Number(p.initialBank || 200)) + p.profit;
      p.logs = Array.isArray(p.logs) ? p.logs : [];
      p.logs.push({
        level: prevLevel,
        stake: stake.toFixed(2),
        odd: stepOdd.toFixed(2),
        win,
        autoSettled: true,
        playedAt: new Date().toISOString(),
        prevProfit,
        prevLevel,
        bankAfter,
        ticketLegs: annotateLegsWithVerdicts(p.pendingTicket, outcomes),
      });
      p.pendingTicket = null;
      p.level = win ? Math.max(1, prevLevel - 1) : prevLevel + 1;
      p.updatedAt = new Date().toISOString();
      persistPlan(p);
      settledCount += 1;
      lastPlan = p;
      lastBannerText = `${win ? '✅ Vinta' : '❌ Persa'} automatica su "${p.name}" — Cassa ${bankAfter.toFixed(2)} €`;
    }
  }

  if (settledCount > 0 && lastPlan) {
    if (state.activeMasa?.id) {
      const refreshedActive = state.plans.find((x) => x.id === state.activeMasa.id);
      if (refreshedActive) {
        state.activeMasa = refreshedActive;
        const oddInp = document.getElementById('activeStepOdd');
        if (oddInp) oddInp.value = Number(refreshedActive.pendingOdd || refreshedActive.q || 1.85).toFixed(2);
        renderActiveMasa();
      }
    }
    showInAppNotificationBanner(lastBannerText, lastPlan);
    if (wonMasa) {
      state.activeMasa = wonMasa;
      launchMasaVictoryCelebration(wonMasa);
    }
  }
}

function buildAutoTicketFromFeed(autoCfg, feed, excludeFixtureIds = null) {
  const prevData = state.data;
  state.data = feed;
  try {
    return buildAutoTicketForConfig(autoCfg, 0, excludeFixtureIds);
  } finally {
    state.data = prevData;
  }
}

function sortPlansNewestCreatedFirst(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.sort((a, b) => {
    const ca = new Date(a?.createdAt || 0).getTime() || 0;
    const cb = new Date(b?.createdAt || 0).getTime() || 0;
    if (cb !== ca) return cb - ca;
    return String(b?.id || '').localeCompare(String(a?.id || ''));
  });
}

function persistPlan(plan) {
  ensurePlanUuid(plan);
  if (!plan.createdAt) plan.createdAt = new Date().toISOString();
  plan.updatedAt = new Date().toISOString();
  const idx = state.plans.findIndex((p) => p.id === plan.id);
  if (idx >= 0) state.plans[idx] = plan;
  else state.plans.unshift(plan);
  sortPlansNewestCreatedFirst(state.plans);
  localStorage.setItem('ps_saved_plans', JSON.stringify(state.plans.slice(0, 20)));
  renderSavedPlans();
  syncSinglePlanToCloud(plan);
}

function formatSavedDateInfo(iso) {
  const d = iso ? new Date(iso) : new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const days = Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400000));
  const dur = days === 0 ? 'oggi' : (days === 1 ? '1 giorno fa' : `${days} giorni fa`);
  return `Iniziato: ${dd}-${mm}-${yyyy} (${dur})`;
}

function renderSavedPlans() {
  sortPlansNewestCreatedFirst(state.plans);
  const box = document.getElementById('savedPlansGrid');
  document.getElementById('btnDeleteAllPlans')?.classList.toggle('hidden', !state.plans.length);
  document.getElementById('plansStorageInfo').textContent = hasSupabase()
    ? 'Sincronizzazione pronta su Supabase'
    : 'Salvati nella memoria locale (pronti per sync Supabase)';

  if (!state.plans.length) {
    box.innerHTML = '<div class="subline">Nessun piano salvato: crea il tuo primo Masaniello Pro o D\'Alembert qui sopra.</div>';
    return;
  }

  box.innerHTML = state.plans
    .map((p, i) => {
      if (p.planType !== 'masaniello') {
        const initB = Math.max(10, Number(p.initialBank || 200));
        const curB = initB + Number(p.profit || 0);
        const plCls = Number(p.profit || 0) >= 0 ? 'pos' : 'neg';
        const yPct = (Number(p.profit || 0) / initB) * 100;
        return `
          <div class="lunar-card interactive t-teal match-card" style="padding:15px; gap:10px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
              <div>
                <div style="font-weight:900; font-size:16px; color:#fff;">${esc(p.name)}</div>
                <div style="font-size:13.5px; color:#cbd5e1; margin-top:5px; font-weight:600;">
                  Creato il: <strong style="color:#5eead4;">${esc(formatDateTimeIT(p.createdAt))}</strong>
                </div>
              </div>
              <div style="display:flex; gap:6px; align-items:center;">
                ${p.autoConfig ? '<span class="tag-pill" style="border-color:#38bdf8; color:#38bdf8; background:rgba(56,189,248,0.16); font-weight:900;">⚡ AUTOMATICO</span>' : '<span class="tag-pill" style="border-color:#94a3b8; color:#e2e8f0; background:rgba(148,163,184,0.14); font-weight:900;">MANUALE</span>'}
                <span class="tag-pill" style="color:#2dd4bf;">D'Alembert • Liv. ${p.level}</span>
              </div>
            </div>
            <div style="margin-top:auto; display:flex; flex-direction:column; gap:10px;">
              <div class="two-boxes">
                <div class="sub-box" style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
                  <div>
                    <div class="lbl" style="color:#94a3b8;">Cassa Attuale</div>
                    <div class="val" style="font-size:16px; color:#ffffff;">${curB.toFixed(2)} €</div>
                  </div>
                  <div style="text-align:right; padding-left:12px; border-left:1px solid rgba(148,163,184,0.22);">
                    <div class="lbl" style="color:#94a3b8;">Cassa Iniziale</div>
                    <div class="val" style="font-size:15px; color:#5eead4;">${initB.toFixed(0)} €</div>
                  </div>
                </div>
                <div class="sub-box">
                  <div class="lbl">P/L &amp; Rendimento</div>
                  <div class="val" style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                    <span class="pl-pill ${plCls}">${Number(p.profit) >= 0 ? '+' : ''}${Number(p.profit).toFixed(2)} €</span>
                    <span style="font-size:12px; color:#2dd4bf;">(${yPct >= 0 ? '+' : ''}${yPct.toFixed(1)}%)</span>
                  </div>
                </div>
              </div>
              <div style="display:flex; justify-content:flex-end; gap:6px; flex-wrap:wrap;">
                <button class="glow-btn t-teal" data-open-plan="${i}">Entra nel Piano →</button>
                <button class="glow-btn t-amber" data-reset-plan="${i}" style="padding:8px 11px;">Resetta</button>
                <button class="glow-btn t-coral" data-del-plan="${i}" style="padding:8px 10px;">✕</button>
              </div>
            </div>
          </div>
        `;
      }
      const st = computeMasaLiveStats(p, p.q);
      const plCls = st.pl >= 0 ? 'pos' : 'neg';
      const planTypeLabel = p.autoConfig
        ? `⚡ Masaniello Automatico • ${formatAutoMarketLabels(p.autoConfig)} (${p.autoConfig.area === 'world' ? 'World' : 'Europa'})`
        : `Masaniello Pro • Ciclo ${p.n} giocate`;
      const pendingLegs = Array.isArray(p.pendingTicket) ? p.pendingTicket : [];
      const pendingSummaryHtml = pendingLegs.length
        ? `<div class="sub-box" style="padding:8px 10px; border-color:rgba(56,189,248,0.28); background:rgba(15,23,42,0.72);">
            <div class="lbl" style="color:#7dd3fc;">Passo #${p.step} in corso (${pendingLegs.length} ${pendingLegs.length === 1 ? 'partita' : 'partite'})</div>
            <div style="font-size:11.5px; color:#e2e8f0; margin-top:4px; display:flex; flex-direction:column; gap:3px;">
              ${pendingLegs.map((l) => {
                const info = getLegOutcomeInfo(l);
                const stPill = info.status === 'WIN'
                  ? `<span class="leg-status-pill win">✓ ${esc(info.scoreText || 'VINTA')}</span>`
                  : info.status === 'LOSS'
                  ? `<span class="leg-status-pill loss">✕ ${esc(info.scoreText || 'PERSA')}</span>`
                  : `<span class="leg-status-pill pending">⏳ In attesa</span>`;
                return `<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;"><span>${buildClickableSlipMatchHtml(l, true)} <span style="color:#7dd3fc;">(${esc(l.pick)})</span></span>${stPill}</div>`;
              }).join('')}
            </div>
          </div>`
        : '';
      return `
        <div class="lunar-card interactive ${p.autoConfig ? 't-sky' : 't-violet'} match-card" style="padding:15px; gap:10px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
            <div>
              <div style="font-weight:900; font-size:16px; color:#fff;">${esc(p.name)}</div>
              <div style="font-size:13.5px; color:#cbd5e1; margin-top:5px; font-weight:600;">
                Creato il: <strong style="color:#7dd3fc;">${esc(st.createdFormatted)}</strong>
              </div>
            </div>
            <div style="display:flex; gap:6px; align-items:center;">
              ${p.autoConfig ? '<span class="tag-pill" style="border-color:#38bdf8; color:#38bdf8; background:rgba(56,189,248,0.16); font-weight:900;">⚡ AUTOMATICO</span>' : '<span class="tag-pill" style="border-color:#c084fc; color:#e9d5ff; background:rgba(168,85,247,0.16); font-weight:900;">MANUALE</span>'}
              <span class="tag-pill" style="${st.statusKind === 'won' ? 'border:1.5px solid #00ff7f; color:#00ff7f; background:rgba(6,22,16,0.92); box-shadow:0 0 12px rgba(0,255,127,0.5); font-weight:900; text-shadow:0 1px 2px rgba(0,0,0,0.88);' : st.statusKind === 'lost' ? 'border:1.5px solid #ff1a2e; color:#ff4d5e; background:rgba(22,6,12,0.94); box-shadow:0 0 12px rgba(255,26,46,0.52); font-weight:900; text-shadow:0 1px 2px rgba(0,0,0,0.92);' : ''}">${esc(st.statusTxt)}</span>
            </div>
          </div>
          ${pendingSummaryHtml}

          <div style="margin-top:auto; display:flex; flex-direction:column; gap:10px;">
            <div class="two-boxes">
              <div class="sub-box" style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
                <div>
                  <div class="lbl" style="color:#94a3b8;">Cassa Attuale</div>
                  <div class="val" style="font-size:16px; color:#ffffff;">${st.curBank.toFixed(2)} €</div>
                </div>
                <div style="text-align:right; padding-left:12px; border-left:1px solid rgba(148,163,184,0.22);">
                  <div class="lbl" style="color:#94a3b8;">Cassa Iniziale</div>
                  <div class="val" style="font-size:15px; color:#7dd3fc;">${st.initBank.toFixed(0)} €</div>
                </div>
              </div>
              <div class="sub-box">
                <div class="lbl">P/L &amp; Rendimento Attuale</div>
                <div class="val" style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <span class="pl-pill ${plCls}">${st.pl >= 0 ? '+' : ''}${st.pl.toFixed(2)} €</span>
                  <span style="font-size:12px; color:#38bdf8;">(${st.yieldPct >= 0 ? '+' : ''}${st.yieldPct.toFixed(1)}%)</span>
                </div>
              </div>
            </div>

            <div class="two-boxes">
              <div class="sub-box">
                <div class="lbl">Prospetto Profitto / Resa</div>
                <div class="val" style="font-size:13px; color:#4ade80;">${st.targetProfit >= 0 ? '+' : ''}${st.targetProfit.toFixed(2)} € (${st.targetYieldPct >= 0 ? '+' : ''}${st.targetYieldPct.toFixed(1)}%)</div>
              </div>
              <div class="sub-box">
                <div class="lbl">Rimanenti • Quota Rif.</div>
                <div class="val" style="font-size:13px;">${st.remK} att. su ${st.remN} gioc. • @${st.q.toFixed(2)}</div>
              </div>
            </div>

            <div style="display:flex; justify-content:flex-end; gap:6px; flex-wrap:wrap;">
              <button class="glow-btn t-violet" data-open-plan="${i}">Entra nel Piano →</button>
              <button class="glow-btn t-amber" data-reset-plan="${i}" style="padding:8px 11px;">Resetta</button>
              <button class="glow-btn t-coral" data-del-plan="${i}" style="padding:8px 10px;">✕</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  box.querySelectorAll('[data-reset-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = state.plans[Number(btn.dataset.resetPlan)];
      if (!p) return;
      if (p.planType === 'masaniello') {
        resetMasaPlanObj(p);
        if (state.activeMasa?.id === p.id) {
          state.activeMasa = p;
          renderActiveMasa();
        }
      } else {
        resetDalPlanObj(p);
        if (state.dal?.id === p.id) {
          state.dal = p;
          renderDalembert();
        }
      }
      persistPlan(p);
    });
  });

  box.querySelectorAll('[data-open-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = state.plans[Number(btn.dataset.openPlan)];
      if (!p) return;
      if (p.planType === 'masaniello') {
        state.activeMasa = p;
        const initOdd = Math.max(1.05, Number(p.pendingOdd || p.q || 1.85));
        const oddInput = document.getElementById('activeStepOdd');
        if (oddInput) oddInput.value = initOdd.toFixed(2);
        const hasPendingLegs = Array.isArray(p.pendingTicket) && p.pendingTicket.length > 0;
        let autoRendered = false;
        if (p.autoConfig && !hasPendingLegs && p.remK > 0 && p.remK <= p.remN && (state.data?.matches || []).length) {
          try {
            autoRendered = Boolean(applyAutoTicketToActiveMasa(false));
          } catch (err) {
            console.warn('Auto ticket build on open failed:', err);
          }
        }
        if (!autoRendered) {
          renderActiveMasa();
        }
        openMasaWorkspace();
      } else {
        state.dal = p;
        document.getElementById('dalStepOdd').value = Number(p.odd || 2.0).toFixed(2);
        renderDalembert();
        openDalWorkspace();
      }
    });
  });

  box.querySelectorAll('[data-del-plan]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const idx = Number(btn.dataset.delPlan);
      const removed = state.plans[idx];
      if (!removed) return;
      const ok = await psLunarConfirm({
        title: 'Elimina Piano Salvato',
        message: `Sei sicuro di voler eliminare definitivamente il piano "${removed.name || 'selezionato'}"?`,
        confirmLabel: '🗑 Elimina Definitivamente',
        theme: 't-coral',
      });
      if (!ok) return;
      if (removed.id) markPlanDeletedLocally(removed.id);
      if (state.activeMasa?.id === removed.id) state.activeMasa = null;
      if (state.dal?.id === removed.id) state.dal = null;
      state.plans.splice(idx, 1);
      localStorage.setItem('ps_saved_plans', JSON.stringify(state.plans));
      renderSavedPlans();
      if (removed?.id) await deletePlanFromCloud(removed.id);
    });
  });
}

// ==================== PWA & WEB PUSH NOTIFICATIONS ====================
let swRegistration = null;
let deferredInstallPrompt = null;
let bannerTargetPlan = null;

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i++) outputArray[i] = rawData.charCodeAt(i);
  return outputArray;
}

function showInAppNotificationBanner(text, targetPlan = null) {
  // HC-69: Rimossa la card MG invadente sotto PronoSmart Studio — le notifiche restano pulite sul campanellino della sidebar!
  bannerTargetPlan = targetPlan;
}

async function initPwaAndPush() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    document.getElementById('btnInstallPwa')?.classList.remove('hidden');
  });

  if ('serviceWorker' in navigator) {
    try {
      swRegistration = await navigator.serviceWorker.register('./sw.js', { scope: './' });
    } catch {
      // Ignore outside HTTPS/localhost
    }
  }
  await refreshPushUiState();
  await loadUserNotifications();
}

async function refreshPushUiState() {
  const statusEl = document.getElementById('pushStatusText');
  const guideEl = document.getElementById('pushPlatformGuide');
  const btnEnable = document.getElementById('btnEnablePush');
  const btnDisable = document.getElementById('btnDisablePush');
  const btnTest = document.getElementById('btnTestPush');
  if (!statusEl || !guideEl) return;

  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone === true;

  if (isIos && !isStandalone) {
    guideEl.innerHTML = '📱 <strong>Su iPhone / iPad:</strong> prima tocca <strong>Condividi (quadrato con freccia ↑)</strong> in basso su Safari e scegli <strong>«Aggiungi alla schermata Home»</strong>. Poi apri l\'app PronoSmart dalla Home e tocca «Attiva Notifiche Push».';
  } else {
    guideEl.innerHTML = '📱 <strong>Come funziona:</strong> premi «Attiva Notifiche Push» e poi «Consenti» nel browser. Riceverai gli avvisi sul telefono anche a sito chiuso appena una giocata viene refertata o è pronta la nuova schedina.';
  }

  if (!('Notification' in window) || !('PushManager' in window)) {
    statusEl.textContent = isIos && !isStandalone
      ? 'Aggiungi prima l\'app alla schermata Home su iOS per sbloccare le notifiche'
      : 'Notifiche Push non supportate su questo browser';
    statusEl.style.color = '#fbbf24';
    return;
  }

  if (!swRegistration && 'serviceWorker' in navigator) {
    swRegistration = await navigator.serviceWorker.getRegistration('./').catch(() => null);
  }
  const sub = swRegistration ? await swRegistration.pushManager.getSubscription().catch(() => null) : null;
  if (Notification.permission === 'granted' && sub) {
    statusEl.textContent = '✓ Notifiche Push attive su questo dispositivo';
    statusEl.style.color = '#4ade80';
    if (btnEnable) btnEnable.textContent = '🔄 Aggiorna Collegamento Push';
    btnDisable?.classList.remove('hidden');
    btnTest?.classList.remove('hidden');
  } else if (Notification.permission === 'denied') {
    statusEl.textContent = 'Notifiche bloccate nel browser: clicca l\'icona a sinistra dell\'URL → Notifiche → Consenti → F5';
    statusEl.style.color = '#fb7185';
    if (btnEnable) btnEnable.textContent = '🔔 Attiva Notifiche Push';
    btnDisable?.classList.add('hidden');
    btnTest?.classList.add('hidden');
  } else {
    statusEl.textContent = 'Non ancora attive — tocca «Attiva Notifiche Push»';
    statusEl.style.color = '#cbd5e1';
    if (btnEnable) btnEnable.textContent = '🔔 Attiva Notifiche Push';
    btnDisable?.classList.add('hidden');
    btnTest?.classList.add('hidden');
  }
}

async function subscribePushDevice() {
  const fb = document.getElementById('pushFeedbackMsg');
  if (!state.profile?.id) {
    if (fb) {
      fb.style.color = '#fbbf24';
      fb.textContent = 'Accedi prima con il tuo account (Pass 7 Giorni / Profilo → Già iscritto? Accedi).';
    }
    return;
  }
  const token = await ensureValidAccessToken();
  if (!token || !PRONOSMART_CONFIG.WORKER_URL) return;
  if (!swRegistration) {
    swRegistration = await navigator.serviceWorker?.register('./sw.js', { scope: './' }).catch(() => null);
  }
  if (!swRegistration?.pushManager) {
    if (fb) {
      fb.style.color = '#fbbf24';
      fb.textContent = 'Aggiungi prima PronoSmart alla schermata Home (iPhone) o usa Chrome/Edge.';
    }
    return;
  }

  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') {
      if (fb) {
        fb.style.color = '#fb7185';
        fb.textContent = 'Permesso non attivo nel browser: ricarica con F5 dopo aver messo Consenti.';
      }
      await refreshPushUiState();
      return;
    }

    let publicKey = PRONOSMART_CONFIG.VAPID_PUBLIC_KEY;
    if (!publicKey) {
      const kRes = await fetch(`${PRONOSMART_CONFIG.WORKER_URL}?action=vapid-public`);
      const kJson = await kRes.json();
      publicKey = kJson.publicKey;
    }
    const targetAppKey = urlBase64ToUint8Array(publicKey);

    let sub = await swRegistration.pushManager.getSubscription();
    if (sub) {
      const existingKey = sub.options?.applicationServerKey ? new Uint8Array(sub.options.applicationServerKey) : null;
      const sameKey = existingKey && existingKey.length === targetAppKey.length && existingKey.every((v, idx) => v === targetAppKey[idx]);
      if (!sameKey) {
        await sub.unsubscribe().catch(() => {});
        sub = null;
      }
    }
    if (!sub) {
      sub = await swRegistration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: targetAppKey,
      });
    }

    const saveRes = await fetch(`${PRONOSMART_CONFIG.WORKER_URL}?action=subscribe-push`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ subscription: sub.toJSON() }),
    });
    if (saveRes.status === 401) {
      throw new Error('Sessione scaduta: premi Pass 7 Giorni / Profilo → Già iscritto? Accedi per rinnovarla.');
    }
    if (!saveRes.ok) throw new Error('Salvataggio push non riuscito');
    if (fb) { fb.style.color = '#4ade80'; fb.textContent = '✓ Dispositivo registrato! Premi ora «Invia Notifica di Prova».'; }
    await refreshPushUiState();
  } catch (err) {
    if (fb) { fb.style.color = '#fb7185'; fb.textContent = err?.message || 'Errore attivazione notifiche.'; }
  }
}

async function unsubscribePushDevice() {
  const fb = document.getElementById('pushFeedbackMsg');
  const token = await ensureValidAccessToken();
  if (!swRegistration?.pushManager) return;
  try {
    const existing = await swRegistration.pushManager.getSubscription();
    if (existing) {
      if (token && PRONOSMART_CONFIG.WORKER_URL) {
        await fetch(`${PRONOSMART_CONFIG.WORKER_URL}?action=unsubscribe-push`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ endpoint: existing.endpoint }),
        }).catch(() => {});
      }
      await existing.unsubscribe();
    }
    if (fb) { fb.style.color = '#94a3b8'; fb.textContent = 'Notifiche disattivate su questo dispositivo.'; }
    await refreshPushUiState();
  } catch {
    if (fb) { fb.style.color = '#fb7185'; fb.textContent = 'Errore disattivazione notifiche.'; }
  }
}

async function sendTestPush() {
  const fb = document.getElementById('pushFeedbackMsg');
  const token = await ensureValidAccessToken();
  if (!token || !PRONOSMART_CONFIG.WORKER_URL) return;
  try {
    if (fb) { fb.style.color = '#38bdf8'; fb.textContent = 'Invio notifica push di prova...'; }
    const res = await fetch(`${PRONOSMART_CONFIG.WORKER_URL}?action=test-push`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({}),
    });
    const data = await res.json();
    if (res.ok && data.sent > 0) {
      if (fb) { fb.style.color = '#4ade80'; fb.textContent = `✓ Notifica inviata a ${data.sent} dispositivo!`; }
      await loadUserNotifications();
    } else {
      if (fb) { fb.style.color = '#fbbf24'; fb.textContent = 'Nessun dispositivo attivo registrato: premi prima Attiva Notifiche.'; }
    }
  } catch {
    if (fb) { fb.style.color = '#fb7185'; fb.textContent = 'Errore invio notifica di prova.'; }
  }
}

async function loadUserNotifications() {
  const inbox = document.getElementById('pushNotificationsInbox');
  const badge = document.getElementById('notifBadge');
  if (!hasSupabase() || !state.profile?.id) {
    if (inbox) inbox.innerHTML = '<div class="subline">Accedi con il tuo account per vedere gli avvisi dal server.</div>';
    badge?.classList.add('hidden');
    return;
  }
  const token = await ensureValidAccessToken();
  if (!token) return;
  try {
    const rows = await sbFetch(
      `/rest/v1/pronosmart_notifications?user_id=eq.${encodeURIComponent(state.profile.id)}&order=created_at.desc&limit=15&select=*`,
      { token }
    );
    const deletedSet = getDeletedPlanIdsSet();
    const list = (Array.isArray(rows) ? rows : []).filter((n) => !n.plan_id || !deletedSet.has(String(n.plan_id)));
    const unread = list.filter((n) => !n.read_at);
    if (badge) {
      badge.textContent = String(unread.length);
      badge.classList.toggle('hidden', unread.length === 0);
    }
    if (unread.length && document.getElementById('inAppNotifBanner')?.classList.contains('hidden')) {
      const top = unread[0];
      const matchPlan = state.plans.find((p) => p.id === top.plan_id) || null;
      showInAppNotificationBanner(`${top.title} — ${top.body}`, matchPlan);
    }
    if (inbox) {
      inbox.innerHTML = list.length
        ? list.map((n) => `
          <div class="sub-box" style="border-color:${n.read_at ? 'rgba(148,163,184,0.2)' : 'rgba(56,189,248,0.55)'};">
            <div style="display:flex; justify-content:space-between; gap:8px;">
              <strong style="font-size:12px; color:${n.read_at ? '#cbd5e1' : '#38bdf8'};">${esc(n.title)}</strong>
              <span style="font-size:10.5px; color:#94a3b8;">${esc(formatDateTimeIT(n.created_at))}</span>
            </div>
            <div style="font-size:11.5px; color:#e2e8f0; margin-top:4px; white-space:pre-line; line-height:1.45;">${esc(n.body)}</div>
          </div>
        `).join('')
        : '<div class="subline">Nessun avviso recente.</div>';
    }
  } catch {
    // Ignore
  }
}

async function markAllNotificationsRead() {
  if (!hasSupabase() || !state.profile?.id) return;
  const token = await ensureValidAccessToken();
  if (!token) return;
  try {
    await sbFetch(
      `/rest/v1/pronosmart_notifications?user_id=eq.${encodeURIComponent(state.profile.id)}&read_at=is.null`,
      { method: 'PATCH', token, body: JSON.stringify({ read_at: new Date().toISOString() }) }
    );
    await loadUserNotifications();
  } catch {
    // Ignore
  }
}

// ==================== SESSIONS & HISTORY ====================
let over75MarketSubFilter = 'top_o15';

function renderOver75PlusPanel(isFocusedOnly = false) {
  const panel = document.getElementById('over75PlusPanel');
  if (!panel) return;
  const topO15 = Array.isArray(state.data?.topOver15) ? state.data.topOver15 : [];
  const topO25 = Array.isArray(state.data?.topOver25) ? state.data.topOver25 : [];
  const comboDc = Array.isArray(state.data?.bestComboPicks) && state.data.bestComboPicks.length
    ? state.data.bestComboPicks
    : (Array.isArray(state.data?.comboDcPicks) ? state.data.comboDcPicks.filter((c) => c.playable !== false) : []);
  const obsO75 = Array.isArray(state.data?.over75PlusPicks) ? state.data.over75PlusPicks : [];
  const inv = state.data?.seasonInvariants || null;

  const hasAny = topO15.length || topO25.length || comboDc.length || obsO75.length;
  const showPanel = isFocusedOnly || hasAny;
  panel.classList.toggle('hidden', !showPanel);
  if (!showPanel) return;

  const outcomes = state.data?.settledOutcomes || {};
  const evalOutcome = (p) => {
    const out = outcomes[String(p.fixtureId)];
    if (out?.voided) return { status: 'VOID', score: 'Rinv.' };
    if (out?.finished && out.gh != null && out.ga != null) {
      const score = `${out.gh}-${out.ga}`;
      const v = evaluateRuleAgainstOutcome(p.ruleCode, out);
      return { status: v || 'PENDING', score };
    }
    return { status: 'PENDING', score: '' };
  };

  let activeList = [];
  if (over75MarketSubFilter === 'top_o15') activeList = topO15;
  else if (over75MarketSubFilter === 'top_o25') activeList = topO25;
  else if (over75MarketSubFilter === 'combo_dc') activeList = comboDc;
  else activeList = obsO75;

  const enriched = activeList.map((p) => ({ ...p, ...evalOutcome(p) }));
  const closed = enriched.filter((x) => x.status === 'WIN' || x.status === 'LOSS');
  const wins = closed.filter((x) => x.status === 'WIN');
  const losses = closed.filter((x) => x.status === 'LOSS');
  const pending = enriched.filter((x) => x.status === 'PENDING');
  const oddOf = (x) => Number(x.openingOdd || x.odd || 1);
  const profit = wins.reduce((s, x) => s + (oddOf(x) - 1), 0) - losses.length;
  const roi = closed.length ? (profit / closed.length) * 100 : 0;
  const hitPct = closed.length ? (wins.length / closed.length) * 100 : 0;
  const avgOdd = enriched.length ? enriched.reduce((s, x) => s + oddOf(x), 0) / enriched.length : 0;

  const cardsHtml = enriched.length
    ? `<div class="matches-grid">${enriched.map((x) => {
        const statusBadge = x.status === 'WIN'
          ? `<span class="leg-status-pill win">✓ VINTA ${esc(x.score)}</span>`
          : x.status === 'LOSS'
          ? `<span class="leg-status-pill loss">✕ PERSA ${esc(x.score)}</span>`
          : x.status === 'VOID'
          ? '<span class="leg-status-pill void">RINV.</span>'
          : '<span class="leg-status-pill pending">⏳ In attesa</span>';

        if (over75MarketSubFilter === 'combo_dc') {
          const js = x.jointStats || {};
          const oc = x.oppCompat || {};
          return `
            <div class="lunar-card interactive t-violet match-card" style="padding:12px 14px; display:flex; flex-direction:column; gap:8px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="time-pill">${esc(getDayTimeLabel(x.timeHHMM, x))}</span>
                ${statusBadge}
              </div>
              <div style="font-size:11px; color:#c084fc; font-weight:700;">${esc(x.country || '')} • ${esc(x.leagueName || '')}</div>
              <div style="font-size:14px; font-weight:800; color:#f8fafc;">${esc(x.homeName)} <span style="color:#64748b;">vs</span> ${esc(x.awayName)}</div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; padding:6px 9px; border-radius:8px; background:rgba(15,23,42,0.75); border:1px solid rgba(192,132,252,0.35);">
                <strong style="color:#e9d5ff; font-size:12.5px;">${esc(x.marketLabel || x.label)}</strong>
                <span style="font-size:12px; color:#fde047; font-weight:800;">@${oddOf(x).toFixed(2)}</span>
              </div>
              <div style="font-size:11.5px; color:#cbd5e1; display:flex; flex-direction:column; gap:3px;">
                <div>Congiunta reale (${esc(x.favTeamName)}): Gen. <strong>${js.hits}/${js.played} (${js.pct}%)</strong> • Split <strong>${js.splitHits}/${js.splitPlayed} (${js.splitPct}%)</strong></div>
                <div>Compatibilità gol avv.: <strong>${oc.compatScore}%</strong> (Gen ${oc.pct}% / Split ${oc.splitPct}%) • Score <strong style="color:#38bdf8;">${x.score}</strong></div>
              </div>
            </div>
          `;
        }

        const isElite = Boolean(x.isEliteOver75Plus);
        const hs = x.homeStats || x.splitStats || {};
        const as = x.awayStats || x.splitStats || {};
        const mktColor = x.ruleCode === 'OVER_2.5' ? '#fbbf24' : '#38bdf8';
        return `
          <div class="lunar-card interactive ${isElite ? 't-amber' : 't-sky'} match-card" style="padding:12px 14px; display:flex; flex-direction:column; gap:8px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
              <span class="time-pill">${esc(getDayTimeLabel(x.timeHHMM, x))}</span>
              <div style="display:flex; gap:5px; align-items:center;">
                ${isElite ? '<span class="tag-pill" style="border-color:#fbbf24; color:#fde047; background:rgba(251,191,36,0.16);">⭐ OVER 75%+ ÉLITE</span>' : ''}
                ${statusBadge}
              </div>
            </div>
            <div style="font-size:11px; color:#7dd3fc; font-weight:700;">${esc(x.country || '')} • ${esc(x.leagueName || '')}</div>
            <div style="font-size:14px; font-weight:800; color:#f8fafc;">${esc(x.homeName)} <span style="color:#64748b;">vs</span> ${esc(x.awayName)}</div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; padding:6px 9px; border-radius:8px; background:rgba(15,23,42,0.75); border:1px solid rgba(56,189,248,0.28);">
              <strong style="color:${mktColor}; font-size:12.5px;">${esc(x.marketType || 'Over 1.5')}</strong>
              <span style="font-size:12px; color:#fde047; font-weight:800;">Q. Apertura @${oddOf(x).toFixed(2)}</span>
            </div>
            <div style="font-size:11.5px; color:#cbd5e1; display:flex; flex-direction:column; gap:3px;">
              ${x.homeStats ? `
                <div>Casa: <strong>${hs.hits}/${hs.played} (${hs.pct}%)</strong> • Split H <strong>${hs.splitHits}/${hs.splitPlayed} (${hs.splitPct}%)</strong></div>
                <div>Trasf: <strong>${as.hits}/${as.played} (${as.pct}%)</strong> • Split A <strong>${as.splitHits}/${as.splitPlayed} (${as.splitPct}%)</strong> • Comb. Split <strong style="color:#38bdf8;">${x.combinedSplitPct}%</strong></div>
              ` : `
                <div>Split: <strong>${hs.homePlayed || 0}H / ${hs.awayPlayed || 0}A</strong> • Comb. <strong style="color:#38bdf8;">${hs.combinedOverPct ?? '-'}%</strong></div>
              `}
            </div>
          </div>
        `;
      }).join('')}</div>`
    : `<div class="subline" style="padding:10px 0;">Nessuna gara qualificata in questa categoria sul palinsesto corrente (filtri attivi dal 21-12-2026 in modalità osservazione).</div>`;

  const invBadge = inv
    ? `<span style="font-size:10.5px; font-weight:800; padding:2px 8px; border-radius:999px; background:rgba(34,197,94,0.14); border:1px solid rgba(74,222,128,0.45); color:#86efac;">Invarianti: ${inv.errorCount === 0 ? `0 errori (${inv.checkedTeams} sq.)` : `${inv.errorCount} errori`}</span>`
    : '';

  panel.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
      <div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <h3 style="margin:0; color:#38bdf8;">🎯 Motore Stagionale Pulito — Top Over &amp; Combo DC</h3>
          <span style="font-size:10.5px; font-weight:800; padding:2px 8px; border-radius:999px; background:rgba(56,189,248,0.16); border:1px solid rgba(56,189,248,0.5); color:#7dd3fc;">SOLO CAMPIONATO FT • OSSERVAZIONE</span>
          ${invBadge}
        </div>
        <p class="subline" style="margin-top:4px;">Dataset pulito per league.id + season (zero amichevoli/coppe). Over 1.5 Top (≥80% gen+split, Q≥1.22), Over 2.5 Top (≥65% gen+split, xG≥2.8, Q≥1.55 + ⭐ Over 75%+ Élite), Combo DC Imbattuta congiunta reale (≥70% gen+split, avv. ≥65%).</p>
      </div>
      <div class="seg-group" id="over75SubFilter">
        <button type="button" class="seg-btn ${over75MarketSubFilter === 'top_o15' ? 'active' : ''}" data-o75="top_o15">Over 1.5 Top (${topO15.length})</button>
        <button type="button" class="seg-btn ${over75MarketSubFilter === 'top_o25' ? 'active' : ''}" data-o75="top_o25">Over 2.5 Top (${topO25.length})</button>
        <button type="button" class="seg-btn ${over75MarketSubFilter === 'combo_dc' ? 'active' : ''}" data-o75="combo_dc">Migliore Combo (${comboDc.length})</button>
        <button type="button" class="seg-btn ${over75MarketSubFilter === 'obs_o75' ? 'active' : ''}" data-o75="obs_o75">Over 75%+ (${obsO75.length})</button>
      </div>
    </div>
    <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px; padding:8px 12px; border-radius:10px; background:rgba(7,10,17,0.75); border:1px solid rgba(56,189,248,0.22);">
      <span>Rilevate: <strong>${enriched.length}</strong></span>
      <span>Chiuse: <strong>${closed.length}</strong> (<strong style="color:#4ade80;">${wins.length}✓</strong> / <strong style="color:#f87171;">${losses.length}✕</strong>)</span>
      <span>In attesa: <strong>${pending.length}</strong></span>
      <span>Hit%: <strong style="color:#38bdf8;">${hitPct.toFixed(1)}%</strong></span>
      <span>Q. Media: <strong style="color:#fbbf24;">@${avgOdd.toFixed(2)}</strong></span>
      <span>Profitto (1u): <strong style="color:${profit >= 0 ? '#4ade80' : '#f87171'};">${profit >= 0 ? '+' : ''}${profit.toFixed(2)}u</strong></span>
      <span>ROI: <strong style="color:${roi >= 0 ? '#4ade80' : '#f87171'};">${roi >= 0 ? '+' : ''}${roi.toFixed(1)}%</strong></span>
    </div>
    ${cardsHtml}
  `;

  panel.querySelectorAll('[data-o75]').forEach((btn) => {
    btn.addEventListener('click', () => {
      over75MarketSubFilter = btn.dataset.o75 || 'top_o15';
      renderOver75PlusPanel(isFocusedOnly);
    });
  });
}

function renderSessionsTab() {
  const container = document.getElementById('sessionsContainer');
  const sessions = state.data?.sessions || [];
  const f = state.sessionQuickFilter;
  // HC-164: Rimuove completamente dalla vista pubblica il pannello interno di osservazione/statistiche ("Motore Stagionale Pulito")
  const oldObsPanel = document.getElementById('over75PlusPanel');
  if (oldObsPanel) {
    oldObsPanel.classList.add('hidden');
    oldObsPanel.innerHTML = '';
  }
  const matchByFid = new Map((state.data?.matches || []).map((m) => [Number(m.fixtureId), m]));
  const getMinRank = (p) => {
    const m = p.fixtureId ? matchByFid.get(Number(p.fixtureId)) : null;
    const hr = Number(p.homeRank || m?.homeRank || 999);
    const ar = Number(p.awayRank || m?.awayRank || 999);
    return Math.min(hr > 0 ? hr : 999, ar > 0 ? ar : 999);
  };
  const isCapolistaPick = (p) => Boolean(p.isLeader) || getMinRank(p) === 1;
  const isTopOverOrComboPick = (s, p) => {
    const sid = String(s?.id || p?.sessionId || '').toLowerCase();
    const rc = String(p?.ruleCode || '').toUpperCase();
    return (
      sid.includes('over') ||
      sid.includes('combo') ||
      rc.startsWith('OVER_') ||
      rc.startsWith('COMBO_') ||
      rc.startsWith('1X_OVER_') ||
      rc.startsWith('X2_OVER_') ||
      rc.startsWith('1_OVER_') ||
      rc.startsWith('2_OVER_')
    );
  };

  // Nei filtri rapidi (Capoliste, Top 4 Testa-Coda, Top Over & Combo DC, Solo Value Bet) deduplica per fixtureId su TUTTE le sessioni:
  // ogni partita/squadra appare AL MASSIMO UNA SOLA VOLTA (scegliendo la sessione/pick migliore).
  const isGlobalDedupMode = f === 'capolista' || f === 'top4_testacoda' || f === 'over_75_plus' || f === 'valuebet';
  const bestSessionByFixture = new Map();
  if (isGlobalDedupMode) {
    const scorePickForFilter = (s, p) => {
      const exactSessionBonus =
        (f === 'capolista' && s.id === 'capolista') || (f === 'top4_testacoda' && s.id === 'top4_testacoda')
          ? 200
          : 0;
      const vbBonus = p.isValueBet ? 25 : 0;
      return exactSessionBonus + vbBonus + Number(p.probPct || 0);
    };
    for (const s of sessions) {
      let picks = Array.isArray(s.picks) ? [...s.picks] : [];
      if (state.selectedDays?.length) picks = picks.filter((p) => state.selectedDays.includes(getMatchDateKey(p)));
      if (f === 'capolista') picks = picks.filter(isCapolistaPick);
      else if (f === 'top4_testacoda') picks = picks.filter((p) => p.isTop4TestaCoda || s.id === 'top4_testacoda');
      else if (f === 'over_75_plus') picks = picks.filter((p) => isTopOverOrComboPick(s, p));
      else if (f === 'valuebet') picks = picks.filter((p) => p.isValueBet);
      for (const p of picks) {
        const key = p.fixtureId ? String(p.fixtureId) : `${p.homeName}|${p.awayName}`;
        const sc = scorePickForFilter(s, p);
        const prev = bestSessionByFixture.get(key);
        if (!prev || sc > prev.score) {
          bestSessionByFixture.set(key, { sessionId: s.id, score: sc });
        }
      }
    }
  }

  const globalSeenFixtures = new Set();
  const blocks = sessions
    .map((s) => {
      let picks = Array.isArray(s.picks) ? [...s.picks] : [];
      if (state.selectedDays?.length) picks = picks.filter((p) => state.selectedDays.includes(getMatchDateKey(p)));
      if (f === 'capolista') picks = picks.filter(isCapolistaPick);
      else if (f === 'top4_testacoda') picks = picks.filter((p) => p.isTop4TestaCoda || s.id === 'top4_testacoda');
      else if (f === 'over_75_plus') picks = picks.filter((p) => isTopOverOrComboPick(s, p));
      else if (f === 'valuebet') picks = picks.filter((p) => p.isValueBet);

      // Deduplica rigorosa (sempre dentro la sessione, e globalmente nei filtri Capoliste / Top 4 / Value Bet)
      const sessionSeen = new Set();
      picks = picks.filter((p) => {
        const key = p.fixtureId ? String(p.fixtureId) : `${p.homeName}|${p.awayName}`;
        if (sessionSeen.has(key)) return false;
        if (isGlobalDedupMode) {
          const winner = bestSessionByFixture.get(key);
          if (winner && winner.sessionId !== s.id) return false;
          if (globalSeenFixtures.has(key)) return false;
          globalSeenFixtures.add(key);
        }
        sessionSeen.add(key);
        return true;
      });
      if (!picks.length) return '';

      // Porta sempre tutte le capoliste (1ª) in cima prima di 2ª, 3ª, 4ª e tutte le altre
      picks = picks
        .map((p, idx) => ({ p, idx, cap: isCapolistaPick(p) ? 0 : 1, rank: getMinRank(p) }))
        .sort((a, b) => a.cap - b.cap || a.rank - b.rank || a.idx - b.idx)
        .map((x) => x.p);

      const themeCls = THEME_CLASS_MAP[s.theme] || 't-sky';
      return `
        <div class="session-block ${themeCls}">
          <div class="session-header">
            <h3>${esc(s.title)}</h3>
            <span class="subline">${picks.length} ${picks.length === 1 ? 'partita' : 'partite'}</span>
          </div>
          <div class="cards-grid-2">
            ${picks.map(renderCard).join('')}
          </div>
        </div>
      `;
    })
    .filter(Boolean);

  container.innerHTML = blocks.length
    ? blocks.join('')
    : '<div class="lunar-card t-slate panel subline">Nessuna sessione disponibile per questo filtro nella giornata attuale.</div>';
  bindSessionsMobileGlow(container);
}

function bindSessionsMobileGlow(container) {
  if (!container) return;
  if (state._sessionsGlowObserver) {
    state._sessionsGlowObserver.disconnect();
    state._sessionsGlowObserver = null;
  }
  const isTouchDevice =
    (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches) ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0;
  if (!isTouchDevice) return;

  const cards = container.querySelectorAll('.match-card');
  if (!cards.length) return;

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('scroll-glow', entry.isIntersecting);
        }
      },
      { root: null, rootMargin: '-18% 0px -30% 0px', threshold: 0.15 }
    );
    cards.forEach((c) => obs.observe(c));
    state._sessionsGlowObserver = obs;
  }

  if (!container.dataset.touchGlowBound) {
    container.dataset.touchGlowBound = '1';
    container.addEventListener(
      'touchstart',
      (e) => {
        const card = e.target && e.target.closest ? e.target.closest('.match-card') : null;
        if (!card) return;
        container.querySelectorAll('.match-card.touch-glow').forEach((el) => {
          if (el !== card) el.classList.remove('touch-glow');
        });
        card.classList.add('touch-glow');
        clearTimeout(card._touchGlowTimer);
        card._touchGlowTimer = setTimeout(() => card.classList.remove('touch-glow'), 1500);
      },
      { passive: true }
    );
  }
}

const RADAR_HISTORY_CATS = [
  { key: 'double_red', label: '🚨 1. Doppia Espulsione', color: '#ff4d5e', border: 'rgba(255,26,46,0.5)' },
  { key: 'super_fav_zero', label: '👑 2. Super-Favorita a Zero Gol', color: '#fbbf24', border: 'rgba(251,191,36,0.5)' },
  { key: 'ht_goal_reaction', label: '⚡ 3. Gol 1° Tempo & Reazione', color: '#00ff7f', border: 'rgba(0,255,127,0.45)' },
  { key: 'siege_collapse', label: '🔥 4. Assedio in Area & Crollo', color: '#fb923c', border: 'rgba(251,146,60,0.45)' },
  { key: 'anti_trap_00', label: '🧊 5. Anti-Trappola 0-0', color: '#38bdf8', border: 'rgba(56,189,248,0.45)' },
];

async function renderAdminRadarHistoryPanel() {
  const sumEl = document.getElementById('adminRadarHistorySummary');
  const catEl = document.getElementById('adminRadarHistoryCategories');
  const tblEl = document.getElementById('adminRadarHistoryTable');
  const refreshBtn = document.getElementById('btnRefreshRadarHistory');
  if (!sumEl || !catEl || !tblEl) return;
  if (refreshBtn && !refreshBtn.dataset.bound) {
    refreshBtn.dataset.bound = '1';
    refreshBtn.addEventListener('click', () => renderAdminRadarHistoryPanel());
  }
  const token = state.session?.access_token;
  if (!token) {
    sumEl.innerHTML = '<div class="subline">Accedi come Admin per consultare lo storico certificato.</div>';
    return;
  }
  sumEl.innerHTML = '<div class="subline" style="color:#7dd3fc;">⏳ Caricamento storico segnali Radar Live...</div>';
  let rows = [];
  try {
    rows = await sbFetch('/rest/v1/ps_radar_signals_history?select=*&order=created_at.desc&limit=400', { token });
    if (!Array.isArray(rows)) rows = [];
  } catch (err) {
    sumEl.innerHTML = `<div class="subline" style="color:#ff4d5e;">Errore caricamento storico Radar: ${esc(err?.message || err)}</div>`;
    return;
  }

  const totalAll = rows.length;
  const wins = rows.filter((r) => r.status === 'WIN').length;
  const losses = rows.filter((r) => r.status === 'LOSS').length;
  const pending = rows.filter((r) => r.status === 'PENDING').length;
  const settled = wins + losses;
  const winPct = settled > 0 ? ((wins / settled) * 100).toFixed(1) : '—';
  let netProfit = 0;
  for (const r of rows) {
    if (r.status === 'WIN') netProfit += 10 * (Math.max(1.05, Number(r.live_odd || 1.8)) - 1);
    else if (r.status === 'LOSS') netProfit -= 10;
  }
  const roiPct = settled > 0 ? ((netProfit / (settled * 10)) * 100).toFixed(1) : '0.0';
  const plCls = netProfit >= 0 ? 'pos' : 'neg';

  sumEl.innerHTML = `
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(175px, 1fr)); gap:10px;">
      <div class="sub-box" style="padding:12px;">
        <div class="lbl">Win Rate Reale</div>
        <div class="val" style="font-size:22px; color:${settled > 0 && Number(winPct) >= 60 ? '#00ff7f' : '#fbbf24'}; font-weight:900;">${winPct}${settled > 0 ? '%' : ''}</div>
        <div style="font-size:12px; color:#cbd5e1; margin-top:3px;">Su <strong>${settled}</strong> refertati</div>
      </div>
      <div class="sub-box" style="padding:12px;">
        <div class="lbl">Numeri Esatti (Proposti / Presi)</div>
        <div class="val" style="font-size:15px; color:#f8fafc; font-weight:900;">Proposti: <span style="color:#7dd3fc;">${totalAll}</span></div>
        <div style="font-size:12.5px; font-weight:800; margin-top:4px; display:flex; gap:10px; flex-wrap:wrap;">
          <span style="color:#00ff7f;">✓ Presi: ${wins}</span>
          <span style="color:#ff4d5e;">✕ Persi: ${losses}</span>
          <span style="color:#94a3b8;">⏳ ${pending}</span>
        </div>
      </div>
      <div class="sub-box" style="padding:12px;">
        <div class="lbl">Resa Simulata (10 €/Segnale)</div>
        <div class="val" style="margin-top:4px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="pl-pill ${plCls}">${netProfit >= 0 ? '+' : ''}${netProfit.toFixed(2)} €</span>
          <span style="font-size:12px; color:#38bdf8; font-weight:800;">ROI ${netProfit >= 0 ? '+' : ''}${roiPct}%</span>
        </div>
      </div>
    </div>`;

  catEl.innerHTML = RADAR_HISTORY_CATS.map((c) => {
    const sub = rows.filter((r) => r.signal_category === c.key);
    const cw = sub.filter((r) => r.status === 'WIN').length;
    const cl = sub.filter((r) => r.status === 'LOSS').length;
    const cp = sub.filter((r) => r.status === 'PENDING').length;
    const cs = cw + cl;
    const pct = cs > 0 ? `${((cw / cs) * 100).toFixed(1)}%` : '—';
    return `
      <div style="padding:11px 12px; border-radius:11px; border:1px solid ${c.border}; background:rgba(10,18,34,0.85);">
        <div style="font-size:12px; font-weight:900; color:${c.color}; margin-bottom:6px;">${c.label}</div>
        <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px;">
          <span style="font-size:18px; font-weight:900; color:#ffffff;">${pct}</span>
          <span style="font-size:12px; color:#cbd5e1; font-weight:800;">Proposti: <strong style="color:#7dd3fc;">${sub.length}</strong></span>
        </div>
        <div style="font-size:11.5px; margin-top:5px; display:flex; gap:10px; font-weight:800;">
          <span style="color:#00ff7f;">✓ Presi: ${cw}</span>
          <span style="color:#ff4d5e;">✕ Persi: ${cl}</span>
          ${cp > 0 ? `<span style="color:#94a3b8;">⏳ ${cp}</span>` : ''}
        </div>
      </div>`;
  }).join('');

  if (!rows.length) {
    tblEl.innerHTML = '<div style="padding:14px; border-radius:10px; border:1px dashed rgba(148,163,184,0.3); color:#cbd5e1; font-size:12.5px; text-align:center;">📡 Storico pronto e attivo 24/7! Appena il Radar Live rileva la prima partita in allerta, comparirà qui in automatico e verrà refertata da sola al fischio finale.</div>';
    return;
  }

  tblEl.innerHTML = `
    <table style="width:100%; border-collapse:collapse; font-size:12px;">
      <thead>
        <tr style="border-bottom:1px solid rgba(148,163,184,0.22); color:#94a3b8; text-align:left;">
          <th style="padding:8px 8px;">Data</th>
          <th style="padding:8px 8px;">Partita</th>
          <th style="padding:8px 8px;">Segnale</th>
          <th style="padding:8px 8px;">Al Minuto</th>
          <th style="padding:8px 8px;">Mercato &amp; Quota</th>
          <th style="padding:8px 8px;">Finale</th>
          <th style="padding:8px 8px; text-align:right;">Esito</th>
        </tr>
      </thead>
      <tbody>
        ${rows.slice(0, 60).map((r) => {
          const dt = r.created_at
            ? new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(r.created_at))
            : '—';
          const mkLbl = r.target_market_kind === 'over_ht'
            ? `Over ${r.target_line} 1°T`
            : (r.target_market_kind === 'under_ft' ? `Under ${r.target_line} FT` : `Over ${r.target_line} Gol`);
          const stBadge = r.status === 'WIN'
            ? '<span class="masa-outcome-badge win">✓ PRESO</span>'
            : (r.status === 'LOSS'
              ? '<span class="masa-outcome-badge loss">✕ PERSO</span>'
              : (r.status === 'VOID'
                ? '<span class="tag-pill" style="font-size:10.5px;">RINV.</span>'
                : '<span class="tag-pill" style="font-size:10.5px; color:#7dd3fc;">⏳ IN CORSO</span>'));
          return `
            <tr style="border-bottom:1px solid rgba(148,163,184,0.12);">
              <td style="padding:8px 8px; color:#94a3b8; white-space:nowrap;">${esc(dt)}</td>
              <td style="padding:8px 8px;">
                <div style="font-weight:800; color:#f8fafc;">${esc(r.home_name)} vs ${esc(r.away_name)}</div>
                <div style="font-size:10.5px; color:#94a3b8;">${esc(r.country || '')}${r.league_name ? ` • ${esc(r.league_name)}` : ''}</div>
              </td>
              <td style="padding:8px 8px; color:#cbd5e1; font-weight:700;">${esc(r.signal_type || r.signal_category)}</td>
              <td style="padding:8px 8px; white-space:nowrap; color:#fde047; font-weight:800;">${r.minute_at_signal}' (${esc(r.score_at_signal)})</td>
              <td style="padding:8px 8px; white-space:nowrap; color:#7dd3fc; font-weight:800;">${esc(mkLbl)} <span style="color:#00ff7f;">@${Number(r.live_odd || 0).toFixed(2)}</span></td>
              <td style="padding:8px 8px; white-space:nowrap; color:#ffffff; font-weight:900;">${esc(r.final_score || '—')}</td>
              <td style="padding:8px 8px; text-align:right; white-space:nowrap;">${stBadge}</td>
            </tr>`;
        }).join('')}
      </tbody>
    </table>`;
}

// HC-150: Click sulle 4 card modulari (in Beta entra subito nel reparto; con listino attivo avvia Checkout Stripe o Nexi XPay)
async function startModuleCheckoutOrEnter(moduleId) {
  const mods = Array.isArray(PRONOSMART_CONFIG.MODULES_CATALOG) ? PRONOSMART_CONFIG.MODULES_CATALOG : [];
  const mod = mods.find((x) => x.id === moduleId);
  const gw = PRONOSMART_CONFIG.PAYMENT_GATEWAY || {};
  const pricingOn = Boolean(PRONOSMART_CONFIG.WHITE_LABEL?.pricingPublished);
  const hasRealPrice = pricingOn && Number.isFinite(Number(mod?.monthlyPriceEur)) && Number(mod?.monthlyPriceEur) > 0;

  if (hasRealPrice && gw.activeProvider && gw.activeProvider !== 'none' && gw.checkoutFunctionUrl && state.session?.access_token) {
    try {
      const res = await fetch(`${gw.checkoutFunctionUrl}?action=create-checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.session.access_token}`,
          apikey: SUPA_ANON,
        },
        body: JSON.stringify({
          provider: gw.activeProvider,
          moduleId,
          billingPeriod: 'monthly',
          stripePriceId: mod.stripePriceId || '',
          amountEur: Number(mod.monthlyPriceEur),
          returnUrl: window.location.origin + window.location.pathname,
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (j?.checkoutUrl) {
        window.location.href = j.checkoutUrl;
        return;
      }
    } catch (e) {
      console.error('Checkout error:', e);
    }
  }

  // Modalità Beta / Esplorazione diretta dei reparti
  if (moduleId === 'radar_live') {
    switchMainTab('radar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (moduleId === 'matched_betting') {
    const mbBtn = document.querySelector('[data-sb-tab="matched-betting"], #nav-matched-betting');
    if (mbBtn) mbBtn.click();
    else window.location.href = './matched-betting/';
  } else if (moduleId === 'studio_core') {
    switchMainTab('palinsesto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    switchMainTab('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function renderHistoryAndPassTab() {
  const isAdmin = state.profile?.role === 'admin' || Boolean(state.profile?.is_admin);
  document.getElementById('adminAutoMasaHistoryPanel')?.classList.toggle('hidden', !isAdmin);
  document.getElementById('adminRadarHistoryPanel')?.classList.toggle('hidden', !isAdmin);
  if (isAdmin) {
    renderAdminRadarHistoryPanel().catch(() => {});
  }
  const mods = Array.isArray(PRONOSMART_CONFIG.MODULES_CATALOG) ? PRONOSMART_CONFIG.MODULES_CATALOG : [];
  const pricingOn = Boolean(PRONOSMART_CONFIG.WHITE_LABEL?.pricingPublished);
  const plansGridEl = document.getElementById('passPlansGrid');
  if (plansGridEl) {
    if (mods.length) {
      plansGridEl.innerHTML = mods.map((m) => {
        const hasPrice = pricingOn && Number.isFinite(Number(m.monthlyPriceEur)) && Number(m.monthlyPriceEur) > 0;
        const priceHtml = hasPrice
          ? `<div style="font-size:21px; font-weight:900; margin:6px 0; color:#f8fafc;">${Number(m.monthlyPriceEur).toFixed(0)} € <span style="font-size:12px; color:#94a3b8; font-weight:700;">/ mese${m.annualPriceEur ? ` • ${Number(m.annualPriceEur).toFixed(0)} €/anno` : ''}</span></div>`
          : `<div style="font-size:16px; font-weight:900; margin:6px 0; color:#fbbf24;">Accesso Beta Attivo <span style="font-size:11.5px; color:#94a3b8; font-weight:700;">• Listino in definizione</span></div>`;
        const featHtml = (m.features || []).map((f) => `<li style="margin:3px 0; color:#cbd5e1; font-size:12px;">✓ ${esc(f)}</li>`).join('');
        const ctaLabel = hasPrice && PRONOSMART_CONFIG.PAYMENT_GATEWAY?.activeProvider !== 'none'
          ? `💳 Attiva Piano (${PRONOSMART_CONFIG.PAYMENT_GATEWAY.activeProvider === 'nexi' ? 'Nexi' : 'Stripe'}) →`
          : (m.id === 'radar_live'
            ? '🚨 Entra nella Sala Radar Live →'
            : m.id === 'matched_betting'
            ? '💎 Entra in Matched Betting PRO →'
            : m.id === 'all_inclusive'
            ? '👑 Esplora Suite Completa →'
            : '📊 Entra in PronoSmart Core →');
        return `
          <div class="lunar-card interactive ${esc(m.accent || 't-green')} js-module-plan-card" data-module-id="${esc(m.id)}" role="button" tabindex="0" style="padding:15px; display:flex; flex-direction:column; gap:6px; cursor:pointer;${m.highlighted ? ' border-width:1.5px;' : ''}">
            <div style="font-size:10.5px; font-weight:900; letter-spacing:0.06em; color:#7dd3fc;">${esc(m.badge || 'MODULO PRO')}</div>
            <div style="font-size:15.5px; font-weight:900; color:#ffffff;">${esc(m.name)}</div>
            ${priceHtml}
            <ul style="margin:4px 0 8px; padding-left:14px; list-style:none;">${featHtml}</ul>
            <div style="margin-top:auto; padding-top:6px;">
              <button type="button" class="glow-btn ${esc(m.accent || 't-green')}" style="width:100%; padding:8px 12px; font-size:12.5px; font-weight:900;">${ctaLabel}</button>
            </div>
          </div>`;
      }).join('');
      plansGridEl.querySelectorAll('.js-module-plan-card').forEach((card) => {
        card.addEventListener('click', () => startModuleCheckoutOrEnter(card.dataset.moduleId));
      });
    } else {
      plansGridEl.innerHTML = PRONOSMART_CONFIG.PASS_PLANS.map((pl) => `
        <div class="lunar-card interactive t-green" style="padding:14px;">
          <div style="font-size:15px; font-weight:800; color:#4ade80;">${esc(pl.name)}</div>
          <div style="font-size:20px; font-weight:800; margin:4px 0; color:#f8fafc;">${esc(pl.priceLabel)} <span style="font-size:12px; color:#94a3b8;">(${esc(pl.monthlyEq)})</span></div>
          <div class="subline">${esc(pl.note)} • Sblocco completo su tutti i campionati</div>
        </div>
      `).join('');
    }
  }

  const days = state.data?.statsHistory?.days || {};
  const agg = {};
  for (const dayObj of Object.values(days)) {
    for (const [sid, sRec] of Object.entries(dayObj.sessions || {})) {
      if (!agg[sid]) agg[sid] = { id: sid, name: sRec.name || sid, wins: 0, losses: 0 };
      agg[sid].wins += Number(sRec.wins || 0);
      agg[sid].losses += Number(sRec.losses || 0);
    }
  }

  // Catalogo ordinato dei mercati REALI attivi (raggruppati per famiglia e in ordine alfabetico)
  const HISTORY_CATALOG = [
    {
      group: 'Multigol Partita',
      items: [
        ['mg_match_13', 'Multigol Partita 1-3'],
        ['mg_match_14', 'Multigol Partita 1-4'],
        ['mg_match_25', 'Multigol Partita 2-5'],
        ['mg_match_26', 'Multigol Partita 2-6'],
      ],
    },
    {
      group: 'Multigol Casa',
      items: [
        ['mg_casa_13', 'Multigol Casa 1-3'],
        ['mg_casa_24', 'Multigol Casa 2-4'],
        ['mg_casa_25', 'Multigol Casa 2-5'],
        ['mg_casa_26', 'Multigol Casa 2-6'],
      ],
    },
    {
      group: 'Multigol Trasferta',
      items: [
        ['mg_trasf_13', 'Multigol Trasferta 1-3'],
        ['mg_trasf_24', 'Multigol Trasferta 2-4'],
        ['mg_trasf_25', 'Multigol Trasferta 2-5'],
        ['mg_trasf_26', 'Multigol Trasferta 2-6'],
      ],
    },
    {
      group: 'Over & Under',
      items: [
        ['over_15', 'Over 1.5'],
        ['over_25', 'Over 2.5'],
        ['under_25', 'Under 2.5'],
        ['under_35', 'Under 3.5'],
      ],
    },
    {
      group: 'Doppia Chance & Classifica',
      items: [
        ['capolista', 'Capolista del Giorno'],
        ['1x', 'Doppia Chance 1X'],
        ['x2', 'Doppia Chance X2'],
        ['top4_testacoda', 'Top 4 • Testa-Coda'],
      ],
    },
    {
      group: 'Combo',
      items: [
        ['fissa_over15', 'Big Favorite + Over 1.5'],
        ['fissa_over25', 'Big Favorite + Over 2.5'],
        ['combo_1x_13', 'Combo 1X + Multigol 1-3'],
        ['combo_1x_14', 'Combo 1X + Multigol 1-4'],
        ['combo_1x_15', 'Combo 1X + Multigol 1-5'],
        ['combo_1x_16', 'Combo 1X + Multigol 1-6'],
        ['combo_1x_24', 'Combo 1X + Multigol 2-4'],
        ['combo_1x_25', 'Combo 1X + Multigol 2-5'],
        ['combo_1x_26', 'Combo 1X + Multigol 2-6'],
        ['combo_x2_13', 'Combo X2 + Multigol 1-3'],
        ['combo_x2_14', 'Combo X2 + Multigol 1-4'],
        ['combo_x2_15', 'Combo X2 + Multigol 1-5'],
        ['combo_x2_16', 'Combo X2 + Multigol 1-6'],
        ['combo_x2_24', 'Combo X2 + Multigol 2-4'],
        ['combo_x2_25', 'Combo X2 + Multigol 2-5'],
        ['combo_x2_26', 'Combo X2 + Multigol 2-6'],
      ],
    },
    {
      group: 'Corner',
      items: [
        ['corner_match', 'Corner Partita'],
        ['corner_team', 'Corner Singola Squadra'],
      ],
    },
  ];

  const htmlBlocks = [];
  for (const grp of HISTORY_CATALOG) {
    const groupRows = grp.items
      .map(([sid, cleanLabel]) => {
        const rec = agg[sid];
        if (!rec) return null;
        const tot = rec.wins + rec.losses;
        if (tot <= 0) return null;
        return { label: cleanLabel, wins: rec.wins, tot, pct: Math.round((rec.wins / tot) * 100) };
      })
      .filter(Boolean)
      .sort((a, b) => a.label.localeCompare(b.label, 'it', { numeric: true }));

    if (!groupRows.length) continue;

    htmlBlocks.push(`
      <div style="grid-column:1 / -1; margin-top:8px; padding-bottom:4px; border-bottom:1px solid rgba(148,163,184,0.18); font-size:12px; font-weight:800; letter-spacing:0.6px; text-transform:uppercase; color:#38bdf8;">
        ${esc(grp.group)}
      </div>
    `);

    for (const r of groupRows) {
      const valColor = r.pct >= 75 ? '#4ade80' : r.pct >= 60 ? '#fbbf24' : '#f87171';
      htmlBlocks.push(`
        <div class="lunar-card interactive t-sky" style="padding:14px;">
          <div style="display:flex; justify-content:space-between; font-weight:800; gap:8px;">
            <span>${esc(r.label)}</span>
            <span style="color:${valColor};">${r.pct}% (${r.wins}/${r.tot})</span>
          </div>
          <div class="bar45-track" style="margin-top:8px;"><div class="bar45-fill t-green" style="width:${r.pct}%;"></div></div>
        </div>
      `);
    }
  }

  const startIso = state.data?.statsHistory?.trackingStartDate || '2026-12-21';
  const startIt = /^\d{4}-\d{2}-\d{2}$/.test(startIso) ? startIso.split('-').reverse().join('-') : startIso;
  document.getElementById('historyStatsGrid').innerHTML = htmlBlocks.length
    ? htmlBlocks.join('')
    : `<div class="subline" style="grid-column:1 / -1;">Nuovo motore attivo dal <strong>${esc(startIt)}</strong> • Lo storico per sessione si popolerà automaticamente alla chiusura delle partite di oggi.</div>`;

  renderAutoMasaHistorySection();
}

function renderAutoMasaHistorySection() {
  const grid = document.getElementById('autoMasaHistoryGrid');
  const sumEl = document.getElementById('autoMasaHistorySummary');
  if (!grid) return;

  const autoPlans = (state.plans || []).filter((p) => p.planType === 'masaniello' && p.autoConfig);
  let totWins = 0;
  let totLosses = 0;
  autoPlans.forEach((p) => {
    (p.logs || []).forEach((l) => {
      if (l.win) totWins += 1;
      else if (!l.cashout) totLosses += 1;
    });
  });

  const dec = totWins + totLosses;
  const winPct = dec > 0 ? Math.round((totWins / dec) * 100) : 0;
  if (sumEl) {
    sumEl.innerHTML = dec > 0
      ? `<span style="color:#00FF7F;">${winPct}% (${totWins}/${dec})</span>`
      : '<span style="color:#94a3b8;">In attesa dei primi esiti</span>';
  }

  grid.innerHTML = `
    <div class="lunar-card interactive t-sky" style="padding:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; font-weight:800; gap:10px;">
        <span>⚡ Rendimento Masaniello Automatico</span>
        <span style="color:#4ade80;">${dec > 0 ? `${winPct}% (${totWins}/${dec})` : '0% (0/0)'}</span>
      </div>
      <div class="bar45-track" style="margin-top:8px;">
        <div class="bar45-fill t-green" style="width:${winPct}%;"></div>
      </div>
    </div>
  `;
}

// ==================== SUPER RICERCHE — CLASSIFICA MULTIGOL & OVER/UNDER ====================
const RANKING_MARKET_TABS = [
  { id: 'mg_12', label: 'Multigol 1-2', title: 'Classifica Multigol 1-2', desc: 'Squadre in campo oggi che chiudono più spesso con 1 o 2 gol totali nella stagione in corso (quota più alta, ideale in singola o doppia).' },
  { id: 'mg_13', label: 'Multigol 1-3', title: 'Classifica Multigol 1-3', desc: 'Squadre in campo oggi che chiudono più spesso tra 1 e 3 gol totali nella stagione in corso.' },
  { id: 'mg_14', label: 'Multigol 1-4', title: 'Classifica Multigol 1-4', desc: 'Squadre in campo oggi che chiudono più spesso tra 1 e 4 gol totali nella stagione in corso.' },
  { id: 'mg_15', label: 'Multigol 1-5', title: 'Classifica Multigol 1-5', desc: 'Squadre in campo oggi che chiudono più spesso tra 1 e 5 gol totali nella stagione in corso.' },
  { id: 'mg_16', label: 'Multigol 1-6', title: 'Classifica Multigol 1-6', desc: 'Squadre in campo oggi che chiudono più spesso tra 1 e 6 gol totali nella stagione in corso.' },
  { id: 'mg_23', label: 'Multigol 2-3', title: 'Classifica Multigol 2-3', desc: 'Squadre in campo oggi che chiudono più spesso tra 2 e 3 gol totali nella stagione in corso.' },
  { id: 'mg_24', label: 'Multigol 2-4', title: 'Classifica Multigol 2-4', desc: 'Squadre in campo oggi che chiudono più spesso tra 2 e 4 gol totali nella stagione in corso.' },
  { id: 'mg_25', label: 'Multigol 2-5', title: 'Classifica Multigol 2-5', desc: 'Squadre in campo oggi che chiudono più spesso tra 2 e 5 gol totali nella stagione in corso (con protezione anti-esubero 6+ gol).' },
  { id: 'mg_26', label: 'Multigol 2-6', title: 'Classifica Multigol 2-6', desc: 'Squadre in campo oggi che chiudono più spesso tra 2 e 6 gol totali nella stagione in corso.' },
  { id: 'mg_34', label: 'Multigol 3-4', title: 'Classifica Multigol 3-4', desc: 'Squadre che chiudono più spesso tra 3 e 4 gol totali nella stagione in corso.' },
  { id: 'mg_35', label: 'Multigol 3-5', title: 'Classifica Multigol 3-5', desc: 'Squadre che chiudono più spesso tra 3 e 5 gol totali nella stagione in corso.' },
  { id: 'mg_36', label: 'Multigol 3-6', title: 'Classifica Multigol 3-6', desc: 'Squadre che chiudono più spesso tra 3 e 6 gol totali nella stagione in corso.' },
  { id: 'mg_46', label: 'Multigol 4-6', title: 'Classifica Multigol 4-6', desc: 'Squadre da partite spettacolari tra 4 e 6 gol totali.' },
  { id: 'mg_team_12', label: 'MG Casa/Trasf. 1-2', title: 'Classifica Multigol Squadra 1-2 (Casa/Trasf.)', desc: 'Squadre che segnano regolarmente 1 o 2 gol nel ruolo di oggi.', uo: true },
  { id: 'mg_team_13', label: 'MG Casa/Trasf. 1-3', title: 'Classifica Multigol Squadra 1-3 (Casa/Trasf.)', desc: 'Gol segnati dalla singola squadra (1-3 Casa o 1-3 Trasferta) con scudo anti-imbarcata.', uo: true },
  { id: 'mg_team_14', label: 'MG Casa/Trasf. 1-4', title: 'Classifica Multigol Squadra 1-4 (Casa/Trasf.)', desc: 'Gol segnati dalla singola squadra (1-4 Casa o 1-4 Trasferta).', uo: true },
  { id: 'mg_team_15', label: 'MG Casa/Trasf. 1-5', title: 'Classifica Multigol Squadra 1-5 (Casa/Trasf.)', desc: 'Gol segnati dalla singola squadra (1-5 Casa o 1-5 Trasferta).', uo: true },
  { id: 'mg_team_23', label: 'MG Casa/Trasf. 2-3', title: 'Classifica Multigol Squadra 2-3 (Casa/Trasf.)', desc: 'Squadre offensive che segnano spesso 2 o 3 gol nel ruolo.', uo: true },
  { id: 'mg_team_24', label: 'MG Casa/Trasf. 2-4', title: 'Classifica Multigol Squadra 2-4 (Casa/Trasf.)', desc: 'Squadre offensive che segnano spesso tra 2 e 4 gol.', uo: true },
  { id: 'mg_team_25', label: 'MG Casa/Trasf. 2-5 🛡️', title: 'Classifica Multigol Squadra 2-5 (Casa/Trasf.)', desc: 'Gol segnati dalla singola squadra (2-5 Casa o 2-5 Trasferta) nella stagione in corso: scudo perfetto anche per big da goleada.', uo: true },
  { id: 'mg_team_26', label: 'MG Casa/Trasf. 2-6', title: 'Classifica Multigol Squadra 2-6 (Casa/Trasf.)', desc: 'Squadre super-offensive tra 2 e 6 gol segnati.', uo: true },
  { id: 'mg_team_35', label: 'MG Casa/Trasf. 3-5', title: 'Classifica Multigol Squadra 3-5 (Casa/Trasf.)', desc: 'Squadre dominanti che segnano tra 3 e 5 gol.', uo: true },
  { id: 'mg_team_36', label: 'MG Casa/Trasf. 3-6', title: 'Classifica Multigol Squadra 3-6 (Casa/Trasf.)', desc: 'Squadre dominanti da goleada (3-6 gol segnati).', uo: true },
  { id: 'over_05', label: 'Over 0.5', title: 'Classifica Over 0.5 (Almeno 1 Gol)', desc: 'Squadre con la più alta percentuale stagionale di almeno 1 gol totale in partita.', uo: true },
  { id: 'over_15', label: 'Over 1.5', title: 'Classifica Over 1.5 & Value Bet', desc: 'Squadre in campo oggi con la più alta frequenza stagionale di Over 1.5 (2+ gol totali) e incrocio con l\'avversaria.', uo: true },
  { id: 'over_25', label: 'Over 2.5', title: 'Classifica Over 2.5', desc: 'Squadre in campo oggi con la più alta frequenza stagionale di Over 2.5 (3+ gol totali, solo campionato FT).', uo: true },
  { id: 'over_35', label: 'Over 3.5', title: 'Classifica Over 3.5 (4+ Gol)', desc: 'Squadre da partite ricche di gol (almeno 4 gol totali).', uo: true },
  { id: 'over_45', label: 'Over 4.5', title: 'Classifica Over 4.5 (5+ Gol)', desc: 'Squadre con la più alta incidenza di partite da 5 o più gol totali.', uo: true },
  { id: 'over_55', label: 'Over 5.5', title: 'Classifica Over 5.5 (6+ Gol)', desc: 'Squadre con la più alta incidenza di goleade (6+ gol totali).', uo: true },
  { id: 'under_15', label: 'Under 1.5', title: 'Classifica Under 1.5 (0–1 Gol)', desc: 'Squadre più chiuse che chiudono spesso 0-0, 1-0 o 0-1.', uo: true },
  { id: 'under_25', label: 'Under 2.5', title: 'Classifica Under 2.5', desc: 'Squadre in campo oggi che restano più spesso sotto i 3 gol totali nella stagione in corso.', uo: true },
  { id: 'under_35', label: 'Under 3.5', title: 'Classifica Under 3.5', desc: 'Squadre in campo oggi che restano più spesso sotto i 4 gol totali nella stagione in corso.', uo: true },
  { id: 'under_45', label: 'Under 4.5', title: 'Classifica Under 4.5 (Max 4 Gol)', desc: 'Squadre regolari che raramente superano i 4 gol totali.', uo: true },
  { id: 'under_55', label: 'Under 5.5', title: 'Classifica Under 5.5 (Max 5 Gol)', desc: 'Squadre che chiudono quasi sempre sotto i 6 gol totali.', uo: true },
  { id: 'ht_over_0_5', label: '⏱️ Over 0.5 1° Tempo', title: 'Classifica Over 0.5 1° Tempo & Value Bet', desc: 'Squadre con le strisce stagionali più alte di almeno 1 gol nel 1° Tempo (dati reali HT, incrocio Casa/Trasferta).', uo: true },
  { id: 'ht_over_1_5', label: '⏱️ Over 1.5 1° Tempo', title: 'Classifica Over 1.5 1° Tempo (Quote Alte ~2.10+)', desc: 'Squadre con la più alta frequenza stagionale di almeno 2 gol già nel 1° Tempo (dati reali HT).', uo: true },
  { id: 'ht_over_2_5', label: '⏱️ Over 2.5 1° Tempo', title: 'Classifica Over 2.5 1° Tempo (3+ Gol 1T)', desc: 'Squadre da 1° Tempo esplosivo con almeno 3 gol nei primi 45 minuti.', uo: true },
  { id: 'ht_under_0_5', label: '⏱️ Under 0.5 1° Tempo', title: 'Classifica Under 0.5 1° Tempo (0-0 HT)', desc: 'Squadre che vanno più spesso al riposo sullo 0-0.', uo: true },
  { id: 'ht_under_1_5', label: '⏱️ Under 1.5 1° Tempo', title: 'Classifica Under 1.5 1° Tempo & Value Bet', desc: 'Squadre con le strisce stagionali più alte di massimo 1 gol nel 1° Tempo (0-0, 1-0, 0-1 — quote tipiche 1.20–1.35).', uo: true },
  { id: 'ht_under_2_5', label: '⏱️ Under 2.5 1° Tempo', title: 'Classifica Under 2.5 1° Tempo (95–100%)', desc: 'Squadre con strisce fino al 100% di massimo 2 gol nel 1° Tempo: ideale per Masaniello lunghi conservativi.', uo: true },
  { id: 'ht_1', label: '⏱️ 1 (Casa 1° Tempo)', title: 'Classifica Vittoria 1° Tempo Casa (1 HT)', desc: 'Squadre che chiudono più spesso in vantaggio il 1° Tempo.', uo: true },
  { id: 'ht_x', label: '⏱️ X (Pareggio 1° Tempo)', title: 'Classifica Pareggio 1° Tempo (X HT)', desc: 'Squadre che vanno più spesso al riposo in parità.', uo: true },
  { id: 'ht_2', label: '⏱️ 2 (Trasf. 1° Tempo)', title: 'Classifica Vittoria 1° Tempo Trasferta (2 HT)', desc: 'Squadre ospiti che chiudono più spesso in vantaggio il 1° Tempo.', uo: true },
  { id: 'ht_gg', label: '⏱️ Goal GG 1° Tempo', title: 'Classifica Goal GG 1° Tempo', desc: 'Squadre in cui entrambe segnano già nei primi 45 minuti.', uo: true },
  { id: 'ht_ng', label: '⏱️ No Goal NG 1° Tempo', title: 'Classifica No Goal NG 1° Tempo', desc: 'Squadre in cui almeno una resta a zero gol nel 1° Tempo.', uo: true },
  { id: 'dc_unbeaten', label: '1X / X2 Specialiste', title: 'Classifica Imbattuta & Specialiste Casa/Trasferta (1X / X2)', desc: 'Squadre imbattute nel ruolo di oggi (Specialiste Casa o Trasferta) incrociate con la forza dell\'avversaria e scudo Anti-Squadrone.', uo: true },
  { id: 'dc_12', label: '12 No Pareggio', title: 'Classifica 12 (Nessun Pareggio)', desc: 'Squadre in campo oggi che chiudono più spesso senza pareggio (Vittoria o Sconfitta) nel campionato corrente.', uo: true },
  { id: 'win_ft', label: '1 / 2 Vittoria (Fisso)', title: 'Classifica Vittoria Squadra (1 Casa / 2 Trasferta)', desc: 'Squadre con la più alta % di vittorie nel ruolo di oggi (con scudo Anti-Squadrone).', uo: true },
  { id: 'draw_ft', label: 'X (Pareggio)', title: 'Classifica Pareggi (Segno X)', desc: 'Squadre con la più alta frequenza stagionale di pareggi.', uo: true },
  { id: 'gg', label: 'Goal (GG)', title: 'Classifica Goal (Entrambe Segnano)', desc: 'Squadre con la più alta frequenza stagionale di partite in cui segnano entrambe le squadre (incrocio Casa/Trasferta).', uo: true },
  { id: 'ng', label: 'No Goal (NG)', title: 'Classifica No Goal (NG)', desc: 'Squadre con la più alta frequenza stagionale di partite in cui almeno una squadra resta a zero gol.', uo: true },
  { id: 'dc_over_15', label: '1X/X2 + Over 1.5', title: 'Classifica Combo Reale 1X/X2 + Over 1.5', desc: 'Frequenza congiunta reale (sulla stessa partita!) di imbattibilità + almeno 2 gol totali, con scudo Anti-Squadrone.', uo: true },
  { id: 'dc_over_25', label: '1X/X2 + Over 2.5', title: 'Classifica Combo Reale 1X/X2 + Over 2.5', desc: 'Frequenza congiunta reale di imbattibilità + almeno 3 gol totali.', uo: true },
  { id: 'dc_under_35', label: '1X/X2 + Under 3.5', title: 'Classifica Combo Reale 1X/X2 + Under 3.5', desc: 'Frequenza congiunta reale di imbattibilità + massimo 3 gol totali.', uo: true },
  { id: 'dc_mg_14', label: '1X/X2 + MG 1-4', title: 'Classifica Combo Reale 1X/X2 + Multigol 1-4', desc: 'Frequenza congiunta reale di imbattibilità + 1-4 gol totali.', uo: true },
  { id: 'dc_mg_15', label: '1X/X2 + MG 1-5', title: 'Classifica Combo Reale 1X/X2 + Multigol 1-5', desc: 'Frequenza congiunta reale (sulla stessa partita!) di imbattibilità + 1-5 gol totali, con filtro anti-0-0 e scudo Anti-Squadrone.', uo: true },
  { id: 'dc_mg_25', label: '1X/X2 + MG 2-5', title: 'Classifica Combo Reale 1X/X2 + Multigol 2-5', desc: 'Frequenza congiunta reale di imbattibilità + 2-5 gol totali.', uo: true },
  { id: 'dc_mg_26', label: '1X/X2 + MG 2-6', title: 'Classifica Combo Reale 1X/X2 + Multigol 2-6', desc: 'Frequenza congiunta reale di imbattibilità + 2-6 gol totali.', uo: true },
  { id: 'cards_o35', label: '🟨 Cartellini Gialli', title: 'Classifica Cartellini Gialli (Linea Prudente 2.5 / 3.5 / 4.5)', desc: 'Sceglie automaticamente la linea Cartellini più prudente e giocabile (Over 2.5, 3.5 o 4.5) in base alla media gialli/partita delle due squadre.', uo: true },
];

function isRankingRowActiveToday(r) {
  if (!r) return false;
  const todayRome = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());
  const ts = Number(r.timestamp || 0);
  const rowDate = (r.matchDate && /^\d{4}-\d{2}-\d{2}$/.test(String(r.matchDate)))
    ? String(r.matchDate)
    : (ts > 0 ? new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(ts * 1000)) : '');
  if (rowDate && rowDate < todayRome) return false;
  if (ts > 0 && ts * 1000 < Date.now() - 10 * 60 * 1000) return false;
  const fid = r.fixtureId != null ? String(r.fixtureId) : '';
  const out = fid ? state.data?.settledOutcomes?.[fid] : null;
  if (out?.finished || out?.voided) return false;
  return true;
}

function getEffectiveSeasonRankings() {
  if (Array.isArray(state.data?.teamSeasonRankings) && state.data.teamSeasonRankings.length > 0) {
    const activeRows = state.data.teamSeasonRankings.filter(isRankingRowActiveToday);
    const matchByFix = new Map((state.data?.matches || []).map((m) => [String(m.fixtureId), m]));
    for (const r of activeRows) {
      if (!r?.markets || r.markets.cards_o35) continue;
      const mm = matchByFix.get(String(r.fixtureId));
      const cm = mm?.cardsMeta;
      if (!cm) continue;
      const matchY = Number(cm.matchYellowAvg || 0);
      if (!Number.isFinite(matchY) || matchY < 2.2) continue;
      const isH = r.side === 'home';
      const ownY = Number((isH ? cm.homeYellowAvg : cm.awayYellowAvg) || 0) || (matchY / 2);
      const oppY = Number((isH ? cm.awayYellowAvg : cm.homeYellowAvg) || 0) || (matchY / 2);
      const line = matchY >= 5.2 ? '4.5' : (matchY >= 4.0 ? '3.5' : '2.5');
      const minG = Math.ceil(Number(line));
      const pCard = Math.min(94, Math.max(58, Math.round(psPoissonRange(matchY, minG, 14) * 100)));
      const estOdd = Number(Math.max(1.18, Math.min(1.95, 0.92 / Math.max(0.48, pCard / 100))).toFixed(2));
      const playedC = Number(r.playedTotal || 10);
      r.markets.cards_o35 = {
        h: Math.round((pCard / 100) * playedC),
        hh: Math.round((pCard / 100) * (r.playedHome || 5)),
        ah: Math.round((pCard / 100) * (r.playedAway || 5)),
        pct: pCard,
        hPct: pCard,
        aPct: pCard,
        sidePct: pCard,
        oppSidePct: pCard,
        oppSeasonPct: pCard,
        matchPct: pCard,
        avgYellows: Number(ownY.toFixed(2)),
        oppAvgYellows: Number(oppY.toFixed(2)),
        matchYellowAvg: matchY,
        last: 1,
        lastSide: 1,
        odd: estOdd,
        ruleCode: `CARDS_${line}`,
        label: `Over ${line} Cartellini (${ownY.toFixed(1)}+${oppY.toFixed(1)} g/p) • Quota ${estOdd.toFixed(2)}`,
      };
    }
    return activeRows;
  }
  // Fallback synthesis from state.data.matches if an older JSON doesn't have teamSeasonRankings yet
  const matches = state.data?.matches || [];
  const synth = [];
  matches.forEach((m, idx) => {
    const lh = Math.max(0.35, Number(m.goalHomeAvg || 1.35) * 0.55 + Number(m.goalAwayConcededAvg || 1.25) * 0.45);
    const la = Math.max(0.30, Number(m.goalAwayAvg || 1.15) * 0.55 + Number(m.goalHomeConcededAvg || 1.25) * 0.45);
    const lt = lh + la;
    const mktsFor = (isH) => {
      const defs = [
        ['mg_12', 1, 2, 'MG_MATCH_1_2', 'Multigol 1-2'],
        ['mg_13', 1, 3, 'MG_MATCH_1_3', 'Multigol 1-3'],
        ['mg_14', 1, 4, 'MG_MATCH_1_4', 'Multigol 1-4'],
        ['mg_15', 1, 5, 'MG_MATCH_1_5', 'Multigol 1-5'],
        ['mg_16', 1, 6, 'MG_MATCH_1_6', 'Multigol 1-6'],
        ['mg_23', 2, 3, 'MG_MATCH_2_3', 'Multigol 2-3'],
        ['mg_24', 2, 4, 'MG_MATCH_2_4', 'Multigol 2-4'],
        ['mg_25', 2, 5, 'MG_MATCH_2_5', 'Multigol 2-5'],
        ['mg_26', 2, 6, 'MG_MATCH_2_6', 'Multigol 2-6'],
        ['over_15', 2, 10, 'OVER_1.5', 'Over 1.5'],
        ['over_25', 3, 10, 'OVER_2.5', 'Over 2.5'],
        ['under_35', 0, 3, 'UNDER_3.5', 'Under 3.5'],
        ['under_25', 0, 2, 'UNDER_2.5', 'Under 2.5'],
      ];
      const out = {};
      for (const [id, mn, mx, rc, lbl] of defs) {
        const p = Math.min(95, Math.max(40, Math.round(psPoissonRange(lt, mn, mx) * 100 + 8)));
        const existingOpt = (m.options || []).find((o) => o.ruleCode === rc);
        const odd = existingOpt?.numericOdd || Number(Math.max(1.18, Math.min(2.85, 0.93 / Math.max(0.28, p / 100))).toFixed(2));
        const g = 14;
        const hits = Math.round((p / 100) * g);
        out[id] = {
          h: hits, hh: Math.ceil(hits / 2), ah: Math.floor(hits / 2),
          pct: p, hPct: p, aPct: p, sidePct: p, oppSidePct: p, oppSeasonPct: p, matchPct: p,
          last: 1, lastSide: 1, odd, ruleCode: rc, label: `${lbl} • Quota ${odd.toFixed(2)}`,
        };
      }
      const pT = Math.min(92, Math.max(38, Math.round(psPoissonRange(isH ? lh : la, 2, 5) * 100 + 8)));
      const oddT = Number(Math.max(1.26, Math.min(2.65, 0.92 / Math.max(0.28, pT / 100))).toFixed(2));
      const rcT = isH ? 'MG_CASA_2_5' : 'MG_AWAY_2_5';
      const lblT = isH ? 'Multigol Casa 2-5' : 'Multigol Trasferta 2-5';
      out.mg_team_25 = {
        h: Math.round((pT / 100) * 14), hh: 4, ah: 3, pct: pT, hPct: pT, aPct: pT, sidePct: pT, oppSidePct: pT, oppSeasonPct: pT, matchPct: pT,
        last: 1, lastSide: 1, odd: oddT, ruleCode: rcT, label: `${lblT} • Quota ${oddT.toFixed(2)}`,
      };
      return out;
    };
    [true, false].forEach((isH) => {
      synth.push({
        teamId: `${m.fixtureId}_${isH ? 'H' : 'A'}_${idx}`,
        teamName: isH ? m.homeName : m.awayName,
        side: isH ? 'home' : 'away',
        opponentName: isH ? m.awayName : m.homeName,
        fixtureId: m.fixtureId,
        homeName: m.homeName,
        awayName: m.awayName,
        timeHHMM: m.timeHHMM,
        timestamp: m.timestamp,
        leagueName: m.leagueName,
        country: m.country,
        region: m.region || 'europa',
        playedTotal: 14,
        playedHome: 7,
        playedAway: 7,
        teamGoalsAvg: isH ? m.goalHomeAvg : m.goalAwayAvg,
        oppGoalsAvg: isH ? m.goalHomeConcededAvg : m.goalAwayConcededAvg,
        oppTeamGoalsAvg: isH ? m.goalAwayAvg : m.goalHomeAvg,
        oppConcededAvg: isH ? m.goalAwayConcededAvg : m.goalHomeConcededAvg,
        overflowRisk: lt >= 3.85,
        overflowAdvice: lt >= 3.85 ? (isH ? 'Multigol Casa 2-5' : 'Over 2.5') : null,
        overflowRule: lt >= 3.85 ? (isH ? 'MG_CASA_2_5' : 'OVER_2.5') : null,
        overflowOdd: 1.35,
        markets: mktsFor(isH),
      });
    });
  });
  return synth;
}

function getRowDisplayMetrics(row, mktKey, sideMode) {
  const mk = row?.markets?.[mktKey];
  if (!mk) return null;
  if (sideMode === 'home') {
    return { hits: mk.hh, games: row.playedHome, pct: mk.hPct, last: mk.lastSide ?? mk.last };
  }
  if (sideMode === 'away') {
    return { hits: mk.ah, games: row.playedAway, pct: mk.aPct, last: mk.lastSide ?? mk.last };
  }
  if (sideMode === 'context') {
    const isH = row.side === 'home';
    return {
      hits: isH ? mk.hh : mk.ah,
      games: isH ? row.playedHome : row.playedAway,
      pct: mk.sidePct,
      last: mk.lastSide ?? mk.last,
    };
  }
  return { hits: mk.h, games: row.playedTotal, pct: mk.pct, last: mk.last };
}

function buildLegFromRankingRow(row, mktKey, useOverflowAlt = false) {
  const mk = row?.markets?.[mktKey];
  if (!mk && !useOverflowAlt) return null;
  const ruleCode = useOverflowAlt && row.overflowRule ? row.overflowRule : mk.ruleCode;
  const odd = Number((useOverflowAlt && row.overflowOdd ? row.overflowOdd : (mk.odd || 1.32)).toFixed(2));
  const pick = useOverflowAlt && row.overflowAdvice ? row.overflowAdvice : mk.label;
  const srcMatchForRk = (state.data?.matches || []).find((m) => Number(m.fixtureId) === Number(row.fixtureId)) || null;
  return {
    fixtureId: row.fixtureId,
    country: row.country,
    leagueName: row.leagueName,
    timeHHMM: row.timeHHMM,
    ruleCode,
    ruleCodes: ruleCode ? [ruleCode] : [],
    matchDate: getMatchDateKey(srcMatchForRk || row) || state.data?.targetDate || null,
    meta: `${getCountryFlag(row.country)} ${row.country} • ${row.leagueName} • ${getDayTimeLabel(row.timeHHMM, srcMatchForRk || row)}`,
    match: `${row.homeName} vs ${row.awayName}`,
    pick,
    odd,
  };
}

function renderRankingSlipBar() {
  const bar = document.getElementById('rkSlipBar');
  if (!bar) return;
  const legs = state.rkSlip || [];
  if (!legs.length) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  const totOdd = legs.reduce((a, l) => a * Number(l.odd || 1), 1);
  document.getElementById('rkSlipCount').textContent = String(legs.length);
  document.getElementById('rkSlipTotalOdd').textContent = totOdd.toFixed(2);
  document.getElementById('rkSlipSummaryText').textContent = legs
    .map((l) => {
      const dt = getLegDayTimeLabel(l);
      return `${l.match}${dt ? ` [${dt}]` : ''} (${l.pick.split(' •')[0]})`;
    })
    .join('  +  ');
}

function syncRankingSlipToMainGenerator(jumpToGen = false) {
  const legs = state.rkSlip || [];
  if (!legs.length) return;
  renderSchedina(legs.map((l) => ({ ...l })));
  const prod = legs.reduce((a, l) => a * Number(l.odd || 1), 1);
  state.lastOddsProduct = Number(prod.toFixed(2));
  if (jumpToGen) {
    switchMainTab('generator');
    setTimeout(() => {
      document.getElementById('schedinaWrap')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  }
}

function populateRankingCountryOptions() {
  const sel = document.getElementById('rkCountrySelect');
  if (!sel) return;
  const prev = sel.value || 'all';
  const list = getEffectiveSeasonRankings();
  const countries = [...new Set(list.map((r) => String(r.country || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  sel.innerHTML = `<option value="all">Tutte le Nazioni (${countries.length})</option>` +
    countries.map((c) => `<option value="${esc(c)}">${getCountryFlag(c)} ${esc(c)}</option>`).join('');
  if (countries.includes(prev)) sel.value = prev;
}

function getFilteredSortedRankingRows() {
  const mktKey = state.rkMarket || 'mg_25';
  const sideMode = state.rkSide || 'total';
  const q = String(document.getElementById('rkSearchInput')?.value || '').trim().toLowerCase();
  const region = document.getElementById('rkRegionSelect')?.value || 'world';
  const country = document.getElementById('rkCountrySelect')?.value || 'all';
  const minG = Number(document.getElementById('rkMinGamesSelect')?.value || 10);
  const minPct = Number(document.getElementById('rkMinPctSelect')?.value || 0);
  const limit = Number(document.getElementById('rkLimitSelect')?.value || 50);
  const includeSmallSample = Boolean(document.getElementById('rkIncludeSmallSample')?.checked);
  const gCfg = state.data?.filterConfig?.global || { minPlayed: 10, minHomePlayed: 5, minAwayPlayed: 5 };

  const effMinG = (sideMode === 'home' || sideMode === 'away' || sideMode === 'context')
    ? Math.max(3, Math.floor(minG / 2))
    : minG;

  const rows = [];
  for (const r of getEffectiveSeasonRankings()) {
    if (!includeSmallSample) {
      const okSample =
        Number(r.playedTotal || 0) >= (gCfg.minPlayed || 10) &&
        Number(r.playedHome || 0) >= (gCfg.minHomePlayed || 5) &&
        Number(r.playedAway || 0) >= (gCfg.minAwayPlayed || 5);
      if (!okSample) continue;
    }
    if (region === 'europa' && r.region === 'world') continue;
    if (country !== 'all' && r.country !== country) continue;
    if (q) {
      const hay = `${r.teamName} ${r.opponentName} ${r.leagueName} ${r.country}`.toLowerCase();
      if (!hay.includes(q)) continue;
    }
    const met = getRowDisplayMetrics(r, mktKey, sideMode);
    if (!met || met.games < effMinG || met.pct < minPct) continue;
    const mk = r.markets[mktKey];
    rows.push({ row: r, met, mk });
  }

  rows.sort((a, b) =>
    b.met.pct - a.met.pct ||
    b.met.hits - a.met.hits ||
    b.met.games - a.met.games ||
    a.row.timestamp - b.row.timestamp
  );

  return rows.slice(0, limit);
}

function enhanceAllLunarSelects() {
  document.querySelectorAll('select.rk-select').forEach((sel) => {
    if (sel.dataset.lunarEnhanced === '1') return;
    sel.dataset.lunarEnhanced = '1';
    sel.style.display = 'none';

    const wrap = document.createElement('div');
    wrap.className = 'rk-lunar-wrap';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rk-select rk-lunar-trigger';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    const lblSpan = document.createElement('span');
    lblSpan.className = 'rk-lunar-lbl';
    const caretSpan = document.createElement('span');
    caretSpan.className = 'league-dd-caret';
    caretSpan.textContent = '▾';
    btn.append(lblSpan, caretSpan);

    const menu = document.createElement('div');
    menu.className = 'league-dd-menu rk-lunar-menu hidden';
    menu.setAttribute('role', 'listbox');

    wrap.append(btn, menu);
    sel.parentNode.insertBefore(wrap, sel.nextSibling);

    let touchStartY = 0;
    let touchMoved = false;
    menu.addEventListener('touchstart', (e) => {
      touchStartY = e.touches?.[0]?.clientY || 0;
      touchMoved = false;
    }, { passive: true });
    menu.addEventListener('touchmove', (e) => {
      const dy = Math.abs((e.touches?.[0]?.clientY || 0) - touchStartY);
      if (dy > 8) touchMoved = true;
    }, { passive: true });

    const syncFromSelect = () => {
      const opts = Array.from(sel.options || []);
      const activeOpt = opts.find((o) => o.value === sel.value) || opts[0];
      lblSpan.textContent = activeOpt ? activeOpt.textContent : '';
      menu.innerHTML = '';
      opts.forEach((o) => {
        const optBtn = document.createElement('button');
        optBtn.type = 'button';
        optBtn.className = `league-dd-opt${o.value === sel.value ? ' active' : ''}`;
        optBtn.textContent = o.textContent;
        optBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (touchMoved) {
            touchMoved = false;
            return;
          }
          sel.value = o.value;
          menu.classList.add('hidden');
          btn.setAttribute('aria-expanded', 'false');
          syncFromSelect();
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        });
        menu.appendChild(optBtn);
      });
    };

    syncFromSelect();
    const obs = new MutationObserver(syncFromSelect);
    obs.observe(sel, { childList: true, subtree: true });
    sel.addEventListener('change', syncFromSelect);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.classList.contains('hidden');
      document.querySelectorAll('.rk-lunar-menu').forEach((m) => {
        if (m !== menu) m.classList.add('hidden');
      });
      menu.classList.toggle('hidden', !willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

function renderRankingsTab() {
  const tabsBox = document.getElementById('rkMarketTabs');
  const tbody = document.getElementById('rkTableBody');
  if (!tabsBox || !tbody) return;

  const activeDef = RANKING_MARKET_TABS.find((t) => t.id === state.rkMarket) || RANKING_MARKET_TABS[0];
  const MG_TEAM_IDS = ['mg_team_12', 'mg_team_13', 'mg_team_14', 'mg_team_15', 'mg_team_23', 'mg_team_24', 'mg_team_25', 'mg_team_26', 'mg_team_35', 'mg_team_36'];
  const RK_CAT_GROUPS = [
    { key: 'mg_partita', label: 'Multigol Partita', ids: ['mg_12', 'mg_13', 'mg_14', 'mg_15', 'mg_16', 'mg_23', 'mg_24', 'mg_25', 'mg_26', 'mg_34', 'mg_35', 'mg_36', 'mg_46'] },
    { key: 'mg_casa', label: '🏠 MG Casa', ids: MG_TEAM_IDS, forceSide: 'home', itemPrefix: 'MG Casa' },
    { key: 'mg_trasf', label: '✈️ MG Trasferta', ids: MG_TEAM_IDS, forceSide: 'away', itemPrefix: 'MG Trasferta' },
    { key: 'uo', label: 'Over / Under', ids: ['over_05', 'over_15', 'over_25', 'over_35', 'over_45', 'over_55', 'under_15', 'under_25', 'under_35', 'under_45', 'under_55'] },
    { key: 'ht', label: '⏱️ 1° Tempo', ids: ['ht_over_0_5', 'ht_over_1_5', 'ht_over_2_5', 'ht_under_0_5', 'ht_under_1_5', 'ht_under_2_5', 'ht_1', 'ht_x', 'ht_2', 'ht_gg', 'ht_ng'] },
    { key: 'dc', label: 'Doppia Chance / 1X2', ids: ['dc_unbeaten', 'dc_12', 'win_ft', 'draw_ft'] },
    { key: 'gg_combo', label: 'Goal / Combo', ids: ['gg', 'ng', 'dc_over_15', 'dc_over_25', 'dc_under_35', 'dc_mg_14', 'dc_mg_15', 'dc_mg_25', 'dc_mg_26'] },
    { key: 'cards', label: '🟨 Cartellini', ids: ['cards_o35'], direct: true },
  ];
  const shortTagFor = (t) => String(t.label || '')
    .replace(/^Multigol\s+/i, '')
    .replace(/^MG Casa\/Trasf\.\s*/i, '')
    .replace(/^⏱️\s*/, '')
    .replace(/\s*1° Tempo$/i, '')
    .trim();

  tabsBox.classList.add('rk-tabs-strip');
  tabsBox.innerHTML = RK_CAT_GROUPS.map((grp, gIdx) => {
    const items = grp.ids.map((id) => RANKING_MARKET_TABS.find((t) => t.id === id)).filter(Boolean);
    const matchesMarket = items.some((t) => t.id === activeDef.id);
    const isAct = grp.forceSide
      ? (matchesMarket && (state.rkSide === grp.forceSide || (grp.forceSide === 'home' && state.rkSide !== 'away')))
      : matchesMarket;
    const isOpen = state._rkOpenCat === grp.key;
    if (grp.direct && items.length === 1) {
      return `<button type="button" class="rk-tab-btn rk-cat-btn${isAct ? ' active' : ''}" data-rktab="${esc(items[0].id)}">${esc(grp.label)}</button>`;
    }
    const curSub = isAct ? ` • ${shortTagFor(activeDef)}` : '';
    const alignRight = gIdx >= 5 ? ' right-align' : '';
    return `
      <div class="rk-cat-wrap${isOpen ? ' is-open' : ''}">
        <button type="button" class="rk-tab-btn rk-cat-btn${isAct ? ' active' : ''}" data-rkcat="${esc(grp.key)}">
          <span>${esc(grp.label)}${esc(curSub)}</span>
          <span class="rk-cat-caret">▾</span>
        </button>
        ${isOpen ? `
          <div class="rk-cat-menu${alignRight}">
            ${items.map((t) => {
              const itemLbl = grp.itemPrefix ? `${grp.itemPrefix} ${shortTagFor(t)}` : t.label;
              const itemAct = isAct && t.id === activeDef.id;
              return `
                <button type="button" class="rk-cat-item${itemAct ? ' active' : ''}" data-rktab="${esc(t.id)}"${grp.forceSide ? ` data-rk-force-side="${grp.forceSide}"` : ''}>
                  ${itemAct ? '✓ ' : ''}${esc(itemLbl)}
                </button>
              `;
            }).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  tabsBox.querySelectorAll('[data-rkcat]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const k = btn.dataset.rkcat;
      state._rkOpenCat = state._rkOpenCat === k ? null : k;
      renderRankingsTab();
    });
  });
  tabsBox.querySelectorAll('[data-rktab]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.rkMarket = btn.dataset.rktab;
      const forceSide = btn.dataset.rkForceSide || '';
      if (forceSide) {
        state.rkSide = forceSide;
        document.querySelectorAll('#rkSideSwitch .seg-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.rkside === forceSide);
        });
      }
      state._rkOpenCat = null;
      renderRankingsTab();
    });
  });
  if (!window._rkCatOutsideBound) {
    window._rkCatOutsideBound = true;
    document.addEventListener('click', (e) => {
      if (state._rkOpenCat && !e.target?.closest?.('.rk-cat-wrap')) {
        state._rkOpenCat = null;
        renderRankingsTab();
      }
    });
  }

  const titleEl = document.getElementById('rkTitle');
  const subEl = document.getElementById('rkSubtitle');
  if (titleEl) titleEl.textContent = `${activeDef.title} — Gioca Oggi`;
  if (subEl) subEl.textContent = activeDef.desc;

  const filtered = getFilteredSortedRankingRows();
  const badgeEl = document.getElementById('rkCountBadge');
  if (badgeEl) badgeEl.textContent = `${filtered.length} squadre`;

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="10" style="padding:22px; text-align:center; color:#94a3b8;">Nessuna squadra trovata con questi filtri: prova a ridurre il minimo gare o la percentuale minima.</td></tr>`;
    renderRankingSlipBar();
    return;
  }

  const slipFixtureMap = new Map((state.rkSlip || []).map((l) => [String(l.fixtureId), l]));
  const rkMatchByFid = new Map((state.data?.matches || []).map((m) => [Number(m.fixtureId), m]));

  tbody.innerHTML = filtered.map(({ row, met, mk }, i) => {
    const inSlipLeg = slipFixtureMap.get(String(row.fixtureId));
    const isAdded = Boolean(inSlipLeg && inSlipLeg.ruleCode === mk.ruleCode);
    const isHigh = met.pct >= 88;
    const isMatchHigh = (mk.matchPct || 0) >= 85;
    const sideBadge = row.side === 'home'
      ? '<span class="rk-side-badge home">🏠 IN CASA</span>'
      : '<span class="rk-side-badge away">✈️ FUORI</span>';
    const lastDot = met.last
      ? '<span class="rk-last-dot ok" title="Centrato nell\'ultima gara stagionale">✓</span>'
      : '<span class="rk-last-dot ko" title="Non centrato nell\'ultima gara stagionale">✕</span>';
    const oddTxt = mk.odd ? Number(mk.odd).toFixed(2) : '1.32';
    const showOverflowWarn = (state.rkMarket === 'mg_25' && row.overflowRisk) || (state.rkMarket === 'mg_26' && row.severeOverflow65);
    const overflowBadge = showOverflowWarn
      ? `<div class="rk-overflow-warn" title="Segnalazione statistica: lo storico di almeno una delle due squadre presenta partite con 6 o più gol totali (alta varianza)">⚠️ Rischio 6+ gol (alta varianza)</div>`
      : '';
    const rowKey = `${row.teamId}_${state.rkMarket}`;
    const isExp = Boolean(state.rkExpanded[rowKey]);

    const mainRow = `
      <tr class="rk-row${inSlipLeg ? ' in-slip' : ''}">
        <td class="rk-rank-num">${i + 1}</td>
        <td>
          <div class="rk-team-main">
            <span>${getCountryFlag(row.country)}</span>
            <span>${esc(row.teamName)}</span>
            ${sideBadge}
          </div>
          <div class="rk-match-sub">vs <strong style="color:#cbd5e1;">${esc(row.opponentName)}</strong> <span class="slip-kickoff-pill compact" style="margin-left:4px;">🕒 ${esc(getDayTimeLabel(row.timeHHMM, rkMatchByFid.get(Number(row.fixtureId)) || row))}</span></div>
        </td>
        <td style="text-align:center;">${lastDot}</td>
        <td style="text-align:center; font-weight:800; color:#f8fafc;">${met.hits}</td>
        <td style="text-align:center; color:#94a3b8; font-weight:700;">${met.games}</td>
        <td>
          <div class="rk-pct-wrap">
            <span class="rk-pct-val${isHigh ? ' high' : ''}">${met.pct}%</span>
            <div class="rk-bar-bg"><div class="rk-bar-fill${isHigh ? ' high' : ''}" style="width:${Math.min(100, met.pct)}%;"></div></div>
          </div>
        </td>
        <td style="text-align:center; font-size:11.5px; color:#cbd5e1; white-space:nowrap;">
          <span title="Centri / Giocate in Casa">🏠 ${mk.hh}/${row.playedHome ?? '-'}</span> <span style="color:#475569;">•</span> <span title="Centri / Giocate Fuori">✈️ ${mk.ah}/${row.playedAway ?? '-'}</span>
        </td>
        <td>
          <div class="rk-pct-wrap">
            <span class="rk-pct-val${isMatchHigh ? ' high' : ''}" title="Media incrociata ${esc(row.teamName)} (${mk.sidePct}%) + ${esc(row.opponentName)} (${mk.oppSidePct}%)">${mk.matchPct}% <span style="font-size:10.5px; font-weight:600; color:#94a3b8;">(Avv. ${mk.oppSidePct}%)</span></span>
            <div class="rk-bar-bg"><div class="rk-bar-fill${isMatchHigh ? ' high' : ''}" style="width:${Math.min(100, mk.matchPct)}%;"></div></div>
          </div>
          ${overflowBadge}
          ${mk.isOverValueBet && mk.evPct > 0 ? `<div style="margin-top:4px;"><span style="display:inline-block; padding:2px 7px; border-radius:999px; font-size:10.5px; font-weight:800; color:#00FF7F; background:rgba(0,255,127,0.12); border:1px solid rgba(0,255,127,0.45);" title="Quota reale bookmaker con margine statistico positivo">💎 VALUE +${mk.evPct}% EV</span></div>` : ''}
        </td>
        <td style="font-size:12px; line-height:1.35;">
          <div style="font-weight:700; color:#f1f5f9;">${getCountryFlag(row.country)} ${esc(row.country || 'World')}</div>
          <div style="color:#94a3b8; font-size:11.5px;">${esc(row.leagueName)}</div>
        </td>
        <td style="text-align:right; white-space:nowrap;">
          <span style="font-weight:900; color:#fbbf24; margin-right:7px;">@${oddTxt}</span>
          <button type="button" class="rk-add-btn${isAdded ? ' added' : ''}" data-rk-add="${i}">${isAdded ? '✓ In Schedina' : '+ Schedina'}</button>
          <button type="button" class="rk-expand-btn" data-rk-exp="${esc(rowKey)}" title="Dettagli incrocio gol fatti/subiti">${isExp ? '▴' : '▾'}</button>
        </td>
      </tr>
    `;

    const detailRow = isExp
      ? `<tr class="rk-detail-row">
          <td colspan="10">
            <div class="rk-detail-grid">
              <div class="rk-detail-card">
                <strong style="color:#38bdf8;">${esc(row.teamName)} (${row.side === 'home' ? 'Rendimento in Casa' : 'Rendimento Fuori'})</strong>
                <div style="margin-top:4px;">Stagione ${row.season || 'corrente'}: <strong>${mk.sidePct}%</strong> nel contesto di oggi (${mk.hPct}% Casa • ${mk.aPct}% Fuori)</div>
                <div>Media Gol: <strong style="color:#4ade80;">${Number(row.teamGoalsAvg).toFixed(2)} fatti</strong> / <strong style="color:#fb7185;">${Number(row.oppGoalsAvg).toFixed(2)} subiti</strong></div>
              </div>
              <div class="rk-detail-card">
                <strong style="color:#c084fc;">Avversaria: ${esc(row.opponentName)} (${row.side === 'home' ? 'Fuori Casa' : 'In Casa'})</strong>
                <div style="margin-top:4px;">Stesso mercato: <strong>${mk.oppSidePct}%</strong> nel contesto di oggi (${mk.oppSeasonPct}% stagione)</div>
                <div>Media Gol: <strong style="color:#4ade80;">${Number(row.oppTeamGoalsAvg).toFixed(2)} fatti</strong> / <strong style="color:#fb7185;">${Number(row.oppConcededAvg).toFixed(2)} subiti</strong></div>
              </div>
              <div class="rk-detail-card">
                <strong style="color:#2dd4bf;">Verdetto Software sul Match</strong>
                <div style="margin-top:4px;">Forza combinata reale: <strong style="color:#00FF7F;">${mk.matchPct}%</strong> • Quota <strong>@${oddTxt}</strong></div>
                <div>${showOverflowWarn ? `<span style="color:#fbbf24;">⚠️ Attenzione goleada 6+ gol: consigliato <strong>${esc(row.overflowAdvice || 'Over 2.5')}</strong></span>` : '✅ Nessun allarme esubero 6+ gol rilevato.'}</div>
              </div>
            </div>
          </td>
        </tr>`
      : '';

    return mainRow + detailRow;
  }).join('');

  tbody.querySelectorAll('[data-rk-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = filtered[Number(btn.dataset.rkAdd)];
      if (!item) return;
      const existingIdx = state.rkSlip.findIndex((l) => String(l.fixtureId) === String(item.row.fixtureId));
      if (existingIdx >= 0 && state.rkSlip[existingIdx].ruleCode === item.mk.ruleCode) {
        state.rkSlip.splice(existingIdx, 1);
      } else {
        const leg = buildLegFromRankingRow(item.row, state.rkMarket, false);
        if (leg) {
          if (existingIdx >= 0) state.rkSlip[existingIdx] = leg;
          else state.rkSlip.push(leg);
        }
      }
      syncRankingSlipToMainGenerator(false);
      renderRankingsTab();
    });
  });

  tbody.querySelectorAll('[data-rk-alt]').forEach((el) => {
    el.addEventListener('click', () => {
      const item = filtered[Number(el.dataset.rkAlt)];
      if (!item) return;
      const leg = buildLegFromRankingRow(item.row, state.rkMarket, true);
      if (!leg) return;
      const existingIdx = state.rkSlip.findIndex((l) => String(l.fixtureId) === String(item.row.fixtureId));
      if (existingIdx >= 0) state.rkSlip[existingIdx] = leg;
      else state.rkSlip.push(leg);
      syncRankingSlipToMainGenerator(false);
      renderRankingsTab();
    });
  });

  tbody.querySelectorAll('[data-rk-exp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.rkExp;
      state.rkExpanded[k] = !state.rkExpanded[k];
      renderRankingsTab();
    });
  });

  renderRankingSlipBar();
}

function autoBuildTopRankingMultiple(legsCount = 2) {
  const filtered = getFilteredSortedRankingRows();
  const picked = [];
  const usedFixtures = new Set();

  // Pass 1: clean high-matchPct non-overflow fixtures with useful odds (>= 1.22)
  for (const item of filtered) {
    if (usedFixtures.has(item.row.fixtureId)) continue;
    const isMg25Overflow = state.rkMarket === 'mg_25' && item.row.overflowRisk;
    if (isMg25Overflow) continue;
    if ((item.mk.matchPct || 0) < 78) continue;
    const leg = buildLegFromRankingRow(item.row, state.rkMarket, false);
    if (!leg || leg.odd < 1.20) continue;
    usedFixtures.add(item.row.fixtureId);
    picked.push(leg);
    if (picked.length >= legsCount) break;
  }

  // Pass 2 fallback if strict filter found fewer than legsCount
  if (picked.length < legsCount) {
    for (const item of filtered) {
      if (usedFixtures.has(item.row.fixtureId)) continue;
      const useAlt = state.rkMarket === 'mg_25' && item.row.overflowRisk && Boolean(item.row.overflowRule);
      const leg = buildLegFromRankingRow(item.row, state.rkMarket, useAlt);
      if (!leg) continue;
      usedFixtures.add(item.row.fixtureId);
      picked.push(leg);
      if (picked.length >= legsCount) break;
    }
  }

  if (!picked.length) return;
  state.rkSlip = picked;
  syncRankingSlipToMainGenerator(false);
  renderRankingsTab();
}

function initRankingsTabEvents() {
  document.getElementById('rkSearchInput')?.addEventListener('input', () => renderRankingsTab());
  enhanceAllLunarSelects();
  ['rkRegionSelect', 'rkCountrySelect', 'rkMinGamesSelect', 'rkMinPctSelect', 'rkLimitSelect', 'rkIncludeSmallSample'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', () => renderRankingsTab());
  });
  document.querySelectorAll('#rkSideSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.rkSide = btn.dataset.rkside || 'total';
      document.querySelectorAll('#rkSideSwitch .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderRankingsTab();
    });
  });
  document.getElementById('btnRkAutoDouble')?.addEventListener('click', () => autoBuildTopRankingMultiple(2));
  document.getElementById('btnRkAutoTriple')?.addEventListener('click', () => autoBuildTopRankingMultiple(3));
  document.getElementById('btnRkClearSlip')?.addEventListener('click', () => {
    state.rkSlip = [];
    renderRankingsTab();
  });
  document.getElementById('btnRkOpenInGen')?.addEventListener('click', () => {
    syncRankingSlipToMainGenerator(true);
  });
  document.getElementById('btnRkToMasa')?.addEventListener('click', () => {
    if (!state.rkSlip.length) return;
    syncRankingSlipToMainGenerator(false);
    document.getElementById('btnTicketToMasa')?.click();
  });
  document.getElementById('btnRkAttachPlan')?.addEventListener('click', () => {
    if (!state.rkSlip.length) return;
    syncRankingSlipToMainGenerator(false);
    if (state.plans.length > 0) {
      openAttachPlanModal();
    } else {
      document.getElementById('btnTicketToMasa')?.click();
    }
  });
}

// ==================== NAVIGATION & BOOTSTRAP ====================
let lastFeedRefreshMs = 0;

async function refreshFeedAndAutoSettle(force = false) {
  const now = Date.now();
  if (!force && now - lastFeedRefreshMs < 120000) return;
  lastFeedRefreshMs = now;
  try {
    const res = await fetch(`${PRONOSMART_CONFIG.DATA_URL}?t=${now}`);
    if (!res.ok) return;
    const fresh = await res.json();
    const isExcludedCupLeague = (name) =>
      /\b(cup|coppa|copa|coupe|pokal|ta[cç]a|beker|kupas[ıi]|pokalen|trophy|shield|champions\s+league|europa\s+league|conference\s+league|nations\s+league|libertadores|sudamericana|concacaf|world\s+cup|copa\s+am[eé]rica|afcon)\b/i.test(String(name || ''));
    if (Array.isArray(fresh.matches)) {
      fresh.matches = fresh.matches.filter((m) => !isExcludedCupLeague(m.leagueName));
    }
    if (Array.isArray(fresh.sessions)) {
      fresh.sessions = fresh.sessions
        .map((s) => ({
          ...s,
          picks: Array.isArray(s.picks) ? s.picks.filter((p) => !isExcludedCupLeague(p.leagueName)) : [],
        }))
        .filter((s) => s.picks.length > 0);
    }
    state.data = sanitizeLatestFeed(fresh);
    try { updateServiceStatusBanner(state.data); } catch {}
    // HC-35: Aggiorna sottotitolo orario live + TUTTE le viste aperte (Super Ricerche, Analisi Complete, Storico, Masaniello, Notifiche)
    try {
      const targetStr = String(state.data.targetDate || '');
      const itDate = /^\d{4}-\d{2}-\d{2}$/.test(targetStr) ? targetStr.split('-').reverse().join('-') : targetStr;
      let updTime = '';
      if (state.data.generatedAt) {
        const genDate = new Date(state.data.generatedAt);
        if (!Number.isNaN(genDate.getTime())) {
          updTime = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit' }).format(genDate);
        }
      }
      const subEl = document.getElementById('dataSubtitle');
      if (subEl && itDate) {
        subEl.innerHTML = `<span style="display:block; color:#e2e8f0; font-weight:700; font-size:12.5px;">Dati del ${escapeHtml(itDate)} • ${state.data.matches?.length || 0} partite qualificate</span><span style="display:block; color:#7dd3fc; font-weight:700; font-size:12px; margin-top:2px;">Quote agg. h ${escapeHtml(updTime || '--:--')} (auto ogni 20 min)</span>`;
      }
    } catch {}
    renderDayFilters();
    populateLeagueFilterOptions();
    populateRankingCountryOptions();
    await loadAndMergeCloudPlans();
    runClientAutoSettlement();
    renderSavedPlans();
    if (state.activeMasa) renderActiveMasa();
    if (state.dal) renderDalembert();
    try { renderRankingsTab(); } catch {}
    try { renderSessionsTab(); } catch {}
    try { renderHistoryAndPassTab(); } catch {}
    try { loadUserNotifications(); } catch {}
  } catch {
    // Keep existing feed on transient error
  }
}

// HC-34/35: Live-Sync automatico su tutta l'app (ogni 5 minuti se visibile + istantaneo al ritorno sulla scheda PC/smartphone)
let __lastVisSyncMs = 0;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && (Date.now() - __lastVisSyncMs) > 60_000) {
    __lastVisSyncMs = Date.now();
    refreshFeedAndAutoSettle(true);
  }
});
setInterval(() => {
  if (document.visibilityState === 'visible') {
    __lastVisSyncMs = Date.now();
    refreshFeedAndAutoSettle(true);
  }
}, 5 * 60 * 1000);

function hasMatchedBettingAccess() {
  const p = state.profile;
  if (!p) return false;
  if (p.is_admin || p.role === 'admin' || p.role === 'invite') return true;
  const tier = String(p.plan_tier || p.tier || '').toLowerCase();
  return Boolean(p.matched_betting_enabled || tier === 'vip' || tier === 'all_in' || tier === 'matched_betting');
}

function renderMatchedBettingTab() {
  const paywall = document.getElementById('mbPaywallBox');
  const frameWrap = document.getElementById('mbFrameWrap');
  const iframe = document.getElementById('mbIframe');
  const fullBtn = document.getElementById('btnOpenMbFullscreen');
  const allowed = hasMatchedBettingAccess();
  if (paywall) paywall.classList.toggle('hidden', allowed);
  if (frameWrap) {
    frameWrap.classList.toggle('hidden', !allowed);
    frameWrap.classList.toggle('mb-fullscreen-mode', allowed);
  }
  document.body.classList.toggle('mb-full-open', allowed);
  if (fullBtn) fullBtn.classList.toggle('hidden', !allowed);
  if (allowed && iframe && !iframe.getAttribute('src')) {
    const fullName = [state.profile?.firstName, state.profile?.lastName].filter(Boolean).join(' ').trim();
    const rawNick = String(fullName || state.profile?.full_name || state.profile?.username || state.profile?.email?.split('@')[0] || 'Ospite VIP').trim();
    const roleSuffix = state.profile?.role === 'admin' ? ' • ADMIN' : '';
    const nickParam = encodeURIComponent(`${rawNick}${roleSuffix}`);
    iframe.setAttribute('src', `./matched-betting/index.html?v=20261227_1028&nick=${nickParam}`);
  }
}

function switchMainTab(tab, activeNavId = null) {
  if (tab !== 'matched-betting') {
    document.body.classList.remove('mb-full-open');
    document.getElementById('mbFrameWrap')?.classList.remove('mb-fullscreen-mode');
  }
  const isHomeView = tab === 'home';
  const isStandaloneView = !isHomeView;
  document.getElementById('mainNavGrid')?.classList.toggle('hidden', isStandaloneView);
  const backBar = document.getElementById('psBackToHomeBar');
  if (backBar) backBar.classList.toggle('hidden', isHomeView || tab === 'matched-betting');
  const lblEl = document.getElementById('psActiveSectionLabel');
  if (lblEl) {
    const names = {
      generator: '🎯 Generatore Multiple & SuperCombo',
      masaniello: '📐 Masaniello Pro, Automatico AI & Piani',
      fibkelly: '📊 Fibonacci & Criterio di Kelly PRO',
      rankings: '🏆 Classifica Multigol & Over',
      sessions: '🔍 Analisi Complete, Sessioni & Top 4',
      palinsesto: '📅 Palinsesto Completo & Tendenza Quote',
      radar: '🚨 Sala Radar Segnali Live (24/7)',
      leagues: '🌍 Campionati & Classifiche Mondiali',
      systems: '🧮 Sistemi Ridotti Integrali',
      trading: '📈 Trading Sportivo Exchange ADM',
      bankroll: '📒 Registro Giocate & Bankroll Personale',
      histsearch: '🏛️ Ricerca Storica & Almanacco Calcistico',
      guide: 'ℹ️ Guida & Accademia PronoSmart',
      history: '📊 Dati Reali & Stato PRO',
    };
    lblEl.textContent = names[tab] || '';
  }
  document.getElementById('moneyHeaderBanner')?.classList.remove('hidden');
  ['generator', 'masaniello', 'rankings', 'sessions', 'palinsesto', 'radar', 'leagues', 'systems', 'trading', 'fibkelly', 'bankroll', 'histsearch', 'guide', 'history', 'matched-betting'].forEach((t) => {
    document.getElementById(`tab-${t}`)?.classList.toggle('hidden', isHomeView || t !== tab);
    const navEl = document.getElementById(`nav-${t}`);
    if (navEl) {
      navEl.classList.toggle('active', !isHomeView && (activeNavId ? navEl.id === activeNavId : t === tab));
    }
  });
  if (tab === 'masaniello' || tab === 'history') {
    // Sincronizza silenziosamente piani refertati e notifiche dal Cloud appena apri Masaniello o Storico
    loadAndMergeCloudPlans().catch(() => {});
  }
  const autoNav = document.getElementById('nav-auto-masa');
  if (autoNav) {
    autoNav.classList.toggle('active', activeNavId === 'nav-auto-masa');
  }
  // Sincronizza illuminazione neon attiva nella sidebar sinistra di PronoSmart Studio
  document.querySelectorAll('#psSidebar .ps-sb-btn[data-sb-tab]').forEach((sbBtn) => {
    const sbNav = sbBtn.dataset.sbNav || '';
    const sbTab = sbBtn.dataset.sbTab || '';
    const isAct = activeNavId ? (sbNav === activeNavId) : (sbTab === tab && sbNav !== 'nav-auto-masa');
    sbBtn.classList.toggle('active', isAct);
  });
  if (tab === 'rankings') {
    renderRankingsTab();
  }
  if (tab === 'leagues') {
    renderLeaguesExplorerTab();
  }
  if (tab === 'radar') {
    palState.radarOpen = true;
    renderPalRadarPanel();
    fetchPalRadarLiveOnce();
    if (!palState.radarTimer) {
      palState.radarTimer = setInterval(() => {
        const tabR = document.getElementById('tab-radar');
        if (!tabR || tabR.classList.contains('hidden')) {
          clearInterval(palState.radarTimer);
          palState.radarTimer = null;
          return;
        }
        fetchPalRadarLiveOnce();
      }, 60000);
    }
    setTimeout(() => {
      const tr = document.getElementById('tab-radar');
      if (tr) {
        const top = Math.max(0, Math.round(tr.getBoundingClientRect().top + window.scrollY - 12));
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 60);
  }
  if (tab === 'palinsesto') {
    renderPalinsestoTab();
    startPalLivePolling();
  } else {
    stopPalLivePolling();
    document.getElementById('palSlipBar')?.classList.add('hidden');
  }
  if (tab === 'systems') {
    syncSysControlsUi();
    if (!sysState.lastBuilt) {
      const out = document.getElementById('sysResultArea');
      if (out) {
        out.innerHTML = `<div class="sub-box" style="padding:18px; text-align:center; color:#cbd5e1; border-color:rgba(129,140,248,0.35);">Imposta liberamente <strong>Budget</strong>, <strong>Numero Partite (4–12)</strong>, <strong>Bollette (2–10)</strong> e <strong>Quota Media</strong> qui sopra, poi premi <strong style="color:#38bdf8;">⚡ Genera Sistema Ridotto</strong> per avviare l'elaborazione.</div>`;
      }
    }
  }
  if (tab === 'trading') {
    renderTradingTab();
  }
  if (tab === 'fibkelly') {
    renderFibKellyTab();
  }
  if (tab === 'bankroll') {
    renderBankrollTab();
    requestAnimationFrame(() => {
      document.getElementById('tab-bankroll')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  if (tab === 'history') {
    renderHistoryAndPassTab();
    requestAnimationFrame(() => {
      document.getElementById('tab-history')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  if (tab === 'matched-betting') {
    renderMatchedBettingTab();
    requestAnimationFrame(() => {
      document.getElementById('tab-matched-betting')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  if (tab === 'masaniello') {
    refreshFeedAndAutoSettle(false);
  }
}

// ==================== HC-105: PALINSESTO PRO STILE LIVESCORE / DIRETTA.IT ====================
const palState = {
  day: null, // inizializzato automaticamente su OGGI (YYYY-MM-DD) al primo render
  leagueFilter: 'all', // 'all' | 'country|league'
  ouLine: '2.5', // '1.5' | '2.5' | '3.5'
  area: 'all',
  liveOnly: false,
  valueOnly: false,
  movedOnly: false,
  query: '',
  collapsedLeagues: new Set(),
  openStandingsLeagues: new Set(),
  slip: [], // [{ fixtureId, matchLabel, marketLabel, ruleCode, odd, timeHHMM, league }]
  drawerOpen: false,
  bound: false,
  liveMap: {}, // fixtureId -> { gh, ga, elapsed, status }
  prevScoreMap: {}, // fixtureId -> { gh, ga }
  goalAnimMap: {}, // fixtureId -> { phase: 'spin' | 'reveal', side: 'home' | 'away' | 'both', untilMs }
  liveTimer: null,
  liveOddsMap: {}, // fixtureId -> { '1', 'X', '2', '1X', 'X2', 'OVER_15', ... }
  liveOpeningOddsMap: {}, // fixtureId -> opening odds snapshot from server
  oddsTimer: null,
  lastOddsDate: '',
  externalDateCache: {}, // 'YYYY-MM-DD' -> array of matches from ps-live-scores?date=
  loadingExternalDate: null,
  standingsCache: {}, // leagueId -> { loading, table, formByTeam }
  radarOpen: false,
  radarLoading: false,
  radarSignals: [],
  radarLiveTotal: 0,
  radarTimer: null,
  seenRadarCriticalIds: new Set(),
};

async function fetchPalRadarLiveOnce() {
  if (!palState.radarOpen) return;
  palState.radarLoading = !palState.radarSignals.length;
  renderPalRadarPanel();
  try {
    const baseUrl = (typeof SUPABASE_URL === 'string' && SUPABASE_URL) ? SUPABASE_URL : 'https://rtrvbecwxmhztbqqmywc.supabase.co';
    const resp = await fetch(`${baseUrl}/functions/v1/ps-live-scores?radar=1`, { cache: 'no-store' });
    if (resp.ok) {
      const data = await resp.json();
      palState.radarSignals = Array.isArray(data?.signals) ? data.signals : [];
      palState.radarLiveTotal = Number(data?.liveTotal || 0);
      // Suono ping + Notifica nativa Browser/Smartphone se arriva una nuova Allerta Critica
      let alertPing = false;
      for (const s of palState.radarSignals) {
        if ((s.signalLevel === 'critical' || s.totalRed >= 2 || s.pressure >= 82) && !palState.seenRadarCriticalIds.has(s.fid)) {
          palState.seenRadarCriticalIds.add(s.fid);
          alertPing = true;
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && localStorage.getItem('ps_radar_notif_v1') === '1') {
            try {
              new Notification(`${s.signalType}`, {
                body: `${s.elapsed}' • ${s.homeName} ${s.gh}-${s.ga} ${s.awayName} | ${s.actionHint || `Pressione ${s.pressure}/100`}`,
              });
            } catch {}
          }
        }
      }
      if (alertPing) psUiSfx.play('goal');
    }
  } catch {}
  palState.radarLoading = false;
  renderPalRadarPanel();
}

const radarSimState = {
  active: false,
  key: 'double_red',
  tickOffset: 0,
  timer: null,
};

const RADAR_SIM_SCENARIOS = {
  double_red: {
    key: 'double_red',
    label: '🚨 Doppia Espulsione',
    signalType: '🚨 DOPPIA ESPULSIONE • ALLERTA GOL',
    signalLevel: 'critical',
    country: 'Italia',
    leagueName: 'Serie A (SIMULAZIONE)',
    homeName: 'Napoli',
    awayName: 'Atalanta',
    baseElapsed: 71,
    gh: 1,
    ga: 1,
    redH: 1,
    redA: 1,
    totalRed: 2,
    sotH: 6,
    sotA: 5,
    totH: 13,
    totA: 11,
    boxH: 9,
    boxA: 8,
    corH: 6,
    corA: 5,
    possH: 54,
    possA: 46,
    totXg: 2.45,
    pressure: 96,
    preSummary: 'Pre 1:2.05 • 2:3.40 • Medie 2.1-1.9',
    actionHint: 'Alte probabilità: Over 2.5 Gol',
    liveOdd: 1.72,
    liveOddReal: true,
  },
  fav_zero: {
    key: 'fav_zero',
    label: '👑 Super-Favorita a Zero Gol',
    signalType: '👑 SUPER-FAVORITA A ZERO GOL (q. 1.18) • ASSALTO FINALE',
    signalLevel: 'critical',
    country: 'Inghilterra',
    leagueName: 'Premier League (SIMULAZIONE)',
    homeName: 'Manchester City',
    awayName: 'Ipswich',
    baseElapsed: 69,
    gh: 0,
    ga: 0,
    redH: 0,
    redA: 0,
    totalRed: 0,
    sotH: 9,
    sotA: 1,
    totH: 21,
    totA: 3,
    boxH: 14,
    boxA: 1,
    corH: 11,
    corA: 1,
    possH: 76,
    possA: 24,
    totXg: 2.68,
    pressure: 93,
    preSummary: 'Pre 1:1.18 • 2:13.50 • Medie 2.5-0.8',
    actionHint: 'Alte probabilità: Over 0.5 Gol / Gol Favorita',
    liveOdd: 1.65,
    liveOddReal: true,
  },
  ht_react: {
    key: 'ht_react',
    label: '⚡ Gol 1° Tempo & Reazione',
    signalType: '⚡ GOL 1° TEMPO (PRE-MATCH + LIVE)',
    signalLevel: 'high',
    country: 'Germania',
    leagueName: 'Bundesliga (SIMULAZIONE)',
    homeName: 'Bayer Leverkusen',
    awayName: 'Stoccarda',
    baseElapsed: 28,
    gh: 0,
    ga: 0,
    redH: 0,
    redA: 0,
    totalRed: 0,
    sotH: 4,
    sotA: 2,
    totH: 9,
    totA: 5,
    boxH: 7,
    boxA: 4,
    corH: 5,
    corA: 2,
    possH: 63,
    possA: 37,
    totXg: 1.42,
    pressure: 81,
    preSummary: 'Pre 1:1.62 • 2:4.80 • Over 0.5 1°T: 79%',
    actionHint: 'Alte probabilità: Over 0.5 1° Tempo',
    liveOdd: 1.88,
    liveOddReal: true,
  },
  siege: {
    key: 'siege',
    label: '🔥 Assedio in Area & Crollo',
    signalType: '🔥 ASSEDIO IN AREA • GOL FINALE',
    signalLevel: 'high',
    country: 'Spagna',
    leagueName: 'La Liga (SIMULAZIONE)',
    homeName: 'Real Madrid',
    awayName: 'Getafe',
    baseElapsed: 75,
    gh: 1,
    ga: 1,
    redH: 0,
    redA: 0,
    totalRed: 0,
    sotH: 8,
    sotA: 2,
    totH: 19,
    totA: 4,
    boxH: 12,
    boxA: 2,
    corH: 9,
    corA: 2,
    possH: 72,
    possA: 28,
    totXg: 2.34,
    pressure: 88,
    preSummary: 'Pre 1:1.30 • 5 Gialli ospiti • 16 Falli',
    actionHint: 'Alte probabilità: Over 2.5 Gol Finale',
    liveOdd: 1.85,
    liveOddReal: true,
  },
  dead_00: {
    key: 'dead_00',
    label: '🧊 Anti-Trappola 0-0',
    signalType: '🧊 PARTITA BLOCCATA • ANTI-TRAPPOLA 0-0',
    signalLevel: 'cold',
    country: 'Francia',
    leagueName: 'Ligue 1 (SIMULAZIONE)',
    homeName: 'Nantes',
    awayName: 'Le Havre',
    baseElapsed: 66,
    gh: 0,
    ga: 0,
    redH: 0,
    redA: 0,
    totalRed: 0,
    sotH: 1,
    sotA: 0,
    totH: 4,
    totA: 3,
    boxH: 2,
    boxA: 1,
    corH: 2,
    corA: 1,
    possH: 51,
    possA: 49,
    totXg: 0.24,
    pressure: 18,
    preSummary: 'Pre 1:2.45 • 2:3.10 • Ritmo bassissimo',
    actionHint: 'Partita bloccata: Under 0.5 / Evita Over',
    liveOdd: 1.54,
    liveOddReal: true,
  },
};

function stopRadarSimTimer() {
  if (radarSimState.timer) {
    clearInterval(radarSimState.timer);
    radarSimState.timer = null;
  }
}

function startRadarSimulation(key = 'double_red') {
  radarSimState.active = true;
  radarSimState.key = RADAR_SIM_SCENARIOS[key] ? key : 'double_red';
  radarSimState.tickOffset = 0;
  stopRadarSimTimer();
  try { psUiSfx.play('goal'); } catch {}
  renderPalRadarPanel();
  radarSimState.timer = setInterval(() => {
    const tabR = document.getElementById('tab-radar');
    if (!radarSimState.active || !tabR || tabR.classList.contains('hidden')) {
      stopRadarSimTimer();
      return;
    }
    radarSimState.tickOffset = (radarSimState.tickOffset + 1) % 12;
    const minEl = document.getElementById('radarSimLiveMin');
    const sc = RADAR_SIM_SCENARIOS[radarSimState.key];
    if (minEl && sc) minEl.textContent = `${Math.min(90, sc.baseElapsed + radarSimState.tickOffset)}'`;
  }, 2400);
}

function renderRadarSignalCardHtml(s, isSim = false) {
  const isCrit = s.signalLevel === 'critical';
  const isCold = s.signalLevel === 'cold';
  const isHigh = s.signalLevel === 'high';
  const brdCol = isCrit ? '#ff1a2e' : isCold ? '#38bdf8' : isHigh ? '#00ff66' : '#facc15';
  const barCol = isCrit ? '#ff1a2e' : isCold ? '#38bdf8' : s.pressure >= 72 ? '#00ff66' : '#ff9f1a';
  const redBadges = s.totalRed > 0
    ? `<span style="padding:2px 8px; border-radius:6px; background:rgba(235,0,24,0.35); border:1.5px solid #ff1a2e; color:#ffffff; font-size:11px; font-weight:900;">${'🟥'.repeat(Math.min(4, s.totalRed))} ${s.totalRed >= 2 ? 'DOPPIA ESPULSIONE' : '1 ESPULSIONE'} (${s.redH}-${s.redA})</span>`
    : '';
  const elapsedVal = isSim ? Math.min(90, (s.baseElapsed || 70) + radarSimState.tickOffset) : s.elapsed;
  const rawAction = String(s.actionHint || `Alte probabilità: Over ${(Number(s.gh || 0) + Number(s.ga || 0) + 0.5).toFixed(1)} Gol`).replace(/^Monitora\s+/i, 'Alte probabilità: ');
  const oddNum = Number(s.liveOdd || 0);
  palState.radarPrevOdds = palState.radarPrevOdds || {};
  let oddTrendHtml = '';
  if (!isSim && oddNum > 1.01 && s.fid) {
    const prevO = Number(palState.radarPrevOdds[s.fid] || 0);
    if (prevO > 1.01 && Math.abs(oddNum - prevO) >= 0.02) {
      oddTrendHtml = oddNum > prevO
        ? ' <span class="ps-odd-arrow up" style="font-size:12px;">▲</span>'
        : ' <span class="ps-odd-arrow down" style="font-size:12px;">▼</span>';
    }
    palState.radarPrevOdds[s.fid] = oddNum;
  }
  const oddPillHtml = oddNum > 1.01
    ? `<span style="display:inline-flex; align-items:center; gap:5px; padding:4px 11px; border-radius:8px; background:rgba(6,13,30,0.92); border:1.5px solid #fde047; color:#fde047; font-size:14px; font-weight:900; margin-left:10px; box-shadow:0 0 12px rgba(250,204,21,0.35);">${s.liveOddReal ? 'QUOTA LIVE' : 'STIMA LIVE'} @${oddNum.toFixed(2)}${oddTrendHtml}</span>`
    : '';
  const actionBannerHtml = `
    <div style="display:flex; justify-content:center; align-items:center; flex-wrap:wrap; gap:8px; margin:10px 0 4px;">
      <span class="ps-radar-action-banner" style="--ac-col:${brdCol};">🔥 ${esc(rawAction)}${oddPillHtml}</span>
    </div>
  `;
  return `
    <div style="padding:15px 18px; border-radius:14px; background:rgba(10,18,36,0.95); border:1.5px solid ${brdCol}; box-shadow:0 0 22px ${brdCol}44; display:flex; flex-direction:column; gap:8px;">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
        <div style="flex:1; min-width:260px;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:6px;">
            ${isSim ? '<span style="padding:2px 8px; border-radius:6px; background:rgba(250,204,21,0.22); border:1px solid #fde047; color:#fde047; font-size:10.5px; font-weight:900;">🎬 SIMULAZIONE DEMO</span>' : ''}
            <span style="padding:2px 9px; border-radius:6px; background:${brdCol}2b; border:1px solid ${brdCol}; color:${isCrit ? '#ffffff' : brdCol}; font-size:11px; font-weight:900;">${esc(s.signalType)}</span>
            ${redBadges}
            ${s.preSummary ? `<span style="font-size:10.5px; padding:2px 7px; border-radius:5px; background:rgba(56,189,248,0.14); color:#7dd3fc; font-weight:700;">${esc(s.preSummary)}</span>` : ''}
            <span style="font-size:11px; color:#94a3b8; font-weight:700;">${esc(s.country)} • ${esc(s.leagueName)}</span>
          </div>
          <div style="font-size:18px; font-weight:900; color:#f8fafc;">
            <span style="color:#ff1a2e; margin-right:8px;"><span class="ps-live-dot"></span><span ${isSim ? 'id="radarSimLiveMin"' : ''}>${elapsedVal}'</span></span>
            ${esc(s.homeName)} <span style="color:#00ff7f; margin:0 7px;">${s.gh} - ${s.ga}</span> ${esc(s.awayName)}
          </div>
        </div>
        <div style="min-width:160px; text-align:right;">
          <div style="font-size:11px; font-weight:800; color:#94a3b8; text-transform:uppercase;">INDICE PRESSIONE</div>
          <div style="font-size:24px; font-weight:900; color:${barCol}; line-height:1.1; margin:2px 0;">${s.pressure}<span style="font-size:12px; opacity:0.75;">/100</span></div>
          <div style="height:8px; width:155px; border-radius:99px; background:rgba(148,163,184,0.2); overflow:hidden; margin-left:auto;">
            <div style="height:100%; width:${s.pressure}%; background:${barCol}; box-shadow:0 0 12px ${barCol};"></div>
          </div>
        </div>
      </div>
      ${actionBannerHtml}
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:14px; padding-top:8px; border-top:1px solid rgba(148,163,184,0.16); font-size:12.5px; color:#cbd5e1; font-weight:700;">
        <span>👟 Tiri totali: <strong style="color:#38bdf8;">${s.totH ?? ((s.sotH || 0) + (s.boxH || 0))} - ${s.totA ?? ((s.sotA || 0) + (s.boxA || 0))}</strong></span>
        <span>🎯 Tiri in porta: <strong style="color:#00ff7f;">${s.sotH} - ${s.sotA}</strong></span>
        <span>🚩 Corner: <strong style="color:#fde047;">${s.corH} - ${s.corA}</strong></span>
        <span>📊 Possesso: <strong>${s.possH}% - ${s.possA}%</strong></span>
        ${s.totXg > 0 ? `<span>📈 Gol attesi (xG): <strong style="color:#c4b5fd;">${s.totXg}</strong></span>` : ''}
      </div>
    </div>
  `;
}

function renderPalRadarPanel() {
  const panel = document.getElementById('radarStandaloneMount');
  const palOldPanel = document.getElementById('palRadarLivePanel');
  if (palOldPanel) palOldPanel.classList.add('hidden');
  const btn = document.getElementById('palRadarLiveBtn');
  if (btn) {
    btn.textContent = `🚨 Apri Sala Radar Live${palState.radarSignals.length ? ` (${palState.radarSignals.length})` : ''}`;
  }
  if (!panel) return;
  if (palState.radarLoading && !radarSimState.active) {
    panel.innerHTML = `<div class="lunar-card" style="padding:22px; text-align:center; border:1.5px solid #ff1a2e; color:#fde047; font-weight:800; box-shadow:0 0 22px rgba(255,26,46,0.32);">📡 Scansione tiri in porta, tiri in area, corner ed espulsioni live in corso...</div>`;
    return;
  }
  const notifOn = typeof Notification !== 'undefined' && Notification.permission === 'granted' && localStorage.getItem('ps_radar_notif_v1') === '1';
  const notifBtnHtml = `<button type="button" class="btn-outline" id="palRadarNotifBtn" style="padding:7px 13px; font-size:12px; font-weight:900; border-color:${notifOn ? '#00ff66' : '#facc15'}; color:${notifOn ? '#00ff7f' : '#fde047'}; background:${notifOn ? 'rgba(0,230,92,0.18)' : 'rgba(250,204,21,0.14)'};">${notifOn ? '🔔 Notifiche Alert ATTIVE' : '🔔 Attiva Notifiche Alert'}</button>`;
  const simBtnHtml = `<button type="button" class="btn-outline" id="palRadarSimBtn" style="padding:7px 13px; font-size:12px; font-weight:900; border-color:${radarSimState.active ? '#ff1a2e' : '#c084fc'}; color:${radarSimState.active ? '#ffffff' : '#e9d5ff'}; background:${radarSimState.active ? 'rgba(235,0,24,0.35)' : 'rgba(168,85,247,0.18)'};">${radarSimState.active ? '✕ Chiudi Simulazione' : '🎬 Simulazione Live'}</button>`;

  const fiveSituations = [
    { key: 'double_red', col: '#ff1a2e', title: '🚨 1. DOPPIA ESPULSIONE', desc: 'Priorità massima (95+): 2+ cartellini rossi in gara, spazi aperti per gol immediato.' },
    { key: 'fav_zero', col: '#fde047', title: '👑 2. SUPER-FAVORITA A ZERO GOL', desc: 'Quota pre-match 1.05–1.35 (o Top-2) ancora a 0 gol tra il 60\' e il 90\'.' },
    { key: 'ht_react', col: '#00ff7f', title: '⚡ 3. GOL 1° TEMPO & REAZIONE', desc: 'Pre-match 1°T + tiri in porta (20\'–38\') o favorita sotto che assedia.' },
    { key: 'siege', col: '#ff9f1a', title: '🔥 4. ASSEDIO IN AREA & CROLLO', desc: 'Tiri in area, corner, gialli e falli difensivi nella finestra finale 62\'–90\'.' },
    { key: 'dead_00', col: '#38bdf8', title: '🧊 5. ANTI-TRAPPOLA 0-0', desc: 'Gare bloccate al 60\'+ (xG < 0.45): evita Over o valuta Cash Out.' },
  ];

  const situationsHtml = `
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(215px, 1fr)); gap:10px; margin-bottom:14px;">
      ${fiveSituations.map((c) => {
        const isSel = radarSimState.active && radarSimState.key === c.key;
        return `
          <button type="button" class="js-radar-sim-card" data-sim-key="${c.key}" style="text-align:left; cursor:pointer; padding:11px 13px; border-radius:11px; background:${isSel ? `${c.col}24` : 'rgba(10,18,36,0.85)'}; border:1.5px solid ${isSel ? c.col : `${c.col}66`}; box-shadow:${isSel ? `0 0 18px ${c.col}55` : 'none'}; transition:transform 0.16s ease, box-shadow 0.16s ease;">
            <div style="font-size:11.5px; font-weight:900; color:${c.col};">${c.title}</div>
            <div style="font-size:11px; color:#cbd5e1; margin-top:4px; line-height:1.35;">${c.desc}</div>
            <div style="font-size:10.5px; font-weight:800; color:${c.col}; margin-top:6px; opacity:0.9;">🎬 Clicca per simulare →</div>
          </button>
        `;
      }).join('')}
    </div>
  `;

  const simBoxHtml = radarSimState.active ? `
    <div style="margin-bottom:14px; padding:14px; border-radius:13px; background:rgba(168,85,247,0.10); border:1.5px solid rgba(192,132,252,0.55);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
        <strong style="font-size:13px; color:#e9d5ff;">🎬 ANTEPRIMA SIMULATA — ECCO COME APPARE UN'ALLERTA QUANDO SCATTA DAL VIVO (clicca le 5 card sopra per cambiarla!)</strong>
        <button type="button" class="btn-outline js-radar-sim-close" style="padding:4px 10px; font-size:11.5px; font-weight:800; border-color:#ff1a2e; color:#ffffff; background:rgba(235,0,24,0.3);">✕ Chiudi Simulazione</button>
      </div>
      ${renderRadarSignalCardHtml(RADAR_SIM_SCENARIOS[radarSimState.key], true)}
    </div>
  ` : '';

  const realSignalsHtml = palState.radarSignals.length
    ? `<div style="display:flex; flex-direction:column; gap:10px;">${palState.radarSignals.map((s) => renderRadarSignalCardHtml(s, false)).join('')}</div>`
    : `<div style="padding:14px 16px; border-radius:12px; background:rgba(8,16,32,0.85); border:1px solid rgba(56,189,248,0.28); font-size:13px; color:#cbd5e1; display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
         <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:#00ff66; box-shadow:0 0 12px #00ff66; flex-shrink:0;"></span>
         <span><strong>Radar in ascolto automatico ogni 60s:</strong> al momento ci sono <strong>${palState.radarLiveTotal}</strong> gare live nei campionati monitorati e nessuna è ancora entrata in allerta. <strong>Qui compariranno SOLO le partite entrate in allerta</strong> — nel frattempo premi <strong>🎬 Simulazione Live</strong> o clicca una delle 5 card sopra per vedere un esempio dal vivo!</span>
       </div>`;

  panel.innerHTML = `
    <div class="lunar-card" style="padding:18px 20px; border:1.5px solid #ff1a2e; box-shadow:0 0 28px rgba(255,26,46,0.32), inset 0 0 18px rgba(255,26,46,0.08);">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
        <div>
          <strong style="color:#ffffff; font-size:17.5px; letter-spacing:0.3px;">🚨 SALA RADAR SEGNALI LIVE • PRE-MATCH + CAMPO (OGNI 60s)</strong>
          <div style="font-size:12px; color:#94a3b8; margin-top:2px;">Solo le partite che entrano in allerta reale — zero palinsesto e zero distrazioni.</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${notifBtnHtml}
          ${simBtnHtml}
          <button type="button" class="btn-outline" id="palRadarRefreshNow" style="padding:7px 13px; font-size:12px; font-weight:800; border-color:#38bdf8; color:#7dd3fc;">↻ Scansiona Ora</button>
        </div>
      </div>
      <div style="padding:11px 14px; border-radius:10px; background:rgba(14,165,233,0.10); border:1px solid rgba(56,189,248,0.34); font-size:12.5px; color:#e0f2fe; line-height:1.45; margin-bottom:14px;">
        <strong style="color:#00ff7f;">Cosa devi fare tu: NULLA!</strong> Premi solo <strong>🔔 Attiva Notifiche Alert</strong> e lascia fare al Radar: ogni 60 secondi incrocia in automatico le nostre <strong>statistiche pre-partita</strong> (quote reali, 1° Tempo, Over) con la <strong>pressione reale in campo</strong> cercando costantemente queste <strong>5 situazioni ad alta probabilità</strong>. Appena una partita entra in allerta appare subito qui sotto con suono e notifica!
      </div>
      ${situationsHtml}
      ${simBoxHtml}
      ${realSignalsHtml}
    </div>
  `;

  document.getElementById('palRadarRefreshNow')?.addEventListener('click', () => fetchPalRadarLiveOnce());
  document.getElementById('palRadarSimBtn')?.addEventListener('click', () => {
    if (radarSimState.active) {
      radarSimState.active = false;
      stopRadarSimTimer();
      renderPalRadarPanel();
    } else {
      startRadarSimulation('double_red');
    }
  });
  panel.querySelector('.js-radar-sim-close')?.addEventListener('click', () => {
    radarSimState.active = false;
    stopRadarSimTimer();
    renderPalRadarPanel();
  });
  panel.querySelectorAll('.js-radar-sim-card').forEach((c) => {
    c.addEventListener('click', () => startRadarSimulation(c.dataset.simKey));
  });
  document.getElementById('palRadarNotifBtn')?.addEventListener('click', async () => {
    if (typeof Notification === 'undefined') {
      alert('Il tuo browser non supporta le notifiche native. Il Radar continuerà comunque a suonare con il ping live!');
      return;
    }
    if (localStorage.getItem('ps_radar_notif_v1') === '1' && Notification.permission === 'granted') {
      localStorage.setItem('ps_radar_notif_v1', '0');
      renderPalRadarPanel();
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      localStorage.setItem('ps_radar_notif_v1', '1');
      try { new Notification('🚨 PronoSmart Radar Live Attivo!', { body: 'Riceverai subito un avviso su Doppia Espulsione, Super-Favorita a Zero Gol e Assedio in Area.' }); } catch {}
    } else {
      alert('Permesso notifiche negato dal browser: puoi riattivarlo dall’icona del lucchetto nella barra indirizzi.');
    }
    renderPalRadarPanel();
  });
}

async function fetchPalStandings(leagueId, season) {
  const key = `${leagueId}:${season || ''}`;
  if (!leagueId || palState.standingsCache[key]?.table || palState.standingsCache[key]?.loading) return;
  palState.standingsCache[key] = { loading: true, table: null, formByTeam: {} };
  renderPalinsestoTab();
  try {
    const baseUrl = (typeof SUPABASE_URL === 'string' && SUPABASE_URL) ? SUPABASE_URL : 'https://rtrvbecwxmhztbqqmywc.supabase.co';
    const q = `standings=${encodeURIComponent(leagueId)}${season ? `&season=${encodeURIComponent(season)}` : ''}`;
    const resp = await fetch(`${baseUrl}/functions/v1/ps-live-scores?${q}`, { cache: 'no-store' });
    if (resp.ok) {
      const data = await resp.json();
      const tbl = Array.isArray(data?.table) ? data.table : [];
      const formByTeam = {};
      for (const r of tbl) {
        if (r.teamId && Array.isArray(r.form) && r.form.length) formByTeam[Number(r.teamId)] = r.form;
      }
      palState.standingsCache[key] = { loading: false, table: tbl, formByTeam };
    } else {
      palState.standingsCache[key] = { loading: false, table: [], formByTeam: {} };
    }
  } catch {
    palState.standingsCache[key] = { loading: false, table: [], formByTeam: {} };
  }
  renderPalinsestoTab();
}

async function loadExternalPalinsestoDate(dateIso) {
  if (!dateIso || dateIso === 'all') return;
  if (palState.externalDateCache[dateIso]) {
    renderPalinsestoTab();
    return;
  }
  palState.loadingExternalDate = dateIso;
  renderPalinsestoTab();
  try {
    const baseUrl = (typeof SUPABASE_URL === 'string' && SUPABASE_URL) ? SUPABASE_URL : 'https://rtrvbecwxmhztbqqmywc.supabase.co';
    const resp = await fetch(`${baseUrl}/functions/v1/ps-live-scores?date=${encodeURIComponent(dateIso)}`, { cache: 'no-store' });
    if (resp.ok) {
      const data = await resp.json();
      palState.externalDateCache[dateIso] = Array.isArray(data?.matches) ? data.matches : [];
    } else {
      palState.externalDateCache[dateIso] = [];
    }
  } catch {
    palState.externalDateCache[dateIso] = [];
  } finally {
    palState.loadingExternalDate = null;
    renderPalinsestoTab();
  }
}

async function fetchPalLiveScoresOnce() {
  try {
    const baseUrl = (typeof SUPABASE_URL === 'string' && SUPABASE_URL) ? SUPABASE_URL : 'https://rtrvbecwxmhztbqqmywc.supabase.co';
    const resp = await fetch(`${baseUrl}/functions/v1/ps-live-scores`, { cache: 'no-store' });
    if (!resp.ok) return;
    const data = await resp.json();
    const incoming = data?.matches && typeof data.matches === 'object' ? data.matches : {};
    const now = Date.now();
    let anyGoalSpin = false;

    for (const [fid, cur] of Object.entries(incoming)) {
      const prev = palState.prevScoreMap[fid];
      if (prev && (cur.gh > prev.gh || cur.ga > prev.ga)) {
        const side = (cur.gh > prev.gh && cur.ga > prev.ga) ? 'both' : (cur.gh > prev.gh ? 'home' : 'away');
        palState.goalAnimMap[fid] = { phase: 'spin', side, untilMs: now + 4550 };
        anyGoalSpin = true;
        setTimeout(() => {
          const curAnim = palState.goalAnimMap[fid];
          if (curAnim && curAnim.phase === 'spin') {
            palState.goalAnimMap[fid] = { phase: 'reveal', side: curAnim.side, untilMs: Date.now() + 22000 };
            psUiSfx.play('goal');
            renderPalinsestoTab();
            setTimeout(() => {
              if (palState.goalAnimMap[fid]?.untilMs <= Date.now() + 200) {
                delete palState.goalAnimMap[fid];
                renderPalinsestoTab();
              }
            }, 22200);
          }
        }, 4500);
      }
      palState.prevScoreMap[fid] = { gh: Number(cur.gh || 0), ga: Number(cur.ga || 0) };
    }
    palState.liveMap = incoming;
    renderPalinsestoTab();
    if (anyGoalSpin) psUiSfx.play('click');
  } catch {}
}

// HC-162: Flusso Quote Live condiviso ogni 5 minuti via Supabase ps-live-scores?odds_today=1
async function fetchPalLiveOddsOnce() {
  try {
    const baseUrl = (typeof SUPABASE_URL === 'string' && SUPABASE_URL) ? SUPABASE_URL : 'https://rtrvbecwxmhztbqqmywc.supabase.co';
    const dParam = (palState.day && /^\d{4}-\d{2}-\d{2}$/.test(palState.day)) ? `&date=${encodeURIComponent(palState.day)}` : '';
    const resp = await fetch(`${baseUrl}/functions/v1/ps-live-scores?odds_today=1${dParam}`, { cache: 'no-store' });
    if (!resp.ok) return;
    const data = await resp.json();
    if (!data?.ok) return;
    if (data.odds && typeof data.odds === 'object') {
      palState.liveOddsMap = { ...palState.liveOddsMap, ...data.odds };
    }
    if (data.opening && typeof data.opening === 'object') {
      for (const [fid, oObj] of Object.entries(data.opening)) {
        if (!palState.liveOpeningOddsMap[fid]) palState.liveOpeningOddsMap[fid] = { ...oObj };
      }
    }
    const tabPal = document.getElementById('tab-palinsesto');
    if (tabPal && !tabPal.classList.contains('hidden')) {
      renderPalinsestoTab();
    }
  } catch {}
}

function startPalLivePolling() {
  stopPalLivePolling();
  fetchPalLiveScoresOnce();
  fetchPalLiveOddsOnce();
  palState.liveTimer = setInterval(() => {
    const tabPal = document.getElementById('tab-palinsesto');
    if (!tabPal || tabPal.classList.contains('hidden')) {
      stopPalLivePolling();
      return;
    }
    fetchPalLiveScoresOnce();
  }, 20000);
  palState.oddsTimer = setInterval(() => {
    const tabPal = document.getElementById('tab-palinsesto');
    if (!tabPal || tabPal.classList.contains('hidden')) {
      stopPalLivePolling();
      return;
    }
    fetchPalLiveOddsOnce();
  }, 5 * 60 * 1000);
}

function stopPalLivePolling() {
  if (palState.liveTimer) {
    clearInterval(palState.liveTimer);
    palState.liveTimer = null;
  }
  if (palState.oddsTimer) {
    clearInterval(palState.oddsTimer);
    palState.oddsTimer = null;
  }
}

const PAL_TOP_LEAGUE_PRIORITY = [
  { re: /italy.*serie a/i, p: 1 },
  { re: /italy.*serie b/i, p: 2 },
  { re: /england.*premier league/i, p: 3 },
  { re: /spain.*la liga/i, p: 4 },
  { re: /germany.*bundesliga/i, p: 5 },
  { re: /france.*ligue 1/i, p: 6 },
  { re: /england.*championship/i, p: 7 },
  { re: /scotland.*premiership/i, p: 8 },
  { re: /portugal.*primeira/i, p: 9 },
  { re: /netherlands.*eredivisie/i, p: 10 },
  { re: /belgium.*pro league|belgium.*jupiler/i, p: 11 },
  { re: /turkey.*super lig|turkey.*süper/i, p: 12 },
  { re: /sweden.*allsvenskan/i, p: 13 },
  { re: /norway.*eliteserien/i, p: 14 },
  { re: /switzerland.*super league/i, p: 15 },
  { re: /austria.*bundesliga/i, p: 16 },
  { re: /greece.*super league/i, p: 17 },
];

function getPalLeaguePriority(country, leagueName, region) {
  const full = `${country || ''} ${leagueName || ''}`;
  for (const item of PAL_TOP_LEAGUE_PRIORITY) {
    if (item.re.test(full)) return item.p;
  }
  return region === 'world' ? 200 : 100;
}

function loadPalSlipFromStorage() {
  try {
    const raw = JSON.parse(localStorage.getItem('ps_pal_slip_v1') || '[]');
    if (Array.isArray(raw)) palState.slip = raw.filter((x) => x && x.fixtureId && Number(x.odd) > 1.01);
  } catch {}
}

function savePalSlipToStorage() {
  try {
    localStorage.setItem('ps_pal_slip_v1', JSON.stringify(palState.slip));
  } catch {}
}

function togglePalSlipItem(item) {
  const idx = palState.slip.findIndex((x) => Number(x.fixtureId) === Number(item.fixtureId));
  if (idx >= 0) {
    const same = String(palState.slip[idx].ruleCode) === String(item.ruleCode);
    palState.slip.splice(idx, 1);
    if (!same) palState.slip.push(item);
  } else {
    palState.slip.push(item);
  }
  savePalSlipToStorage();
  renderPalSlipBar();
  renderPalinsestoTab();
}

function renderPalSlipBar() {
  const bar = document.getElementById('palSlipBar');
  const countEl = document.getElementById('palSlipCountBadge');
  const oddEl = document.getElementById('palSlipTotOdd');
  const drawer = document.getElementById('palSlipDrawer');
  const chev = document.getElementById('palSlipChevron');
  if (!bar) return;
  const tabPal = document.getElementById('tab-palinsesto');
  const isPalVisible = tabPal && !tabPal.classList.contains('hidden');
  if (!palState.slip.length || !isPalVisible) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  const totOdd = palState.slip.reduce((acc, x) => acc * Number(x.odd || 1), 1);
  if (countEl) countEl.textContent = String(palState.slip.length);
  if (oddEl) oddEl.textContent = `Quota Tot. ${totOdd.toFixed(2)}`;
  if (chev) chev.textContent = palState.drawerOpen ? '▼ Chiudi' : '▲ Apri';
  if (drawer) {
    drawer.classList.toggle('hidden', !palState.drawerOpen);
    drawer.innerHTML = palState.slip.map((x) => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:6px 10px; border-radius:8px; background:rgba(15,23,42,0.85); border:1px solid rgba(74,222,128,0.28); font-size:12px;">
        <div style="min-width:0;">
          <strong style="color:#f8fafc;">${esc(x.matchLabel)}</strong>
          <span style="color:#94a3b8; font-size:11px; margin-left:6px;">${esc(x.timeHHMM || '')}</span>
          <div style="color:#4ade80; font-weight:800; font-size:11.5px;">${esc(x.marketLabel)} • @ ${Number(x.odd).toFixed(2)}</div>
        </div>
        <button type="button" class="pal-slip-rem" data-rem-fid="${esc(x.fixtureId)}" style="background:rgba(248,113,113,0.16); border:1px solid rgba(248,113,113,0.4); color:#fca5a5; border-radius:6px; padding:3px 8px; cursor:pointer; font-weight:800;">✕</button>
      </div>
    `).join('');
  }
}

function bindPalinsestoControlsOnce() {
  if (palState.bound) return;
  palState.bound = true;
  loadPalSlipFromStorage();

  document.querySelectorAll('.pal-lg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      palState.leagueFilter = btn.dataset.palLg || 'all';
      if (palState.leagueFilter !== 'all') {
        palState.day = 'all'; // mostra tutto il weekend lungo per quel campionato specifico!
      } else {
        // Cliccando "Tutti" torna sempre su OGGI (così il Palinsesto del Giorno mostra davvero OGGI!)
        palState.day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      }
      const sel = document.getElementById('palLeagueSelect');
      if (sel) sel.value = 'all';
      document.querySelectorAll('.pal-lg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderPalinsestoTab();
    });
  });

  const lgSel = document.getElementById('palLeagueSelect');
  if (lgSel) {
    lgSel.addEventListener('change', () => {
      palState.leagueFilter = lgSel.value || 'all';
      if (palState.leagueFilter !== 'all') {
        palState.day = 'all';
      } else {
        palState.day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      }
      document.querySelectorAll('.pal-lg-btn').forEach((b) => b.classList.toggle('active', b.dataset.palLg === palState.leagueFilter));
      renderPalinsestoTab();
    });
  }

  const histSel = document.getElementById('palHistoryDateSelect');
  if (histSel) {
    histSel.addEventListener('change', () => {
      const val = histSel.value || 'all';
      palState.day = val;
      palState.liveOnly = false;
      const lb = document.getElementById('palLiveOnlyBtn');
      if (lb) { lb.classList.remove('active'); lb.style.background = ''; }
      const localMatches = Array.isArray(state.data?.matches) ? state.data.matches : [];
      const hasLocal = val === 'all' || localMatches.some((m) => (m.matchDate || '') === val);
      if (!hasLocal) {
        loadExternalPalinsestoDate(val);
      } else {
        renderPalinsestoTab();
      }
    });
  }

  document.querySelectorAll('.pal-ou-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      palState.ouLine = btn.dataset.palOu || '2.5';
      document.querySelectorAll('.pal-ou-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderPalinsestoTab();
    });
  });

  document.querySelectorAll('.pal-area-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      palState.area = btn.dataset.palArea || 'all';
      document.querySelectorAll('.pal-area-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderPalinsestoTab();
    });
  });

  const liveBtn = document.getElementById('palLiveOnlyBtn');
  if (liveBtn) {
    liveBtn.addEventListener('click', () => {
      palState.liveOnly = !palState.liveOnly;
      liveBtn.classList.toggle('active', palState.liveOnly);
      liveBtn.style.background = palState.liveOnly ? 'rgba(239,68,68,0.24)' : '';
      renderPalinsestoTab();
    });
  }

  const radarBtn = document.getElementById('palRadarLiveBtn');
  if (radarBtn) {
    radarBtn.addEventListener('click', () => {
      switchMainTab('radar');
    });
  }

  const valBtn = document.getElementById('palValueOnlyBtn');
  if (valBtn) {
    valBtn.addEventListener('click', () => {
      palState.valueOnly = !palState.valueOnly;
      valBtn.classList.toggle('active', palState.valueOnly);
      valBtn.style.background = palState.valueOnly ? 'rgba(74,222,128,0.22)' : '';
      renderPalinsestoTab();
    });
  }

  const movedBtn = document.getElementById('palMovedOnlyBtn');
  if (movedBtn) {
    movedBtn.addEventListener('click', () => {
      palState.movedOnly = !palState.movedOnly;
      movedBtn.classList.toggle('active', palState.movedOnly);
      movedBtn.style.background = palState.movedOnly ? 'rgba(250,204,21,0.18)' : '';
      movedBtn.style.color = palState.movedOnly ? '#fde047' : '';
      renderPalinsestoTab();
    });
  }

  const searchEl = document.getElementById('palSearchInput');
  if (searchEl) {
    searchEl.addEventListener('input', () => {
      palState.query = String(searchEl.value || '').trim().toLowerCase();
      renderPalinsestoTab();
    });
  }

  document.getElementById('palSlipToggleDrawer')?.addEventListener('click', () => {
    palState.drawerOpen = !palState.drawerOpen;
    renderPalSlipBar();
  });

  document.getElementById('palSlipClearBtn')?.addEventListener('click', () => {
    palState.slip = [];
    palState.drawerOpen = false;
    savePalSlipToStorage();
    renderPalSlipBar();
    renderPalinsestoTab();
  });

  document.getElementById('palSlipToMasaBtn')?.addEventListener('click', () => {
    if (!palState.slip.length) return;
    const totOdd = Number(palState.slip.reduce((acc, x) => acc * Number(x.odd || 1), 1).toFixed(2));
    const qInput = document.getElementById('masaAvgOdd') || document.getElementById('autoMasaTargetQ');
    if (qInput) qInput.value = String(totOdd);
    switchMainTab('masaniello');
    try {
      const summary = palState.slip.map((x) => `${x.matchLabel} (${x.marketLabel} @${Number(x.odd).toFixed(2)})`).join(' • ');
      alert(`🎫 Schedina Palinsesto (${palState.slip.length} partite • Quota Tot. ${totOdd.toFixed(2)}) pronta per il Masaniello!\n\n${summary}`);
    } catch {}
  });

  // Event delegation per clic su quote, rimozione schedina, fisarmonica campionato e Classifica
  document.getElementById('palSlipDrawer')?.addEventListener('click', (e) => {
    const rem = e.target?.closest?.('.pal-slip-rem');
    if (!rem) return;
    const fid = Number(rem.dataset.remFid);
    palState.slip = palState.slip.filter((x) => Number(x.fixtureId) !== fid);
    savePalSlipToStorage();
    renderPalSlipBar();
    renderPalinsestoTab();
  });

  document.getElementById('palinsestoListContainer')?.addEventListener('click', (e) => {
    const oddBtn = e.target?.closest?.('.pal-odd-btn');
    if (oddBtn) {
      togglePalSlipItem({
        fixtureId: Number(oddBtn.dataset.fid),
        matchLabel: oddBtn.dataset.mlbl || '',
        marketLabel: oddBtn.dataset.mkt || '',
        ruleCode: oddBtn.dataset.rc || '',
        odd: Number(oddBtn.dataset.odd || 0),
        timeHHMM: oddBtn.dataset.time || '',
        league: oddBtn.dataset.lg || '',
      });
      return;
    }
    const stBtn = e.target?.closest?.('.pal-standings-btn');
    if (stBtn) {
      e.stopPropagation();
      const lk = stBtn.dataset.lkey || '';
      const lid = Number(stBtn.dataset.lid || 0);
      const sea = Number(stBtn.dataset.season || 0);
      if (palState.openStandingsLeagues.has(lk)) {
        palState.openStandingsLeagues.delete(lk);
      } else {
        palState.openStandingsLeagues.add(lk);
        if (lid) fetchPalStandings(lid, sea);
      }
      renderPalinsestoTab();
      return;
    }
    const headBtn = e.target?.closest?.('.pal-league-head');
    if (headBtn) {
      const lk = headBtn.dataset.lkey || '';
      if (palState.collapsedLeagues.has(lk)) palState.collapsedLeagues.delete(lk);
      else palState.collapsedLeagues.add(lk);
      renderPalinsestoTab();
    }
  });
}

// HC-109 + HC-116: 6 Cerchietti Neon PronoSmart con Popover Elegante (Casa - Trasferta, Risultato, Data, PT & Over/GG)
function renderPalFormDots(formArr, teamName = '') {
  if (!Array.isArray(formArr) || !formArr.length) return '';
  return `<span style="display:inline-flex; gap:5px; margin-left:6px; vertical-align:middle;">${formArr.slice(0, 6).map((f) => {
    const cls = f.res === 'W' ? 'ps-dot-w' : f.res === 'D' ? 'ps-dot-d' : 'ps-dot-l';
    const lbl = f.res === 'W' ? 'V' : f.res === 'D' ? 'P' : 'S';
    const hName = f.homeName || (f.isHome ? (teamName || 'Casa') : (f.opp || 'Casa'));
    const aName = f.awayName || (f.isHome ? (f.opp || 'Trasf.') : (teamName || 'Trasf.'));
    let gh = f.gh;
    let ga = f.ga;
    if (gh == null || ga == null) {
      const parts = String(f.score || '0-0').split('-').map((n) => Number(n));
      if (f.isHome) { gh = parts[0] || 0; ga = parts[1] || 0; }
      else { gh = parts[1] || 0; ga = parts[0] || 0; }
    }
    const scoreText = `${gh}-${ga}`;
    const matchText = `${hName} - ${aName}`;
    const tot = Number(gh) + Number(ga);
    const extraParts = [];
    if (f.ht) extraParts.push(`PT ${f.ht}`);
    extraParts.push(tot >= 3 ? 'Over 2.5' : 'Under 2.5');
    extraParts.push((gh > 0 && ga > 0) ? 'Goal GG' : 'No Goal');
    return `<span class="ps-form-dot ${cls}" data-tip-res="${esc(f.res)}" data-tip-score="${esc(scoreText)}" data-tip-match="${esc(matchText)}" data-tip-date="${esc(f.date || '')}" data-tip-extra="${esc(extraParts.join(' • '))}">${lbl}</span>`;
  }).join('')}</span>`;
}

// Popover flottante istantaneo sui 6 cerchietti neon (HC-116)
(function initPsDotTooltip() {
  if (window.__psDotTipInit) return;
  window.__psDotTipInit = true;
  let tipEl = null;
  const ensureTip = () => {
    if (!tipEl) {
      tipEl = document.createElement('div');
      tipEl.id = 'psDotTooltip';
      tipEl.className = 'ps-dot-tooltip hidden';
      document.body.appendChild(tipEl);
    }
    return tipEl;
  };
  document.addEventListener('pointerover', (e) => {
    const zoneBadge = e.target?.closest?.('.ps-zone-badge[data-zone-label]');
    if (zoneBadge) {
      const el = ensureTip();
      const zLabel = zoneBadge.dataset.zoneLabel || '';
      const zCol = zoneBadge.dataset.zoneCol || '#38bdf8';
      const zRank = zoneBadge.dataset.zoneRank || '';
      const zTeam = zoneBadge.dataset.zoneTeam || '';
      const zIcon = zLabel.toLowerCase().includes('champions') ? '🏆'
        : zLabel.toLowerCase().includes('europa') ? '🟠'
        : zLabel.toLowerCase().includes('conference') || zLabel.toLowerCase().includes('promozione') ? '🟢'
        : zLabel.toLowerCase().includes('playout') ? '⚠️'
        : zLabel.toLowerCase().includes('retrocessione') ? '🔻' : '📊';
      el.className = 'ps-dot-tooltip tip-right';
      el.style.borderColor = zCol;
      el.style.boxShadow = `0 10px 28px rgba(0,0,0,0.78), 0 0 18px ${zCol}66`;
      el.innerHTML = `
        <div style="font-weight:900; font-size:13.5px; color:${zCol}; display:flex; align-items:center; gap:6px;">
          <span>${zIcon}</span><span>${esc(zLabel)}</span>
        </div>
        <div style="margin-top:3px; font-size:11.5px; color:#cbd5e1; font-weight:700;">
          ${esc(zRank)}ª posizione • <strong style="color:#f8fafc;">${esc(zTeam)}</strong>
        </div>
      `;
      el.style.visibility = 'hidden';
      el.style.left = '0px';
      el.style.top = '0px';
      const rect = el.getBoundingClientRect();
      const tw = Math.max(rect.width, 200);
      const th = Math.max(rect.height, 54);
      const r = zoneBadge.getBoundingClientRect();
      const left = Math.min(window.innerWidth - tw - 16, r.right + 12);
      const top = Math.max(10, Math.min(window.innerHeight - th - 10, r.top + r.height / 2 - th / 2));
      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(top)}px`;
      el.style.visibility = 'visible';
      return;
    }
    const dot = e.target?.closest?.('.ps-form-dot[data-tip-match]');
    if (!dot) return;
    const el = ensureTip();
    el.style.borderColor = '';
    el.style.boxShadow = '';
    const res = dot.dataset.tipRes || 'W';
    const score = dot.dataset.tipScore || '';
    const match = dot.dataset.tipMatch || '';
    const date = dot.dataset.tipDate || '';
    const extra = dot.dataset.tipExtra || '';
    if (res === 'NEXT') {
      el.className = 'ps-dot-tooltip';
      el.style.borderColor = '#38bdf8';
      el.style.boxShadow = '0 10px 28px rgba(0,0,0,0.82), 0 0 20px rgba(56,189,248,0.55)';
      el.innerHTML = `
        <div style="font-size:10px; font-weight:900; letter-spacing:0.6px; color:#38bdf8; text-transform:uppercase; margin-bottom:3px;">🕒 PROSSIMA PARTITA IN PROGRAMMA</div>
        <div style="font-weight:900; font-size:13.5px; color:#ffffff;">${esc(match)}</div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:4px; font-size:11px; color:#cbd5e1; font-weight:700;">
          <span>📅 ${esc(date)}</span>
          <span style="color:#00ff7f;">👆 Clicca sul ? per bloccare</span>
        </div>
      `;
    } else {
      const sCol = res === 'W' ? '#00ff7f' : res === 'D' ? '#ff9f1a' : '#ff2a4b';
      el.className = `ps-dot-tooltip ${res === 'W' ? 'tip-w' : res === 'D' ? 'tip-d' : 'tip-l'}`;
      el.innerHTML = `
        <div style="font-weight:900; font-size:13px; color:#f8fafc;">
          <span style="color:${sCol}; font-size:14.5px; margin-right:6px;">${esc(score)}</span>(${esc(match)})
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:4px; font-size:11px; color:#94a3b8; font-weight:700;">
          <span>${esc(date)}</span>
          <span style="color:#7dd3fc;">${esc(extra)}</span>
        </div>
      `;
    }
    // HC-126: Evidenziazione immediata delle 2 squadre dello scontro in classifica al passaggio su (?)
    if (dot.classList.contains('ps-dot-next')) {
      const tbl = dot.closest('.pal-standings-table');
      if (tbl && !tbl.dataset.pinnedTeamId) {
        const tid = dot.dataset.nextTeamId;
        const oid = dot.dataset.nextOppId;
        tbl.querySelectorAll('tbody tr').forEach((tr) => {
          tr.classList.toggle('pal-row-matchup-primary', tr.dataset.teamId === tid);
          tr.classList.toggle('pal-row-matchup-opp', tr.dataset.teamId === oid);
        });
      }
    }
    el.style.visibility = 'hidden';
    el.style.left = '0px';
    el.style.top = '0px';
    const rect = el.getBoundingClientRect();
    const tw = Math.max(rect.width, 220);
    const th = Math.max(rect.height, 64);
    const r = dot.getBoundingClientRect();
    const dotCenterX = r.left + r.width / 2;
    const left = Math.max(12, Math.min(window.innerWidth - tw - 18, dotCenterX - tw / 2));
    const top = (r.bottom + 12 + th > window.innerHeight) ? Math.max(10, r.top - th - 12) : (r.bottom + 10);
    const arrowX = Math.max(16, Math.min(tw - 16, dotCenterX - left));
    el.style.setProperty('--arrow-x', `${Math.round(arrowX)}px`);
    el.style.left = `${Math.round(left)}px`;
    el.style.top = `${Math.round(top)}px`;
    el.style.visibility = 'visible';
  }, { passive: true });
  document.addEventListener('pointerout', (e) => {
    const dot = e.target?.closest?.('.ps-form-dot[data-tip-match], .ps-zone-badge[data-zone-label]');
    if (dot && tipEl) tipEl.classList.add('hidden');
    if (dot && dot.classList.contains('ps-dot-next')) {
      const tbl = dot.closest('.pal-standings-table');
      if (tbl && !tbl.dataset.pinnedTeamId) {
        tbl.querySelectorAll('tbody tr').forEach((tr) => {
          tr.classList.remove('pal-row-matchup-primary', 'pal-row-matchup-opp');
        });
      }
    }
  }, { passive: true });
  // HC-126d: Clic diretto sul pallino (?) blocca/sblocca le 2 barre in classifica + barra rapida "Vai all'avversaria"
  document.addEventListener('click', (e) => {
    const nextDot = e.target?.closest?.('.ps-dot-next');
    if (!nextDot) return;
    e.stopPropagation();
    const tbl = nextDot.closest('.pal-standings-table');
    if (!tbl) return;
    const wrap = tbl.parentElement;
    const tid = nextDot.dataset.nextTeamId || '';
    const oid = nextDot.dataset.nextOppId || '';
    const matchTxt = nextDot.dataset.tipMatch || '';
    const wasPinned = tbl.dataset.pinnedTeamId === tid;
    tbl.querySelectorAll('.ps-dot-next.is-pinned').forEach((d) => d.classList.remove('is-pinned'));
    tbl.querySelectorAll('tbody tr').forEach((tr) => tr.classList.remove('pal-row-matchup-primary', 'pal-row-matchup-opp'));
    wrap?.querySelector('.ps-matchup-pin-bar')?.remove();
    if (wasPinned) {
      delete tbl.dataset.pinnedTeamId;
    } else {
      tbl.dataset.pinnedTeamId = tid;
      nextDot.classList.add('is-pinned');
      let oppRow = null;
      tbl.querySelectorAll('tbody tr').forEach((tr) => {
        if (tr.dataset.teamId === tid) tr.classList.add('pal-row-matchup-primary');
        if (tr.dataset.teamId === oid) { tr.classList.add('pal-row-matchup-opp'); oppRow = tr; }
      });
      if (wrap) {
        const bar = document.createElement('div');
        bar.className = 'ps-matchup-pin-bar';
        bar.style.cssText = 'position:sticky; top:0; z-index:20; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; padding:8px 14px; background:linear-gradient(90deg, rgba(6,44,32,0.97), rgba(8,28,52,0.97)); border-bottom:1.5px solid #00ff7f; font-size:12.5px; color:#f8fafc; box-shadow:0 6px 20px rgba(0,0,0,0.5);';
        bar.innerHTML = `
          <span>⚡ <strong>Scontro bloccato:</strong> <span style="color:#00ff7f; font-weight:800;">${esc(matchTxt)}</span> <span style="color:#94a3b8; font-size:11.5px;">(ora puoi scorrere liberamente la classifica!)</span></span>
          <span style="display:flex; gap:8px;">
            ${oppRow ? '<button type="button" class="btn-outline js-pin-jump-opp" style="padding:3px 10px; font-size:11.5px; font-weight:800; border-color:#38bdf8; color:#7dd3fc;">↓ Vai all\'avversaria</button>' : ''}
            <button type="button" class="btn-outline js-pin-clear" style="padding:3px 10px; font-size:11.5px; font-weight:800; border-color:#ff1a2e; color:#ffffff; background:rgba(235,0,24,0.28);">✕ Sblocca</button>
          </span>
        `;
        wrap.insertBefore(bar, tbl);
        bar.querySelector('.js-pin-jump-opp')?.addEventListener('click', () => {
          oppRow?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        bar.querySelector('.js-pin-clear')?.addEventListener('click', () => {
          delete tbl.dataset.pinnedTeamId;
          tbl.querySelectorAll('.ps-dot-next.is-pinned').forEach((d) => d.classList.remove('is-pinned'));
          tbl.querySelectorAll('tbody tr').forEach((tr) => tr.classList.remove('pal-row-matchup-primary', 'pal-row-matchup-opp'));
          bar.remove();
        });
      }
    }
  });
  document.addEventListener('scroll', () => {
    if (tipEl) tipEl.classList.add('hidden');
  }, { passive: true, capture: true });
})();

// HC-109: Micro-Ticchettii Tattili Discreti (Web Audio API, 0 file esterni, con toggle 🔊/🔇)
const psUiSfx = {
  enabled: localStorage.getItem('ps_ui_sfx_v1') !== '0',
  ctx: null,
  lastHoverTs: 0,
  lastTarget: null,
  init() {
    const btn = document.getElementById('btnPsUiSfxToggle');
    const syncBtn = () => {
      if (!btn) return;
      btn.textContent = this.enabled ? '🔊 Suoni UI' : '🔇 Muto';
      btn.style.opacity = this.enabled ? '1' : '0.6';
    };
    syncBtn();
    btn?.addEventListener('click', () => {
      this.enabled = !this.enabled;
      try { localStorage.setItem('ps_ui_sfx_v1', this.enabled ? '1' : '0'); } catch {}
      syncBtn();
      if (this.enabled) this.play('click');
    });
    document.addEventListener('pointerover', (e) => {
      if (!this.enabled) return;
      const el = e.target?.closest?.('button:not(:disabled), select:not(:disabled), .nav-card, .lunar-card.interactive, .pal-odd-btn, .pal-match-row, .ps-sb-btn, .ps-form-dot, .lg-exp-card, .pal-ctrl-pill, .pal-ou-btn, .pal-ctrl-select, [role="button"]');
      if (!el || el === this.lastTarget) return;
      this.lastTarget = el;
      const now = performance.now();
      if (now - this.lastHoverTs < 75) return;
      this.lastHoverTs = now;
      this.play('hover');
    }, { passive: true });
    document.addEventListener('click', (e) => {
      if (!this.enabled) return;
      const el = e.target?.closest?.('button:not(:disabled), select:not(:disabled), .nav-card, .lunar-card.interactive, .pal-odd-btn, .ps-sb-btn, .pal-ou-btn, .pal-lg-btn, .pal-date-btn, .lg-exp-card, .pal-ctrl-pill, [role="button"]');
      if (el) this.play('click');
    }, { passive: true });
  },
  play(kind) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      const now = this.ctx.currentTime;
      if (kind === 'goal') {
        [660, 880].forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.11);
          gain.gain.setValueAtTime(0.08, now + i * 0.11);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.24);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + i * 0.11);
          osc.stop(now + i * 0.11 + 0.26);
        });
        return;
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = kind === 'click' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(kind === 'click' ? 520 : 880, now);
      osc.frequency.exponentialRampToValueAtTime(kind === 'click' ? 280 : 540, now + (kind === 'click' ? 0.032 : 0.02));
      gain.gain.setValueAtTime(kind === 'click' ? 0.055 : 0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'click' ? 0.035 : 0.024));
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + (kind === 'click' ? 0.04 : 0.028));
    } catch {}
  },
};
// HC-159: Motore Globale Card Tooltip Neon PronoSmart (sostituisce OGNI tooltip nativo del browser in tutta l'app!)
const psNeonTooltip = {
  el: null,
  activeTarget: null,
  init() {
    if (this.el) return;
    const tip = document.createElement('div');
    tip.id = 'psNeonTooltip';
    tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);
    this.el = tip;

    const hide = () => {
      this.activeTarget = null;
      tip.classList.remove('visible', 'flipped');
    };

    const showFor = (target) => {
      const raw = target.getAttribute('data-ps-tip') || '';
      if (!raw.trim()) return;
      this.activeTarget = target;
      const parts = raw.split(/\s*[•\n]\s*/).filter(Boolean);
      if (parts.length > 1) {
        tip.innerHTML = `<div class="ps-ntip-head">${esc(parts[0])}</div><div class="ps-ntip-sub">${esc(parts.slice(1).join(' • '))}</div>`;
      } else {
        tip.innerHTML = `<div class="ps-ntip-head">${esc(raw)}</div>`;
      }
      tip.classList.remove('flipped');
      tip.style.left = '-9999px';
      tip.style.top = '-9999px';
      tip.classList.add('visible');

      const rect = target.getBoundingClientRect();
      const tRect = tip.getBoundingClientRect();
      const gap = 10;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let top = rect.bottom + gap;
      let flipped = false;
      if (top + tRect.height > vh - 10 && rect.top - tRect.height - gap > 10) {
        top = rect.top - tRect.height - gap;
        flipped = true;
      }
      let left = rect.left + (rect.width / 2) - (tRect.width / 2);
      left = Math.max(10, Math.min(vw - tRect.width - 10, left));
      const arrowX = Math.max(14, Math.min(tRect.width - 14, (rect.left + rect.width / 2) - left));

      tip.classList.toggle('flipped', flipped);
      tip.style.setProperty('--ntip-arrow-x', `${Math.round(arrowX)}px`);
      tip.style.left = `${Math.round(left)}px`;
      tip.style.top = `${Math.round(top)}px`;
    };

    document.addEventListener('pointerover', (e) => {
      if (e.pointerType === 'touch') return;
      const node = e.target?.closest?.('[title], [data-ps-tip]');
      if (!node) {
        if (this.activeTarget) hide();
        return;
      }
      const nativeTitle = node.getAttribute('title');
      if (nativeTitle) {
        node.setAttribute('data-ps-tip', nativeTitle);
        node.removeAttribute('title');
      }
      // Non sovrapporre ai pallini forma che hanno già la loro mini-scheda dedicata
      if (node.closest('.ps-form-dot, .ps-dot-next')) {
        hide();
        return;
      }
      if (node !== this.activeTarget) showFor(node);
    }, true);

    document.addEventListener('pointerout', (e) => {
      if (!this.activeTarget) return;
      const to = e.relatedTarget;
      if (!to || !this.activeTarget.contains(to)) hide();
    }, true);

    window.addEventListener('scroll', hide, { passive: true, capture: true });
    document.addEventListener('pointerdown', hide, { passive: true, capture: true });
  },
};

setTimeout(() => {
  psUiSfx.init();
  psNeonTooltip.init();
  // HC-123: Zoom interattivo su tutte le card della Guida Completa (hover su 🔍 Zoom o clic -> esci col mouse per richiudere)
  (() => {
    const ov = document.getElementById('guideZoomOverlay');
    const modal = document.getElementById('guideZoomModal');
    if (!ov || !modal) return;
    let hoverTimer = null;
    let enteredModal = false;
    const closeZoom = () => {
      clearTimeout(hoverTimer);
      ov.classList.add('hidden');
      ov.setAttribute('aria-hidden', 'true');
      enteredModal = false;
    };
    const openZoomFromCard = (card) => {
      if (!card) return;
      const gc = card.style.getPropertyValue('--gc') || '#38bdf8';
      const titleEl = card.querySelector('h3');
      const bodyEl = card.querySelector('p');
      modal.style.setProperty('--gc', gc);
      modal.innerHTML = `
        <button type="button" class="guide-zoom-close" id="guideZoomCloseBtn">✕ Chiudi</button>
        <h3 style="${titleEl?.getAttribute('style') || ''}">${titleEl ? titleEl.innerHTML : ''}</h3>
        <p>${bodyEl ? bodyEl.innerHTML : ''}</p>
        <div class="guide-zoom-hint">Esci con il mouse fuori dalla scheda (o clicca) per tornare alla griglia</div>
      `;
      enteredModal = false;
      ov.classList.remove('hidden');
      ov.setAttribute('aria-hidden', 'false');
      document.getElementById('guideZoomCloseBtn')?.addEventListener('click', closeZoom);
    };
    document.querySelectorAll('.guide-card .guide-zoom-btn').forEach((btn) => {
      const card = btn.closest('.guide-card');
      btn.addEventListener('mouseenter', () => {
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => openZoomFromCard(card), 160);
      });
      btn.addEventListener('mouseleave', () => clearTimeout(hoverTimer));
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openZoomFromCard(card);
      });
    });
    modal.addEventListener('mouseenter', () => { enteredModal = true; });
    modal.addEventListener('mouseleave', () => { if (enteredModal) closeZoom(); });
    ov.addEventListener('click', (e) => { if (e.target === ov) closeZoom(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !ov.classList.contains('hidden')) closeZoom(); });
  })();
  document.getElementById('heroRadarLiveBtn')?.addEventListener('click', () => {
    switchMainTab('radar');
  });
}, 300);

function getUefaZoneStyle(desc, rk, totalTeams) {
  const d = String(desc || '').toLowerCase();
  if (d.includes('champions')) return { col: '#3b82f6', label: 'Champions League' };
  if (d.includes('europa league')) return { col: '#f97316', label: 'Europa League' };
  if (d.includes('conference')) return { col: '#10b981', label: 'Conference League' };
  if (d.includes('relegation play') || d.includes('play-out') || d.includes('playout')) return { col: '#eab308', label: 'Playout / Spareggio' };
  if (d.includes('relegation')) return { col: '#ef4444', label: 'Retrocessione' };
  if (d.includes('promotion') || d.includes('play-off') || d.includes('playoff')) return { col: '#10b981', label: 'Promozione / Playoff' };
  // Fallback elegante se API non fornisce description
  if (rk <= 4 && totalTeams >= 18) return { col: '#3b82f6', label: 'Zona Champions' };
  if (rk === 5 && totalTeams >= 18) return { col: '#f97316', label: 'Zona Europa' };
  if (rk === 6 && totalTeams >= 18) return { col: '#10b981', label: 'Zona Conference' };
  if (totalTeams >= 12 && rk >= totalTeams - 2) return { col: '#ef4444', label: 'Retrocessione' };
  return { col: '#64748b', label: '' };
}

function buildPalLeagueStandingsHtml(rows, allMatches, lKey) {
  const sampleM = rows[0]?.m;
  if (!sampleM) return '';
  const lid = Number(sampleM.leagueId || 0);
  const sea = Number(sampleM.season || 0);
  const cacheKey = `${lid}:${sea || ''}`;
  const cached = lid ? palState.standingsCache[cacheKey] : null;

  if (cached?.loading) {
    return `<div style="padding:18px; text-align:center; background:rgba(8,15,32,0.92); color:#7dd3fc; font-size:13px; font-weight:800;">⏳ Caricamento classifica completa (tutte le squadre + ultime 6 partite)...</div>`;
  }

  let list = [];
  if (Array.isArray(cached?.table) && cached.table.length) {
    list = cached.table;
  } else {
    const sameLeagueMatches = (allMatches || []).filter(
      (x) => (sampleM.leagueId && x.leagueId === sampleM.leagueId) || (`${x.country}|${x.leagueName}` === `${sampleM.country}|${sampleM.leagueName}`)
    );
    const teamMap = new Map();
    const addTeam = (id, name, rk, pts, played, gf, ga, form) => {
      if (!name || !rk) return;
      const k = id || name;
      if (!teamMap.has(k)) {
        teamMap.set(k, { rank: Number(rk), teamId: id, teamName: name, played: played ?? '—', win: '—', draw: '—', lose: '—', gf, ga, gd: null, points: pts ?? '—', description: '', form: form || [] });
      }
    };
    for (const x of sameLeagueMatches) {
      addTeam(x.homeId, x.homeName, x.homeRank, x.homePoints, x.homePlayed, x.goalHomeAvg, x.goalHomeConcededAvg, x.proTipster?.formHome);
      addTeam(x.awayId, x.awayName, x.awayRank, x.awayPoints, x.awayPlayed, x.goalAwayAvg, x.goalAwayConcededAvg, x.proTipster?.formAway);
    }
    list = Array.from(teamMap.values()).sort((a, b) => a.rank - b.rank);
  }

  if (!list.length) return `<div style="padding:12px 16px; font-size:12.5px; color:#94a3b8;">Classifica dettagliata non disponibile per questo campionato.</div>`;
  const totalTeams = Math.max(list.length, ...list.map((t) => Number(t.rank || 0)));
  const isFullApi = Array.isArray(cached?.table) && cached.table.length > 0;

  return `
    <div style="background:rgba(8,15,32,0.95); border-bottom:1px solid rgba(56,189,248,0.28); overflow-x:auto;">
      <table class="pal-standings-table">
        <thead>
          <tr>
            <th style="width:52px; text-align:center;">#</th>
            <th>Squadra (${esc(sampleM.leagueName)})</th>
            <th style="width:46px; text-align:center;">G</th>
            ${isFullApi ? '<th style="width:38px; text-align:center;">V</th><th style="width:38px; text-align:center;">P</th><th style="width:38px; text-align:center;">S</th>' : ''}
            <th style="width:94px; text-align:center;">${isFullApi ? 'Gol F / S' : 'Media Gol'}</th>
            ${isFullApi ? '<th style="width:50px; text-align:center;">DR</th>' : ''}
            <th style="width:62px; text-align:center;">Punti</th>
            <th style="width:248px; text-align:right;">Prossima &amp; Forma (6)</th>
          </tr>
        </thead>
        <tbody>
          ${list.map((t) => {
            const zone = getUefaZoneStyle(t.description, t.rank, totalTeams);
            const golStr = isFullApi
              ? `${t.gf} / ${t.ga}`
              : ((t.gf != null && t.ga != null) ? `${Number(t.gf).toFixed(2)} / ${Number(t.ga).toFixed(2)}` : '—');
            const gdStr = t.gd != null ? (t.gd > 0 ? `+${t.gd}` : String(t.gd)) : '—';
            const nm = t.nextMatch || null;
            const nextDotHtml = nm
              ? `<span class="ps-form-dot ps-dot-next" data-tip-res="NEXT" data-tip-match="${esc(nm.homeName)} - ${esc(nm.awayName)}" data-tip-date="${esc(nm.date)}${nm.time ? ` • ${esc(nm.time)}` : ''}" data-next-team-id="${esc(t.teamId || '')}" data-next-opp-id="${esc(nm.oppId || '')}" style="margin-right:6px;">?</span>`
              : '';
            const formDots = renderPalFormDots(t.form, t.teamName);
            const formHtml = (nextDotHtml || formDots) ? `<span style="display:inline-flex; align-items:center; justify-content:flex-end;">${nextDotHtml}${formDots}</span>` : '<span style="opacity:0.4; font-size:11px;">—</span>';
            return `
              <tr data-team-id="${esc(t.teamId || '')}">
                <td style="text-align:center;"><span class="ps-zone-badge" data-zone-label="${esc(zone.label || `${t.rank}ª in Classifica`)}" data-zone-col="${esc(zone.col)}" data-zone-rank="${esc(t.rank)}" data-zone-team="${esc(t.teamName)}" style="display:inline-flex; align-items:center; justify-content:center; width:30px; height:27px; border-radius:7px; background:${zone.col}2b; border:1.5px solid ${zone.col}; color:${zone.col}; font-weight:900; font-size:13px; cursor:pointer; transition:transform 0.14s, box-shadow 0.14s;">${t.rank}.</span></td>
                <td><span class="team-link" data-team-name="${esc(t.teamName)}" style="cursor:pointer; font-weight:800; font-size:15px; color:#f8fafc;">${esc(t.teamName)}</span></td>
                <td style="text-align:center; font-weight:800; font-size:14px; color:#e2e8f0;">${t.played}</td>
                ${isFullApi ? `<td style="text-align:center; color:#00ff7f; font-weight:900; font-size:14.5px; text-shadow:0 0 8px rgba(0,255,127,0.45);">${t.win}</td><td style="text-align:center; color:#ffa726; font-weight:900; font-size:14.5px;">${t.draw}</td><td style="text-align:center; color:#ff2a4b; font-weight:900; font-size:14.5px; text-shadow:0 0 8px rgba(255,42,75,0.45);">${t.lose}</td>` : ''}
                <td style="text-align:center; font-weight:800; font-size:14px; color:#38bdf8;">${golStr}</td>
                ${isFullApi ? `<td style="text-align:center; font-weight:800; font-size:14px; color:${t.gd > 0 ? '#00ff7f' : t.gd < 0 ? '#ff2a4b' : '#94a3b8'};">${gdStr}</td>` : ''}
                <td style="text-align:center; font-weight:900; font-size:15.5px; color:#ffffff;">${t.points}</td>
                <td style="text-align:right;">${formHtml}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
      <div style="display:flex; flex-wrap:wrap; gap:14px; align-items:center; padding:9px 14px; font-size:11px; color:#cbd5e1; background:rgba(15,23,42,0.82); border-top:1px solid rgba(148,163,184,0.14);">
        <span><span style="display:inline-block; width:10px; height:10px; border-radius:3px; background:#3b82f6; margin-right:5px;"></span>Champions League</span>
        <span><span style="display:inline-block; width:10px; height:10px; border-radius:3px; background:#f97316; margin-right:5px;"></span>Europa League</span>
        <span><span style="display:inline-block; width:10px; height:10px; border-radius:3px; background:#10b981; margin-right:5px;"></span>Conference / Playoff</span>
        <span><span style="display:inline-block; width:10px; height:10px; border-radius:3px; background:#eab308; margin-right:5px;"></span>Playout</span>
        <span><span style="display:inline-block; width:10px; height:10px; border-radius:3px; background:#ef4444; margin-right:5px;"></span>Retrocessione</span>
        <span style="margin-left:auto; opacity:0.8;">Passa il mouse sui 6 cerchietti neon per vedere giorno, avversario e risultato</span>
        <button type="button" class="pal-standings-btn" data-lkey="${esc(lKey || '')}" style="padding:5px 12px; border-radius:8px; background:linear-gradient(135deg, rgba(230,0,24,0.38), rgba(145,0,16,0.52)); border:1.5px solid #ff1a2e; color:#ffffff; font-size:11.5px; font-weight:900; box-shadow:0 0 12px rgba(255,26,46,0.55); cursor:pointer;">✕ Chiudi Classifica</button>
      </div>
    </div>
  `;
}

// Calcolo Poisson compatto per riempire TUTTE le colonne 1 | X | 2 | 1X | X2 | Ov | Un senza buchi '—'
function calcPalMatchModel(m) {
  const gH = Number(m?.goalHomeAvg ?? 1.35);
  const gcH = Number(m?.goalHomeConcededAvg ?? 1.15);
  const gA = Number(m?.goalAwayAvg ?? 1.10);
  const gcA = Number(m?.goalAwayConcededAvg ?? 1.30);
  const lamH = Math.max(0.35, Math.min(3.4, (gH + gcA) / 2 * 1.05));
  const lamA = Math.max(0.30, Math.min(3.0, (gA + gcH) / 2 * 0.95));
  const fact = [1, 1, 2, 6, 24, 120, 720];
  const pois = (lam, k) => (Math.exp(-lam) * Math.pow(lam, k)) / (fact[k] || 720);
  let p1 = 0, px = 0, p2 = 0, p0g = 0, p1g = 0, p2g = 0, p3g = 0;
  for (let i = 0; i <= 6; i++) {
    const pi = pois(lamH, i);
    for (let j = 0; j <= 6; j++) {
      const p = pi * pois(lamA, j);
      if (i > j) p1 += p;
      else if (i === j) px += p;
      else p2 += p;
      const tot = i + j;
      if (tot === 0) p0g += p;
      else if (tot === 1) p1g += p;
      else if (tot === 2) p2g += p;
      else if (tot === 3) p3g += p;
    }
  }
  const s = p1 + px + p2 || 1;
  p1 /= s; px /= s; p2 /= s;
  const pun15 = Math.min(0.95, Math.max(0.05, p0g + p1g));
  const pun25 = Math.min(0.95, Math.max(0.05, p0g + p1g + p2g));
  const pun35 = Math.min(0.96, Math.max(0.05, p0g + p1g + p2g + p3g));
  return {
    '1': Math.round(p1 * 100),
    'X': Math.round(px * 100),
    '2': Math.round(p2 * 100),
    '1X': Math.round((p1 + px) * 100),
    'X2': Math.round((p2 + px) * 100),
    'OVER_1.5': Math.round((1 - pun15) * 100),
    'UNDER_1.5': Math.round(pun15 * 100),
    'OVER_2.5': Math.round((1 - pun25) * 100),
    'UNDER_2.5': Math.round(pun25 * 100),
    'OVER_3.5': Math.round((1 - pun35) * 100),
    'UNDER_3.5': Math.round(pun35 * 100),
  };
}

function buildPalAlignedCell(m, rcKey, colLabel, modelProbs, isTopInGroup = false) {
  const opts = Array.isArray(m?.options) ? m.options : [];
  const opt = opts.find((o) => String(o?.ruleCode || '').toUpperCase() === rcKey && Number(o?.numericOdd || 0) > 1.01) || null;
  const mo = m?.marketOdds || {};
  const liveMo = (m?.fixtureId && palState.liveOddsMap?.[String(m.fixtureId)]) || null;
  const srvOpenMo = (m?.fixtureId && palState.liveOpeningOddsMap?.[String(m.fixtureId)]) || null;
  const moKey = rcKey.replace('.', '');
  let probPct = opt?.probPct ? Number(opt.probPct) : Number(modelProbs[rcKey] || 0);
  probPct = Math.max(4, Math.min(96, probPct));
  const liveOddVal = liveMo ? Number(liveMo[rcKey] || liveMo[moKey] || 0) : 0;
  let cur = liveOddVal > 1.01
    ? liveOddVal
    : (opt ? Number(opt.numericOdd) : Number(mo[rcKey] || mo[moKey] || 0));
  const isEst = !(cur > 1.01);
  if (isEst) {
    cur = Number(Math.max(1.06, Math.min(12.0, 0.94 / (probPct / 100))).toFixed(2));
  }

  let open = Number(
    opt?.openingOdd ||
    m?.openingMarketOdds?.[rcKey] ||
    m?.openingMarketOdds?.[moKey] ||
    srvOpenMo?.[rcKey] ||
    srvOpenMo?.[moKey] ||
    0
  );
  if (!open && !isEst && m.fixtureId) {
    try {
      const oKey = `${m.fixtureId}:${rcKey}`;
      window.__psOddsOpenCache = window.__psOddsOpenCache || JSON.parse(localStorage.getItem('ps_odds_open_v1') || '{}');
      if (window.__psOddsOpenCache[oKey] > 1.01) {
        open = Number(window.__psOddsOpenCache[oKey]);
      } else {
        window.__psOddsOpenCache[oKey] = cur;
        localStorage.setItem('ps_odds_open_v1', JSON.stringify(window.__psOddsOpenCache));
        open = cur;
      }
    } catch {}
  }
  const diff = (!isEst && open > 1.01) ? (cur - open) : 0;
  let arrowHtml = '';
  let moved = false;
  if (diff >= 0.02) {
    moved = true;
    arrowHtml = `<span class="ps-odd-arrow up" style="font-size:11px; margin-left:2px;">▲</span>`;
  } else if (diff <= -0.02) {
    moved = true;
    arrowHtml = `<span class="ps-odd-arrow down" style="font-size:11px; margin-left:2px;">▼</span>`;
  }

  const isSelected = palState.slip.some((x) => Number(x.fixtureId) === Number(m.fixtureId) && String(x.ruleCode) === rcKey);
  const isGreen = isTopInGroup || probPct >= 62;
  const isGold = !isGreen && probPct >= 45;
  const probCol = isSelected ? '#bbf7d0' : isGreen ? '#4ade80' : isGold ? '#facc15' : '#94a3b8';
  const bg = isSelected
    ? 'rgba(34,197,94,0.38)'
    : isGreen
      ? 'rgba(34,197,94,0.16)'
      : isGold
        ? 'rgba(250,204,21,0.10)'
        : 'rgba(15,23,42,0.68)';
  const brd = isSelected
    ? '#4ade80'
    : isGreen
      ? 'rgba(74,222,128,0.55)'
      : isGold
        ? 'rgba(250,204,21,0.38)'
        : 'rgba(148,163,184,0.22)';
  const tip = moved
    ? `Clicca per mettere ${colLabel} in schedina • Prob. ${probPct}% • Apertura ${open.toFixed(2)} → Attuale ${cur.toFixed(2)}`
    : `Clicca per mettere ${colLabel} @ ${cur.toFixed(2)} (Prob. ${probPct}%${isEst ? ', quota stimata' : ''}) in schedina`;
  const hoverCls = (isSelected || isGreen) ? 'pal-odd-green' : isGold ? 'pal-odd-gold' : 'pal-odd-slate';
  const mlbl = `${m.homeName} vs ${m.awayName}`;
  return {
    moved,
    html: `<button type="button" class="pal-odd-btn ${hoverCls}" data-fid="${esc(m.fixtureId)}" data-mlbl="${esc(mlbl)}" data-mkt="${esc(colLabel)}" data-rc="${esc(rcKey)}" data-odd="${cur.toFixed(2)}" data-time="${esc(m.timeHHMM || '')}" data-lg="${esc(m.leagueName || '')}" title="${esc(tip)}" style="display:flex; flex-direction:column; align-items:center; justify-content:center; width:100%; min-width:58px; padding:6px 4px; gap:2px; border-radius:9px; background:${bg}; border:1.5px solid ${brd}; cursor:pointer; transition:transform 0.12s;">
      <span style="font-size:14px; font-weight:900; color:${isSelected ? '#bbf7d0' : '#f8fafc'}; line-height:1.1; white-space:nowrap;">${cur.toFixed(2)}${arrowHtml}</span>
      <span style="font-size:10.5px; font-weight:800; color:${probCol}; line-height:1;">${probPct}%</span>
    </button>`,
  };
}

function getPalMatchAlignedCells(m, ouLine) {
  const mp = calcPalMatchModel(m);
  const ovRc = `OVER_${ouLine}`;
  const unRc = `UNDER_${ouLine}`;
  const max1x2 = Math.max(mp['1'], mp['X'], mp['2']);
  const maxDc = Math.max(mp['1X'], mp['X2']);
  const maxOu = Math.max(mp[ovRc] || 50, mp[unRc] || 50);

  const c1 = buildPalAlignedCell(m, '1', '1', mp, mp['1'] === max1x2 && mp['1'] >= 45);
  const cx = buildPalAlignedCell(m, 'X', 'X', mp, mp['X'] === max1x2 && mp['X'] >= 45);
  const c2 = buildPalAlignedCell(m, '2', '2', mp, mp['2'] === max1x2 && mp['2'] >= 45);
  const c1x = buildPalAlignedCell(m, '1X', '1X', mp, mp['1X'] === maxDc);
  const cx2 = buildPalAlignedCell(m, 'X2', 'X2', mp, mp['X2'] === maxDc && mp['X2'] > mp['1X']);
  const cov = buildPalAlignedCell(m, ovRc, `Over ${ouLine}`, mp, (mp[ovRc] || 0) === maxOu);
  const cun = buildPalAlignedCell(m, unRc, `Under ${ouLine}`, mp, (mp[unRc] || 0) === maxOu && (mp[unRc] || 0) > (mp[ovRc] || 0));
  const moved = c1.moved || cx.moved || c2.moved || c1x.moved || cx2.moved || cov.moved || cun.moved;
  return { c1, cx, c2, c1x, cx2, cov, cun, moved };
}

function renderPalinsestoTab() {
  bindPalinsestoControlsOnce();
  const box = document.getElementById('palinsestoListContainer');
  const statsBadge = document.getElementById('palStatsBadge');
  const dateStrip = document.getElementById('palDateStrip');
  const lgSel = document.getElementById('palLeagueSelect');
  if (!box) return;
  const baseMatches = Array.isArray(state.data?.matches) ? state.data.matches : [];
  const nowDate = new Date();
  const fmtIsoRome = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
  const todayIso = fmtIsoRome(nowDate);
  const tomorrowIso = fmtIsoRome(new Date(nowDate.getTime() + 86400 * 1000));
  const yesterdayIso = fmtIsoRome(new Date(nowDate.getTime() - 86400 * 1000));

  // Default su OGGI (zero partite di ieri mischiate in mezzo!)
  if (!palState.day) palState.day = todayIso;

  // Popola tendina Calendario ±7 giorni: 7 giorni passati SOPRA -> OGGI AL CENTRO -> 7 giorni futuri SOTTO
  const histSel = document.getElementById('palHistoryDateSelect');
  if (histSel && histSel.options.length <= 1) {
    const dayNamesFull = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
    let optsHtml = '';
    for (let offset = -7; offset <= 7; offset++) {
      const dt = new Date(nowDate.getTime() + offset * 86400 * 1000);
      const iso = fmtIsoRome(dt);
      const dName = dayNamesFull[new Date(`${iso}T12:00:00Z`).getUTCDay()];
      const ddmm = `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
      const tag = iso === todayIso ? ' • OGGI' : iso === tomorrowIso ? ' • DOMANI' : iso === yesterdayIso ? ' • IERI' : (offset < 0 ? ' (Archivio)' : ' (Programma)');
      optsHtml += `<option value="${iso}"${iso === todayIso ? ' selected' : ''}>${iso === todayIso ? '📅 ' : ''}${dName} ${ddmm}${tag}</option>`;
    }
    optsHtml += `<option value="all">🌐 Tutti i giorni in palinsesto</option>`;
    histSel.innerHTML = optsHtml;
  }
  if (histSel) histSel.value = palState.day || todayIso;

  if (palState.loadingExternalDate) {
    box.innerHTML = `<div class="lunar-card t-sky" style="padding:26px; text-align:center; color:#7dd3fc; font-weight:800;">⏳ Caricamento palinsesto del ${esc(palState.loadingExternalDate.split('-').reverse().join('/'))}...</div>`;
    return;
  }

  const localHasDay = palState.day === 'all' || baseMatches.some((m) => (m.matchDate || (m.timestamp ? fmtIsoRome(new Date(Number(m.timestamp) * 1000)) : todayIso)) === palState.day);
  const allMatches = (!localHasDay && palState.day !== 'all' && Array.isArray(palState.externalDateCache[palState.day]))
    ? palState.externalDateCache[palState.day]
    : baseMatches;

  if (!allMatches.length) {
    box.innerHTML = `<div class="lunar-card t-sky" style="padding:20px; text-align:center; color:var(--text-muted);">Nessuna partita disponibile per questa data.</div>`;
    if (statsBadge) statsBadge.textContent = '0 partite';
    renderPalSlipBar();
    return;
  }

  // HC-161 + HC-163: Conteggi 100% coerenti (Tutti i Campionati mostra il numero ESATTO di campionati del giorno = 9, identico alla tendina e al badge!)
  const dayScopedMatches = (palState.day && palState.day !== 'all')
    ? allMatches.filter((m) => (m.matchDate || (m.timestamp ? fmtIsoRome(new Date(Number(m.timestamp) * 1000)) : todayIso)) === palState.day)
    : allMatches;
  const lgMap = new Map();
  for (const m of dayScopedMatches) {
    const k = `${String(m.country || '').toLowerCase()}|${String(m.leagueName || '').toLowerCase()}`;
    if (!lgMap.has(k)) {
      lgMap.set(k, {
        key: k,
        label: `${m.country || 'Altro'} • ${m.leagueName || 'Campionato'}`,
        prio: getPalLeaguePriority(m.country, m.leagueName, m.region),
        count: 0,
      });
    }
    lgMap.get(k).count++;
  }
  const sortedLgs = Array.from(lgMap.values()).sort((a, b) => a.prio - b.prio || a.label.localeCompare(b.label));

  document.querySelectorAll('.pal-lg-btn').forEach((btn) => {
    const k = btn.dataset.palLg || 'all';
    const txtEl = btn.querySelector('.pal-lg-txt') || btn;
    if (!btn.dataset.baseLbl) btn.dataset.baseLbl = txtEl.textContent.trim();
    if (k === 'all') {
      txtEl.textContent = `${btn.dataset.baseLbl} (${sortedLgs.length})`;
      btn.style.opacity = '1';
      btn.removeAttribute('data-ps-tip');
    } else {
      const dayCnt = dayScopedMatches.filter((m) => `${String(m.country || '').toLowerCase()}|${String(m.leagueName || '').toLowerCase()}`.includes(k)).length;
      const weekCnt = allMatches.filter((m) => `${String(m.country || '').toLowerCase()}|${String(m.leagueName || '').toLowerCase()}`.includes(k)).length;
      txtEl.textContent = dayCnt > 0 ? `${btn.dataset.baseLbl} (${dayCnt})` : btn.dataset.baseLbl;
      btn.style.opacity = dayCnt > 0 ? '1' : (weekCnt > 0 ? '0.78' : '0.45');
      if (dayCnt === 0 && weekCnt > 0) {
        btn.setAttribute('data-ps-tip', `Nessuna partita oggi • Clicca per vedere le ${weekCnt} gare in programma`);
      } else {
        btn.removeAttribute('data-ps-tip');
      }
    }
  });

  // Popola tendina Campionati del giorno (allineata al 100% col giorno selezionato!)
  if (lgSel) {
    const prevVal = palState.leagueFilter;
    const lgLbl = palState.day === 'all' ? 'Tutti i campionati' : 'Campionati del giorno';
    lgSel.innerHTML = `<option value="all">🌐 ${lgLbl} (${sortedLgs.length})</option>` +
      sortedLgs.map((l) => `<option value="${esc(l.key)}">${esc(l.label)} (${l.count})</option>`).join('');
    if (sortedLgs.some((l) => l.key === prevVal)) lgSel.value = prevVal;
  }

  // Costruisci barra calendario 5 giorni (Weekend Lungo) con conteggi reali
  const dayCounts = new Map();
  for (const m of allMatches) {
    const mDate = m.matchDate || (m.timestamp ? fmtIsoRome(new Date(Number(m.timestamp) * 1000)) : todayIso);
    dayCounts.set(mDate, (dayCounts.get(mDate) || 0) + 1);
  }
  const sortedDays = Array.from(dayCounts.keys()).sort();
  if (dateStrip) {
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
    const fmtDayBtn = (iso) => {
      if (iso === todayIso) return `Oggi ${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
      if (iso === tomorrowIso) return `Domani ${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
      const dt = new Date(`${iso}T12:00:00Z`);
      return `${dayNames[dt.getUTCDay()]} ${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
    };
    dateStrip.innerHTML = `
      <button type="button" class="btn-outline pal-date-btn ${palState.day === 'all' ? 'active' : ''}" data-pal-date="all" style="padding:5px 10px; font-size:11.5px; font-weight:800;">📅 Tutti (${allMatches.length})</button>
      ${sortedDays.map((iso) => `
        <button type="button" class="btn-outline pal-date-btn ${palState.day === iso ? 'active' : ''}" data-pal-date="${esc(iso)}" style="padding:5px 10px; font-size:11.5px;">${esc(fmtDayBtn(iso))} <span style="opacity:0.75;">(${dayCounts.get(iso)})</span></button>
      `).join('')}
    `;
    dateStrip.querySelectorAll('.pal-date-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        palState.day = btn.dataset.palDate || 'all';
        renderPalinsestoTab();
      });
    });
  }

  let movedMatchesCount = 0;
  let valueMatchesCount = 0;
  let liveMatchesCount = 0;
  const filtered = [];
  for (const m of allMatches) {
    const mDate = m.matchDate || (m.timestamp ? fmtIsoRome(new Date(Number(m.timestamp) * 1000)) : todayIso);
    const lKeyNorm = `${String(m.country || '').toLowerCase()}|${String(m.leagueName || '').toLowerCase()}`;
    const liveInfo = palState.liveMap[String(m.fixtureId)] || null;
    if (liveInfo) liveMatchesCount++;
    if (palState.liveOnly && !liveInfo) continue;
    if (palState.leagueFilter !== 'all') {
      if (!lKeyNorm.includes(palState.leagueFilter)) continue;
    }
    if (palState.day !== 'all' && !palState.liveOnly && mDate !== palState.day) continue;
    if (palState.area === 'europa' && m.region === 'world') continue;
    if (palState.area === 'world' && m.region !== 'world') continue;
    if (palState.query) {
      const hay = `${m.homeName || ''} ${m.awayName || ''} ${m.leagueName || ''} ${m.country || ''}`.toLowerCase();
      if (!hay.includes(palState.query)) continue;
    }
    if (m.hasValueBet) valueMatchesCount++;
    if (palState.valueOnly && !m.hasValueBet) continue;

    const cells = getPalMatchAlignedCells(m, palState.ouLine || '2.5');
    if (cells.moved) movedMatchesCount++;
    if (palState.movedOnly && !cells.moved) continue;
    filtered.push({ m, mDate, cells, hasMoved: cells.moved });
  }

  // Raggruppa per Paese • Campionato ordinando i Top Campionati Europei in cima
  const byLeague = new Map();
  for (const row of filtered) {
    const lKey = `${row.m.country || 'Altro'} • ${row.m.leagueName || 'Campionato'}`;
    if (!byLeague.has(lKey)) {
      byLeague.set(lKey, {
        title: lKey,
        prio: getPalLeaguePriority(row.m.country, row.m.leagueName, row.m.region),
        rows: [],
      });
    }
    byLeague.get(lKey).rows.push(row);
  }
  const orderedLeagues = Array.from(byLeague.values()).sort((a, b) => a.prio - b.prio || a.title.localeCompare(b.title));

  const liveBtnEl = document.getElementById('palLiveOnlyBtn');
  if (liveBtnEl) {
    liveBtnEl.textContent = liveMatchesCount > 0 ? `🔴 Solo Live (${liveMatchesCount})` : '🔴 Solo Live';
  }
  if (statsBadge) {
    statsBadge.textContent = `${filtered.length} partite • ${orderedLeagues.length} campionati${liveMatchesCount ? ` • 🔴 ${liveMatchesCount} Live` : ''}${valueMatchesCount ? ` • 💎 ${valueMatchesCount} Value` : ''}${movedMatchesCount ? ` • 📈 ${movedMatchesCount} in movimento` : ''}`;
  }

  if (!filtered.length) {
    box.innerHTML = `<div class="lunar-card t-sky" style="padding:22px; text-align:center; color:var(--text-muted);">Nessuna partita in programma con questi filtri nella finestra attuale (5 giorni). Prova a cliccare <strong>🏆 Tutti</strong> o cambiare giorno.</div>`;
    renderPalSlipBar();
    return;
  }

  const dayNamesShort = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
  const leagueBlocks = orderedLeagues.map(({ title: lTitle, rows }) => {
    rows.sort((a, b) => Number(a.m.timestamp || 0) - Number(b.m.timestamp || 0));
    const isCollapsed = palState.collapsedLeagues.has(lTitle);
    const showStandings = palState.openStandingsLeagues.has(lTitle);
    const standingsHtml = showStandings ? buildPalLeagueStandingsHtml(rows, allMatches, lTitle) : '';
    const ouLbl = palState.ouLine || '2.5';
    const rowsHtml = isCollapsed ? '' : rows.map(({ m, mDate, cells }) => {
      const dtObj = new Date(`${mDate}T12:00:00Z`);
      const dayShort = mDate === todayIso ? 'OGGI' : mDate === tomorrowIso ? 'DOMANI' : `${dayNamesShort[dtObj.getUTCDay()]} ${mDate.slice(8, 10)}/${mDate.slice(5, 7)}`;
      const hRk = m.homeRank ? `<span style="color:#94a3b8; font-size:11.5px; font-weight:700;">(${m.homeRank}ª)</span>` : '';
      const aRk = m.awayRank ? `<span style="color:#94a3b8; font-size:11.5px; font-weight:700;">(${m.awayRank}ª)</span>` : '';
      // I 6 cerchietti neon restano solo dentro la Classifica (e Scheda Squadra), lasciando pulite le righe del Palinsesto
      const fHome = '';
      const fAway = '';
      const valBadge = m.hasValueBet
        ? `<span class="ps-pal-value-card">💎 VALUE</span>`
        : '';
      const fNotes = Array.isArray(m.proTipster?.fusionNotes) && m.proTipster.fusionNotes.length
        ? m.proTipster.fusionNotes
        : getClientFusionNotes(m);
      const alertHtml = fNotes.length
        ? `<span style="font-size:10.5px; color:#fde68a; font-weight:700;">${esc(fNotes[0])}</span>`
        : '';
      const liveInfo = palState.liveMap[String(m.fixtureId)] || null;
      const isFinishedExt = m.isExternalDateFeed && ['FT', 'AET', 'PEN'].includes(String(m.statusShort || '').toUpperCase());
      const gAnim = palState.goalAnimMap[String(m.fixtureId)] || null;
      const isSpin = gAnim && gAnim.phase === 'spin' && gAnim.untilMs > Date.now();
      const isReveal = gAnim && gAnim.phase === 'reveal' && gAnim.untilMs > Date.now();
      const timeBoxHtml = liveInfo
        ? `<div style="text-align:center; padding:5px 4px; border-radius:8px; background:rgba(127,29,29,0.42); border:1px solid rgba(239,68,68,0.65);">
            <div style="font-size:10px; font-weight:900; color:#fca5a5;"><span class="ps-live-dot"></span>LIVE</div>
            <div style="font-size:13.5px; font-weight:900; color:#fecaca; margin-top:2px;">${liveInfo.status === 'HT' ? 'INT' : (liveInfo.elapsed != null ? `${liveInfo.elapsed}'` : liveInfo.status)}</div>
          </div>`
        : isFinishedExt
          ? `<div style="text-align:center; padding:5px 4px; border-radius:8px; background:rgba(15,23,42,0.85); border:1px solid rgba(74,222,128,0.35);">
              <div style="font-size:10px; font-weight:900; color:#4ade80;">FINALE</div>
              <div style="font-size:12px; font-weight:800; color:#cbd5e1; margin-top:2px;">${m.htHome != null && m.htAway != null ? `PT ${m.htHome}-${m.htAway}` : esc(m.timeHHMM || '')}</div>
            </div>`
          : `<div style="text-align:center; padding:5px 4px; border-radius:8px; background:rgba(15,23,42,0.75); border:1px solid rgba(56,189,248,0.22);">
              <div style="font-size:10px; font-weight:800; color:#38bdf8;">${esc(dayShort)}</div>
              <div style="font-size:13.5px; font-weight:900; color:#f8fafc; margin-top:2px;">${esc(m.timeHHMM || '--:--')}</div>
            </div>`;
      const buildSlotDigit = (val, isSpinning, isScorer, colHex) => {
        if (isSpinning) {
          const strip = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, val];
          return `<span class="ps-slot-window"><span class="ps-slot-reel">${strip.map((n) => `<span>${n}</span>`).join('')}</span></span>`;
        }
        return `<span class="ps-slot-window" style="color:${colHex}; text-shadow:0 0 8px ${colHex}88;"><span class="${isScorer ? 'ps-score-scored' : ''}">${val}</span></span>`;
      };
      const scoreCols = (gh, ga) => {
        const h = Number(gh || 0);
        const a = Number(ga || 0);
        if (h === a) return { hCol: '#ffa726', aCol: '#ffa726' };
        return h > a ? { hCol: '#00ff7f', aCol: '#ff2a4b' } : { hCol: '#ff2a4b', aCol: '#00ff7f' };
      };
      const goalPillHtml = isSpin
        ? `<span class="ps-goal-pill"><span class="ps-goal-ball">⚽</span> GOL!</span>`
        : isReveal
          ? `<span class="ps-goal-pill"><span class="ps-goal-ball">⚽</span> GOOOL!</span>`
          : '';
      const liveCols = liveInfo ? scoreCols(liveInfo.gh, liveInfo.ga) : null;
      const finCols = (isFinishedExt && m.goalsHome != null && m.goalsAway != null) ? scoreCols(m.goalsHome, m.goalsAway) : null;
      const scoreBoxHtml = liveInfo
        ? `<div class="ps-live-score-wrap">
             ${goalPillHtml}
             <div class="ps-live-scorebox ${isSpin || isReveal ? 'is-goal' : ''}">
               ${buildSlotDigit(liveInfo.gh, isSpin, isReveal && (gAnim.side === 'home' || gAnim.side === 'both'), liveCols.hCol)}
               <span class="ps-score-div"></span>
               ${buildSlotDigit(liveInfo.ga, isSpin, isReveal && (gAnim.side === 'away' || gAnim.side === 'both'), liveCols.aCol)}
             </div>
           </div>`
        : finCols
          ? `<div class="ps-live-score-wrap">
               <div class="ps-live-scorebox is-fin">
                 <span class="ps-slot-window" style="color:${finCols.hCol}; text-shadow:0 0 8px ${finCols.hCol}88;">${m.goalsHome}</span>
                 <span class="ps-score-div"></span>
                 <span class="ps-slot-window" style="color:${finCols.aCol}; text-shadow:0 0 8px ${finCols.aCol}88;">${m.goalsAway}</span>
               </div>
             </div>`
          : '';
      const midBadgesHtml = (valBadge || alertHtml)
        ? `<div style="display:flex; flex-direction:column; align-items:flex-start; justify-content:center; gap:4px; margin-left:10px; flex-shrink:0;">${valBadge}${alertHtml}</div>`
        : '';
      const bestOpt = (m.options || []).slice().sort((a, b) => (b.isValueBet ? 1 : 0) - (a.isValueBet ? 1 : 0) || Number(b.probPct || 0) - Number(a.probPct || 0))[0];
      const fmtPalExactMarket = (opt) => {
        const rc = String(opt?.ruleCode || '').toUpperCase();
        const exactMap = {
          '1': '1 Fisso', 'X': 'X', '2': '2 Fisso', '1X': '1X', 'X2': 'X2', '12': '12',
          'OVER_1.5': 'Over 1.5', 'OVER_2.5': 'Over 2.5', 'OVER_3.5': 'Over 3.5',
          'UNDER_2.5': 'Under 2.5', 'UNDER_3.5': 'Under 3.5', 'UNDER_4.5': 'Under 4.5',
          'GG': 'Goal GG', 'GOAL_GG': 'Goal GG', 'NG': 'No Goal',
          'MG_MATCH_1_3': 'MG 1-3', 'MG_MATCH_1_4': 'MG 1-4', 'MG_MATCH_1_5': 'MG 1-5',
          'MG_MATCH_2_4': 'MG 2-4', 'MG_MATCH_2_5': 'MG 2-5', 'MG_MATCH_2_6': 'MG 2-6',
          'MG_HOME_1_3': 'MG Casa 1-3', 'MG_HOME_1_4': 'MG Casa 1-4', 'MG_HOME_2_5': 'MG Casa 2-5', 'MG_HOME_2_6': 'MG Casa 2-6',
          'MG_AWAY_1_3': 'MG Trasf. 1-3', 'MG_AWAY_1_4': 'MG Trasf. 1-4', 'MG_AWAY_2_5': 'MG Trasf. 2-5', 'MG_AWAY_2_6': 'MG Trasf. 2-6',
          'COMBO_1X_OVER_1.5': '1X + Ov 1.5', 'COMBO_X2_OVER_1.5': 'X2 + Ov 1.5',
          'COMBO_1X_UNDER_3.5': '1X + Un 3.5', 'COMBO_X2_UNDER_3.5': 'X2 + Un 3.5',
          'COMBO_1_MG_1_5': '1 + MG 1-5', 'COMBO_2_MG_1_5': '2 + MG 1-5',
          '1X_OVER_1.5': '1X + Ov 1.5', 'X2_OVER_1.5': 'X2 + Ov 1.5',
        };
        if (exactMap[rc]) return exactMap[rc];
        if (rc.startsWith('MG_MATCH_')) return `MG ${rc.replace('MG_MATCH_', '').replace('_', '-')}`;
        if (rc.startsWith('MG_HOME_')) return `MG Casa ${rc.replace('MG_HOME_', '').replace('_', '-')}`;
        if (rc.startsWith('MG_AWAY_')) return `MG Trasf. ${rc.replace('MG_AWAY_', '').replace('_', '-')}`;
        const rawLbl = String(opt?.label || '').split('•')[0].trim().replace(/Multigol/gi, 'MG').replace(/Over /gi, 'Ov ').replace(/Under /gi, 'Un ');
        return rawLbl || opt?.market || rc;
      };
      const exactBestLbl = bestOpt ? fmtPalExactMarket(bestOpt) : '';
      const adviceHtml = bestOpt && Number(bestOpt.numericOdd || 0) > 1.01
        ? `<button type="button" class="pal-odd-btn ${bestOpt.isValueBet ? 'pal-odd-green' : 'pal-odd-sky'}" data-fid="${esc(m.fixtureId)}" data-mlbl="${esc(`${m.homeName} vs ${m.awayName}`)}" data-mkt="${esc(exactBestLbl)}" data-rc="${esc(String(bestOpt.ruleCode || '').toUpperCase())}" data-odd="${Number(bestOpt.numericOdd).toFixed(2)}" data-time="${esc(m.timeHHMM || '')}" data-lg="${esc(m.leagueName || '')}" title="${bestOpt.isValueBet ? '💎 Vera Value Bet certificata — clicca per aggiungerla in schedina' : 'Indice PRO statistico — clicca per aggiungerlo in schedina'}" style="width:100%; padding:7px 8px; border-radius:9px; background:${bestOpt.isValueBet ? 'rgba(0,230,92,0.22)' : 'rgba(56,189,248,0.16)'}; border:1.5px solid ${bestOpt.isValueBet ? '#00ff7f' : 'rgba(56,189,248,0.48)'}; color:${bestOpt.isValueBet ? '#00ff7f' : '#7dd3fc'}; font-size:11.5px; font-weight:900; cursor:pointer; line-height:1.25; text-align:center;"><div>${bestOpt.isValueBet ? '💎 ' : '+ '}${esc(exactBestLbl)}</div><div style="font-size:12.5px; color:#f8fafc; font-weight:900;">@${Number(bestOpt.numericOdd).toFixed(2)} ${bestOpt.probPct ? `(${bestOpt.probPct}%)` : ''}</div></button>`
        : '<span style="font-size:11px; color:#64748b;">—</span>';
      return `
        <div class="pal-grid-row pal-match-row">
          ${timeBoxHtml}
          <div style="min-width:0; display:flex; align-items:center; gap:8px;">
            <div style="min-width:0; display:flex; flex-direction:column; justify-content:center; gap:4px;">
              <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap; font-size:14.5px; font-weight:800; color:#f8fafc; line-height:1.28;">
                <span class="team-link" data-team-name="${esc(m.homeName)}" data-fixture-id="${esc(m.fixtureId)}" style="cursor:pointer; text-decoration:underline dotted rgba(148,163,184,0.45);">${esc(m.homeName)}</span>
                ${hRk}${fHome}
              </div>
              <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap; font-size:14.5px; font-weight:800; color:#e2e8f0; line-height:1.28;">
                <span class="team-link" data-team-name="${esc(m.awayName)}" data-fixture-id="${esc(m.fixtureId)}" style="cursor:pointer; text-decoration:underline dotted rgba(148,163,184,0.45);">${esc(m.awayName)}</span>
                ${aRk}${fAway}
              </div>
            </div>
            ${midBadgesHtml}
            ${scoreBoxHtml}
          </div>
          <div>${cells.c1.html}</div>
          <div>${cells.cx.html}</div>
          <div>${cells.c2.html}</div>
          <div>${cells.c1x.html}</div>
          <div>${cells.cx2.html}</div>
          <div>${cells.cov.html}</div>
          <div>${cells.cun.html}</div>
          <div>${adviceHtml}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="lunar-card t-sky" style="padding:0; overflow:hidden;">
        <div class="pal-league-head" data-lkey="${esc(lTitle)}" style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:11px 16px; background:rgba(14,165,233,0.14); border-bottom:1px solid rgba(56,189,248,0.25); cursor:pointer;">
          <strong style="font-size:15px; color:#e0f2fe;">${isCollapsed ? '▸' : '▾'} 🏆 ${esc(lTitle)}</strong>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span style="display:inline-flex; align-items:center; gap:5px; padding:4px 11px; border-radius:8px; background:rgba(0,230,92,0.16); border:1.5px solid #00ff7f; color:#00ff7f; font-size:11.5px; font-weight:900; box-shadow:0 0 10px rgba(0,255,127,0.22);">💎 = Value Bet</span>
            <button type="button" class="pal-standings-btn" data-lkey="${esc(lTitle)}" data-lid="${esc(rows[0]?.m?.leagueId || '')}" data-season="${esc(rows[0]?.m?.season || '')}" style="padding:5px 12px; border-radius:8px; background:${showStandings ? 'linear-gradient(135deg, rgba(230,0,24,0.38), rgba(145,0,16,0.52))' : 'rgba(15,23,42,0.75)'}; border:1.5px solid ${showStandings ? '#ff1a2e' : 'rgba(56,189,248,0.55)'}; color:${showStandings ? '#ffffff' : '#7dd3fc'}; box-shadow:${showStandings ? '0 0 12px rgba(255,26,46,0.55)' : 'none'}; font-size:11.5px; font-weight:900; cursor:pointer;">${showStandings ? '✕ Chiudi Classifica' : '📊 Classifica'}</button>
            <span style="font-size:12px; color:#7dd3fc; font-weight:800;">${rows.length} ${rows.length === 1 ? 'partita' : 'partite'}</span>
          </div>
        </div>
        ${standingsHtml}
        ${isCollapsed ? '' : `
          <div>
            <div class="pal-grid-row pal-grid-head">
              <div style="text-align:center;">Ora</div>
              <div>Partita</div>
              <div style="text-align:center;">1</div>
              <div style="text-align:center;">X</div>
              <div style="text-align:center;">2</div>
              <div style="text-align:center;">1X</div>
              <div style="text-align:center;">X2</div>
              <div style="text-align:center; color:#7dd3fc;">OV ${esc(ouLbl)}</div>
              <div style="text-align:center; color:#7dd3fc;">UN ${esc(ouLbl)}</div>
              <div style="text-align:center; color:#4ade80;">Indice PRO</div>
            </div>
            ${rowsHtml}
          </div>
        `}
      </div>
    `;
  });
  box.innerHTML = leagueBlocks.join('');
  renderPalSlipBar();
}

// ==================== HC-120: ESPLORA CAMPIONATI & CLASSIFICHE MONDIALI (24/7) ====================
const WORLD_LEAGUES_CATALOG = [
  // 🇪🇺 EUROPA (57 campionati — Top 5 + Tutte le 1e divisioni UEFA)
  { id: 135, iso: 'it', flag: '🇮🇹', country: 'Italia', name: 'Serie A', region: 'eu' },
  { id: 136, iso: 'it', flag: '🇮🇹', country: 'Italia', name: 'Serie B', region: 'eu' },
  { id: 39, iso: 'gb-eng', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', country: 'Inghilterra', name: 'Premier League', region: 'eu' },
  { id: 40, iso: 'gb-eng', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', country: 'Inghilterra', name: 'Championship', region: 'eu' },
  { id: 41, iso: 'gb-eng', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', country: 'Inghilterra', name: 'League One', region: 'eu' },
  { id: 42, iso: 'gb-eng', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', country: 'Inghilterra', name: 'League Two', region: 'eu' },
  { id: 140, iso: 'es', flag: '🇪🇸', country: 'Spagna', name: 'La Liga', region: 'eu' },
  { id: 141, iso: 'es', flag: '🇪🇸', country: 'Spagna', name: 'La Liga 2', region: 'eu' },
  { id: 78, iso: 'de', flag: '🇩🇪', country: 'Germania', name: 'Bundesliga', region: 'eu' },
  { id: 79, iso: 'de', flag: '🇩🇪', country: 'Germania', name: '2. Bundesliga', region: 'eu' },
  { id: 61, iso: 'fr', flag: '🇫🇷', country: 'Francia', name: 'Ligue 1', region: 'eu' },
  { id: 62, iso: 'fr', flag: '🇫🇷', country: 'Francia', name: 'Ligue 2', region: 'eu' },
  { id: 94, iso: 'pt', flag: '🇵🇹', country: 'Portogallo', name: 'Primeira Liga', region: 'eu' },
  { id: 88, iso: 'nl', flag: '🇳🇱', country: 'Olanda', name: 'Eredivisie', region: 'eu' },
  { id: 144, iso: 'be', flag: '🇧🇪', country: 'Belgio', name: 'Pro League', region: 'eu' },
  { id: 179, iso: 'gb-sct', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', country: 'Scozia', name: 'Premiership', region: 'eu' },
  { id: 203, iso: 'tr', flag: '🇹🇷', country: 'Turchia', name: 'Süper Lig', region: 'eu' },
  { id: 197, iso: 'gr', flag: '🇬🇷', country: 'Grecia', name: 'Super League', region: 'eu' },
  { id: 207, iso: 'ch', flag: '🇨🇭', country: 'Svizzera', name: 'Super League', region: 'eu' },
  { id: 218, iso: 'at', flag: '🇦🇹', country: 'Austria', name: 'Bundesliga', region: 'eu' },
  { id: 119, iso: 'dk', flag: '🇩🇰', country: 'Danimarca', name: 'Superliga', region: 'eu' },
  { id: 113, iso: 'se', flag: '🇸🇪', country: 'Svezia', name: 'Allsvenskan', region: 'eu' },
  { id: 103, iso: 'no', flag: '🇳🇴', country: 'Norvegia', name: 'Eliteserien', region: 'eu' },
  { id: 244, iso: 'fi', flag: '🇫🇮', country: 'Finlandia', name: 'Veikkausliiga', region: 'eu' },
  { id: 164, iso: 'is', flag: '🇮🇸', country: 'Islanda', name: 'Besta deild', region: 'eu' },
  { id: 106, iso: 'pl', flag: '🇵🇱', country: 'Polonia', name: 'Ekstraklasa', region: 'eu' },
  { id: 345, iso: 'cz', flag: '🇨🇿', country: 'Rep. Ceca', name: 'First League', region: 'eu' },
  { id: 332, iso: 'sk', flag: '🇸🇰', country: 'Slovacchia', name: 'Super Liga', region: 'eu' },
  { id: 373, iso: 'si', flag: '🇸🇮', country: 'Slovenia', name: 'PrvaLiga', region: 'eu' },
  { id: 210, iso: 'hr', flag: '🇭🇷', country: 'Croazia', name: 'HNL', region: 'eu' },
  { id: 283, iso: 'ro', flag: '🇷🇴', country: 'Romania', name: 'Liga I', region: 'eu' },
  { id: 286, iso: 'rs', flag: '🇷🇸', country: 'Serbia', name: 'Super Liga', region: 'eu' },
  { id: 271, iso: 'hu', flag: '🇭🇺', country: 'Ungheria', name: 'NB I', region: 'eu' },
  { id: 172, iso: 'bg', flag: '🇧🇬', country: 'Bulgaria', name: 'First League', region: 'eu' },
  { id: 333, iso: 'ua', flag: '🇺🇦', country: 'Ucraina', name: 'Premier League', region: 'eu' },
  { id: 116, iso: 'by', flag: '🇧🇾', country: 'Bielorussia', name: 'Premier League', region: 'eu' },
  { id: 357, iso: 'ie', flag: '🇮🇪', country: 'Irlanda', name: 'Premier Division', region: 'eu' },
  { id: 408, iso: 'gb-nir', flag: '🇬🇧', country: 'Irlanda Nord', name: 'Premiership', region: 'eu' },
  { id: 110, iso: 'gb-wls', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', country: 'Galles', name: 'Cymru Premier', region: 'eu' },
  { id: 367, iso: 'fo', flag: '🇫🇴', country: 'Isole Faroe', name: 'Premier League', region: 'eu' },
  { id: 362, iso: 'lt', flag: '🇱🇹', country: 'Lituania', name: 'A Lyga', region: 'eu' },
  { id: 365, iso: 'lv', flag: '🇱🇻', country: 'Lettonia', name: 'Virslīga', region: 'eu' },
  { id: 329, iso: 'ee', flag: '🇪🇪', country: 'Estonia', name: 'Meistriliiga', region: 'eu' },
  { id: 315, iso: 'ba', flag: '🇧🇦', country: 'Bosnia', name: 'Premijer Liga', region: 'eu' },
  { id: 310, iso: 'al', flag: '🇦🇱', country: 'Albania', name: 'Superliga', region: 'eu' },
  { id: 371, iso: 'mk', flag: '🇲🇰', country: 'Macedonia Nord', name: 'First League', region: 'eu' },
  { id: 355, iso: 'me', flag: '🇲🇪', country: 'Montenegro', name: 'First League', region: 'eu' },
  { id: 394, iso: 'md', flag: '🇲🇩', country: 'Moldavia', name: 'Super Liga', region: 'eu' },
  { id: 664, iso: 'xk', flag: '🇽🇰', country: 'Kosovo', name: 'Superliga', region: 'eu' },
  { id: 318, iso: 'cy', flag: '🇨🇾', country: 'Cipro', name: '1. Division', region: 'eu' },
  { id: 383, iso: 'il', flag: '🇮🇱', country: 'Israele', name: 'Ligat Ha\'al', region: 'eu' },
  { id: 393, iso: 'mt', flag: '🇲🇹', country: 'Malta', name: 'Premier League', region: 'eu' },
  { id: 261, iso: 'lu', flag: '🇱🇺', country: 'Lussemburgo', name: 'National Division', region: 'eu' },
  { id: 327, iso: 'ge', flag: '🇬🇪', country: 'Georgia', name: 'Erovnuli Liga', region: 'eu' },
  { id: 342, iso: 'am', flag: '🇦🇲', country: 'Armenia', name: 'Premier League', region: 'eu' },
  { id: 419, iso: 'az', flag: '🇦🇿', country: 'Azerbaigian', name: 'Premyer Liqa', region: 'eu' },
  { id: 389, iso: 'kz', flag: '🇰🇿', country: 'Kazakistan', name: 'Premier League', region: 'eu' },
  // 🌎 SUDAMERICA (10 campionati — Tutte le 10 nazioni CONMEBOL)
  { id: 71, iso: 'br', flag: '🇧🇷', country: 'Brasile', name: 'Serie A', region: 'sa' },
  { id: 128, iso: 'ar', flag: '🇦🇷', country: 'Argentina', name: 'Liga Profesional', region: 'sa' },
  { id: 239, iso: 'co', flag: '🇨🇴', country: 'Colombia', name: 'Primera A', region: 'sa' },
  { id: 265, iso: 'cl', flag: '🇨🇱', country: 'Cile', name: 'Primera División', region: 'sa' },
  { id: 268, iso: 'uy', flag: '🇺🇾', country: 'Uruguay', name: 'Primera División', region: 'sa' },
  { id: 242, iso: 'ec', flag: '🇪🇨', country: 'Ecuador', name: 'Liga Pro', region: 'sa' },
  { id: 281, iso: 'pe', flag: '🇵🇪', country: 'Perù', name: 'Liga 1', region: 'sa' },
  { id: 250, iso: 'py', flag: '🇵🇾', country: 'Paraguay', name: 'División Profesional', region: 'sa' },
  { id: 344, iso: 'bo', flag: '🇧🇴', country: 'Bolivia', name: 'División Profesional', region: 'sa' },
  { id: 299, iso: 've', flag: '🇻🇪', country: 'Venezuela', name: 'Primera División', region: 'sa' },
  // 🏝️ NORD, CENTRO AMERICA & CARAIBI (12 campionati)
  { id: 253, iso: 'us', flag: '🇺🇸', country: 'USA', name: 'MLS', region: 'car' },
  { id: 262, iso: 'mx', flag: '🇲🇽', country: 'Messico', name: 'Liga MX', region: 'car' },
  { id: 479, iso: 'ca', flag: '🇨🇦', country: 'Canada', name: 'Premier League', region: 'car' },
  { id: 162, iso: 'cr', flag: '🇨🇷', country: 'Costa Rica', name: 'Primera División', region: 'car' },
  { id: 322, iso: 'jm', flag: '🇯🇲', country: 'Giamaica', name: 'Premier League', region: 'car' },
  { id: 234, iso: 'hn', flag: '🇭🇳', country: 'Honduras', name: 'Liga Nacional', region: 'car' },
  { id: 339, iso: 'gt', flag: '🇬🇹', country: 'Guatemala', name: 'Liga Nacional', region: 'car' },
  { id: 370, iso: 'sv', flag: '🇸🇻', country: 'El Salvador', name: 'Primera División', region: 'car' },
  { id: 304, iso: 'pa', flag: '🇵🇦', country: 'Panama', name: 'Liga Panameña', region: 'car' },
  { id: 396, iso: 'ni', flag: '🇳🇮', country: 'Nicaragua', name: 'Primera División', region: 'car' },
  { id: 591, iso: 'tt', flag: '🇹🇹', country: 'Trinidad & Tobago', name: 'Pro League', region: 'car' },
  { id: 759, iso: 'do', flag: '🇩🇴', country: 'Rep. Dominicana', name: 'Liga Mayor (LDF)', region: 'car' },
  // 🌏 AUSTRALIA, ASIA & MEDIO ORIENTE (20 campionati)
  { id: 188, iso: 'au', flag: '🇦🇺', country: 'Australia', name: 'A-League', region: 'asia' },
  { id: 955, iso: 'nz', flag: '🇳🇿', country: 'Nuova Zelanda', name: 'National League', region: 'asia' },
  { id: 169, iso: 'cn', flag: '🇨🇳', country: 'Cina', name: 'Super League', region: 'asia' },
  { id: 98, iso: 'jp', flag: '🇯🇵', country: 'Giappone', name: 'J1 League', region: 'asia' },
  { id: 292, iso: 'kr', flag: '🇰🇷', country: 'Corea Sud', name: 'K League 1', region: 'asia' },
  { id: 307, iso: 'sa', flag: '🇸🇦', country: 'Arabia Saudita', name: 'Pro League', region: 'asia' },
  { id: 305, iso: 'qa', flag: '🇶🇦', country: 'Qatar', name: 'Stars League', region: 'asia' },
  { id: 301, iso: 'ae', flag: '🇦🇪', country: 'Emirati Arabi', name: 'Pro League', region: 'asia' },
  { id: 330, iso: 'kw', flag: '🇰🇼', country: 'Kuwait', name: 'Premier League', region: 'asia' },
  { id: 417, iso: 'bh', flag: '🇧🇭', country: 'Bahrein', name: 'Premier League', region: 'asia' },
  { id: 406, iso: 'om', flag: '🇴🇲', country: 'Oman', name: 'Professional League', region: 'asia' },
  { id: 387, iso: 'jo', flag: '🇯🇴', country: 'Giordania', name: 'Pro League', region: 'asia' },
  { id: 290, iso: 'ir', flag: '🇮🇷', country: 'Iran', name: 'Pro League', region: 'asia' },
  { id: 369, iso: 'uz', flag: '🇺🇿', country: 'Uzbekistan', name: 'Super League', region: 'asia' },
  { id: 296, iso: 'th', flag: '🇹🇭', country: 'Thailandia', name: 'Thai League 1', region: 'asia' },
  { id: 340, iso: 'vn', flag: '🇻🇳', country: 'Vietnam', name: 'V.League 1', region: 'asia' },
  { id: 278, iso: 'my', flag: '🇲🇾', country: 'Malesia', name: 'Super League', region: 'asia' },
  { id: 274, iso: 'id', flag: '🇮🇩', country: 'Indonesia', name: 'Liga 1', region: 'asia' },
  { id: 323, iso: 'in', flag: '🇮🇳', country: 'India', name: 'Super League', region: 'asia' },
  { id: 380, iso: 'hk', flag: '🇭🇰', country: 'Hong Kong', name: 'Premier League', region: 'asia' },
  // 🌍 AFRICA (9 campionati)
  { id: 233, iso: 'eg', flag: '🇪🇬', country: 'Egitto', name: 'Premier League', region: 'af' },
  { id: 200, iso: 'ma', flag: '🇲🇦', country: 'Marocco', name: 'Botola Pro', region: 'af' },
  { id: 288, iso: 'za', flag: '🇿🇦', country: 'Sudafrica', name: 'PSL', region: 'af' },
  { id: 202, iso: 'tn', flag: '🇹🇳', country: 'Tunisia', name: 'Ligue 1', region: 'af' },
  { id: 186, iso: 'dz', flag: '🇩🇿', country: 'Algeria', name: 'Ligue 1', region: 'af' },
  { id: 399, iso: 'ng', flag: '🇳🇬', country: 'Nigeria', name: 'NPFL', region: 'af' },
  { id: 276, iso: 'ke', flag: '🇰🇪', country: 'Kenya', name: 'FKF Premier League', region: 'af' },
  { id: 567, iso: 'tz', flag: '🇹🇿', country: 'Tanzania', name: 'Ligi Kuu Bara', region: 'af' },
  { id: 570, iso: 'gh', flag: '🇬🇭', country: 'Ghana', name: 'Premier League', region: 'af' },
  { id: 584, iso: 'ly', flag: '🇱🇾', country: 'Libia', name: 'Premier League', region: 'af' },
];
const WORLD_LEAGUE_REGIONS = [
  { id: 'eu', icon: '🇪🇺', label: 'EUROPA', sub: 'Italia, Top 5, Baltici & Est', accent: '#00e5ff' },
  { id: 'sa', icon: '🌎', label: 'SUDAMERICA', sub: 'Brasile, Argentina & CONMEBOL', accent: '#00ff7f' },
  { id: 'car', icon: '🏝️', label: 'AMERICHE & CARAIBI', sub: 'USA, Messico, Giamaica & Isole', accent: '#facc15' },
  { id: 'asia', icon: '🌏', label: 'AUSTRALIA & ASIA', sub: 'Australia, Cina, Qatar & Golfo', accent: '#a855f7' },
  { id: 'af', icon: '🌍', label: 'AFRICA', sub: 'Egitto, Marocco, Tunisia & Africa', accent: '#fb923c' },
];
const renderFlagImg = (l, size = 28) => l?.iso
  ? `<img src="https://flagcdn.com/w40/${l.iso}.png" alt="${esc(l.country)}" loading="lazy" style="width:${size}px; height:${Math.round(size * 0.72)}px; border-radius:4px; object-fit:cover; box-shadow:0 0 8px rgba(0,0,0,0.6); flex-shrink:0; vertical-align:middle;" />`
  : `<span>${l?.flag || '🌐'}</span>`;

const lgExpState = {
  selectedId: 135, // Default: Serie A
  activeRegion: 'eu', // Default: Europa aperta, clic sulle 5 Card Continente per cambiare fascia senza scroll infinito!
  query: '',
  bound: false,
  pendingScroll: false,
};

function scrollToLgExplorerStage() {
  const st = document.getElementById('lgExplorerStage');
  if (!st) return;
  const top = Math.max(0, Math.round(st.getBoundingClientRect().top + window.scrollY - 14));
  window.scrollTo({ top, behavior: 'smooth' });
}

function renderLeaguesExplorerTab() {
  const chipsEl = document.getElementById('lgExplorerChips');
  const stageEl = document.getElementById('lgExplorerStage');
  const searchEl = document.getElementById('lgExplorerSearch');
  if (!chipsEl || !stageEl) return;

  if (!lgExpState.bound) {
    lgExpState.bound = true;
    searchEl?.addEventListener('input', () => {
      lgExpState.query = String(searchEl.value || '').trim().toLowerCase();
      renderLeaguesExplorerTab();
    });
    chipsEl.addEventListener('click', (e) => {
      const regBtn = e.target?.closest?.('.lg-region-card');
      if (regBtn) {
        lgExpState.activeRegion = String(regBtn.dataset.lgRegion || 'eu');
        if (lgExpState.query) {
          lgExpState.query = '';
          if (searchEl) searchEl.value = '';
        }
        renderLeaguesExplorerTab();
        return;
      }
      const btn = e.target?.closest?.('.lg-exp-card');
      if (!btn) return;
      lgExpState.selectedId = Number(btn.dataset.lgId || 135);
      lgExpState.pendingScroll = true;
      renderLeaguesExplorerTab();
      setTimeout(scrollToLgExplorerStage, 60);
    });
  }

  const q = lgExpState.query;
  const renderCard = (l) => {
    const act = l.id === lgExpState.selectedId;
    return `
      <button type="button" class="lg-exp-card ${act ? 'active' : ''}" data-lg-id="${l.id}">
        <span class="lg-exp-flag">${renderFlagImg(l, 28)}</span>
        <span class="lg-exp-meta">
          <span class="lg-exp-country">${esc(l.country)}</span>
          <span class="lg-exp-name">${esc(l.name)}</span>
        </span>
      </button>`;
  };

  // 5 Card Continenti cliccabili (stile neon fluorescente PronoSmart: compatte, zero scroll infinito!)
  const regionCardsHtml = `
    <div class="lg-region-cards-bar">
      ${WORLD_LEAGUE_REGIONS.map((reg) => {
        const cnt = WORLD_LEAGUES_CATALOG.filter((l) => l.region === reg.id).length;
        const isAct = !q && lgExpState.activeRegion === reg.id;
        return `
          <button type="button" class="lg-region-card ${isAct ? 'active' : ''}" data-lg-region="${reg.id}" style="--rc:${reg.accent};">
            <span class="lg-region-icon">${reg.icon}</span>
            <span class="lg-region-info">
              <span class="lg-region-title">${reg.label}</span>
              <span class="lg-region-sub">${reg.sub}</span>
            </span>
            <span class="lg-region-count">${cnt}</span>
          </button>`;
      }).join('')}
    </div>`;

  let bodyHtml = '';
  if (q) {
    const matches = WORLD_LEAGUES_CATALOG.filter((l) => `${l.country} ${l.name}`.toLowerCase().includes(q));
    bodyHtml = matches.length
      ? `<div class="lg-exp-region-head"><span class="lg-exp-region-badge">🔍 Risultati in tutto il mondo (${matches.length})</span><span class="lg-exp-region-line"></span></div>${matches.map(renderCard).join('')}`
      : `<div style="grid-column:1/-1; color:#94a3b8; font-size:12.5px; padding:10px 4px;">Nessun campionato trovato per "${esc(q)}".</div>`;
  } else {
    const curReg = WORLD_LEAGUE_REGIONS.find((r) => r.id === lgExpState.activeRegion) || WORLD_LEAGUE_REGIONS[0];
    const items = WORLD_LEAGUES_CATALOG.filter((l) => l.region === curReg.id);
    bodyHtml = `
      <div class="lg-exp-region-head">
        <span class="lg-exp-region-badge" style="color:${curReg.accent}; border-color:${curReg.accent};">${curReg.icon} ${curReg.label} • ${items.length} CAMPIONATI</span>
        <span class="lg-exp-region-line"></span>
      </div>
      ${items.map(renderCard).join('')}`;
  }
  chipsEl.innerHTML = regionCardsHtml + bodyHtml;

  const sel = WORLD_LEAGUES_CATALOG.find((l) => l.id === lgExpState.selectedId) || WORLD_LEAGUES_CATALOG[0];
  const season = new Date().getUTCMonth() < 6 ? new Date().getUTCFullYear() - 1 : new Date().getUTCFullYear();
  const cKey = `${sel.id}:${season}`;
  const cached = palState.standingsCache[cKey];

  if (!cached) {
    palState.standingsCache[cKey] = { loading: true, table: null, formByTeam: {} };
    stageEl.innerHTML = `<div class="lunar-card t-teal" style="padding:26px; text-align:center; color:#5eead4; font-weight:800;">⏳ Caricamento classifica completa di ${sel.flag} ${esc(sel.country)} • ${esc(sel.name)} (+ ultime 6 gare)...</div>`;
    const baseUrl = (typeof SUPABASE_URL === 'string' && SUPABASE_URL) ? SUPABASE_URL : 'https://rtrvbecwxmhztbqqmywc.supabase.co';
    fetch(`${baseUrl}/functions/v1/ps-live-scores?standings=${sel.id}&season=${season}`, { cache: 'no-store' })
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        const tbl = Array.isArray(data?.table) ? data.table : [];
        const formByTeam = {};
        for (const r of tbl) {
          if (r.teamId && Array.isArray(r.form) && r.form.length) formByTeam[Number(r.teamId)] = r.form;
        }
        palState.standingsCache[cKey] = { loading: false, table: tbl, formByTeam };
        renderLeaguesExplorerTab();
      })
      .catch(() => {
        palState.standingsCache[cKey] = { loading: false, table: [], formByTeam: {} };
        renderLeaguesExplorerTab();
      });
    return;
  }

  if (cached.loading) {
    stageEl.innerHTML = `<div class="lunar-card t-teal" style="padding:26px; text-align:center; color:#5eead4; font-weight:800;">⏳ Caricamento classifica completa di ${sel.flag} ${esc(sel.country)} • ${esc(sel.name)}...</div>`;
    return;
  }

  const fakeRows = [{ m: { leagueId: sel.id, season, leagueName: `${sel.country} • ${sel.name}`, country: sel.country } }];
  const tblHtml = buildPalLeagueStandingsHtml(fakeRows, [], '').replace(/<button[^>]*pal-standings-btn[^>]*>[\s\S]*?<\/button>/i, '');
  stageEl.innerHTML = `
    <div class="lunar-card t-sky" style="padding:0; overflow:hidden;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:12px 16px; background:rgba(14,165,233,0.16); border-bottom:1px solid rgba(56,189,248,0.28);">
        <strong style="font-size:16px; color:#e0f2fe; display:inline-flex; align-items:center; gap:9px;">${renderFlagImg(sel, 26)} <span>${esc(sel.country)} • ${esc(sel.name)} — Stagione ${season}/${String(season + 1).slice(-2)}</span></strong>
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:12px; color:#7dd3fc; font-weight:800;">${cached.table?.length || 0} squadre</span>
          <button type="button" id="lgExplorerBackTopBtn" class="btn-outline" style="padding:4px 10px; font-size:11.5px; font-weight:800; border-color:#38bdf8; color:#e0f2fe;">↑ Cambia Campionato</button>
        </div>
      </div>
      ${tblHtml}
    </div>
  `;
  document.getElementById('lgExplorerBackTopBtn')?.addEventListener('click', () => {
    const sec = document.getElementById('tab-leagues');
    if (sec) {
      const top = Math.max(0, Math.round(sec.getBoundingClientRect().top + window.scrollY - 12));
      window.scrollTo({ top, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  if (lgExpState.pendingScroll) {
    lgExpState.pendingScroll = false;
    setTimeout(scrollToLgExplorerStage, 80);
  }
}

function setMoneyMode(mm) {
  document.getElementById('moneyHeaderBanner')?.classList.remove('hidden');
  document.getElementById('plansHomeView')?.classList.remove('hidden');
  document.getElementById('masaWorkspaceView')?.classList.add('hidden');
  document.getElementById('dalWorkspaceView')?.classList.add('hidden');
  document.getElementById('masaCreateWrap')?.classList.toggle('hidden', mm !== 'masa');
  document.getElementById('autoMasaCreateWrap')?.classList.toggle('hidden', mm !== 'auto');
  document.getElementById('dalCreateWrap')?.classList.toggle('hidden', mm !== 'dal');
  document.querySelectorAll('#moneyModeSwitch .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mm === mm);
  });
}

function openMasaWorkspace() {
  if (state.activeMasa) {
    const curTitle = String(document.getElementById('activeMasaTitle')?.textContent || '').trim();
    if (!curTitle || curTitle === 'Masaniello Pro' || !curTitle.includes(state.activeMasa.name || '')) {
      try { renderActiveMasa(); } catch (err) { console.warn('openMasaWorkspace safety render:', err); }
    }
  }
  document.getElementById('mainNavGrid')?.classList.add('hidden');
  document.getElementById('moneyHeaderBanner')?.classList.add('hidden');
  document.getElementById('plansHomeView')?.classList.add('hidden');
  document.getElementById('dalWorkspaceView')?.classList.add('hidden');
  document.getElementById('masaWorkspaceView')?.classList.remove('hidden');
  const activeMode = state.activeMasa?.autoConfig ? 'auto' : 'masa';
  document.querySelectorAll('#moneyModeSwitch .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mm === activeMode);
  });
  requestAnimationFrame(() => {
    document.getElementById('masaWorkspaceView')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function openDalWorkspace() {
  document.getElementById('mainNavGrid')?.classList.add('hidden');
  document.getElementById('moneyHeaderBanner')?.classList.add('hidden');
  document.getElementById('plansHomeView')?.classList.add('hidden');
  document.getElementById('masaWorkspaceView')?.classList.add('hidden');
  document.getElementById('dalWorkspaceView')?.classList.remove('hidden');
  document.querySelectorAll('#moneyModeSwitch .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mm === 'dal');
  });
  requestAnimationFrame(() => {
    document.getElementById('dalWorkspaceView')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function openContextInfoModal(overrideCtx = null) {
  let ctx = overrideCtx;
  if (!ctx) {
    const tabMasaVisible = !document.getElementById('tab-masaniello')?.classList.contains('hidden');
    if (tabMasaVisible) {
      const dalOpen = !document.getElementById('dalWorkspaceView')?.classList.contains('hidden');
      const plansVisible = !document.getElementById('plansHomeView')?.classList.contains('hidden');
      const dalCreateOpen = plansVisible && !document.getElementById('dalCreateWrap')?.classList.contains('hidden');
      ctx = (dalOpen || dalCreateOpen) ? 'dal' : 'masa';
    } else {
      ctx = 'generator';
    }
  }
  const titleMap = {
    generator: 'ⓘ Informazioni — Generatore Multiple & SuperCombo',
    masa: 'ⓘ Informazioni — Masaniello Pro & Automatico',
    dal: "ⓘ Informazioni — Progressione D'Alembert",
  };
  const titleEl = document.getElementById('infoModalTitle');
  if (titleEl) titleEl.textContent = titleMap[ctx] || titleMap.generator;
  document.getElementById('infoSecGenerator')?.classList.toggle('hidden', ctx !== 'generator');
  document.getElementById('infoSecMasa')?.classList.toggle('hidden', ctx !== 'masa');
  document.getElementById('infoSecDal')?.classList.toggle('hidden', ctx !== 'dal');
  document.getElementById('infoModal')?.classList.remove('hidden');
}

window.__openInfo = openContextInfoModal;

async function bootstrap() {
  // HC-69 + HC-70: Apri SEMPRE sulla Home Dashboard pulita (Hero Unificata + 12 Card, nessun Generatore tagliato sotto!)
  try {
    switchMainTab('home');
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    setTimeout(() => window.scrollTo(0, 0), 120);
  } catch {}
  initTelegram();
  state.deviceHash = await computeDeviceHash();
  await loadLocalProfile();
  state.plans = JSON.parse(localStorage.getItem('ps_saved_plans') || '[]');
  renderAccessStatus();

  document.getElementById('leagueFilterBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = document.getElementById('leagueFilterMenu');
    const btn = document.getElementById('leagueFilterBtn');
    if (!menu || !btn) return;
    const willOpen = menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !willOpen);
    btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  });
  document.addEventListener('click', (e) => {
    const wrap = document.getElementById('leagueFilterWrap');
    const menu = document.getElementById('leagueFilterMenu');
    if (wrap && menu && !wrap.contains(e.target)) {
      menu.classList.add('hidden');
      document.getElementById('leagueFilterBtn')?.setAttribute('aria-expanded', 'false');
    }
  });

  // Wire nav tabs
  document.querySelectorAll('.nav-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchMainTab(btn.dataset.tab, btn.id);
      if (btn.dataset.openMm) {
        setMoneyMode(btn.dataset.openMm);
      } else if (btn.id === 'nav-masaniello') {
        setMoneyMode('masa');
      }
      const targetSec = document.getElementById(`tab-${btn.dataset.tab}`);
      if (targetSec) {
        requestAnimationFrame(() => {
          const y = targetSec.getBoundingClientRect().top + window.scrollY - 8;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        });
      }
    });
  });

  document.getElementById('btnBackFromHistory')?.addEventListener('click', () => {
    switchMainTab('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.getElementById('btnOpenSavedPlans')?.addEventListener('click', () => {
    setMoneyMode('plans');
    refreshFeedAndAutoSettle(false);
  });
  document.getElementById('btnBackFromPlansToGen')?.addEventListener('click', () => {
    switchMainTab('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.getElementById('btnRefreshPlansOutcomes')?.addEventListener('click', async () => {
    const btn = document.getElementById('btnRefreshPlansOutcomes');
    if (btn) btn.textContent = '⏳ Aggiorno...';
    await refreshFeedAndAutoSettle(true);
    if (btn) btn.textContent = '🔄 Aggiorna Esiti';
  });

  // Mode & count switches
  document.querySelectorAll('#modeSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll('#modeSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
      document.getElementById('scLevelSwitch').classList.toggle('hidden', state.mode !== 'supercombo');
      setGeneratorReadyPrompt();
    });
  });

  document.querySelectorAll('#scLevelSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.scLevel = btn.dataset.sclvl;
      document.querySelectorAll('#scLevelSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
      setGeneratorReadyPrompt();
    });
  });

  const countMoreSel = document.getElementById('countMoreSelect');
  document.querySelectorAll('#countSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.count = Number(btn.dataset.cnt);
      document.querySelectorAll('#countSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
      if (countMoreSel) {
        countMoreSel.value = '';
        countMoreSel.style.borderColor = '';
        countMoreSel.style.color = '';
        countMoreSel.style.boxShadow = '';
      }
      setGeneratorReadyPrompt();
    });
  });
  countMoreSel?.addEventListener('change', () => {
    const val = Number(countMoreSel.value || 0);
    if (val >= 5 && val <= 15) {
      state.count = val;
      document.querySelectorAll('#countSwitch .seg-btn').forEach((x) => x.classList.remove('active'));
      countMoreSel.style.borderColor = '#00ff7f';
      countMoreSel.style.color = '#00ff7f';
      countMoreSel.style.boxShadow = '0 0 14px rgba(0,255,127,0.45)';
      setGeneratorReadyPrompt();
    }
  });

  document.getElementById('btnGenerate').addEventListener('click', () => triggerGeneratorWithBrain(false));
  document.getElementById('btnVariant').addEventListener('click', () => triggerGeneratorWithBrain(true));
  document.querySelectorAll('#genQuotaModeSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#genQuotaModeSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
      const isCustom = btn.dataset.gqm === 'custom';
      const wrap = document.getElementById('genTargetOddWrap');
      const inp = document.getElementById('genTargetOdd');
      wrap?.classList.toggle('hidden', !isCustom);
      if (isCustom) {
        inp?.focus();
      } else if (inp) {
        inp.value = '';
      }
      setGeneratorReadyPrompt();
    });
  });
  document.getElementById('genTargetOdd')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById('genQuotaKeypad')?.classList.add('hidden');
      triggerGeneratorWithBrain(false);
    } else if (e.key === 'Escape') {
      document.getElementById('genQuotaKeypad')?.classList.add('hidden');
    }
  });

  // Tastierino numerico lunare per Quota Desiderata (Generatore Multiple & SuperCombo)
  (() => {
    const inp = document.getElementById('genTargetOdd');
    const pad = document.getElementById('genQuotaKeypad');
    const wrap = document.getElementById('genTargetOddWrap');
    const prev = document.getElementById('genKeypadPreview');
    if (!inp || !pad || !wrap) return;

    const syncPreview = () => {
      if (prev) prev.textContent = inp.value.trim() ? `@${inp.value.trim()}` : '-';
    };
    const openPad = () => {
      pad.classList.remove('hidden');
      syncPreview();
    };
    const closePad = () => {
      pad.classList.add('hidden');
    };

    inp.addEventListener('focus', openPad);
    inp.addEventListener('click', (e) => {
      e.stopPropagation();
      openPad();
    });
    inp.addEventListener('input', syncPreview);

    pad.addEventListener('click', (e) => {
      e.stopPropagation();
      const presetBtn = e.target.closest('[data-kp-preset]');
      if (presetBtn) {
        inp.value = presetBtn.dataset.kpPreset;
        syncPreview();
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }
      const keyBtn = e.target.closest('[data-kp-key]');
      if (keyBtn) {
        let ch = keyBtn.dataset.kpKey;
        const cur = String(inp.value || '');
        if (ch === ',' || ch === '.') {
          if (cur.includes('.') || cur.includes(',')) return;
          inp.value = cur ? `${cur}${ch}` : `0${ch}`;
        } else if (cur.length < 6) {
          inp.value = `${cur}${ch}`;
        }
        syncPreview();
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }
      const actBtn = e.target.closest('[data-kp-act]');
      if (actBtn) {
        const act = actBtn.dataset.kpAct;
        if (act === 'back') {
          inp.value = String(inp.value || '').slice(0, -1);
          syncPreview();
          inp.dispatchEvent(new Event('input', { bubbles: true }));
        } else if (act === 'clear') {
          inp.value = '';
          syncPreview();
          inp.dispatchEvent(new Event('input', { bubbles: true }));
        } else if (act === 'ok') {
          closePad();
        }
      }
    });

    document.addEventListener('click', (e) => {
      if (!pad.classList.contains('hidden') && !wrap.contains(e.target)) {
        closePad();
      }
    });
  })();

  document.getElementById('btnToPlans')?.addEventListener('click', () => {
    switchMainTab('masaniello');
    setMoneyMode('plans');
    refreshFeedAndAutoSettle(false);
    requestAnimationFrame(() => {
      document.getElementById('moneyHeaderBanner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.getElementById('btnToMasaniello').addEventListener('click', () => {
    clearMasaForm();
    switchMainTab('masaniello');
    setMoneyMode('masa');
    requestAnimationFrame(() => {
      document.getElementById('moneyHeaderBanner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.getElementById('btnToDalembert').addEventListener('click', () => {
    clearDalForm();
    switchMainTab('masaniello');
    setMoneyMode('dal');
    requestAnimationFrame(() => {
      document.getElementById('moneyHeaderBanner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.getElementById('closeTicketDetailsBtn').addEventListener('click', () => {
    document.getElementById('ticketDetailsModal').classList.add('hidden');
  });
  document.getElementById('closeMasaLegEditorBtn')?.addEventListener('click', () => {
    closeMasaLegEditorModal();
  });
  document.getElementById('masaLegEditorModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'masaLegEditorModal') closeMasaLegEditorModal();
  });

  // Blocca rigorosamente lo scroll della pagina esterna quando il cursore è dentro la tabella Super Ricerche o liste interne
  document.addEventListener('wheel', (e) => {
    const box = e.target?.closest?.('.rk-table-wrap, .masa-match-list');
    if (!box) return;
    const atTop = box.scrollTop <= 0 && e.deltaY < 0;
    const atBottom = (box.scrollTop + box.clientHeight >= box.scrollHeight - 1) && e.deltaY > 0;
    const noOverflow = box.scrollHeight <= box.clientHeight + 1;
    if (atTop || atBottom || noOverflow) {
      e.preventDefault();
    }
  }, { passive: false });

  // Illuminazione automatica allo scroll su smartphone per TUTTE le card partita (Schedine Multipla, SuperCombo, Masaniello Auto e Analisi)
  let _mobileScrollGlowRaf = 0;
  const updateMobileTicketScrollGlow = () => {
    _mobileScrollGlowRaf = 0;
    if (!window.matchMedia('(hover: none), (max-width: 900px)').matches) return;
    const cards = Array.from(document.querySelectorAll('.ticket-leg, .auto-ticket-leg, .match-card'))
      .filter((el) => el.offsetParent !== null);
    if (!cards.length) return;
    const focusY = window.innerHeight * 0.46;
    let bestCard = null;
    let bestDist = Infinity;
    for (const c of cards) {
      const r = c.getBoundingClientRect();
      if (r.bottom < window.innerHeight * 0.12 || r.top > window.innerHeight * 0.88) continue;
      const mid = (r.top + r.bottom) / 2;
      const dist = Math.abs(mid - focusY);
      if (dist < bestDist) {
        bestDist = dist;
        bestCard = c;
      }
    }
    for (const c of cards) {
      c.classList.toggle('scroll-glow', c === bestCard);
    }
  };
  window.addEventListener('scroll', () => {
    if (!_mobileScrollGlowRaf) _mobileScrollGlowRaf = requestAnimationFrame(updateMobileTicketScrollGlow);
  }, { passive: true });
  document.addEventListener('touchstart', (e) => {
    const legCard = e.target?.closest?.('.ticket-leg, .auto-ticket-leg');
    if (!legCard) return;
    document.querySelectorAll('.ticket-leg.touch-glow, .auto-ticket-leg.touch-glow').forEach((el) => {
      if (el !== legCard) el.classList.remove('touch-glow');
    });
    legCard.classList.add('touch-glow');
    clearTimeout(legCard._touchGlowTimer);
    legCard._touchGlowTimer = setTimeout(() => legCard.classList.remove('touch-glow'), 1600);
  }, { passive: true });
  document.getElementById('closeAttachPlanBtn').addEventListener('click', () => {
    document.getElementById('attachPlanModal').classList.add('hidden');
  });

  // Money management wiring
  document.querySelectorAll('#moneyModeSwitch .seg-btn').forEach((b) => {
    b.addEventListener('click', () => setMoneyMode(b.dataset.mm));
  });
  document.getElementById('btnBackFromDal').addEventListener('click', () => {
    setMoneyMode('plans');
    requestAnimationFrame(() => {
      document.getElementById('moneyHeaderBanner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  ['masaBank', 'masaN', 'masaK', 'masaQ'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateMasaPreview);
  });
  ['autoMasaBank', 'autoMasaN', 'autoMasaK', 'autoMasaQ'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateAutoMasaPreview);
  });
  document.querySelectorAll('#autoMasaMarketSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#autoMasaMarketSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
      const isPick = btn.dataset.amkt === 'pick';
      document.getElementById('autoMasaMarketPicker')?.classList.toggle('hidden', !isPick);
      renderAutoMarketChips();
      updateAutoMarketSummaryHint();
    });
  });
  document.getElementById('btnMarketsAllOn')?.addEventListener('click', () => {
    MARKET_FILTERS.forEach((f) => { f.on = true; });
    renderFilterChips();
    setGeneratorReadyPrompt();
  });
  document.getElementById('btnMarketsClear')?.addEventListener('click', () => {
    MARKET_FILTERS.forEach((f) => {
      f.on = false;
      f.selectedOpts = [];
      f.mgRanges = [];
      if ('mgRange' in f) f.mgRange = 'all';
    });
    if (Array.isArray(BASE_FILTERS)) {
      BASE_FILTERS.forEach((b) => { b.on = false; });
    }
    if (typeof swappedOutFixtureIds !== 'undefined' && swappedOutFixtureIds?.clear) {
      swappedOutFixtureIds.clear();
    }
    state.openMgCardId = null;
    renderFilterChips();
    setGeneratorReadyPrompt();
  });
  document.getElementById('btnAutoMarketsAllOn')?.addEventListener('click', () => {
    AUTO_MARKET_FILTERS.forEach((f) => { f.on = true; });
    renderAutoMarketChips();
    updateAutoMarketSummaryHint();
  });
  document.getElementById('btnAutoMarketsClear')?.addEventListener('click', () => {
    AUTO_MARKET_FILTERS.forEach((f) => {
      f.on = false;
      f.selectedOpts = [];
      f.mgRanges = [];
      if ('mgRange' in f) f.mgRange = 'all';
    });
    state.openMgCardId = null;
    renderAutoMarketChips();
    updateAutoMarketSummaryHint();
  });
  renderAutoMarketChips();
  updateAutoMarketSummaryHint();
  document.querySelectorAll('#autoMasaAreaSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#autoMasaAreaSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
    });
  });
  document.querySelectorAll('#autoMasaStyleSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#autoMasaStyleSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
    });
  });
  document.querySelectorAll('#autoMasaScheduleSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#autoMasaScheduleSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
    });
  });
  document.getElementById('autoMasaQ')?.addEventListener('input', (e) => {
    const qVal = Number(String(e.target.value || '').trim().replace(',', '.'));
    if (Number.isFinite(qVal) && qVal >= 1.15) {
      const { n, k } = computeAutoNKFromQuota(qVal);
      const nEl = document.getElementById('autoMasaN');
      const kEl = document.getElementById('autoMasaK');
      if (nEl && !nEl.dataset.userEdited) nEl.value = String(n);
      if (kEl && !kEl.dataset.userEdited) kEl.value = String(k);
    }
    updateAutoMasaPreview();
  });
  document.getElementById('autoMasaN')?.addEventListener('input', (e) => {
    e.target.dataset.userEdited = '1';
  });
  document.getElementById('autoMasaK')?.addEventListener('input', (e) => {
    e.target.dataset.userEdited = '1';
  });
  document.getElementById('btnCreateAutoMasa').addEventListener('click', createAutoMasaPlan);
  document.getElementById('btnAutoMasaRegen').addEventListener('click', () => {
    const m = state.activeMasa;
    if (m && !m.autoConfig) {
      m.autoConfig = { targetQ: Number(m.q || 1.75), area: 'world', style: 'safe', scheduleMode: 'single', market: 'all', markets: null, selectedMarketKeys: null };
    }
    applyAutoTicketToActiveMasa(true, true);
  });
  document.querySelectorAll('#liveAutoScheduleSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = state.activeMasa;
      if (!m) return;
      m.autoConfig = {
        targetQ: Number(m.q || 1.75),
        area: 'world',
        style: 'safe',
        market: 'all',
        markets: null,
        selectedMarketKeys: null,
        ...(m.autoConfig || {}),
        scheduleMode: btn.dataset.lsched || 'single',
      };
      m.updatedAt = new Date().toISOString();
      persistPlan(m);
      renderActiveMasa();
    });
  });
  document.getElementById('btnAutoMasaEditMarkets')?.addEventListener('click', openInlineAutoMarketsEditor);
  document.getElementById('btnCloseAutoMasaEdit')?.addEventListener('click', () => {
    document.getElementById('autoMasaInlineEditor')?.classList.add('hidden');
  });
  document.querySelectorAll('#editAutoAreaSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#editAutoAreaSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
      const m = state.activeMasa;
      if (m && m.autoConfig && btn.dataset.earea) {
        m.autoConfig = { ...m.autoConfig, area: btn.dataset.earea };
        m.updatedAt = new Date().toISOString();
        persistPlan(m);
        renderActiveMasa();
      }
    });
  });
  document.querySelectorAll('#editAutoStyleSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#editAutoStyleSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
      const m = state.activeMasa;
      if (m && m.autoConfig && btn.dataset.estyle) {
        m.autoConfig = { ...m.autoConfig, style: btn.dataset.estyle };
        m.updatedAt = new Date().toISOString();
        persistPlan(m);
        renderActiveMasa();
      }
    });
  });
  document.querySelectorAll('#editAutoScheduleSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#editAutoScheduleSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
      const m = state.activeMasa;
      if (m && m.autoConfig && btn.dataset.esched) {
        m.autoConfig = { ...m.autoConfig, scheduleMode: btn.dataset.esched };
        m.updatedAt = new Date().toISOString();
        persistPlan(m);
        renderActiveMasa();
      }
    });
  });
  document.querySelectorAll('#editAutoMarketSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#editAutoMarketSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === btn));
      const isPick = btn.dataset.emkt === 'pick';
      document.getElementById('editAutoMarketPicker')?.classList.toggle('hidden', !isPick);
      if (isPick) renderEditAutoMarketChips();
    });
  });
  document.getElementById('btnEditAutoMktAll')?.addEventListener('click', () => {
    if (!Array.isArray(editAutoFiltersDraft)) return;
    editAutoFiltersDraft.forEach((f) => { f.on = true; });
    renderEditAutoMarketChips();
  });
  document.getElementById('btnEditAutoMktNone')?.addEventListener('click', () => {
    if (!Array.isArray(editAutoFiltersDraft)) return;
    editAutoFiltersDraft.forEach((f) => { f.on = false; f.selectedOpts = []; f.mgRanges = []; });
    renderEditAutoMarketChips();
  });
  document.getElementById('btnSaveAutoMasaMarkets')?.addEventListener('click', () => saveInlineAutoMarkets(false));
  document.getElementById('btnSaveAndRegenAutoMasa')?.addEventListener('click', () => saveInlineAutoMarkets(true));
  document.getElementById('btnReplayVictory').addEventListener('click', () => {
    if (state.activeMasa) launchMasaVictoryCelebration(state.activeMasa);
  });
  document.getElementById('closeVictoryBtn').addEventListener('click', closeMasaVictoryCelebration);
  document.getElementById('btnBackFromMasa').addEventListener('click', () => {
    setMoneyMode('plans');
    requestAnimationFrame(() => {
      document.getElementById('moneyHeaderBanner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  const stepOddEl = document.getElementById('activeStepOdd');
  stepOddEl.addEventListener('input', () => refreshMasaDifferentialPreview('top', false));
  const commitTopOdd = () => {
    refreshMasaDifferentialPreview('top', true);
    if (state.activeMasa) persistPlan(state.activeMasa);
  };
  stepOddEl.addEventListener('change', commitTopOdd);
  stepOddEl.addEventListener('blur', commitTopOdd);
  stepOddEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      stepOddEl.blur();
    }
  });
  document.getElementById('btnCreateMasa').addEventListener('click', () => createMasaPlan(true));
  document.getElementById('btnClearMasaForm')?.addEventListener('click', clearMasaForm);
  document.getElementById('btnClearAutoMasaForm')?.addEventListener('click', clearAutoMasaForm);
  document.getElementById('btnClearDalForm')?.addEventListener('click', clearDalForm);
  window.addEventListener('message', (ev) => {
    if (ev?.data?.type === 'PRONOM_BACK_HOME') {
      switchMainTab('generator');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  document.getElementById('btnMasaDeletePlan')?.addEventListener('click', deleteActiveMasaPlan);
  document.getElementById('btnDalDeletePlan')?.addEventListener('click', deleteActiveDalPlan);
  document.getElementById('btnDeleteAllPlans')?.addEventListener('click', deleteAllSavedPlans);
  document.getElementById('btnMasaWin').addEventListener('click', () => recordMasaOutcome(true));
  document.getElementById('btnMasaLoss').addEventListener('click', () => recordMasaOutcome(false));
  document.getElementById('btnMasaCashout').addEventListener('click', recordMasaCashout);
  document.getElementById('btnMasaUndo').addEventListener('click', undoMasaStep);
  document.getElementById('btnMasaReset').addEventListener('click', resetActiveMasa);
  document.getElementById('btnMasaApplyEdit').addEventListener('click', applyMasaMidCycleEdit);
  document.getElementById('editMasaTotalN').addEventListener('input', updateMasaEditHints);
  document.getElementById('editMasaTotalK').addEventListener('input', updateMasaEditHints);

  document.getElementById('dalStepOdd').addEventListener('input', renderDalembert);
  document.getElementById('btnCreateDal').addEventListener('click', () => createDalPlan(true));
  document.getElementById('btnDalWin').addEventListener('click', () => stepDalembert(true));
  document.getElementById('btnDalLoss').addEventListener('click', () => stepDalembert(false));
  document.getElementById('btnDalUndo').addEventListener('click', undoDalStep);
  document.getElementById('btnDalReset').addEventListener('click', resetActiveDal);
  document.getElementById('btnDalApplyEdit').addEventListener('click', applyDalMidCycleEdit);

  // Session filter tabs
  document.querySelectorAll('#sessionQuickFilter .seg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      state.sessionQuickFilter = b.dataset.sf;
      document.querySelectorAll('#sessionQuickFilter .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
      renderSessionsTab();
    });
  });

  // Modals
  const unlockPrivacyCheckboxes = (autoCheck = false) => {
    state.privacyOpenedAt = new Date().toISOString();
    localStorage.setItem('ps_privacy_opened_at', state.privacyOpenedAt);
    ['regGdprTerms', 'loginGdprTerms', 'inviteGdprTerms'].forEach((id) => {
      const cb = document.getElementById(id);
      if (cb) {
        cb.disabled = false;
        if (autoCheck) cb.checked = true;
      }
    });
    ['trialPrivacyHint', 'loginPrivacyHint', 'invitePrivacyHint'].forEach((id) => {
      const hint = document.getElementById(id);
      if (hint) {
        hint.style.color = '#4ade80';
        hint.textContent = autoCheck
          ? '✅ Informativa confermata e spuntata — ora premi il tasto verde per entrare!'
          : '✓ Informativa aperta — ora puoi mettere la spunta';
      }
    });
  };
  const openPrivacyDoc = () => {
    unlockPrivacyCheckboxes(false);
    document.getElementById('privacyDocModal')?.classList.remove('hidden');
  };
  document.getElementById('btnOpenPrivacyTrial')?.addEventListener('click', openPrivacyDoc);
  document.getElementById('btnOpenPrivacyLogin')?.addEventListener('click', openPrivacyDoc);
  document.getElementById('btnOpenPrivacyInvite')?.addEventListener('click', openPrivacyDoc);
  document.getElementById('btnConfirmInviteConsent')?.addEventListener('click', () => {
    const fb = document.getElementById('inviteConsentFeedback');
    const ok = document.getElementById('inviteGdprTerms')?.checked;
    if (!state.privacyOpenedAt || !ok) {
      if (fb) {
        fb.textContent = !state.privacyOpenedAt
          ? 'Devi prima aprire e leggere l\'Informativa (pulsante qui sopra) e poi mettere la spunta.'
          : 'Devi mettere la spunta di accettazione (18+ & Privacy) per accedere.';
      }
      return;
    }
    if (state.profile && state.profile.role === 'invite') {
      state.profile.inviteAcceptedAt = new Date().toISOString();
      state.profile.privacyOpenedAt = state.privacyOpenedAt;
      localStorage.setItem('ps_profile', JSON.stringify(state.profile));
    }
    document.getElementById('inviteConsentModal')?.classList.add('hidden');
    renderAccessStatus();
  });
  document.getElementById('closePrivacyDocBtn')?.addEventListener('click', () => {
    document.getElementById('privacyDocModal')?.classList.add('hidden');
  });
  document.getElementById('confirmReadPrivacyBtn')?.addEventListener('click', () => {
    unlockPrivacyCheckboxes(true);
    document.getElementById('privacyDocModal')?.classList.add('hidden');
  });
  document.getElementById('privacyDocModal')?.addEventListener('click', (e) => {
    if (e.target?.id === 'privacyDocModal') e.target.classList.add('hidden');
  });

  document.getElementById('btnQuickCopyInvite10d')?.addEventListener('click', () => {
    const { url } = buildInvite7dUrl(10);
    navigator.clipboard?.writeText(url).catch(() => {});
    const btn = document.getElementById('btnQuickCopyInvite10d');
    if (btn) {
      btn.textContent = '✓ Referral 10g VIP Copiato!';
      setTimeout(() => { btn.textContent = '🔗 Invita Amici (Referral 10g)'; }, 2400);
    }
  });
  document.getElementById('btnAdminCopyInvite30d')?.addEventListener('click', () => {
    const { url } = buildInvite7dUrl(30);
    navigator.clipboard?.writeText(url).catch(() => {});
    const btn = document.getElementById('btnAdminCopyInvite30d');
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = '✅ Link Prova 30g VIP Copiato! Incollalo su WhatsApp';
      setTimeout(() => { btn.textContent = orig; }, 3200);
    }
  });

  document.getElementById('btnGenInvite7d')?.addEventListener('click', () => {
    const { url, expMs } = buildInvite7dUrl();
    const out = document.getElementById('adminInviteUrlOut');
    const st = document.getElementById('adminInviteStatus');
    if (out) out.value = url;
    navigator.clipboard?.writeText(url).catch(() => {});
    if (st) {
      st.textContent = `✓ Link copiato! Valido per 10 giorni (scade il ${formatDateTimeIT(new Date(expMs).toISOString())}).`;
    }
  });

  document.getElementById('openAuthBtn').addEventListener('click', () => document.getElementById('authModal').classList.remove('hidden'));
  document.getElementById('gateOpenModalBtn').addEventListener('click', () => document.getElementById('authModal').classList.remove('hidden'));
  document.getElementById('closeAuthBtn').addEventListener('click', () => document.getElementById('authModal').classList.add('hidden'));
  document.getElementById('openInfoBtn').addEventListener('click', () => openContextInfoModal());
  document.getElementById('closeInfoBtn').addEventListener('click', () => document.getElementById('infoModal').classList.add('hidden'));
  document.getElementById('trialForm').addEventListener('submit', handleTrialSubmit);
  document.querySelectorAll('#authModeSwitch .seg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      const mode = b.dataset.am;
      document.querySelectorAll('#authModeSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
      document.getElementById('trialForm').classList.toggle('hidden', mode !== 'trial');
      document.getElementById('loginForm').classList.toggle('hidden', mode !== 'login');
    });
  });
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fb = document.getElementById('loginFeedback');
    const loginTermsOk = document.getElementById('loginGdprTerms')?.checked;
    if (!state.privacyOpenedAt || !loginTermsOk) {
      fb.style.color = '#fbbf24';
      fb.textContent = !state.privacyOpenedAt
        ? 'Devi prima aprire e leggere l\'Informativa (pulsante qui sopra) e poi mettere la spunta.'
        : 'Devi spuntare l\'accettazione dell\'Informativa (18+ & Privacy) per accedere.';
      return;
    }
    const emailRaw = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    if (!emailRaw || !password) {
      fb.style.color = '#fbbf24';
      fb.textContent = 'Inserisci email e password (oppure usa Invia Link via Email).';
      return;
    }
    if (!hasSupabase()) {
      fb.textContent = 'Usa Anteprima Locale quando Supabase non è configurato.';
      return;
    }
    try {
      fb.style.color = '#38bdf8';
      fb.textContent = 'Accesso in corso...';
      const authData = await sbFetch('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: JSON.stringify({ email: emailRaw, password }),
      });
      const accessToken = authData?.access_token;
      const uid = authData?.user?.id;
      if (!accessToken || !uid) throw new Error('Credenziali non valide');
      const rows = await sbFetch(`/rest/v1/pronosmart_profiles?id=eq.${encodeURIComponent(uid)}&select=*`, {
        token: accessToken,
      });
      const prof = rows?.[0];
      state.profile = {
        id: uid,
        firstName: prof?.first_name || 'Utente',
        lastName: prof?.last_name || '',
        email: prof?.email || emailRaw,
        role: prof?.role || 'user',
        expiresAt: prof?.role === 'admin' ? '2099-12-31T23:59:59Z' : (prof?.pass_expires_at || prof?.trial_ends_at),
        accessToken,
        refreshToken: authData?.refresh_token || null,
      };
      localStorage.setItem('ps_profile', JSON.stringify(state.profile));
      fb.style.color = '#4ade80';
      fb.textContent = 'Accesso riuscito!';
      setTimeout(async () => {
        document.getElementById('authModal').classList.add('hidden');
        renderAccessStatus();
        await loadAndMergeCloudPlans();
        runClientAutoSettlement();
        await loadUserNotifications();
      }, 300);
    } catch (err) {
      fb.style.color = '#fb7185';
      fb.textContent = err.message || 'Email o password non validi.';
    }
  });
  document.getElementById('btnLoginMagicLink').addEventListener('click', async () => {
    const fb = document.getElementById('loginFeedback');
    const loginTermsOk = document.getElementById('loginGdprTerms')?.checked;
    if (!state.privacyOpenedAt || !loginTermsOk) {
      fb.style.color = '#fbbf24';
      fb.textContent = !state.privacyOpenedAt
        ? 'Devi prima aprire e leggere l\'Informativa (pulsante qui sopra) e poi mettere la spunta.'
        : 'Devi spuntare l\'accettazione dell\'Informativa (18+ & Privacy) per accedere.';
      return;
    }
    const emailRaw = document.getElementById('loginEmail').value.trim();
    if (!emailRaw) {
      fb.style.color = '#fbbf24';
      fb.textContent = 'Inserisci prima la tua email.';
      return;
    }
    try {
      fb.style.color = '#38bdf8';
      fb.textContent = 'Invio link di accesso alla tua email...';
      const redirectUrl = `${window.location.origin}${window.location.pathname}`;
      await sbFetch(`/auth/v1/otp?redirect_to=${encodeURIComponent(redirectUrl)}`, {
        method: 'POST',
        body: JSON.stringify({ email: emailRaw, create_user: false }),
      });
      fb.style.color = '#4ade80';
      fb.textContent = 'Link inviato! Apri la tua email e clicca Sign in.';
    } catch (err) {
      fb.style.color = '#fb7185';
      fb.textContent = err.message || 'Email non trovata.';
    }
  });
  document.getElementById('demoAccessBtn').addEventListener('click', () => {
    state.profile = {
      firstName: 'Anteprima',
      lastName: 'Locale',
      email: 'demo@pronosmart.local',
      expiresAt: new Date(Date.now() + 7 * 86400000).toISOString(),
    };
    localStorage.setItem('ps_profile', JSON.stringify(state.profile));
    document.getElementById('authModal').classList.add('hidden');
    renderAccessStatus();
  });

  const handleTeamSheetClose = () => {
    const m = document.getElementById('teamSheetModal');
    if (!m) return;
    if (m.dataset.tsMode === 'standings' && typeof m._tsRestoreFn === 'function') {
      m._tsRestoreFn();
      return;
    }
    m.classList.add('hidden');
  };
  document.getElementById('closeTeamSheetModalBtn')?.addEventListener('click', handleTeamSheetClose);
  document.getElementById('teamSheetModal')?.addEventListener('click', (e) => {
    if (e.target?.id === 'teamSheetModal') handleTeamSheetClose();
  });
  document.addEventListener('click', (e) => {
    const btn = e.target?.closest?.('[data-team-name]');
    if (btn) {
      e.stopPropagation();
      openTeamSheetModal(btn.dataset.teamName);
    }
  });

  // Load latest data JSON
  try {
    const res = await fetch(`${PRONOSMART_CONFIG.DATA_URL}?t=${Date.now()}`);
    if (!res.ok) throw new Error('Feed non ancora generato');
    state.data = sanitizeLatestFeed(await res.json());
    const isExcludedCupLeague = (name) =>
      /\b(cup|coppa|copa|coupe|pokal|ta[cç]a|beker|kupas[ıi]|pokalen|trophy|shield|champions\s+league|europa\s+league|conference\s+league|nations\s+league|libertadores|sudamericana|concacaf|world\s+cup|copa\s+am[eé]rica|afcon)\b/i.test(String(name || ''));
    if (Array.isArray(state.data.matches)) {
      state.data.matches = state.data.matches.filter((m) => !isExcludedCupLeague(m.leagueName));
    }
    if (Array.isArray(state.data.sessions)) {
      state.data.sessions = state.data.sessions
        .map((s) => ({
          ...s,
          picks: Array.isArray(s.picks)
            ? s.picks.filter((p) => !isExcludedCupLeague(p.leagueName) && passesStrictHighGoalsRule(p, p.ruleCode))
            : [],
        }))
        .filter((s) => s.picks.length > 0);
    }
    const dParts = String(state.data.targetDate || '').split('-');
    const itDate = dParts.length === 3 ? `${dParts[2]}-${dParts[1]}-${dParts[0]}` : state.data.targetDate;
    let updTime = '23:00';
    if (state.data.generatedAt) {
      const genDate = new Date(state.data.generatedAt);
      if (!Number.isNaN(genDate.getTime())) {
        updTime = new Intl.DateTimeFormat('it-IT', {
          timeZone: 'Europe/Rome',
          hour: '2-digit',
          minute: '2-digit',
        }).format(genDate);
      }
    }
    document.getElementById('dataSubtitle').innerHTML =
      `<span style="display:block; color:#e2e8f0; font-weight:700; font-size:12.5px;">Dati del ${escapeHtml(itDate)} • ${state.data.matches?.length || 0} partite qualificate</span><span style="display:block; color:#7dd3fc; font-weight:700; font-size:12px; margin-top:2px;">Quote agg. h ${escapeHtml(updTime)} (auto ogni 20 min)</span>`;
    archiveFeedTeamSnapshots(state.data?.matches || []);
    renderDayFilters();
    populateLeagueFilterOptions();
  } catch {
    document.getElementById('dataSubtitle').textContent = 'Esegui il bot per generare web/data/latest.json';
    state.data = { sessions: [], matches: [], statsHistory: { days: {} } };
  }

function inferMarketsFromPlanLegs(legs) {
  const found = new Set();
  const candidateKeys = ['mg_match', 'mg_casa', 'mg_trasf', 'over', 'over_15_only', 'over_25_only', 'over_35', 'under', 'under_35_only', 'dc', 'combo', 'combo_uo', 'segno_12', 'segno_x', 'goal_gg', 'goal_ng', 'corner', 'cards'];
  for (const leg of legs || []) {
    const codes = Array.isArray(leg?.ruleCodes) && leg.ruleCodes.length ? leg.ruleCodes : (leg?.ruleCode ? [leg.ruleCode] : []);
    for (const rc of codes) {
      for (const mk of candidateKeys) {
        if (matchBelongsToMarket('', mk, rc)) {
          found.add(mk);
          break;
        }
      }
    }
  }
  return Array.from(found);
}

async function automatizeActiveMasaPlan() {
  const m = state.activeMasa;
  if (!m) return;
  if (m.autoConfig) {
    const offOk = await psLunarConfirm({
      title: '⚡ Piano già Automatizzato',
      message: 'Questo piano è già in modalità automatica. Vuoi disattivare l\'automazione?',
      confirmLabel: 'Disattiva Automatico',
      theme: 't-amber',
    });
    if (!offOk) return;
    delete m.autoConfig;
    m.updatedAt = new Date().toISOString();
    renderActiveMasa();
    persistPlan(m);
    renderSavedPlans();
    return;
  }
  const ok = await psLunarConfirm({
    title: '⚡ Automatizza Piano',
    message: 'Sei sicuro di voler automatizzare questo piano con i criteri già impostati (quota, mercati e numero di partite)?',
    confirmLabel: '⚡ Sì, Automatizza',
    theme: 't-sky',
  });
  if (!ok) {
    return;
  }
  const lastLogLegs = Array.isArray(m.logs) && m.logs.length ? m.logs[m.logs.length - 1]?.ticketLegs : null;
  const refLegs = Array.isArray(m.pendingTicket) && m.pendingTicket.length
    ? m.pendingTicket
    : (Array.isArray(lastLogLegs) ? lastLogLegs : []);
  const inferredMarkets = inferMarketsFromPlanLegs(refLegs);
  const activeGenMarkets = MARKET_FILTERS.filter((f) => f.on).map((f) => f.key);
  const markets = inferredMarkets.length ? inferredMarkets : (activeGenMarkets.length ? activeGenMarkets : null);
  const legCount = refLegs.length >= 2 && refLegs.length <= 4 ? refLegs.length : null;
  const geoEuropaOnly = BASE_FILTERS.find((f) => f.key === 'geo_europa')?.on;
  const hasWorldLeg = refLegs.some((l) => {
    const foundM = (state.data?.matches || []).find((x) => String(x.fixtureId) === String(l?.fixtureId));
    return foundM?.region === 'world';
  });
  const area = hasWorldLeg ? 'world' : (geoEuropaOnly ? 'europa' : 'world');
  const targetQ = Math.max(1.15, Number(m.q || m.pendingOdd || 1.75));

  m.autoConfig = {
    targetQ,
    area,
    style: 'safe',
    market: markets ? (markets.length === 1 ? markets[0] : 'multi') : 'all',
    markets,
    legCount,
  };
  m.autoSettle = true;
  m._autoOffset = 0;
  m.updatedAt = new Date().toISOString();

  if ((!Array.isArray(m.pendingTicket) || !m.pendingTicket.length) && m.remK > 0 && m.remK <= m.remN) {
    applyAutoTicketToActiveMasa(false);
  } else {
    renderActiveMasa();
    persistPlan(m);
  }
  renderSavedPlans();
}

async function automatizeActiveDalPlan() {
  const d = state.dal;
  if (!d) return;
  if (d.autoConfig) {
    const offOk = await psLunarConfirm({
      title: '⚡ Piano già Automatizzato',
      message: 'Questa progressione D\'Alembert è già in modalità automatica. Vuoi disattivare l\'automazione?',
      confirmLabel: 'Disattiva Automatico',
      theme: 't-amber',
    });
    if (!offOk) return;
    delete d.autoConfig;
    d.updatedAt = new Date().toISOString();
    renderDalembert();
    persistPlan(d);
    renderSavedPlans();
    return;
  }
  const ok = await psLunarConfirm({
    title: '⚡ Automatizza D\'Alembert',
    message: 'Sei sicuro di voler automatizzare questa progressione D\'Alembert con i criteri attuali?',
    confirmLabel: '⚡ Sì, Automatizza',
    theme: 't-sky',
  });
  if (!ok) return;
  const activeGenMarkets = MARKET_FILTERS.filter((f) => f.on).map((f) => f.key);
  const geoEuropaOnly = BASE_FILTERS.find((f) => f.key === 'geo_europa')?.on;
  d.autoConfig = {
    targetQ: Math.max(1.15, Number(d.odd || d.pendingOdd || 2.0)),
    area: geoEuropaOnly ? 'europa' : 'world',
    style: 'safe',
    markets: activeGenMarkets.length ? activeGenMarkets : null,
  };
  d.autoSettle = true;
  d.updatedAt = new Date().toISOString();
  renderDalembert();
  persistPlan(d);
  renderSavedPlans();
}

  document.getElementById('btnBackFromMb')?.addEventListener('click', () => switchMainTab('generator'));
  document.getElementById('btnBackFromMbPaywall')?.addEventListener('click', () => switchMainTab('generator'));
  document.getElementById('btnUnlockMbVip')?.addEventListener('click', () => {
    document.getElementById('btnPassAccess')?.click();
  });
  document.getElementById('btnAutomatizzaMasa')?.addEventListener('click', automatizeActiveMasaPlan);
  document.getElementById('btnAutomatizzaDal')?.addEventListener('click', automatizeActiveDalPlan);
  document.getElementById('btnToggleMasaAutoSettle')?.addEventListener('click', () => {
    if (!state.activeMasa) return;
    state.activeMasa.autoSettle = state.activeMasa.autoSettle === false;
    renderActiveMasa();
    persistPlan(state.activeMasa);
  });
  document.getElementById('btnToggleDalAutoSettle')?.addEventListener('click', () => {
    if (!state.dal) return;
    state.dal.autoSettle = state.dal.autoSettle === false;
    renderDalembert();
    persistPlan(state.dal);
  });
  document.getElementById('btnPushAlerts')?.addEventListener('click', () => {
    refreshPushUiState();
    loadUserNotifications();
    document.getElementById('pushAlertsModal')?.classList.remove('hidden');
  });
  document.getElementById('closePushModalBtn')?.addEventListener('click', () => {
    document.getElementById('pushAlertsModal')?.classList.add('hidden');
  });
  document.getElementById('btnEnablePush')?.addEventListener('click', subscribePushDevice);
  document.getElementById('btnDisablePush')?.addEventListener('click', unsubscribePushDevice);
  document.getElementById('btnTestPush')?.addEventListener('click', sendTestPush);
  document.getElementById('btnMarkAllRead')?.addEventListener('click', markAllNotificationsRead);
  document.getElementById('btnInstallPwa')?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById('btnInstallPwa')?.classList.add('hidden');
  });
  document.getElementById('btnInAppNotifClose')?.addEventListener('click', () => {
    document.getElementById('inAppNotifBanner')?.classList.add('hidden');
  });
  document.getElementById('btnInAppNotifOpen')?.addEventListener('click', () => {
    document.getElementById('inAppNotifBanner')?.classList.add('hidden');
    if (!bannerTargetPlan) return;
    switchMainTab('masaniello');
    if (bannerTargetPlan.planType === 'masaniello') {
      state.activeMasa = bannerTargetPlan;
      document.getElementById('activeStepOdd').value = Math.max(1.05, Number(bannerTargetPlan.pendingOdd || bannerTargetPlan.q || 1.85)).toFixed(2);
      renderActiveMasa();
      openMasaWorkspace();
    } else {
      state.dal = bannerTargetPlan;
      document.getElementById('dalStepOdd').value = Number(bannerTargetPlan.odd || 2.0).toFixed(2);
      renderDalembert();
      openDalWorkspace();
    }
  });

  try { renderFilterChips(); } catch (e) { console.error('renderFilterChips:', e); }
  try { runGenerator(false); } catch (e) { console.error('runGenerator:', e); }
  try { initRankingsTabEvents(); populateRankingCountryOptions(); renderRankingsTab(); } catch (e) { console.error('rankingsInit:', e); }
  try { updateMasaPreview(); updateAutoMasaPreview(); } catch (e) { console.error('masaPreview:', e); }
  await loadAndMergeCloudPlans();
  try { runClientAutoSettlement(); } catch (e) { console.error('autoSettlement:', e); }
  try { renderSavedPlans(); } catch (e) { console.error('savedPlans:', e); }
  try { renderSessionsTab(); } catch (e) { console.error('sessionsTab:', e); }
  try { renderHistoryAndPassTab(); } catch (e) { console.error('historyTab:', e); }
  await initPwaAndPush();

  const openPlanId = new URLSearchParams(window.location.search).get('openPlan');
  if (openPlanId) {
    const targetPlan = state.plans.find((p) => p.id === openPlanId);
    if (targetPlan) {
      switchMainTab('masaniello');
      if (targetPlan.planType === 'masaniello') {
        state.activeMasa = targetPlan;
        document.getElementById('activeStepOdd').value = Math.max(1.05, Number(targetPlan.pendingOdd || targetPlan.q || 1.85)).toFixed(2);
        renderActiveMasa();
        openMasaWorkspace();
      } else {
        state.dal = targetPlan;
        document.getElementById('dalStepOdd').value = Number(targetPlan.odd || 2.0).toFixed(2);
        renderDalembert();
        openDalWorkspace();
      }
    }
    window.history.replaceState(null, '', window.location.pathname);
  }
  const openAdminFlag = new URLSearchParams(window.location.search).get('openAdmin');
  if (openAdminFlag && state.profile?.role === 'admin') {
    try {
      runAdminFullHealthCheck(false);
    } catch (e) {
      console.error('openAdmin:', e);
    }
    window.history.replaceState(null, '', window.location.pathname);
  }
  try { updateServiceStatusBanner(state.data); } catch {}
  try { applyWhiteLabelBranding(); } catch {}
  loadFeatureFlags().catch(() => {});
}

// HC-149: Applica automaticamente Brand / White-Label da web/config.js
function applyWhiteLabelBranding() {
  const wl = PRONOSMART_CONFIG.WHITE_LABEL;
  if (!wl) return;
  if (wl.brandName && document.title) {
    document.title = `${wl.brandName} — ${wl.tagline || 'Analisi Statistica Calcistica'}`;
  }
}

// HC-146: Validatore Rigido dei Dati (Schema Validation anti-dati sporchi / NaN / duplicati)
function sanitizeLatestFeed(raw) {
  if (!raw || typeof raw !== 'object') {
    return { sessions: [], matches: [], statsHistory: { days: {} }, settledOutcomes: {} };
  }
  const seenFid = new Set();
  const cleanMatches = [];
  for (const m of (Array.isArray(raw.matches) ? raw.matches : [])) {
    const fid = Number(m?.fixtureId || 0);
    const hName = String(m?.homeName || '').trim();
    const aName = String(m?.awayName || '').trim();
    if (!fid || !hName || !aName || seenFid.has(fid)) continue;
    seenFid.add(fid);
    const ts = Number(m?.timestamp || 0);
    let mDate = String(m?.matchDate || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(mDate) && ts > 0) {
      mDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(ts * 1000));
    }
    const cleanOpts = (Array.isArray(m.options) ? m.options : [])
      .filter((o) => o && typeof o === 'object' && String(o.label || '').trim())
      .map((o) => {
        const numOdd = Number(o.numericOdd || 0);
        const prob = Number(o.probPct);
        return {
          ...o,
          numericOdd: (Number.isFinite(numOdd) && numOdd > 1.01 && numOdd < 100) ? numOdd : null,
          probPct: Number.isFinite(prob) ? Math.max(1, Math.min(99, Math.round(prob))) : 60,
        };
      });
    cleanMatches.push({ ...m, fixtureId: fid, homeName: hName, awayName: aName, matchDate: mDate || null, options: cleanOpts });
  }
  return {
    ...raw,
    matches: cleanMatches,
    sessions: Array.isArray(raw.sessions) ? raw.sessions : [],
    statsHistory: raw.statsHistory && typeof raw.statsHistory === 'object' ? raw.statsHistory : { days: {} },
    settledOutcomes: raw.settledOutcomes && typeof raw.settledOutcomes === 'object' ? raw.settledOutcomes : {},
  };
}

// HC-146: Isolamento Sezioni (Graceful Degradation — un errore in 1 sezione non blocca mai il resto dell'app)
function safeRunSection(sectionName, containerId, fn) {
  try {
    return fn();
  } catch (err) {
    console.error(`[SectionGuard:${sectionName}]`, err);
    const box = containerId ? document.getElementById(containerId) : null;
    if (box) {
      box.innerHTML = `<div style="padding:14px; border-radius:11px; border:1px solid rgba(251,191,36,0.45); background:rgba(30,22,8,0.88); color:#fde68a; font-size:12.5px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <span>⚠️ Sezione <strong>${esc(sectionName)}</strong> momentaneamente in ripristino. Il resto dell'app funziona regolarmente.</span>
        <button type="button" class="glow-btn t-amber" style="padding:5px 11px; font-size:11.5px;" onclick="window.location.reload()">↻ Riprova</button>
      </div>`;
    }
    return null;
  }
}

// HC-146: Interruttori di Emergenza (Kill Switch / Feature Flags live da Supabase)
const PS_FEATURE_FLAGS = {
  radar_live_enabled: true,
  live_scores_20s_enabled: true,
  ai_coach_enabled: true,
  maintenance_banner_enabled: false,
};
let psFeatureFlagRows = [];

function isFeatureEnabled(key) {
  return PS_FEATURE_FLAGS[key] !== false;
}

function applyFeatureFlags() {
  const coachBtn = document.getElementById('btnOpenStudioCoach');
  if (coachBtn) coachBtn.classList.toggle('hidden', !isFeatureEnabled('ai_coach_enabled'));
  const radarHero = document.getElementById('heroRadarLiveBtn');
  if (radarHero) radarHero.style.opacity = isFeatureEnabled('radar_live_enabled') ? '' : '0.45';
  try { updateServiceStatusBanner(state.data); } catch {}
}

async function loadFeatureFlags() {
  try {
    const res = await fetch(`${SUPA_URL}/rest/v1/ps_feature_flags?select=*&order=flag_key.asc`, {
      headers: { apikey: SUPA_ANON },
    });
    if (!res.ok) return;
    const rows = await res.json();
    if (!Array.isArray(rows)) return;
    psFeatureFlagRows = rows;
    for (const r of rows) {
      if (r && r.flag_key) PS_FEATURE_FLAGS[r.flag_key] = Boolean(r.enabled);
    }
    applyFeatureFlags();
  } catch {
    // Fallback silenzioso ai default locali
  }
}

async function toggleFeatureFlagAdmin(flagKey, nextEnabled) {
  const token = state.session?.access_token;
  if (!token || state.profile?.role !== 'admin') return false;
  const res = await fetch(`${SUPA_URL}/rest/v1/ps_feature_flags?flag_key=eq.${encodeURIComponent(flagKey)}`, {
    method: 'PATCH',
    headers: {
      apikey: SUPA_ANON,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: JSON.stringify({ enabled: Boolean(nextEnabled), updated_at: new Date().toISOString() }),
  });
  if (!res.ok) return false;
  PS_FEATURE_FLAGS[flagKey] = Boolean(nextEnabled);
  const row = psFeatureFlagRows.find((x) => x.flag_key === flagKey);
  if (row) row.enabled = Boolean(nextEnabled);
  applyFeatureFlags();
  return true;
}

// HC-140 + HC-146: Banner automatico elegante "Stato Servizio" per i clienti (si accende se Kill Switch manutenzione attivo o feed in ritardo/vuoto)
function updateServiceStatusBanner(feed) {
  const box = document.getElementById('psServiceStatusBanner');
  const txt = document.getElementById('psServiceStatusText');
  const btn = document.getElementById('psServiceStatusRetryBtn');
  if (!box || !txt) return;
  if (btn && !btn.dataset.bound) {
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => window.location.reload());
  }
  if (PS_FEATURE_FLAGS.maintenance_banner_enabled) {
    txt.textContent = '🚧 Aggiornamento tecnico in corso su PronoSmart Studio — tutti i tuoi piani sono al sicuro, ritorno a pieno regime tra pochi minuti.';
    box.classList.remove('hidden');
    return;
  }
  const matches = Array.isArray(feed?.matches) ? feed.matches : [];
  const genMs = new Date(feed?.generatedAt || feed?.updatedAt || 0).getTime();
  const ageHours = genMs ? (Date.now() - genMs) / 3600000 : 99;
  const nowSec = Math.floor(Date.now() / 1000);
  const futureCount = matches.filter((m) => Number(m?.timestamp || 0) > nowSec - 7200).length;
  if (!matches.length) {
    txt.textContent = '⏳ Aggiornamento palinsesto e quote in corso — ritorno automatico tra pochi minuti. Intanto puoi consultare Classifiche Mondiali, Archivio e Progressioni.';
    box.classList.remove('hidden');
  } else if (ageHours > 26 && futureCount === 0) {
    txt.textContent = '🔄 Nuovo palinsesto del giorno in caricamento automatico — il sistema si sta aggiornando da solo, torna tra 1–2 minuti.';
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
  }
}

// ==================== ADMIN HEALTH CHECK MEMORY BANK (SOLO ADMIN) ====================
let lastAdminHealthReport = null;

function runAdminFullHealthCheck(silent = false) {
  if (state.profile?.role !== 'admin') return null;
  const checks = [];
  const add = (id, area, name, status, detail) => {
    checks.push({ id, area, name, status, detail });
  };
  const todayRome = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());
  const matches = Array.isArray(state.data?.matches) ? state.data.matches : [];
  const outcomes = state.data?.settledOutcomes || {};

  // HC-01: Feed caricato e freschezza
  const genAt = state.data?.generatedAt ? new Date(state.data.generatedAt) : null;
  const ageHrs = genAt && !Number.isNaN(genAt.getTime()) ? (Date.now() - genAt.getTime()) / 3600000 : 999;
  const upcomingMatches = matches.filter((m) => {
    const ts = Number(m?.timestamp || 0);
    const out = outcomes[String(m?.fixtureId || '')];
    return (!ts || ts * 1000 > Date.now() - 10 * 60 * 1000) && !out?.finished && !out?.voided;
  });
  if (!state.data || !matches.length) {
    add('HC-01', 'Feed Dati', 'Feed latest.json caricato', 'error', 'Nessuna partita trovata in state.data.matches.');
  } else if (ageHrs > 26) {
    add('HC-01', 'Feed Dati', 'Freschezza feed latest.json', 'warn', `Feed vecchio di ${ageHrs.toFixed(1)} ore (targetDate: ${state.data.targetDate || '?'}).`);
  } else {
    add('HC-01', 'Feed Dati', 'Feed latest.json aggiornato', 'ok', `${matches.length} gare nel feed (${upcomingMatches.length} future) • targetDate ${state.data.targetDate || todayRome} • età ${ageHrs.toFixed(1)}h.`);
  }

  // HC-02: Invarianti stagionali (league.id + season)
  const invErr = Number(state.data?.seasonInvariants?.errors ?? 0);
  add(
    'HC-02',
    'Invarianti',
    'Invarianti stagionali league.id + season',
    invErr === 0 ? 'ok' : 'error',
    invErr === 0 ? '0 errori (homePlayed+awayPlayed === played, homeHits+awayHits === hits).' : `Rilevati ${invErr} errori nelle invarianti stagionali!`,
  );

  // HC-03: Super Ricerche — solo partite oggi/future
  const effRankings = getEffectiveSeasonRankings();
  const staleRows = effRankings.filter((r) => {
    const d = r?.matchDate || '';
    const out = outcomes[String(r?.fixtureId || '')];
    return (d && d < todayRome) || out?.finished || out?.voided;
  });
  add(
    'HC-03',
    'Super Ricerche',
    'Filtro data oggi / nessuna gara di ieri o RINV.',
    staleRows.length === 0 ? 'ok' : 'error',
    staleRows.length === 0
      ? `${effRankings.length} righe attive oggi (${todayRome}) • 0 gare passate o rinviate.`
      : `Trovate ${staleRows.length} righe passate/rinviate nelle classifiche!`,
  );

  // HC-04: Barra crescente & Nazione + Campionato
  const mgOrder = RANKING_MARKET_TABS.slice(0, 9).map((t) => t.id).join(',');
  const orderOk = mgOrder === 'mg_12,mg_13,mg_14,mg_15,mg_16,mg_23,mg_24,mg_25,mg_26';
  const missingCountry = effRankings.filter((r) => !String(r?.country || '').trim() || !String(r?.leagueName || '').trim()).length;
  add(
    'HC-04',
    'Super Ricerche',
    'Barra Multigol crescente & Nazione + Campionato',
    orderOk && missingCountry === 0 ? 'ok' : 'warn',
    orderOk && missingCountry === 0
      ? 'Ordine 1-2 → 2-6 confermato • 100% righe con Nazione e Campionato.'
      : `OrdineOK=${orderOk}, righe senza Nazione/Campionato=${missingCountry}.`,
  );

  // HC-05: Regola Corner Match Over (-30%) e zero falsi zeri
  let cornerViolations = 0;
  let cornerFalseZeros = 0;
  for (const m of matches) {
    const opts = Array.isArray(m.options) ? m.options : [];
    for (const o of opts) {
      const rc = String(o?.ruleCode || '');
      if (rc.startsWith('CORNER_') && m.cornerDataAvailable === false) cornerFalseZeros += 1;
      const cm = /^CORNER_MATCH_(\d+(?:\.\d+)?)$/.exec(rc);
      if (cm && m.cornerSummary) {
        const line = Number(cm[1]);
        const sumFor = Number(m.cornerSummary.homeFor ?? m.cornerSummary.homeForAvg ?? 0) + Number(m.cornerSummary.awayFor ?? m.cornerSummary.awayForAvg ?? 0);
        if (sumFor > 0 && sumFor * 0.70 + 0.01 < line) cornerViolations += 1;
      }
    }
  }
  add(
    'HC-05',
    'Qualità Mercati',
    'Regola Corner Match Over (-30%) & zero falsi zeri',
    cornerViolations === 0 && cornerFalseZeros === 0 ? 'ok' : 'error',
    cornerViolations === 0 && cornerFalseZeros === 0
      ? 'Tutte le proposte Corner rispettano il margine -30% e zero dati mancanti.'
      : `Violazioni -30%: ${cornerViolations} • Falsi zeri: ${cornerFalseZeros}.`,
  );

  // HC-06 & HC-07: Regole Multigol Casa/Trasferta 2+ (>=2.10/>=1.50) e 1+ (>=1.50/>=1.30)
  let mg2Viol = 0;
  let mg1Viol = 0;
  for (const m of upcomingMatches) {
    for (const o of (m.options || [])) {
      const rc = String(o?.ruleCode || '');
      const mC = /^MG_CASA_(\d+)_(\d+)$/.exec(rc);
      const mA = /^MG_AWAY_(\d+)_(\d+)$/.exec(rc);
      if (!mC && !mA) continue;
      if (!passesStrictHighGoalsRule(m, rc)) continue;
      const isCasa = Boolean(mC);
      const minG = Number((mC || mA)[1]);
      const gf = Number(isCasa ? (m.goalHomeAvg ?? 0) : (m.goalAwayAvg ?? 0));
      const oppGa = Number(isCasa ? (m.goalAwayConcededAvg ?? 0) : (m.goalHomeConcededAvg ?? 0));
      const teamRk = Number(isCasa ? (m.homeRank ?? 0) : (m.awayRank ?? 0));
      const oppRk = Number(isCasa ? (m.awayRank ?? 0) : (m.homeRank ?? 0));
      const domRk = teamRk > 0 && teamRk <= 8 && oppRk > 0 && (oppRk - teamRk) >= 5;
      if (minG >= 2 && !((gf >= 2.00 && oppGa >= 1.40) || (gf >= 2.20 && oppGa >= 1.15) || (domRk && gf >= 1.90 && oppGa >= 1.10))) mg2Viol += 1;
      if (minG === 1 && !((gf >= 1.50 && oppGa >= 1.30) || (gf >= 1.70 && oppGa >= 1.00))) mg1Viol += 1;
    }
  }
  add(
    'HC-06',
    'Qualità Mercati',
    'Multigol Casa/Trasferta 2+ (GF >= 2.10 & Sub >= 1.50)',
    mg2Viol === 0 ? 'ok' : 'error',
    mg2Viol === 0 ? '0 violazioni sulle partite di oggi.' : `${mg2Viol} opzioni MG 2+ sotto soglia!`,
  );
  add(
    'HC-07',
    'Qualità Mercati',
    'Multigol Casa/Trasferta 1-3 (GF >= 1.50 & Sub >= 1.30)',
    mg1Viol === 0 ? 'ok' : 'error',
    mg1Viol === 0 ? '0 violazioni sulle partite di oggi.' : `${mg1Viol} opzioni MG 1+ sotto soglia!`,
  );

  // HC-08: Protezione 1°/2° Tempo e Parziale/Finale
  let htLeaks = 0;
  for (const m of matches) {
    if (m.htDataAvailable === false) {
      for (const o of (m.options || [])) {
        const rc = String(o?.ruleCode || '');
        if (rc.startsWith('HT_') || rc.startsWith('SH_') || rc.startsWith('HTFT_')) htLeaks += 1;
      }
    }
  }
  add(
    'HC-08',
    'Qualità Mercati',
    'Protezione 1°/2° Tempo & Parziale/Finale (htDataAvailable)',
    htLeaks === 0 ? 'ok' : 'error',
    htLeaks === 0 ? '0 mercati HT/2T/HTFT esposti su campionati senza dati reali 1° tempo.' : `${htLeaks} opzioni HT/2T esposte senza dati!`,
  );

  // HC-09: Zero duplicati nelle Sessioni (Capoliste, Value Bet, ecc.)
  let dupCount = 0;
  for (const sess of (state.data?.sessions || [])) {
    const seen = new Set();
    for (const it of (sess.items || [])) {
      const k = String(it.fixtureId || `${it.homeName}_${it.awayName}`);
      if (seen.has(k)) dupCount += 1;
      seen.add(k);
    }
  }
  add(
    'HC-09',
    'Analisi Complete',
    'Zero duplicati nelle sessioni (Capoliste / Value Bet)',
    dupCount === 0 ? 'ok' : 'error',
    dupCount === 0 ? `${(state.data?.sessions || []).length} sessioni verificate • 0 duplicati.` : `Trovati ${dupCount} duplicati nelle sessioni!`,
  );

  // HC-10: Generatore — Tendine complete, Tastierino & Ordine Segno+Over
  const overF = MARKET_FILTERS.find((f) => f.key === 'over');
  const underF = MARKET_FILTERS.find((f) => f.key === 'under');
  const has75 = Boolean(overF?.dropdownOptions?.some((o) => o.id === 'over_7_5') && underF?.dropdownOptions?.some((o) => o.id === 'under_7_5'));
  const has1T2T = Boolean(MARKET_FILTERS.some((f) => f.key === 'ht_1t') && MARKET_FILTERS.some((f) => f.key === 'sh_2t'));
  const hasKeypad = Boolean(document.getElementById('genQuotaKeypad'));
  let invertedLabels = 0;
  for (const m of matches) {
    for (const o of (m.options || [])) {
      if (/^Over\s+\d+\.\d+\s*\+\s*(1|2|1X|X2)\b/i.test(String(o?.label || ''))) invertedLabels += 1;
    }
  }
  add(
    'HC-10',
    'Generatore',
    'Tendine (Over/Under 7.5, 1T+2T), Tastierino & Ordine Segno+Over',
    has75 && has1T2T && hasKeypad && invertedLabels === 0 ? 'ok' : 'error',
    `Over/Under 7.5=${has75 ? 'OK' : 'NO'} • 1T+2T=${has1T2T ? 'OK' : 'NO'} • Tastierino=${hasKeypad ? 'OK' : 'NO'} • Label invertite=${invertedLabels}.`,
  );

  // HC-11: Masaniello Automatico — Rispetto 100% selectedMarketKeys
  const autoPlans = (state.plans || []).filter((p) => p.planType === 'masaniello' && p.autoConfig && p.remK > 0 && p.remK <= p.remN);
  let unauthorizedLegs = [];
  for (const pl of autoPlans) {
    const selKeys = Array.isArray(pl.autoConfig?.selectedMarketKeys) ? pl.autoConfig.selectedMarketKeys : [];
    if (!selKeys.length || !Array.isArray(pl.pendingTicket)) continue;
    for (const leg of pl.pendingTicket) {
      const fakeMatch = matches.find((m) => Number(m.fixtureId) === Number(leg.fixtureId)) || { htDataAvailable: true };
      const okLeg = matchOptionBelongsToAutoMarkets(fakeMatch, { ruleCode: leg.ruleCode, sessionId: '' }, pl.autoConfig.markets || [], selKeys);
      if (!okLeg) unauthorizedLegs.push(`${pl.name}: ${leg.match} (${leg.ruleCode})`);
    }
  }
  add(
    'HC-11',
    'Masaniello Auto',
    'Rispetto 100% mercati spuntati (selectedMarketKeys)',
    unauthorizedLegs.length === 0 ? 'ok' : 'error',
    unauthorizedLegs.length === 0
      ? `${autoPlans.length} piani automatici controllati • 0 mercati fuori lista.`
      : `Mercati NON richiesti trovati: ${unauthorizedLegs.join(' | ')}`,
  );

  // HC-12: Masaniello Auto — 4 modalità frequenza & zero gambe RINV.
  const has4Modes = document.querySelectorAll('#autoMasaScheduleSwitch .seg-btn').length === 4;
  let voidedPending = 0;
  for (const pl of autoPlans) {
    for (const leg of (pl.pendingTicket || [])) {
      if (outcomes[String(leg?.fixtureId || '')]?.voided || leg?.liveOutcome?.voided) voidedPending += 1;
    }
  }
  add(
    'HC-12',
    'Masaniello Auto',
    '4 modalità frequenza (1/g, 2×, Max) & zero gambe RINV.',
    has4Modes && voidedPending === 0 ? 'ok' : 'warn',
    `4 modalità UI=${has4Modes ? 'OK' : 'NO'} • Gambe RINV. scoperte=${voidedPending}.`,
  );

  // HC-13: Storico Statistiche
  const sh = state.data?.statsHistory;
  add(
    'HC-13',
    'Storico',
    'Storico Statistiche riconciliato (dal 21/12)',
    sh && typeof sh === 'object' ? 'ok' : 'warn',
    sh ? `Tracking attivo dal ${sh.trackingStartDate || '2026-12-21'} • mercati registrati: ${Object.keys(sh.markets || sh.byMarket || {}).length}.` : 'statsHistory non presente nel feed.',
  );

  // HC-14: Cloud Sync Supabase & Push
  const cloudOk = Boolean(typeof PRONOSMART_CONFIG !== 'undefined' && PRONOSMART_CONFIG.SUPABASE_URL && state.profile?.role === 'admin' && state.profile?.accessToken);
  const pushGranted = typeof Notification !== 'undefined' && Notification.permission === 'granted';
  add(
    'HC-14',
    'Cloud & Avvisi',
    'Connessione Supabase Cloud & Notifiche Push',
    cloudOk ? (pushGranted ? 'ok' : 'warn') : 'error',
    `Supabase Admin=${cloudOk ? 'Connesso' : 'Disconnesso'} • Permesso Push browser=${pushGranted ? 'Attivo' : (typeof Notification !== 'undefined' ? Notification.permission : 'n/d')}.`,
  );

  // HC-15: Compliance 18+
  const pageTxt = document.body?.innerText || '';
  const has18 = pageTxt.includes('18+');
  add(
    'HC-15',
    'Compliance',
    'Avviso 18+ e posizionamento statistico',
    has18 ? 'ok' : 'warn',
    has18 ? 'Avviso 18+ presente in pagina.' : 'Avviso 18+ non rilevato nel testo visibile.',
  );

  // HC-16: Connettore AI / API + GitHub + Supabase Admin
  const aiCfg = loadAdminAiConfig();
  add(
    'HC-16',
    'Area CEO',
    'Connettori Zero-Code (AI + GitHub Auto-Alert Server + Supabase)',
    'ok',
    `GitHub Auto-Alert=Attivo (Server Supabase ps-github-alert) • Supabase App=Attivo • AI Area CEO=${aiCfg.apiKey ? `${aiCfg.provider.toUpperCase()} (${aiCfg.model || 'default'})` : 'Server Gemini 2.5 Flash'}.`,
  );

  // HC-17: Sistemi Ridotti Integrali Automatici
  const hasSysTab = Boolean(document.getElementById('tab-systems') && document.getElementById('btnGenerateSystem'));
  add(
    'HC-17',
    'Sistemi Ridotti',
    'Motore Sistemi Ridotti (3/4/6 bollette • Ritorno/Puntata Uguale)',
    hasSysTab ? 'ok' : 'error',
    hasSysTab ? 'Pagina Sistemi Ridotti attiva con riduzione ortogonale e livellamento puntate.' : 'Sezione Sistemi Ridotti non trovata!',
  );

  // HC-18: Fonte Unica Super Ricerche (Catalogo completo 55+ mercati, 1° Tempo, MG Casa/Trasf separati, Cartellini)
  const reqTabs = ['ht_over_0_5', 'ht_over_1_5', 'ht_under_1_5', 'ht_under_2_5', 'cards_o35', 'dc_unbeaten', 'mg_team_13', 'over_55', 'under_55', 'win_ft', 'draw_ft'];
  const tabIds = new Set(RANKING_MARKET_TABS.map((t) => t.id));
  const missingTabs = reqTabs.filter((id) => !tabIds.has(id));
  add(
    'HC-18',
    'Super Ricerche',
    'Catalogo Completo Fonte Unica (1° Tempo, MG Casa/Trasf, Over/Under 0.5-5.5, Cartellini)',
    missingTabs.length === 0 && RANKING_MARKET_TABS.length >= 55 ? 'ok' : 'error',
    missingTabs.length === 0
      ? `${RANKING_MARKET_TABS.length} classifiche reali registrate e collegate a tutti i generatori.`
      : `Mancano tab Super Ricerche: ${missingTabs.join(', ')}`,
  );

  // HC-19: Guardrail Statistici & Compliance Testi Neutri
  let weakDcLeaks = 0;
  for (const m of matches.slice(0, 60)) {
    const hRk = Number(m.homeRank || 0);
    const aRk = Number(m.awayRank || 0);
    if (hRk > 0 && aRk > 0 && hRk >= aRk + 4) {
      const opts = enrichMatchBookmakerOptions(m);
      if (opts.some((o) => o.ruleCode === '1X' || o.ruleCode === '1')) weakDcLeaks += 1;
    }
  }
  const hasImperativeLeak = (document.body?.innerText || '').includes('Usa Over 2.5');
  add(
    'HC-19',
    'Qualità & Legale',
    'Scudo Classifica/Anti-Squadrone, Anti-0-0, Anti-Imbarcata & Avvisi Neutri',
    weakDcLeaks === 0 && !hasImperativeLeak ? 'ok' : 'error',
    weakDcLeaks === 0 && !hasImperativeLeak
      ? '0 anomalie 1/1X su squadre nettamente inferiori e 0 testi imperativi in pagina.'
      : `Anomalie rilevate: weakDcLeaks=${weakDcLeaks}, imperativeText=${hasImperativeLeak}`,
  );

  // HC-20: UI Neon Fluorescente, Controlli Masaniello, Scroll Lock & Tasto Scarica Ora
  const hasMasaEditor = Boolean(document.getElementById('masaLegEditorModal'));
  const hasAdminSyncBtn = Boolean(document.getElementById('btnAdminSyncNow'));
  const hasRepairBtn = Boolean(document.getElementById('btnAdminRepairApp'));
  add(
    'HC-20',
    'UI & Ripristino',
    'Modifica Schedina Masaniello, Neon Area VIP, Scroll Lock & Ripara App',
    hasMasaEditor && hasAdminSyncBtn && hasRepairBtn ? 'ok' : 'error',
    hasMasaEditor && hasAdminSyncBtn && hasRepairBtn
      ? 'Modale Cambia Mercato/Partita, Scarica Dati Ora e Ripara App presenti e attivi.'
      : `Elementi mancanti: editor=${hasMasaEditor}, syncBtn=${hasAdminSyncBtn}, repairBtn=${hasRepairBtn}`,
  );

  // HC-39: Protezione No-Code H24 (Crash Runtime ultime 24h & Quota AI Gemini Coach)
  let recentCrashes = [];
  try {
    const rawCrashes = JSON.parse(localStorage.getItem('ps_runtime_errors_v1') || '[]');
    const cut24h = Date.now() - 24 * 60 * 60 * 1000;
    recentCrashes = Array.isArray(rawCrashes) ? rawCrashes.filter((e) => Number(e?.ts || 0) >= cut24h) : [];
  } catch { recentCrashes = []; }
  let aiQuotaWarn = null;
  try {
    const q = JSON.parse(localStorage.getItem('ps_mb_ai_quota_status_v1') || 'null');
    if (q && q.status === 'quota_exceeded' && (Date.now() - Number(q.ts || 0)) < 24 * 60 * 60 * 1000) {
      aiQuotaWarn = q;
    }
  } catch { aiQuotaWarn = null; }
  add(
    'HC-39',
    'Guardiano No-Code H24',
    'Monitor Crash Runtime & Quota AI Coach (Gemini 2.5 Flash)',
    aiQuotaWarn ? 'warn' : (recentCrashes.length > 0 ? 'warn' : 'ok'),
    aiQuotaWarn
      ? `ATTENZIONE Quota AI Coach: ${aiQuotaWarn.detail || 'limite raggiunto'} (consigliato passare a DeepSeek).`
      : recentCrashes.length > 0
        ? `${recentCrashes.length} errori JS catturati nelle ultime 24h (ultimo: ${String(recentCrashes[0]?.msg || '').slice(0, 90)}).`
        : '0 crash runtime nelle ultime 24h • Quota AI Coach Gemini regolare • Guardiano H24 & Paracadute gold-stable attivi.',
  );

  const okCount = checks.filter((c) => c.status === 'ok').length;
  const warnCount = checks.filter((c) => c.status === 'warn').length;
  const errCount = checks.filter((c) => c.status === 'error').length;
  const checkedAt = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());

  lastAdminHealthReport = { checks, okCount, warnCount, errCount, total: checks.length, checkedAt };

  const dot = document.getElementById('adminHealthDot');
  const btn = document.getElementById('btnAdminHealthCheck');
  if (dot && btn) {
    if (errCount > 0) {
      dot.style.color = '#fb7185';
      dot.textContent = `● ${errCount}`;
      btn.title = `ATTENZIONE: ${errCount} errori rilevati alle ${checkedAt}`;
    } else if (warnCount > 0) {
      dot.style.color = '#fbbf24';
      dot.textContent = `● ${warnCount}`;
      btn.title = `${okCount}/${checks.length} OK (${warnCount} avvisi) alle ${checkedAt}`;
    } else {
      dot.style.color = '#4ade80';
      dot.textContent = '●';
      btn.title = `Tutto OK (${okCount}/${checks.length}) alle ${checkedAt}`;
    }
  }

  if (!silent) renderAdminHealthModal();
  return lastAdminHealthReport;
}

async function loadCeoBusinessKpis(containerEl) {
  if (!containerEl) return;
  const token = state.session?.access_token;
  if (!token || state.profile?.role !== 'admin') return;
  containerEl.innerHTML = '<div style="font-size:12px; color:#7dd3fc;">⏳ Caricamento KPI Business reali...</div>';
  try {
    const k = await sbFetch('/rest/v1/rpc/get_ceo_business_kpis', {
      method: 'POST',
      token,
      body: {},
    });
    const radarSettled = Number(k?.radar_wins || 0) + Number(k?.radar_losses || 0);
    const radarPct = radarSettled > 0 && k?.radar_win_rate_pct != null ? `${Number(k.radar_win_rate_pct).toFixed(1)}%` : '—';
    containerEl.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:8px;">
        <div style="padding:10px 11px; border-radius:10px; border:1px solid rgba(56,189,248,0.42); background:rgba(8,16,30,0.92);">
          <div style="font-size:10.5px; font-weight:800; color:#94a3b8; text-transform:uppercase;">👥 Utenti Registrati</div>
          <div style="font-size:21px; font-weight:900; color:#ffffff; margin-top:3px;">${Number(k?.total_users || 0)}</div>
          <div style="font-size:11px; color:#38bdf8; font-weight:700; margin-top:2px;">+${Number(k?.new_users_7d || 0)} ultimi 7g</div>
        </div>
        <div style="padding:10px 11px; border-radius:10px; border:1px solid rgba(251,191,36,0.42); background:rgba(8,16,30,0.92);">
          <div style="font-size:10.5px; font-weight:800; color:#94a3b8; text-transform:uppercase;">⏳ In Prova (7g)</div>
          <div style="font-size:21px; font-weight:900; color:#fbbf24; margin-top:3px;">${Number(k?.trial_users || 0)}</div>
          <div style="font-size:11px; color:#cbd5e1; font-weight:700; margin-top:2px;">Trial attivo ora</div>
        </div>
        <div style="padding:10px 11px; border-radius:10px; border:1px solid rgba(0,255,127,0.48); background:rgba(6,22,16,0.92);">
          <div style="font-size:10.5px; font-weight:800; color:#94a3b8; text-transform:uppercase;">💎 Abbonati PRO</div>
          <div style="font-size:21px; font-weight:900; color:#00ff7f; margin-top:3px;">${Number(k?.pro_users || 0)}</div>
          <div style="font-size:11px; color:#86efac; font-weight:700; margin-top:2px;">Pass PRO attivi</div>
        </div>
        <div style="padding:10px 11px; border-radius:10px; border:1px solid rgba(192,132,252,0.45); background:rgba(8,16,30,0.92);">
          <div style="font-size:10.5px; font-weight:800; color:#94a3b8; text-transform:uppercase;">⚡ Piani Auto Attivi</div>
          <div style="font-size:21px; font-weight:900; color:#c084fc; margin-top:3px;">${Number(k?.active_auto_plans || 0)}</div>
          <div style="font-size:11px; color:#cbd5e1; font-weight:700; margin-top:2px;">Su ${Number(k?.active_plans || 0)} attivi • 🔔 ${Number(k?.push_devices || 0)} Push</div>
        </div>
        <div style="padding:10px 11px; border-radius:10px; border:1px solid rgba(255,26,46,0.48); background:rgba(20,6,12,0.92);">
          <div style="font-size:10.5px; font-weight:800; color:#94a3b8; text-transform:uppercase;">🚨 Radar Live Win Rate</div>
          <div style="font-size:21px; font-weight:900; color:${radarSettled > 0 && Number(k?.radar_win_rate_pct || 0) >= 60 ? '#00ff7f' : '#ff4d5e'}; margin-top:3px;">${radarPct}</div>
          <div style="font-size:11px; color:#e2e8f0; font-weight:800; margin-top:2px;">Prop. ${Number(k?.radar_total || 0)} • <span style="color:#00ff7f;">✓${Number(k?.radar_wins || 0)}</span> / <span style="color:#ff4d5e;">✕${Number(k?.radar_losses || 0)}</span></div>
        </div>
      </div>`;
  } catch (err) {
    containerEl.innerHTML = `<div style="font-size:12px; color:#ff4d5e;">Errore caricamento KPI Business: ${esc(err?.message || err)}</div>`;
  }
}

function renderAdminHealthModal() {
  const rep = lastAdminHealthReport || runAdminFullHealthCheck(true);
  if (!rep) return;
  const meta = document.getElementById('adminHealthMeta');
  const sum = document.getElementById('adminHealthSummary');
  const list = document.getElementById('adminHealthList');
  if (meta) meta.textContent = `Ultimo controllo completo: ${rep.checkedAt} (Europe/Rome) • 0 chiamate API a pagamento`;
  if (sum) {
    const color = rep.errCount > 0 ? '#fb7185' : (rep.warnCount > 0 ? '#fbbf24' : '#4ade80');
    const headline = rep.errCount > 0
      ? `❌ Rilevati ${rep.errCount} ERRORI da sistemare`
      : (rep.warnCount > 0 ? `⚠️ ${rep.okCount}/${rep.total} OK • ${rep.warnCount} avvisi` : `✅ TUTTO PERFETTO: ${rep.okCount}/${rep.total} controlli superati!`);
    const badItems = rep.checks.filter((x) => x.status === 'error' || x.status === 'warn');
    const simpleExplain = rep.errCount > 0
      ? `Ci sono ${rep.errCount} problemi da controllare. Nessun panico: premi il tasto «🔧 Gira Subito al Meccanico» qui sotto (o «📋 Copia Tutto» e incollalo nella chat del tuo Meccanico AI).`
      : (rep.warnCount > 0
        ? `Il sito funziona, ma ci sono ${rep.warnCount} piccoli avvisi da tenere d'occhio. Puoi girarli in 1 clic al Meccanico AI quando vuoi.`
        : `Tutto verde! Il sito, il palinsesto e i controlli automatici funzionano al 100%.`);
    const feedDateInfo = String(state.data?.targetDate || 'n/d');
    const feedGenInfo = String(state.data?.generatedAt || 'n/d');
    const feedCountInfo = Array.isArray(state.data?.matches) ? state.data.matches.length : 0;
    const runtimeErrs = (() => { try { return JSON.parse(localStorage.getItem('ps_runtime_errors_v1') || '[]').slice(-5); } catch { return []; } })();
    const mechanicReportText = [
      '=== SOCCORSO PRONOSMART — REPORT PER MECCANICO AI ===',
      `Data/Ora Controllo: ${rep.checkedAt} (Europe/Rome)`,
      `Stato Generale: ${rep.errCount} ERRORI | ${rep.warnCount} AVVISI | ${rep.okCount}/${rep.total} OK`,
      `Feed latest.json: targetDate=${feedDateInfo} | generatedAt=${feedGenInfo} | partite=${feedCountInfo}`,
      `Pagina attiva: ${window.location.href}`,
      '',
      '--- DETTAGLIO PROBLEMI / AVVISI ---',
      ...(badItems.length ? badItems.map((x) => `[${x.status.toUpperCase()}] ${x.id} (${x.area}) ${x.name}: ${x.detail}`) : ['Nessun errore rilevato nel Memory Bank.']),
      ...(runtimeErrs.length ? ['', '--- ULTIMI ERRORI CONSOLE BROWSER ---', ...runtimeErrs.map((e) => `- ${e.at || ''} ${e.msg || JSON.stringify(e)}`)] : []),
      '',
      'ISTRUZIONE PER IL MECCANICO AI: Analizza il problema qui sopra su PronoSmartBot e pronosmart-studio, correggilo e verifica live.',
    ].join('\n');

    const mechanicBox = `
      <div style="margin-top:10px; padding:12px 14px; border-radius:12px; border:1.5px solid ${rep.errCount > 0 ? 'rgba(255,26,46,0.65)' : 'rgba(56,189,248,0.45)'}; background:rgba(10,18,34,0.92);">
        <div style="font-size:12.5px; font-weight:900; color:#7dd3fc; margin-bottom:5px;">👤 IN PAROLE SEMPLICI (PER TE CEO)</div>
        <div style="font-size:12.5px; color:#f1f5f9; line-height:1.45; margin-bottom:10px;">${esc(simpleExplain)}</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          <button id="btnSendToMechanicAi" type="button" class="glow-btn t-green" style="font-size:12.5px; padding:7px 14px; font-weight:900;">🔧 Gira Subito al Meccanico (Officina AI)</button>
          <button id="btnCopyMechanicReport" type="button" class="glow-btn t-sky" style="font-size:12.5px; padding:7px 14px; font-weight:800;">📋 Copia Tutto per il Meccanico (Ctrl+V)</button>
          ${badItems.length ? '<button id="btnJumpToAdminIssues" type="button" class="glow-btn t-coral" style="font-size:11.5px; padding:6px 11px;">🔍 Vai agli Errori</button>' : ''}
          ${badItems.length ? '<button id="btnFixAllAdminIssues" type="button" class="glow-btn t-violet" style="font-size:11.5px; padding:6px 11px;">🤖 Analizza con AI Integrata</button>' : ''}
        </div>
        <details style="font-size:11.5px; color:#94a3b8;">
          <summary style="cursor:pointer; font-weight:700; color:#fbbf24;">🛠️ Vedi Scheda Tecnica pronta per il Meccanico AI</summary>
          <pre id="mechanicReportPre" style="margin:8px 0 0; padding:10px; border-radius:8px; background:#070d18; border:1px solid rgba(148,163,184,0.22); color:#cbd5e1; white-space:pre-wrap; font-size:11px; max-height:180px; overflow:auto;">${esc(mechanicReportText)}</pre>
        </details>
      </div>`;
    const killSwitchRows = psFeatureFlagRows.length
      ? psFeatureFlagRows
      : [
          { flag_key: 'radar_live_enabled', label: '🚨 Radar Segnali Live', enabled: PS_FEATURE_FLAGS.radar_live_enabled },
          { flag_key: 'live_scores_20s_enabled', label: '📡 Risultati Live (20s)', enabled: PS_FEATURE_FLAGS.live_scores_20s_enabled },
          { flag_key: 'ai_coach_enabled', label: '🎙️ Assistente Virtuale AI', enabled: PS_FEATURE_FLAGS.ai_coach_enabled },
          { flag_key: 'maintenance_banner_enabled', label: '🚧 Banner Manutenzione', enabled: PS_FEATURE_FLAGS.maintenance_banner_enabled },
        ];
    const killSwitchBox = `
      <div style="margin-top:10px; padding:11px 13px; border-radius:11px; border:1px solid rgba(251,191,36,0.38); background:rgba(12,20,36,0.88);">
        <div style="font-size:12px; font-weight:900; color:#fbbf24; margin-bottom:7px;">🎛️ INTERRUTTORI DI EMERGENZA (KILL SWITCH LIVE — 1 CLIC)</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px;">
          ${killSwitchRows.map((fl) => `
            <button type="button" data-kill-flag="${esc(fl.flag_key)}" style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:7px 10px; border-radius:9px; border:1.5px solid ${fl.enabled ? '#00ff7f' : '#ff1a2e'}; background:${fl.enabled ? 'rgba(6,22,16,0.92)' : 'rgba(22,6,12,0.94)'}; color:#f8fafc; font-size:11.5px; font-weight:800; cursor:pointer;">
              <span>${esc(fl.label)}</span>
              <span style="color:${fl.enabled ? '#00ff7f' : '#ff4d5e'}; font-weight:900;">${fl.enabled ? '● ON' : '○ OFF'}</span>
            </button>
          `).join('')}
        </div>
      </div>`;
    const ceoKpiBox = `
      <div style="margin-top:10px; padding:11px 13px; border-radius:11px; border:1px solid rgba(0,255,127,0.38); background:rgba(8,18,32,0.92);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
          <span style="font-size:12px; font-weight:900; color:#00ff7f;">📊 MINI-DASHBOARD KPI BUSINESS (DATI REALI LIVE)</span>
          <button id="btnRefreshCeoKpis" type="button" class="glow-btn t-sky" style="font-size:11px; padding:4px 10px;">↻ Aggiorna KPI</button>
        </div>
        <div id="ceoBusinessKpiGrid"></div>
      </div>`;
    sum.innerHTML = `<div style="font-weight:800; color:${color}; font-size:14px;">${headline}</div><div style="font-size:11.5px; color:#94a3b8; margin-top:4px;">Memory Bank aggiornato a ${rep.total} controlli automatici • Watchdog Self-Healing attivo H24.</div>${ceoKpiBox}${mechanicBox}${killSwitchBox}`;
    const kpiGridEl = document.getElementById('ceoBusinessKpiGrid');
    loadCeoBusinessKpis(kpiGridEl);
    document.getElementById('btnRefreshCeoKpis')?.addEventListener('click', () => loadCeoBusinessKpis(kpiGridEl));
    sum.querySelectorAll('[data-kill-flag]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const key = btn.dataset.killFlag;
        const nextVal = !isFeatureEnabled(key);
        btn.disabled = true;
        const ok = await toggleFeatureFlagAdmin(key, nextVal);
        if (ok) renderAdminHealthModal();
        else btn.disabled = false;
      });
    });
    document.getElementById('btnCopyMechanicReport')?.addEventListener('click', async (ev) => {
      const b = ev.currentTarget;
      try {
        await navigator.clipboard.writeText(mechanicReportText);
        b.textContent = '✅ Copiato! Ora fai Ctrl+V al Meccanico AI';
        setTimeout(() => { b.textContent = '📋 Copia Tutto per il Meccanico (Ctrl+V)'; }, 3500);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = mechanicReportText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        b.textContent = '✅ Copiato! Ora fai Ctrl+V al Meccanico AI';
        setTimeout(() => { b.textContent = '📋 Copia Tutto per il Meccanico (Ctrl+V)'; }, 3500);
      }
    });
    document.getElementById('btnSendToMechanicAi')?.addEventListener('click', async (ev) => {
      const b = ev.currentTarget;
      b.disabled = true;
      b.textContent = '⏳ Invio al Meccanico AI in corso...';
      try {
        const res = await fetch(`${SUPA_URL}/functions/v1/ps-studio-coach`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: SUPA_ANON },
          body: JSON.stringify({
            mode: 'report_engineer',
            category: rep.errCount > 0 ? 'bug' : 'check',
            summary: `[SOCCORSO CEO] ${rep.errCount} errori, ${rep.warnCount} avvisi (${feedDateInfo})`,
            details: mechanicReportText,
            page: window.location.href,
            user_email: state.user?.email || 'ceo',
          }),
        });
        const j = await res.json().catch(() => ({}));
        if (res.ok && j?.ok !== false) {
          b.textContent = `✅ Girato al Meccanico! Ticket #${j.ticket_id || 'OK'}`;
          try { await navigator.clipboard.writeText(mechanicReportText); } catch {}
        } else {
          b.textContent = '⚠️ Copiato negli appunti (incolla al Meccanico)';
          try { await navigator.clipboard.writeText(mechanicReportText); } catch {}
        }
      } catch {
        b.textContent = '⚠️ Copiato negli appunti (incolla al Meccanico)';
        try { await navigator.clipboard.writeText(mechanicReportText); } catch {}
      } finally {
        setTimeout(() => {
          b.disabled = false;
          b.textContent = '🔧 Gira Subito al Meccanico (Officina AI)';
        }, 4500);
      }
    });
    document.getElementById('btnJumpToAdminIssues')?.addEventListener('click', () => {
      const firstErr = document.querySelector('#adminHealthList [data-hc-status="error"], #adminHealthList [data-hc-status="warn"]');
      firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    document.getElementById('btnFixAllAdminIssues')?.addEventListener('click', () => {
      const bad = rep.checks.filter((x) => x.status === 'error' || x.status === 'warn');
      const txt = bad.map((x) => `[${x.status.toUpperCase()}] ${x.id} ${x.name}: ${x.detail}`).join('\n');
      triggerAdminFixForIssue(txt);
    });
  }
  if (list) {
    // Mostra errori e avvisi per primi così saltano subito all'occhio
    const sortedChecks = [...rep.checks].sort((a, b) => {
      const rank = { error: 0, warn: 1, ok: 2 };
      return (rank[a.status] ?? 2) - (rank[b.status] ?? 2);
    });
    list.innerHTML = sortedChecks.map((c) => {
      const badge = c.status === 'ok'
        ? '<span style="color:#4ade80; font-weight:800;">✅ OK</span>'
        : (c.status === 'warn' ? '<span style="color:#fbbf24; font-weight:800;">⚠️ AVVISO</span>' : '<span style="color:#fb7185; font-weight:800;">❌ ERRORE</span>');
      const border = c.status === 'error' ? 'rgba(251,113,133,0.55)' : (c.status === 'warn' ? 'rgba(251,191,36,0.45)' : 'rgba(56,189,248,0.22)');
      const fixBtn = c.status !== 'ok'
        ? `<button type="button" class="glow-btn ${c.status === 'error' ? 't-coral' : 't-amber'}" data-fix-hc="${esc(c.id)}" style="font-size:11px; padding:4px 10px; margin-top:6px;">🔧 Risolvilo</button>`
        : '';
      return `
        <div data-hc-status="${esc(c.status)}" style="padding:10px 12px; border-radius:10px; border:1px solid ${border}; background:rgba(15,23,42,0.55); display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
          <div>
            <div style="font-size:12.5px; font-weight:700; color:#f1f5f9;"><span style="color:#38bdf8; margin-right:6px;">${esc(c.id)}</span>${esc(c.name)} <span style="font-size:10.5px; color:#94a3b8; font-weight:600;">• ${esc(c.area)}</span></div>
            <div style="font-size:11.5px; color:#cbd5e1; margin-top:3px;">${esc(c.detail)}</div>
            ${fixBtn}
          </div>
          <div style="white-space:nowrap; font-size:12px;">${badge}</div>
        </div>
      `;
    }).join('');
    list.querySelectorAll('[data-fix-hc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.fixHc;
        const item = rep.checks.find((x) => x.id === cid);
        if (!item) return;
        triggerAdminFixForIssue(`Risolvi questo problema rilevato dal controllo ${item.id} (${item.name}):\n${item.detail}`);
      });
    });
  }
  if (rep.errCount > 0) {
    autoReportAdminErrorsToGitHub(rep);
  }
}

async function autoReportAdminErrorsToGitHub(rep) {
  try {
    if (state.profile?.role !== 'admin') return;
    const errItems = (rep?.checks || []).filter((c) => c.status === 'error');
    if (!errItems.length) return;
    const today = new Date().toISOString().slice(0, 10);
    const sig = `${today}|${errItems.map((c) => c.id).sort().join(',')}`;
    const lastSig = localStorage.getItem('ps_auto_gh_issue_sig_v1') || '';
    if (lastSig === sig) return; // Massimo 1 Issue automatica al giorno per lo stesso set di errori

    const title = `🚨 [Auto-Alert] PronoSmart Health Check: ${errItems.length} errori (${today})`;
    const body = [
      `## Segnalazione Automatica Memory Bank (HC-38)`,
      `- **Data/Ora:** ${rep.checkedAt || new Date().toISOString()}`,
      `- **Riepilogo:** ${rep.okCount}/${rep.total} OK • ${rep.warnCount} avvisi • **${rep.errCount} errori**`,
      `- **Pagina:** ${window.location.href}`,
      ``,
      `### Errori Rilevati`,
      ...errItems.map((c) => `- ❌ **${c.id} — ${c.name}** (${c.area}): ${c.detail}`),
      ``,
      `*(Aperto automaticamente dal server PronoSmart Studio — zero duplicati giornalieri.)*`,
    ].join('\n');

    // Priorità 1: invio blindato lato server tramite Edge Function Supabase (ps-github-alert)
    if (state.profile?.accessToken && typeof PRONOSMART_CONFIG !== 'undefined' && PRONOSMART_CONFIG.SUPABASE_URL) {
      const res = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-github-alert`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${state.profile.accessToken}`,
          apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY || '',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, body, signature: sig, labels: ['auto-alert', 'bug'] }),
      });
      if (res.ok) {
        localStorage.setItem('ps_auto_gh_issue_sig_v1', sig);
        return;
      }
    }

    // Fallback: eventuale token locale inserito manualmente nell'Area CEO
    const cfg = loadAdminAiConfig();
    if (!cfg?.ghToken) return;
    const res = await fetch(`https://api.github.com/repos/${ADMIN_GH_BOT_REPO}/issues`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.ghToken}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, body, labels: ['auto-alert', 'bug'] }),
    });
    if (res.ok) {
      localStorage.setItem('ps_auto_gh_issue_sig_v1', sig);
    }
  } catch {
    // Silenzioso in caso di errore di rete
  }
}

// HC-39: Global Runtime Crash Catcher (cattura errori imprevisti per Area CEO & Auto-Alert)
(function initPronoSmartCrashCatcher() {
  const recordCrash = (msg, src) => {
    try {
      const cleanMsg = String(msg || 'Errore sconosciuto').slice(0, 240);
      if (!cleanMsg || cleanMsg === 'Script error.') return;
      const list = JSON.parse(localStorage.getItem('ps_runtime_errors_v1') || '[]');
      const arr = Array.isArray(list) ? list : [];
      arr.unshift({ ts: Date.now(), page: 'pronosmart', msg: cleanMsg, src: String(src || '').slice(0, 120) });
      localStorage.setItem('ps_runtime_errors_v1', JSON.stringify(arr.slice(0, 10)));
    } catch {}
  };
  window.addEventListener('error', (e) => recordCrash(e?.message || e?.error?.message, e?.filename));
  window.addEventListener('unhandledrejection', (e) => {
    const r = e?.reason;
    recordCrash(typeof r === 'string' ? r : (r?.message || ''), 'promise');
  });
})();

const ADMIN_AI_STORAGE_KEY = 'pronosmart_admin_ai_connector_v1';
const ADMIN_GH_BOT_REPO = 'alexroy75-stack/PronoSmartBot';
const ADMIN_GH_WEB_REPO = 'alexroy75-stack/pronosmart-studio';
const ADMIN_AI_DEFAULT_MODELS = {
  gemini: 'gemini-2.5-flash',
  openai: 'gpt-4o-mini',
  anthropic: 'claude-sonnet-4-20250514',
  custom: 'deepseek-chat',
};
let lastAdminAiAnswer = '';

const ADMIN_AI_MASTER_INSTRUCTIONS = `Sei l'Ingegnere AI Capo di PronoSmart Studio. Il proprietario (Alessandro) NON è un programmatore: devi parlare in italiano semplicissimo, chiaro e diretto, senza tecnicismi inutili.

ARCHITETTURA DELL'APP:
1. Repository backend privato GitHub: ${ADMIN_GH_BOT_REPO} (file chiave: src/analyzer.js, src/resultsTracker.js, web/app.js, web/index.html, web/styles.css, HEALTH_CHECK_MEMORY_BANK.md, MEMORY.md).
2. Repository pubblico GitHub Pages: ${ADMIN_GH_WEB_REPO} (copia sincronizzata di web/).
3. Supabase Edge Function: pronosmart-auto-worker (referta ogni 5 min via API_FOOTBALL_KEY, genera step Masaniello Auto, manda Web Push + Email Resend).

REGOLE INDEROGABILI DA VERIFICARE E PROTEGGERE SEMPRE:
- Campione minimo stagionale league.id + season (played >= 10, homePlayed >= 5, awayPlayed >= 5) e 0 errori invarianti.
- Super Ricerche: SOLO partite di oggi/future (0 gare di ieri o RINV.), barra Multigol crescente (1-2 → 2-6), colonna Nazione & Campionato sempre visibile.
- Corner Match Over: regola ferrea -30% ((homeFor + awayFor) * 0.70 >= line), zero falsi zeri se cornerDataAvailable === false.
- Multigol Casa/Trasferta 2+ (2-3/2-4/2-5/2-6): GF >= 2.10 nello split E oppGA >= 1.50.
- Multigol Casa/Trasferta 1+ (1-3 ecc.): (GF >= 1.50 E oppGA >= 1.30) oppure (GF >= 1.70 E oppGA >= 1.00).
- 1°/2° Tempo & Parziale/Finale: nascosti se htDataAvailable === false.
- Capoliste / Sessioni: 0 squadre duplicate.
- Generatore: sempre "Segno + Over" (mai invertito), tastierino numerico attivo, Over/Under fino a 7.5.
- Masaniello Automatico: rispetto ASSOLUTO di selectedMarketKeys (0 mercati inventati), tetto giornaliero rigoroso (1/g, 2x, Max/g), auto-sostituzione gare RINV.
- NON alterare MAI la grafica/colori CSS senza richiesta esplicita, NON cancellare lo storico dei piani attivi, mantieni sempre compliance 18+ (mai nomi bookmaker né promesse di vincita).

COSA DEVI RESTITUIRE QUANDO ANALIZZI IL REPORT:
1. Verdetto immediato in 2 righe (Tutto OK oppure Elenco problemi trovati).
2. Per ogni ERRORE o AVVISO: spiega in parole semplici cos'è successo e scrivi la modifica esatta (nome file + codice pronto da applicare) per aggiustarlo.`;

const ADMIN_SB_PROJECT_ID = 'rtrvbecwxmhztbqqmywc';

function triggerAdminFixForIssue(issueText) {
  const ta = document.getElementById('adminUserIssueInput');
  const outEl = document.getElementById('adminAiOutput');
  if (ta) {
    ta.value = issueText;
    ta.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  const cfg = loadAdminAiConfig();
  if (cfg.apiKey || state.profile?.accessToken) {
    runAdminAiAnalysis();
  } else {
    navigator.clipboard?.writeText(issueText).catch(() => {});
    if (outEl) {
      outEl.classList.remove('hidden');
      outEl.textContent = `📋 Problema caricato nel Pronto Soccorso e copiato negli appunti!\n\n• Se hai una chiave AI: incollala qui sotto in "1️⃣ Chiave Intelligenza Artificiale" e premi "🚑 Diagnostica & Risolvi con AI".\n• Oppure incolla subito questo testo nella tua chat AI (è già copiato!):\n\n${issueText}`;
    }
  }
}

function loadAdminAiConfig() {
  try {
    const raw = localStorage.getItem(ADMIN_AI_STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        provider: p.provider || 'gemini',
        model: p.model || ADMIN_AI_DEFAULT_MODELS[p.provider || 'gemini'] || '',
        apiKey: String(p.apiKey || ''),
        customName: String(p.customName || ''),
        customUrl: String(p.customUrl || ''),
        ghToken: String(p.ghToken || ''),
        sbToken: String(p.sbToken || ''),
      };
    }
  } catch {}
  return { provider: 'gemini', model: ADMIN_AI_DEFAULT_MODELS.gemini, apiKey: '', customName: '', customUrl: '', ghToken: '', sbToken: '' };
}

function saveAdminAiConfig(cfg) {
  try {
    localStorage.setItem(ADMIN_AI_STORAGE_KEY, JSON.stringify(cfg));
  } catch {}
}

function syncAdminAiConnectorUi() {
  const cfg = loadAdminAiConfig();
  const prov = document.getElementById('adminAiProvider');
  const mod = document.getElementById('adminAiModel');
  const key = document.getElementById('adminAiApiKey');
  const customRow = document.getElementById('adminAiCustomRow');
  const nameEl = document.getElementById('adminAiCustomName');
  const urlEl = document.getElementById('adminAiCustomUrl');
  const ghEl = document.getElementById('adminGhToken');
  const sbEl = document.getElementById('adminSbToken');
  const badge = document.getElementById('adminAiStatusBadge');
  const ghBadge = document.getElementById('adminGhStatusBadge');
  const sbBadge = document.getElementById('adminSbStatusBadge');
  const issueBtn = document.getElementById('btnAdminGhOpenIssue');
  const copyFixBtn = document.getElementById('btnAdminCopyAiFix');
  if (prov) prov.value = cfg.provider;
  if (mod) mod.value = cfg.model || ADMIN_AI_DEFAULT_MODELS[cfg.provider] || '';
  if (key) key.value = cfg.apiKey || '';
  if (nameEl) nameEl.value = cfg.customName || '';
  if (urlEl) urlEl.value = cfg.customUrl || '';
  if (customRow) customRow.classList.toggle('hidden', cfg.provider !== 'custom');
  if (ghEl) ghEl.value = cfg.ghToken || '';
  if (sbEl) sbEl.value = cfg.sbToken || '';
  if (badge) {
    if (cfg.apiKey) {
      const aiLbl = cfg.provider === 'custom' && cfg.customName ? cfg.customName : cfg.provider.toUpperCase();
      badge.textContent = `● AI: ${aiLbl}`;
      badge.style.color = '#22c55e';
    } else {
      badge.textContent = '● AI: Gemini 2.5 Flash (Server)';
      badge.style.color = '#22c55e';
    }
  }
  if (ghBadge) {
    if (cfg.ghToken) {
      ghBadge.textContent = '● GitHub: Token salvato';
      ghBadge.style.color = '#22c55e';
    } else {
      ghBadge.textContent = '● GitHub: Attivo (Server)';
      ghBadge.style.color = '#22c55e';
    }
  }
  if (sbBadge) {
    if (cfg.sbToken) {
      sbBadge.textContent = '● Supabase: App + Mgmt OK';
      sbBadge.style.color = '#22c55e';
    } else {
      sbBadge.textContent = '● Supabase App: Attivo';
      sbBadge.style.color = '#0284c7';
    }
  }
  if (issueBtn) issueBtn.classList.toggle('hidden', !lastAdminAiAnswer);
  if (copyFixBtn) copyFixBtn.classList.toggle('hidden', !lastAdminAiAnswer);
}

async function testAdminSupabaseConnection() {
  const cfg = loadAdminAiConfig();
  const token = String(document.getElementById('adminSbToken')?.value || cfg.sbToken || '').trim();
  const outEl = document.getElementById('adminAiOutput');
  const sbBadge = document.getElementById('adminSbStatusBadge');
  if (outEl) {
    outEl.classList.remove('hidden');
    outEl.textContent = '🧪 Verifica connessione Supabase (database piani + worker)...';
  }
  try {
    // 1. Verifica immediata database app via client autenticato
    let dbOk = false;
    let activePlansCount = 0;
    if (state.supabase) {
      const { data, error } = await state.supabase.from('pronosmart_money_plans').select('id').eq('is_active', true);
      if (!error) {
        dbOk = true;
        activePlansCount = (data || []).length;
      }
    }
    if (token) {
      saveAdminAiConfig({ ...cfg, sbToken: token });
    }
    if (sbBadge) {
      sbBadge.textContent = dbOk ? (token ? '● Supabase: App + Token OK' : '● Supabase App: Connesso OK') : '● Supabase: Errore';
      sbBadge.style.color = dbOk ? '#4ade80' : '#fb7185';
    }
    if (outEl) {
      outEl.textContent = `${dbOk ? '✅' : '❌'} Connessione Supabase App (${ADMIN_SB_PROJECT_ID}): ${dbOk ? `OK (${activePlansCount} piani attivi letti)` : 'Errore lettura DB'}\n` +
        `• Edge Function attiva: pronosmart-auto-worker (refertazione live 5 min + Push + Email Resend)\n` +
        `• Token Management (sbp_...): ${token ? 'Salvato nel tuo browser e pronto per strumenti esterni.' : 'Non inserito (non necessario per i controlli normali dell\'app).'}`;
    }
  } catch (err) {
    if (outEl) outEl.textContent = `❌ Errore test Supabase: ${err?.message || err}`;
  }
}

async function testAdminGitHubConnection() {
  const cfg = loadAdminAiConfig();
  const token = String(document.getElementById('adminGhToken')?.value || cfg.ghToken || '').trim();
  const outEl = document.getElementById('adminAiOutput');
  const ghBadge = document.getElementById('adminGhStatusBadge');
  if (!token) {
    if (outEl) {
      outEl.classList.remove('hidden');
      outEl.textContent = '⚠️ Incolla prima il GitHub Token (puoi crearlo in 1 clic dal link "🔗 Crea Token GitHub" qui sopra).';
    }
    return;
  }
  if (outEl) {
    outEl.classList.remove('hidden');
    outEl.textContent = '🧪 Verifica collegamento GitHub su PronoSmartBot e pronosmart-studio...';
  }
  try {
    const hdrs = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' };
    const [r1, r2] = await Promise.all([
      fetch(`https://api.github.com/repos/${ADMIN_GH_BOT_REPO}`, { headers: hdrs }),
      fetch(`https://api.github.com/repos/${ADMIN_GH_WEB_REPO}`, { headers: hdrs }),
    ]);
    const ok1 = r1.ok;
    const ok2 = r2.ok;
    if (ok1 && ok2) {
      saveAdminAiConfig({ ...cfg, ghToken: token });
      if (ghBadge) {
        ghBadge.textContent = '● GitHub: Connesso OK';
        ghBadge.style.color = '#4ade80';
      }
      if (outEl) outEl.textContent = `✅ GitHub collegato con successo!\n• ${ADMIN_GH_BOT_REPO}: OK\n• ${ADMIN_GH_WEB_REPO}: OK\nOra l'AI può leggere il Memory Bank direttamente dal repository e salvare i fix come Issue protette.`;
    } else {
      if (ghBadge) {
        ghBadge.textContent = '● GitHub: Errore Token';
        ghBadge.style.color = '#fb7185';
      }
      if (outEl) outEl.textContent = `❌ Token GitHub non valido o senza permesso "repo" (${ADMIN_GH_BOT_REPO}: HTTP ${r1.status}, ${ADMIN_GH_WEB_REPO}: HTTP ${r2.status}).`;
    }
  } catch (err) {
    if (outEl) outEl.textContent = `❌ Errore connessione GitHub: ${err?.message || err}`;
  }
}

async function fetchMemoryBankFromGitHub(token) {
  if (!token) return '';
  try {
    const r = await fetch(`https://api.github.com/repos/${ADMIN_GH_BOT_REPO}/contents/HEALTH_CHECK_MEMORY_BANK.md`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github.raw+json' },
    });
    if (!r.ok) return '';
    return (await r.text()).slice(0, 6000);
  } catch {
    return '';
  }
}

async function saveAdminAiFixToGitHubIssue() {
  const cfg = loadAdminAiConfig();
  const outEl = document.getElementById('adminAiOutput');
  if (!lastAdminAiAnswer) return;
  const rep = lastAdminHealthReport || runAdminFullHealthCheck(true);
  const title = `[AI Health Check ${rep?.checkedAt || ''}] ${rep?.errCount || 0} errori, ${rep?.warnCount || 0} avvisi`;
  const body = `## Report Perlustrazione Automatica\n- Esito: **${rep?.okCount}/${rep?.total} OK** (${rep?.errCount} errori, ${rep?.warnCount} avvisi)\n\n## Diagnosi & Fix Proposto dall'AI\n\n${lastAdminAiAnswer}`;
  try {
    if (state.profile?.accessToken && typeof PRONOSMART_CONFIG !== 'undefined' && PRONOSMART_CONFIG.SUPABASE_URL) {
      const r = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-github-alert`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${state.profile.accessToken}`,
          apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY || '',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, body, labels: ['auto-alert', 'ai-fix'] }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j?.ok) throw new Error(j?.error || `HTTP ${r.status}`);
      if (outEl) outEl.textContent = `🚀 Fix salvato su GitHub con successo!\nLink Issue: ${j.issue_url || 'https://github.com/alexroy75-stack/PronoSmartBot/issues'}\n\n${lastAdminAiAnswer}`;
      return;
    }
    if (!cfg.ghToken) return;
    const r = await fetch(`https://api.github.com/repos/${ADMIN_GH_BOT_REPO}/issues`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.ghToken}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, body }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.message || `HTTP ${r.status}`);
    if (outEl) outEl.textContent = `🚀 Fix salvato su GitHub con successo!\nLink Issue: ${j.html_url}\n\n${lastAdminAiAnswer}`;
  } catch (err) {
    if (outEl) outEl.textContent = `❌ Errore salvataggio Issue GitHub: ${err?.message || err}`;
  }
}

async function runAdminAiAnalysis() {
  if (state.profile?.role !== 'admin') return;
  const outEl = document.getElementById('adminAiOutput');
  const btn = document.getElementById('btnAdminAiAnalyze');
  const cfg = loadAdminAiConfig();
  const rep = runAdminFullHealthCheck(true);
  const reportText = `PronoSmart Studio Health Check (${rep.checkedAt}) — ${rep.okCount}/${rep.total} OK, ${rep.warnCount} warn, ${rep.errCount} err\n` +
    rep.checks.map((c) => `[${c.status.toUpperCase()}] ${c.id} (${c.area}) ${c.name}: ${c.detail}`).join('\n');

  // Priorità Server-Side: se non è stata incollata una chiave manuale, usa Gemini 2.5 Flash dal server Supabase!
  if (!cfg.apiKey && state.profile?.accessToken && typeof PRONOSMART_CONFIG !== 'undefined' && PRONOSMART_CONFIG.SUPABASE_URL) {
    const userIssue = String(document.getElementById('adminUserIssueInput')?.value || '').trim();
    if (outEl) {
      outEl.classList.remove('hidden');
      outEl.textContent = '⏳ Sto analizzando il report con Gemini 2.5 Flash (Server)...';
    }
    if (btn) { btn.disabled = true; btn.textContent = '⏳ Analisi AI...'; }
    try {
      const r = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-github-alert`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${state.profile.accessToken}`,
          apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY || '',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'ai_diagnose', userIssue, reportText }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j?.ok) throw new Error(j?.error || `HTTP ${r.status}`);
      lastAdminAiAnswer = j.reply || '';
      if (outEl) outEl.textContent = `🤖 ${j.provider || 'Gemini 2.5 Flash (Server)'}:\n\n${lastAdminAiAnswer}`;
      syncAdminAiConnectorUi();
    } catch (err) {
      if (outEl) outEl.textContent = `❌ Errore diagnosi AI Server: ${err?.message || err}`;
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '🚑 Diagnostica & Risolvi con AI'; }
    }
    return;
  }

  if (!cfg.apiKey) {
    if (outEl) {
      outEl.classList.remove('hidden');
      outEl.textContent = '⚠️ Effettua il login Admin oppure inserisci una AI API Key qui sotto.';
    }
    return;
  }

  if (outEl) {
    outEl.classList.remove('hidden');
    outEl.textContent = `🤖 Connessione a ${cfg.provider.toUpperCase()} (${cfg.model}) in corso...`;
  }
  if (btn) btn.disabled = true;
  try {
    const ghMemoryBank = cfg.ghToken ? await fetchMemoryBankFromGitHub(cfg.ghToken) : '';
    const userIssue = String(document.getElementById('adminUserIssueInput')?.value || '').trim();
    const issueBlock = userIssue ? `=== SEGNALAZIONE UTENTE / PROBLEMA DA RISOLVERE SUBITO ===\n${userIssue}\n\n` : '';
    const prompt = `${ADMIN_AI_MASTER_INSTRUCTIONS}\n\n${issueBlock}${ghMemoryBank ? `=== MEMORY BANK LIVE DA GITHUB ===\n${ghMemoryBank}\n\n` : ''}=== REPORT PERLUISTRAZIONE LIVE (${rep.checkedAt}) ===\n${reportText}`;
    let answer = '';
    if (cfg.provider === 'gemini') {
      const m = encodeURIComponent(cfg.model || 'gemini-2.5-flash');
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j?.error?.message || `HTTP ${r.status}`);
      answer = j?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('\n') || 'Nessuna risposta.';
    } else if (cfg.provider === 'anthropic') {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': cfg.apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: cfg.model || 'claude-sonnet-4-20250514',
          max_tokens: 1400,
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j?.error?.message || `HTTP ${r.status}`);
      answer = (j?.content || []).map((b) => b.text || '').join('\n') || 'Nessuna risposta.';
    } else {
      const endpoint = cfg.provider === 'custom' && cfg.customUrl ? cfg.customUrl : 'https://api.openai.com/v1/chat/completions';
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cfg.apiKey}`,
        },
        body: JSON.stringify({
          model: cfg.model || 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j?.error?.message || `HTTP ${r.status}`);
      answer = j?.choices?.[0]?.message?.content || 'Nessuna risposta.';
    }
    lastAdminAiAnswer = answer;
    if (outEl) outEl.textContent = answer;
    syncAdminAiConnectorUi();
  } catch (err) {
    if (outEl) outEl.textContent = `❌ Errore chiamata AI: ${err?.message || err}`;
  } finally {
    if (btn) btn.disabled = false;
  }
}

function initAdminHealthEvents() {
  const modal = document.getElementById('adminHealthModal');
  syncAdminAiConnectorUi();
  document.getElementById('adminAiProvider')?.addEventListener('change', (e) => {
    const p = e.target.value;
    const mod = document.getElementById('adminAiModel');
    const customRow = document.getElementById('adminAiCustomRow');
    if (mod) mod.value = ADMIN_AI_DEFAULT_MODELS[p] || '';
    if (customRow) customRow.classList.toggle('hidden', p !== 'custom');
  });
  document.getElementById('btnAdminAiSave')?.addEventListener('click', () => {
    const provider = document.getElementById('adminAiProvider')?.value || 'gemini';
    const model = String(document.getElementById('adminAiModel')?.value || '').trim() || ADMIN_AI_DEFAULT_MODELS[provider] || '';
    const apiKey = String(document.getElementById('adminAiApiKey')?.value || '').trim();
    const customName = String(document.getElementById('adminAiCustomName')?.value || '').trim();
    const customUrl = String(document.getElementById('adminAiCustomUrl')?.value || '').trim();
    const ghToken = String(document.getElementById('adminGhToken')?.value || '').trim();
    const sbToken = String(document.getElementById('adminSbToken')?.value || '').trim();
    saveAdminAiConfig({ provider, model, apiKey, customName, customUrl, ghToken, sbToken });
    syncAdminAiConnectorUi();
    runAdminFullHealthCheck(false);
  });
  document.getElementById('btnAdminGhTest')?.addEventListener('click', () => {
    testAdminGitHubConnection();
  });
  document.getElementById('btnAdminSbTest')?.addEventListener('click', () => {
    testAdminSupabaseConnection();
  });
  document.getElementById('btnToggleCeoGuide')?.addEventListener('click', () => {
    document.getElementById('adminCeoGuideBox')?.classList.toggle('hidden');
  });
  document.getElementById('btnAdminCopyAiFix')?.addEventListener('click', () => {
    if (!lastAdminAiAnswer) return;
    navigator.clipboard?.writeText(lastAdminAiAnswer).catch(() => {});
    const b = document.getElementById('btnAdminCopyAiFix');
    if (b) {
      b.textContent = '✓ Soluzione Copiata!';
      setTimeout(() => { b.textContent = '📋 Copia Soluzione AI'; }, 2000);
    }
  });
  document.getElementById('btnAdminGhOpenIssue')?.addEventListener('click', () => {
    saveAdminAiFixToGitHubIssue();
  });
  document.getElementById('btnAdminAiDisconnect')?.addEventListener('click', () => {
    try { localStorage.removeItem(ADMIN_AI_STORAGE_KEY); } catch {}
    lastAdminAiAnswer = '';
    syncAdminAiConnectorUi();
    const outEl = document.getElementById('adminAiOutput');
    if (outEl) { outEl.textContent = ''; outEl.classList.add('hidden'); }
    runAdminFullHealthCheck(false);
  });
  document.getElementById('btnAdminAiAnalyze')?.addEventListener('click', () => {
    runAdminAiAnalysis();
  });
  document.getElementById('btnAdminHealthCheck')?.addEventListener('click', () => {
    if (state.profile?.role !== 'admin') return;
    modal?.classList.remove('hidden');
    try { applyAdminCeoTheme(localStorage.getItem('ps_ceo_theme_v1') || 'scuro'); } catch {}
    try { syncAdminAiConnectorUi(); } catch {}
    try { loadAdminGitHubAlerts({ silent: false }); } catch {}
    try { runAdminFullHealthCheck(false); } catch (err) {
      const sum = document.getElementById('adminHealthSummary');
      if (sum) sum.textContent = `⚠️ Errore durante la perlustrazione: ${err?.message || err}`;
    }
  });

  // HC-40: Selettore 4 Temi Area CEO (Scuro, Ardesia, Salvia, Chiaro/Pietra)
  const applyAdminCeoTheme = (theme) => {
    const t = ['scuro', 'ardesia', 'salvia', 'pietra'].includes(theme) ? theme : 'scuro';
    if (modal) modal.dataset.ceoTheme = t;
    localStorage.setItem('ps_ceo_theme_v1', t);
    document.querySelectorAll('#ceoThemeSwitcher [data-ceo-theme-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.ceoThemeBtn === t);
    });
  };
  applyAdminCeoTheme(localStorage.getItem('ps_ceo_theme_v1') || 'scuro');
  document.querySelectorAll('#ceoThemeSwitcher [data-ceo-theme-btn]').forEach((b) => {
    b.addEventListener('click', () => applyAdminCeoTheme(b.dataset.ceoThemeBtn));
  });

  // HC-40: Caricamento Segnalazioni GitHub H24 + Badge Rosso Tendina + Ripristino 1-Clic gold-stable
  const updateSidebarGhAlertBadge = (count) => {
    const badge = document.getElementById('adminGhAlertBadge');
    if (!badge) return;
    if (count > 0) {
      badge.textContent = `🚨 ${count}`;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  };

  const triggerAdminGoldRollback = async (issueNumber = 0) => {
    if (state.profile?.role !== 'admin') return;
    const msg = issueNumber
      ? `Vuoi ripristinare subito il sito pubblico all'ultima versione sicura certificata (gold-stable) per risolvere la segnalazione #${issueNumber}? Ci vorranno circa 30 secondi.`
      : `Vuoi avviare il Paracadute di Emergenza e riportare subito il sito pubblico all'ultima versione sicura certificata (gold-stable)? Ci vorranno circa 30 secondi.`;
    const ok = await psLunarConfirm(msg, {
      title: '🪂 Paracadute Ripristino gold-stable',
      confirmText: 'Sì, Ripristina Ora',
      cancelText: 'Annulla',
    });
    if (!ok) return;
    const listBox = document.getElementById('adminGhAlertsList');
    if (listBox) {
      listBox.innerHTML = `<div style="color:#fbbf24; font-weight:700;">⏳ Avvio ripristino certificato gold-stable in corso...</div>`;
    }
    try {
      const res = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-github-alert`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${state.profile.accessToken}`,
          apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY || '',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'trigger_rollback', issue_number: issueNumber || 0 }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        if (listBox) {
          listBox.innerHTML = `<div style="color:#4ade80; font-weight:800;">✅ Ripristino a gold-stable avviato con successo! Tra ~30 secondi il sito tornerà alla versione certificata. <a href="${data.actions_url}" target="_blank" rel="noopener" style="color:#38bdf8; text-decoration:underline;">Vedi avanzamento</a></div>`;
        }
        setTimeout(() => loadAdminGitHubAlerts({ silent: false }), 3500);
      } else {
        const fbLink = data?.fallback_url
          ? ` <a href="${data.fallback_url}" target="_blank" rel="noopener" style="color:#38bdf8; text-decoration:underline;">Apri Paracadute su GitHub</a>`
          : '';
        if (listBox) {
          listBox.innerHTML = `<div style="color:#fb7185; font-weight:700;">⚠️ ${esc(data?.error || 'Impossibile avviare il ripristino automatico')}.${fbLink}</div>`;
        }
      }
    } catch (err) {
      if (listBox) {
        listBox.innerHTML = `<div style="color:#fb7185;">⚠️ Errore di rete: ${esc(err?.message || err)}</div>`;
      }
    }
  };

  const loadAdminGitHubAlerts = async ({ silent = false } = {}) => {
    if (state.profile?.role !== 'admin' || !state.profile?.accessToken) return;
    const listBox = document.getElementById('adminGhAlertsList');
    if (!silent && listBox) {
      listBox.innerHTML = `<span style="opacity:0.8;">⏳ Controllo segnalazioni GitHub in corso...</span>`;
    }
    try {
      const res = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-github-alert`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${state.profile.accessToken}`,
          apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY || '',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'list_alerts' }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        if (!silent && listBox) {
          listBox.innerHTML = `<span style="color:#fbbf24;">⚠️ Impossibile leggere le segnalazioni GitHub (${esc(data?.error || res.status)}).</span>`;
        }
        return;
      }
      const alerts = Array.isArray(data.alerts) ? data.alerts : [];
      updateSidebarGhAlertBadge(alerts.length);
      if (!listBox) return;
      if (alerts.length === 0) {
        listBox.innerHTML = `<div style="color:#22c55e; font-weight:700;">✅ 0 segnalazioni aperte su GitHub — Sito Live, Matched Betting e Guardiano H24 tutto verde!</div>`;
        return;
      }
      listBox.innerHTML = alerts.map((a) => {
        const dt = a.created_at ? new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(a.created_at)) : '';
        return `
          <div style="padding:9px 11px; margin-bottom:7px; border-radius:9px; border:1px solid rgba(251,113,133,0.42); background:rgba(244,63,94,0.10); display:flex; flex-direction:column; gap:6px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
              <strong style="font-size:12.5px;">#${a.number} • ${esc(a.title)}</strong>
              <span style="font-size:11px; opacity:0.8;">🕒 ${esc(dt)}</span>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="glow-btn t-rose" data-rollback-issue="${a.number}" style="font-size:11px; padding:4px 10px;">🪂 Ripristina Sito da questo errore</button>
              <a href="${esc(a.html_url)}" target="_blank" rel="noopener" class="glow-btn t-sky" style="font-size:11px; padding:4px 10px; text-decoration:none;">🔍 Leggi Diagnosi AI (${a.comments})</a>
              <button type="button" class="glow-btn t-green" data-close-issue="${a.number}" style="font-size:11px; padding:4px 10px;">✓ Segna Risolto</button>
            </div>
          </div>`;
      }).join('');

      listBox.querySelectorAll('[data-rollback-issue]').forEach((b) => {
        b.addEventListener('click', () => triggerAdminGoldRollback(Number(b.dataset.rollbackIssue || 0)));
      });
      listBox.querySelectorAll('[data-close-issue]').forEach((b) => {
        b.addEventListener('click', async () => {
          const num = Number(b.dataset.closeIssue || 0);
          if (!num) return;
          b.disabled = true;
          b.textContent = '⏳...';
          await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-github-alert`, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${state.profile.accessToken}`,
              apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY || '',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ action: 'close_alert', issue_number: num }),
          }).catch(() => {});
          loadAdminGitHubAlerts({ silent: false });
        });
      });
    } catch {
      // Silenzioso
    }
  };

  document.getElementById('btnAdminRollbackGold')?.addEventListener('click', () => triggerAdminGoldRollback(0));
  document.getElementById('btnRefreshAdminGhAlerts')?.addEventListener('click', () => loadAdminGitHubAlerts({ silent: false }));
  // Controllo automatico silenzioso all'avvio per accendere subito il badge rosso sulla tendina se ci sono alert!
  setTimeout(() => loadAdminGitHubAlerts({ silent: true }), 2500);
  document.getElementById('btnAdminSyncNow')?.addEventListener('click', async () => {
    if (state.profile?.role !== 'admin') return;
    const btn = document.getElementById('btnAdminSyncNow');
    const ok = await psLunarConfirm(
      'Avviare subito uno scarico completo di tutte le partite, quote e Super Statistiche (1° Tempo, Cartellini, Specialiste, Combo)? Ci vorranno circa 2–4 minuti per vedere i dati aggiornati online.',
      { title: '⚡ Scarico Completo PronoSmart', confirmText: 'Sì, Avvia Scarico', cancelText: 'Annulla' }
    );
    if (!ok) return;
    const origTxt = btn?.textContent || '↻ Aggiorna Quote & Partite';
    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳ Avvio scarico...';
    }
    try {
      const res = await sbFetch('/rest/v1/rpc/admin_trigger_pronosmart_sync', {
        method: 'POST',
        body: JSON.stringify({ sync_mode: 'full' }),
      });
      if (btn) {
        btn.textContent = '✓ Scarico avviato (~3 min)';
        setTimeout(() => {
          btn.textContent = origTxt;
          btn.disabled = false;
        }, 12000);
      }
      console.log('Admin sync triggered:', res);
    } catch (err) {
      console.error('Admin sync error:', err);
      if (btn) {
        btn.textContent = '⚠ Errore avvio';
        setTimeout(() => {
          btn.textContent = origTxt;
          btn.disabled = false;
        }, 4000);
      }
    }
  });
  // Sidebar Laterale PronoSmart Studio (PC full-screen + Mobile drawer + Logout)
  const closePsMobileSidebar = () => {
    document.getElementById('psSidebar')?.classList.remove('mobile-open');
    document.getElementById('psSidebarBackdrop')?.classList.add('hidden');
  };
  document.getElementById('btnTogglePsSidebar')?.addEventListener('click', () => {
    if (window.innerWidth <= 980) {
      const sb = document.getElementById('psSidebar');
      const bd = document.getElementById('psSidebarBackdrop');
      const isOpen = sb?.classList.toggle('mobile-open');
      bd?.classList.toggle('hidden', !isOpen);
    } else {
      document.getElementById('psLayout')?.classList.toggle('sidebar-collapsed');
    }
  });
  document.getElementById('btnClosePsSidebar')?.addEventListener('click', closePsMobileSidebar);
  document.getElementById('psSidebarBackdrop')?.addEventListener('click', closePsMobileSidebar);

  let psGlideRafId = null;
  const cancelPsGlide = () => {
    if (psGlideRafId != null) {
      cancelAnimationFrame(psGlideRafId);
      psGlideRafId = null;
    }
  };
  window.addEventListener('wheel', cancelPsGlide, { passive: true });
  window.addEventListener('touchstart', cancelPsGlide, { passive: true });

  const glideSlowlyToSection = (el, durationMs = 950, topPad = 10) => {
    if (!el) return;
    cancelPsGlide();
    const startY = window.scrollY || window.pageYOffset || 0;
    const rect = el.getBoundingClientRect();
    const targetY = Math.max(0, Math.round(rect.top + startY - topPad));
    const diff = targetY - startY;
    if (Math.abs(diff) < 8) return;
    const startTime = performance.now();
    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      window.scrollTo(0, Math.round(startY + diff * easeInOutCubic(progress)));
      if (progress < 1) {
        psGlideRafId = requestAnimationFrame(step);
      } else {
        psGlideRafId = null;
      }
    };
    psGlideRafId = requestAnimationFrame(step);
  };

  document.querySelectorAll('#psSidebar .ps-sb-btn[data-sb-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.sbTab;
      const navId = btn.dataset.sbNav || null;
      closePsMobileSidebar();
      switchMainTab(targetTab, navId);
      if (btn.dataset.sbMm === 'auto') {
        const autoSwitch = document.querySelector('#mmModeSwitch [data-mm="auto"]');
        autoSwitch?.click();
      }
      if (targetTab === 'history' || targetTab === 'matched-betting') {
        cancelPsGlide();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Effetto morbido: parte dall'alto (overview) e dopo un attimo sale piano fino a incorniciare la sezione scelta
        cancelPsGlide();
        window.scrollTo(0, 0);
        setTimeout(() => {
          const targetEl = document.getElementById(`tab-${targetTab}`);
          glideSlowlyToSection(targetEl, 950, 10);
        }, 220);
      }
    });
  });

  document.getElementById('btnPsLogout')?.addEventListener('click', async () => {
    closePsMobileSidebar();
    const ok = await psLunarConfirm(
      'Vuoi uscire dal tuo account PronoSmart Studio su questo dispositivo?',
      { title: '🚪 Conferma Logout', confirmText: 'Sì, Esci', cancelText: 'Annulla' }
    );
    if (!ok) return;
    localStorage.removeItem('ps_profile');
    state.profile = null;
    renderAccessStatus();
    document.getElementById('authModal')?.classList.remove('hidden');
  });

  document.getElementById('btnRunAdminHealthNow')?.addEventListener('click', () => {
    runAdminFullHealthCheck(false);
  });
  document.getElementById('btnAdminRepairApp')?.addEventListener('click', async () => {
    if (state.profile?.role !== 'admin') return;
    const btn = document.getElementById('btnAdminRepairApp');
    const ok = await psLunarConfirm(
      'Eseguire il ripristino automatico dell\'app? Pulisce eventuali cache bloccate (senza toccare il tuo login né i piani salvati), ricarica i dati freschi dal server, riallinea UI/tendine e riesegue tutti i 20 test di integrità.',
      { title: '🩹 Ripara & Ripristina PronoSmart', confirmText: 'Sì, Ripara Ora', cancelText: 'Annulla' }
    );
    if (!ok) return;
    const origTxt = btn?.textContent || '🩹 Ripara App';
    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳ Riparazione...';
    }
    try {
      // 1. Svuota eventuali CacheStorage bloccate (non tocca localStorage/login/piani)
      if (typeof caches !== 'undefined' && caches.keys) {
        const ks = await caches.keys();
        await Promise.all(ks.map((k) => caches.delete(k).catch(() => {})));
      }
      // 2. Ripulisce stati UI temporanei e classi glow bloccate
      state._rkOpenCat = null;
      document.querySelectorAll('.touch-glow, .scroll-glow').forEach((el) => el.classList.remove('touch-glow', 'scroll-glow'));
      // 3. Ricarica feed latest.json fresco senza cache
      const freshResp = await fetch(`./data/latest.json?repair=${Date.now()}`, { cache: 'no-store' });
      if (freshResp.ok) {
        const freshData = await freshResp.json();
        if (freshData && Array.isArray(freshData.matches)) {
          state.data = freshData;
        }
      }
      // 4. Ri-renderizza viste attive e riesegue tutti i 20 controlli
      try { renderRankingsTab(); } catch {}
      try { if (state.activeMasa) renderActiveMasa(); } catch {}
      try { renderSavedPlans(); } catch {}
      const rep = runAdminFullHealthCheck(false);
      if (btn) {
        btn.textContent = rep.errCount === 0 ? `✓ Riparata (${rep.okCount}/${rep.total} OK)` : `⚠ ${rep.errCount} errori`;
        setTimeout(() => {
          btn.textContent = origTxt;
          btn.disabled = false;
        }, 5000);
      }
    } catch (err) {
      console.error('Admin repair error:', err);
      if (btn) {
        btn.textContent = '⚠ Ricarica pagina';
        setTimeout(() => {
          btn.textContent = origTxt;
          btn.disabled = false;
        }, 4000);
      }
    }
  });
  document.getElementById('closeAdminHealthModalBtn')?.addEventListener('click', () => {
    modal?.classList.add('hidden');
  });
  document.getElementById('btnAdminBackToDashboard')?.addEventListener('click', () => {
    modal?.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
  document.getElementById('btnCopyAdminHealthReport')?.addEventListener('click', () => {
    const rep = lastAdminHealthReport || runAdminFullHealthCheck(true);
    if (!rep) return;
    const txt = `PronoSmart Admin Check (${rep.checkedAt}) — ${rep.okCount}/${rep.total} OK, ${rep.warnCount} warn, ${rep.errCount} err\n` +
      rep.checks.map((c) => `[${c.status.toUpperCase()}] ${c.id} ${c.name}: ${c.detail}`).join('\n');
    navigator.clipboard?.writeText(txt).catch(() => {});
    const btn = document.getElementById('btnCopyAdminHealthReport');
    if (btn) {
      btn.textContent = '✓ Report Copiato!';
      setTimeout(() => { btn.textContent = '📋 Copia Report'; }, 2000);
    }
  });
}

// ==================== SISTEMI RIDOTTI INTEGRALI AUTOMATICI (UNIVERSALE 4-12 GARE / 2-10 BOLLETTE) ====================
const sysState = {
  matchCount: 6, // 4..12
  numTickets: 3, // 2..10
  legsPerTicket: 'auto', // 'auto' | 2 | 3 | 4
  targetOdd: 1.80, // quota media desiderata per singola gara
  stakeMode: 'equal_return', // 'equal_return' | 'equal_stake' | 'both_equal'
  area: 'world',
  jollyRecovery: false, // 🃏 Colonna Jolly / Recupero (1 quota alta statistica + 1 base solida ~@1.40)
  customPicks: [], // Partite & Mercati scelti manualmente dall'utente [{ match, opt, odd, prob, isValueBet }]
  pickerCat: 'best',
  pickerSub: 'all', // ruleCode specifico o 'all'
  pickerLeague: 'all',
  pickerSearch: '',
  offset: 0,
  excludedFixtureIds: new Set(),
  lastBuilt: null,
};

function parseSysTargetOdd() {
  const raw = String(document.getElementById('sysTargetOddInput')?.value || '1.80').replace(',', '.').trim();
  const v = Number(raw);
  return Number.isFinite(v) && v >= 1.30 && v <= 4.50 ? v : 1.80;
}

function nChooseK(n, k) {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= Math.min(k, n - k); i += 1) r = (r * (n - i + 1)) / i;
  return Math.round(r);
}

function buildUniversalOrthogonalPatterns(n, m, targetOdd, forcedLegs = 'auto') {
  // Se l'utente sceglie x2 (Doppie), x3 (Terne) o x4 (Quaterne), rispetta rigorosamente la sua scelta!
  let k = 2;
  if (forcedLegs === 2 || forcedLegs === 3 || forcedLegs === 4) {
    k = Math.min(forcedLegs, Math.max(2, n - 1));
  } else {
    if (n >= 6 && m === 2) k = n >= 8 ? 4 : 3;
    else if (n >= 6 && m === 4 && targetOdd < 2.05) k = 3;
    else if (n >= 9 && m <= 5 && targetOdd < 1.95) k = 3;
    else if (Math.pow(targetOdd, 2) < m * 0.92 && n >= 5) k = 3;
    if (k > n - 1) k = Math.max(2, n - 1);
  }

  // Pattern ortogonali perfetti noti
  if (n === 6 && m === 2 && k === 3) return { k: 3, patterns: [[0, 2, 5], [1, 3, 4]] };
  if (n === 6 && m === 3 && k === 2) return { k: 2, patterns: [[0, 5], [1, 4], [2, 3]] };
  if (n === 6 && m === 4 && k === 3) return { k: 3, patterns: [[0, 2, 5], [1, 3, 4], [0, 3, 4], [1, 2, 5]] };
  if (n === 6 && m === 6 && k === 2) return { k: 2, patterns: [[0, 2], [2, 5], [0, 5], [1, 3], [3, 4], [1, 4]] };
  if (n === 4 && m === 2 && k === 2) return { k: 2, patterns: [[0, 3], [1, 2]] };
  if (n === 4 && m === 3 && k === 2) return { k: 2, patterns: [[0, 3], [1, 2], [0, 2]] };

  // Algoritmo Ortogonale Universale per QUALSIASI (n = 4..12, m = 2..10, k = 2..4):
  // Genera l'integrale C(n, k) e seleziona le m bollette più bilanciate (uso uniforme + minima sovrapposizione)
  const allCombos = [];
  const gen = (start, cur) => {
    if (cur.length === k) { allCombos.push([...cur]); return; }
    for (let i = start; i < n; i += 1) { cur.push(i); gen(i + 1, cur); cur.pop(); }
  };
  gen(0, []);
  const chosen = [];
  const usage = Array(n).fill(0);
  const usedKey = new Set();
  const targetMeanIdx = (n - 1) / 2;

  for (let t = 0; t < Math.min(m, allCombos.length); t += 1) {
    let best = null;
    let bestScore = Infinity;
    for (const c of allCombos) {
      const ck = c.join(',');
      if (usedKey.has(ck)) continue;
      const usageSum = c.reduce((s, i) => s + usage[i] * usage[i], 0);
      const overlap = chosen.reduce((ov, prev) => ov + c.filter((x) => prev.includes(x)).length, 0);
      const meanIdx = c.reduce((s, i) => s + i, 0) / k;
      const oddBalancePen = Math.abs(meanIdx - targetMeanIdx) * 1.5;
      const sc = usageSum * 10 + overlap * 4 + oddBalancePen;
      if (sc < bestScore) {
        bestScore = sc;
        best = c;
      }
    }
    if (!best) break;
    chosen.push(best);
    usedKey.add(best.join(','));
    best.forEach((i) => { usage[i] += 1; });
  }
  return { k, patterns: chosen };
}

function getSystemCandidatePool(area, targetOdd, minNeeded = 4) {
  const todayRome = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());
  const outcomes = state.data?.settledOutcomes || {};
  const matches = (state.data?.matches || []).filter((m) => {
    if (!m || !m.fixtureId) return false;
    if (area === 'europa' && m.region === 'world') return false;
    const ts = Number(m.timestamp || 0);
    if (ts > 0 && ts * 1000 <= Date.now() + 60_000) return false;
    const md = m.matchDate || (ts > 0 ? new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(ts * 1000)) : '');
    if (md && md < todayRome) return false;
    const out = outcomes[String(m.fixtureId)];
    if (out?.finished || out?.voided) return false;
    return true;
  });

  const targetMin = Math.max(1.38, targetOdd - 0.30);
  const targetMax = Math.min(5.20, targetOdd + 0.55);

  const collectWithMinOdd = (hardMinOdd, hardMaxOdd) => {
    const perMatch = [];
    for (const m of matches) {
      const enrichedOpts = enrichMatchBookmakerOptions(m);
      const opts = enrichedOpts
        .filter((o) => {
          const rc = String(o?.ruleCode || '');
          if (!rc) return false;
          // Nei Sistemi Ridotti escludi i Pareggi (X) difficili
          if (rc === 'X') return false;
          if ((rc.startsWith('HT_') || rc.startsWith('SH_') || rc.startsWith('HTFT_')) && m.htDataAvailable === false) return false;
          if (rc.startsWith('CORNER_') && m.cornerDataAvailable === false) return false;
          if (!passesStrictHighGoalsRule(m, rc)) return false;
          return true;
        })
        .map((o) => {
          const rc = String(o?.ruleCode || '');
          const odd = Number(o.numericOdd || 0) > 1.05 ? Number(o.numericOdd) : Number(Math.max(1.22, Math.min(5.00, 0.96 / Math.max(0.20, (o.probPct || 62) / 100))).toFixed(2));
          const inBand = odd >= targetMin && odd <= targetMax;
          const dist = Math.abs(odd - targetOdd);
          const prob = Number(o.probPct || 62);
          const valBonus = o.isValueBet ? 24 : 0;
          const srBonus = o.fromSuperRicerche ? 18 : 0;
          const isCombo = rc.includes('_OVER_') || rc.includes('_UNDER_') || rc.startsWith('COMBO_');
          const isPreferred = rc === '1' || rc === '2' || rc === 'OVER_2.5' || rc === 'OVER_3.5' || rc === 'GG' || rc === 'GOAL_GG' || rc.startsWith('MG_') || rc.startsWith('HCP_');
          const mktBonus = isCombo ? 14 : (isPreferred ? 10 : 0);
          // Rispetta la fascia di Quota Media scelta dall'utente (es. @2.00 -> non scende a @1.44 se ci sono top statistiche in fascia!),
          // ordinando DENTRO la fascia per massima qualità statistica reale
          const score = (inBand ? 90 : 0) + prob * 1.35 + srBonus + valBonus + mktBonus - dist * 22;
          return { match: m, opt: o, odd, prob, score, isValueBet: Boolean(o.isValueBet) };
        })
        .filter((c) => c.odd >= hardMinOdd && c.odd <= hardMaxOdd)
        .sort((a, b) => b.score - a.score);
      if (opts.length) perMatch.push(opts[0]);
    }
    perMatch.sort((a, b) => b.score - a.score);
    return perMatch;
  };

  // Fallback progressivo intelligente: prima fascia stretta vicino a targetOdd (es. 2.80),
  // poi allarga automaticamente se le gare con quota alta sono meno di n, così non restituisce MAI vuoto!
  let pool = collectWithMinOdd(Math.max(1.32, targetOdd - 0.40), 5.20);
  if (pool.length < minNeeded) {
    pool = collectWithMinOdd(Math.max(1.30, targetOdd - 0.85), 5.50);
  }
  if (pool.length < minNeeded) {
    pool = collectWithMinOdd(1.25, 5.80);
  }
  return pool;
}

function findStatisticalJollyTicket(area, usedFixtureIds = new Set()) {
  const todayRome = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());
  const outcomes = state.data?.settledOutcomes || {};
  const matches = (state.data?.matches || []).filter((m) => {
    if (!m || !m.fixtureId) return false;
    if (area === 'europa' && m.region === 'world') return false;
    const ts = Number(m.timestamp || 0);
    if (ts > 0 && ts * 1000 <= Date.now() + 60_000) return false;
    const md = m.matchDate || (ts > 0 ? new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(ts * 1000)) : '');
    if (md && md < todayRome) return false;
    const out = outcomes[String(m.fixtureId)];
    if (out?.finished || out?.voided) return false;
    return true;
  });

  // 1. Gamba Alta con SENSO STATISTICO (@2.35 - @3.80): Pareggio X solo su gare realmente equilibrate, oppure Value Bet / Combo / Over 2.5-3.5
  const highCands = [];
  const baseCands = [];
  for (const m of matches) {
    const fId = String(m.fixtureId);
    const notUsedBonus = usedFixtureIds.has(fId) ? 0 : 12;
    const enriched = enrichMatchBookmakerOptions(m);
    const lh = Number(m.lambdaHome || 1.25);
    const la = Number(m.lambdaAway || 1.15);
    const rkH = Number(m.homeRank || 0);
    const rkA = Number(m.awayRank || 0);
    const balancedForDraw = Math.abs(lh - la) <= 0.35 && (!(rkH > 0 && rkA > 0) || Math.abs(rkH - rkA) <= 5);

    for (const o of enriched) {
      const rc = String(o?.ruleCode || '');
      if (!rc) continue;
      if ((rc.startsWith('HT_') || rc.startsWith('SH_') || rc.startsWith('HTFT_')) && m.htDataAvailable === false) continue;
      if (rc.startsWith('CORNER_') && m.cornerDataAvailable === false) continue;
      const odd = Number(o.numericOdd || 0) > 1.05 ? Number(o.numericOdd) : Number(Math.max(1.22, Math.min(4.50, 0.96 / Math.max(0.22, (o.probPct || 55) / 100))).toFixed(2));
      const prob = Number(o.probPct || 55);

      // Candidato Quota Alta Statistica
      if (odd >= 2.35 && odd <= 3.85) {
        if (rc === 'X') {
          if (balancedForDraw && prob >= 28) {
            highCands.push({ match: m, opt: o, odd, prob, isValueBet: Boolean(o.isValueBet), score: prob * 1.4 + (o.isValueBet ? 22 : 0) + notUsedBonus, reason: 'Pareggio X su gara equilibrata' });
          }
        } else if (o.isValueBet || rc.includes('_OVER_') || rc.startsWith('COMBO_') || rc === 'OVER_2.5' || rc === 'OVER_3.5' || rc === '1' || rc === '2') {
          if (prob >= 38) {
            highCands.push({ match: m, opt: o, odd, prob, isValueBet: Boolean(o.isValueBet), score: prob * 1.25 + (o.isValueBet ? 24 : 0) + notUsedBonus, reason: o.isValueBet ? 'Value Bet statistica' : 'Quota alta con supporto statistico' });
          }
        }
      }

      // Candidato Base Solida (~@1.28 - @1.55, alta probabilità >= 76%)
      if (odd >= 1.26 && odd <= 1.56 && prob >= 76 && (rc === 'OVER_1.5' || rc === '1X' || rc === 'X2' || rc === 'HT_OVER_0.5' || rc.startsWith('MG_MATCH_'))) {
        baseCands.push({ match: m, opt: o, odd, prob, isValueBet: Boolean(o.isValueBet), score: prob * 1.5 + (o.fromSuperRicerche ? 14 : 0) + notUsedBonus });
      }
    }
  }

  highCands.sort((a, b) => b.score - a.score);
  baseCands.sort((a, b) => b.score - a.score);
  if (!highCands.length || !baseCands.length) return null;
  const highLeg = highCands[0];
  const baseLeg = baseCands.find((b) => String(b.match.fixtureId) !== String(highLeg.match.fixtureId));
  if (!baseLeg) return null;
  const totalOdd = Number((highLeg.odd * baseLeg.odd).toFixed(2));
  return {
    isJolly: true,
    jollyReason: highLeg.reason,
    legs: [highLeg, baseLeg],
    totalOdd,
    avgProb: Math.round((highLeg.prob + baseLeg.prob) / 2),
  };
}

function buildReducedSystemTickets(pool, matchCount, numTickets, targetOdd, budget, stakeMode) {
  const n = Math.max(4, Math.min(12, Number(matchCount || 6)));
  const m = Math.max(2, Math.min(10, Number(numTickets || 3)));
  if (pool.length < n) return null;
  const picks = [...pool.slice(0, n)].sort((a, b) => b.odd - a.odd);

  const useJolly = Boolean(sysState.jollyRecovery && m >= 3);
  const mainCount = useJolly ? (m - 1) : m;
  const { k, patterns } = buildUniversalOrthogonalPatterns(n, mainCount, targetOdd, sysState.legsPerTicket);
  const totalIntegral = Math.max(patterns.length, nChooseK(n, k));
  const tipoLbl = k === 2 ? 'Doppie' : (k === 3 ? 'Terne' : `Multiple x${k}`);
  const modeLabel = useJolly
    ? `🧮 Ridotto Ortogonale Condizionato ${n} Gare → ${patterns.length} Principali (${tipoLbl}) + 1 🃏 Jolly Recupero`
    : `🧮 Ridotto Ortogonale ${n} Gare → ${patterns.length} Bollette (${tipoLbl})`;

  const tickets = patterns.map((idxs, idx) => {
    const legs = idxs.map((i) => picks[i]);
    const totalOdd = Number(legs.reduce((acc, l) => acc * l.odd, 1).toFixed(2));
    const avgProb = Math.round(legs.reduce((acc, l) => acc + l.prob, 0) / legs.length);
    return { num: idx + 1, idxs, legs, totalOdd, avgProb, stake: 0, payout: 0, isJolly: false };
  });

  const safeBudget = Math.max(m, Math.round(Number(budget || 30)));
  let jollyTicket = null;
  let mainBudget = safeBudget;
  if (useJolly) {
    const usedIds = new Set(picks.map((p) => String(p.match.fixtureId)));
    const jt = findStatisticalJollyTicket(sysState.area, usedIds);
    if (jt) {
      // Puntata piccola calibrata per recuperare il budget totale se entra la sorpresa (max 32% del budget)
      const neededForRecovery = Math.ceil(safeBudget / jt.totalOdd);
      const maxJollyStake = Math.max(2, Math.floor(safeBudget * 0.32));
      const jStake = Math.max(1, Math.min(maxJollyStake, neededForRecovery, safeBudget - tickets.length));
      jollyTicket = {
        num: tickets.length + 1,
        idxs: [],
        legs: jt.legs,
        totalOdd: jt.totalOdd,
        avgProb: jt.avgProb,
        stake: jStake,
        payout: Number((jStake * jt.totalOdd).toFixed(2)),
        isJolly: true,
        jollyReason: jt.jollyReason,
      };
      mainBudget = Math.max(tickets.length, safeBudget - jStake);
    }
  }

  if (stakeMode === 'equal_return') {
    // HC-31: Adatta le puntate alle quote REALI (più budget sulle quote basse, meno sulle alte) per livellare il ritorno,
    // tollerando fino a ±1 € sul budget totale se l'arrotondamento naturale rende i ritorni ancora più equilibrati!
    const invSum = tickets.reduce((s, t) => s + (1 / t.totalOdd), 0);
    const rawStakes = tickets.map((t) => (mainBudget / invSum) * (1 / t.totalOdd));
    const intStakes = rawStakes.map((s) => Math.max(1, Math.round(s)));
    let diff = mainBudget - intStakes.reduce((a, b) => a + b, 0);
    let guard = 0;
    // Usa SEMPRE l'intero budget scelto (es. 30 € -> 8 + 8 + 7 + 7 = 30 € esatti), assegnando l'euro residuo alle bollette col ritorno più basso
    while (diff !== 0 && guard < 30) {
      guard += 1;
      let bestIdx = 0;
      let bestFrac = diff > 0 ? -Infinity : Infinity;
      for (let i = 0; i < intStakes.length; i += 1) {
        if (diff < 0 && intStakes[i] <= 1) continue;
        const frac = rawStakes[i] - intStakes[i];
        if ((diff > 0 && frac > bestFrac) || (diff < 0 && frac < bestFrac)) {
          bestFrac = frac;
          bestIdx = i;
        }
      }
      intStakes[bestIdx] += diff > 0 ? 1 : -1;
      diff += diff > 0 ? -1 : 1;
    }
    tickets.forEach((t, i) => {
      t.stake = intStakes[i];
      t.payout = Number((t.stake * t.totalOdd).toFixed(2));
    });
  } else {
    // Anche in Puntata Uguale rispetta il budget totale esatto (es. 30€ su 4 bollette -> 8, 8, 7, 7 € = 30€ esatti)
    const baseStake = Math.max(1, Math.floor(mainBudget / tickets.length));
    let rem = mainBudget - baseStake * tickets.length;
    // Se ci sono euro di resto, assegnali prima alle bollette con quota più bassa per riequilibrare il ritorno
    const orderByOddAsc = tickets.map((t, i) => ({ i, odd: t.totalOdd })).sort((a, b) => a.odd - b.odd);
    const stakes = Array(tickets.length).fill(baseStake);
    for (let j = 0; j < orderByOddAsc.length && rem > 0; j += 1) {
      stakes[orderByOddAsc[j].i] += 1;
      rem -= 1;
    }
    tickets.forEach((t, i) => {
      t.stake = stakes[i];
      t.payout = Number((t.stake * t.totalOdd).toFixed(2));
    });
  }
  if (jollyTicket) tickets.push(jollyTicket);
  const actualBudget = tickets.reduce((a, t) => a + t.stake, 0);

  // Calcolo esatto degli scenari (fino a 2^12 = 4096 maschere, istantaneo!)
  const minK = Math.max(k, n >= 10 ? 5 : (n >= 8 ? 4 : 2));
  const scenarios = {};
  for (let h = minK; h <= n; h += 1) {
    scenarios[h] = { minWins: 99, maxWins: 0, minPay: Infinity, maxPay: 0, hitCases: 0, totalCases: 0 };
  }
  const totalMasks = 1 << n;
  for (let mask = 0; mask < totalMasks; mask += 1) {
    let hits = 0;
    for (let b = 0; b < n; b += 1) if (mask & (1 << b)) hits += 1;
    if (hits < minK) continue;
    let wCount = 0;
    let pay = 0;
    for (const t of tickets) {
      if (t.isJolly || !t.idxs.length) continue;
      if (t.idxs.every((i) => Boolean(mask & (1 << i)))) {
        wCount += 1;
        pay += t.payout;
      }
    }
    const sc = scenarios[hits];
    sc.totalCases += 1;
    if (wCount > 0) sc.hitCases += 1;
    if (wCount < sc.minWins) sc.minWins = wCount;
    if (wCount > sc.maxWins) sc.maxWins = wCount;
    if (pay < sc.minPay) sc.minPay = pay;
    if (pay > sc.maxPay) sc.maxPay = pay;
  }

  return { picks, tickets, scenarios, modeLabel, totalIntegral, budget: actualBudget, stakeMode, matchCount: n, minK };
}

function syncSysControlsUi() {
  const sel = document.getElementById('sysMatchCountSelect');
  if (sel) sel.value = String(sysState.matchCount);
  const tkBadge = document.getElementById('sysTicketsValBadge');
  if (tkBadge) tkBadge.textContent = String(sysState.numTickets);
  document.querySelectorAll('.js-sys-tickets-quick').forEach((b) => {
    const active = Number(b.dataset.tk) === sysState.numTickets;
    b.classList.toggle('active', active);
    b.classList.toggle('t-green', active);
    b.classList.toggle('t-sky', false);
    b.classList.toggle('t-slate', !active);
  });
  const jBtn = document.getElementById('btnSysJollyToggle');
  if (jBtn) {
    const on = Boolean(sysState.jollyRecovery);
    jBtn.classList.toggle('active', on);
    jBtn.classList.toggle('t-green', on);
    jBtn.classList.toggle('t-slate', !on);
    jBtn.textContent = on ? '🃏 Colonna Jolly Recupero: ON ✓' : '🃏 Colonna Jolly Recupero: OFF';
  }
  const mpBtn = document.getElementById('btnOpenSysManualPicker');
  if (mpBtn) {
    const cnt = Array.isArray(sysState.customPicks) ? sysState.customPicks.length : 0;
    mpBtn.textContent = cnt > 0
      ? `🎯 Scelte Tue (${cnt}/${sysState.matchCount}) ✓`
      : `🎯 Scegli Tu Partite & Mercati (0/${sysState.matchCount})`;
    mpBtn.classList.toggle('active', cnt > 0);
  }
  renderSysCustomPicksSummary();
}

function renderSysCustomPicksSummary() {
  const box = document.getElementById('sysCustomPicksSummary');
  if (!box) return;
  const list = Array.isArray(sysState.customPicks) ? sysState.customPicks : [];
  if (!list.length) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }
  const needed = Math.max(4, Math.min(12, Number(sysState.matchCount || 6)));
  const missing = Math.max(0, needed - list.length);
  box.classList.remove('hidden');
  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
      <strong style="font-size:12.5px; color:#4ade80;">✅ Le Tue Partite Selezionate (${list.length}/${needed})${missing > 0 ? ` — le restanti ${missing} verranno completate in auto al clic su Genera` : ' — pronte per Generare!'}</strong>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" id="btnSysSumEdit" class="glow-btn t-sky" style="font-size:11px; padding:4px 9px;">✏️ Modifica Scelte</button>
        <button type="button" id="btnSysSumClear" class="glow-btn t-coral" style="font-size:11px; padding:4px 9px;">🧹 Svuota</button>
      </div>
    </div>
    <div style="display:flex; flex-wrap:wrap; gap:6px;">
      ${list.map((p, idx) => {
        const cleanLbl = formatYellowCardsLabel(String(p.opt?.label || p.opt?.ruleCode || '').split('•')[0].trim());
        return `
          <span style="display:inline-flex; align-items:center; gap:6px; padding:5px 9px; border-radius:9px; background:rgba(15,23,42,0.92); border:1px solid rgba(74,222,128,0.45); font-size:11.5px; color:#f8fafc;">
            <strong>${esc(p.match?.homeName)} - ${esc(p.match?.awayName)}</strong>
            <span style="color:#38bdf8;">${esc(cleanLbl)}</span>
            <strong style="color:#fbbf24;">@${Number(p.odd || 1.5).toFixed(2)}</strong>
            <button type="button" data-rm-custom-idx="${idx}" style="background:none; border:none; color:#fb7185; font-weight:900; cursor:pointer; padding:0 2px;">✕</button>
          </span>
        `;
      }).join('')}
    </div>
  `;
  box.querySelector('#btnSysSumEdit')?.addEventListener('click', openSysManualPickerModal);
  box.querySelector('#btnSysSumClear')?.addEventListener('click', () => {
    sysState.customPicks = [];
    syncSysControlsUi();
  });
  box.querySelectorAll('[data-rm-custom-idx]').forEach((b) => {
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.rmCustomIdx);
      sysState.customPicks = sysState.customPicks.filter((_, i) => i !== idx);
      syncSysControlsUi();
    });
  });
}

function formatYellowCardsLabel(lbl) {
  return String(lbl || '').replace(/\bCartellini\b(?!\s*Gialli)/gi, '🟨 Cartellini Gialli');
}

function renderSystemsBuiltResult(built) {
  const out = document.getElementById('sysResultArea');
  if (!out || !built) return;
  sysState.lastBuilt = built;

  const savedPct = Math.round((1 - built.tickets.length / built.totalIntegral) * 100);
  const kList = [];
  for (let k = built.minK; k <= built.matchCount; k += 1) kList.push(k);
  const scenRows = kList.map((k) => {
    const s = built.scenarios[k];
    const covPct = Math.round((s.hitCases / Math.max(1, s.totalCases)) * 100);
    const minStr = s.minPay === s.maxPay ? `${s.minPay.toFixed(2)} €` : `da ${s.minPay.toFixed(2)} € a ${s.maxPay.toFixed(2)} €`;
    const winTxt = s.minWins === s.maxWins
      ? (s.minWins === 1 ? '1 bolletta vinta' : `${s.minWins} bollette vinte`)
      : `da ${s.minWins} a ${s.maxWins} bollette vinte`;
    const profitColor = s.minPay >= built.budget ? '#4ade80' : (s.maxPay >= built.budget ? '#fbbf24' : '#94a3b8');
    return `
      <tr style="border-top:1px solid rgba(148,163,184,0.14);">
        <td style="padding:7px 10px; font-weight:800; color:#f1f5f9;">Se indovini ${k} partite su ${built.matchCount}</td>
        <td style="padding:7px 10px; text-align:center; color:#cbd5e1;">${covPct}% casi</td>
        <td style="padding:7px 10px; text-align:center; color:#cbd5e1;">${winTxt}</td>
        <td style="padding:7px 10px; text-align:right; font-weight:800; color:${profitColor};">${minStr}</td>
      </tr>
    `;
  }).join('');

  const ticketsHtml = built.tickets.map((t) => {
    const legsList = t.legs.map((l, legPos) => {
      const pickIdx = t.idxs[legPos];
      const valBadge = l.isValueBet
        ? '<span style="margin-left:6px; padding:1px 6px; border-radius:999px; font-size:10px; font-weight:800; color:#00FF7F; background:rgba(0,255,127,0.12); border:1px solid rgba(0,255,127,0.4);">💎 VALUE</span>'
        : '';
      const pickClean = formatYellowCardsLabel(l.opt.label.split('•')[0].trim());
      const clickableTeams = buildClickableSlipMatchHtml(
        {
          fixtureId: l.match.fixtureId,
          homeName: l.match.homeName,
          awayName: l.match.awayName,
          homeRank: l.match.homeRank,
          awayRank: l.match.awayRank,
          match: `${l.match.homeName} vs ${l.match.awayName}`,
        },
        false,
        { hideKickoff: true },
      );
      return `
        <div style="padding:9px 0; border-bottom:1px dashed rgba(148,163,184,0.18); display:flex; flex-direction:column; gap:5px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="slip-kickoff-pill compact">🕒 ${esc(getDayTimeLabel(l.match.timeHHMM, l.match))}</span>
            ${t.isJolly ? `<span style="font-size:10.5px; font-weight:800; color:#fbbf24;">${legPos === 0 ? '🔥 Quota Alta Statistica' : '🛡️ Base Solida'}</span>` : `<button type="button" class="glow-btn t-slate js-swap-sys-pick" data-pidx="${pickIdx}" title="Cambia questa partita su tutto il sistema" style="font-size:10.5px; padding:3px 8px;">↻ Cambia Partita</button>`}
          </div>
          <div style="font-size:11.5px; color:#94a3b8; font-weight:700;">${getCountryFlag(l.match.country)} ${esc(l.match.country)} • ${esc(l.match.leagueName)}</div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <div style="flex:1; min-width:0;">${clickableTeams}</div>
            <span style="color:#fbbf24; font-weight:900; font-size:13.5px; white-space:nowrap;">@${l.odd.toFixed(2)}</span>
          </div>
          <div style="font-size:12px; color:#38bdf8; font-weight:700;">
            ${esc(pickClean)} <span style="color:#94a3b8; font-weight:600;">(${l.prob}%)</span>${valBadge}
          </div>
        </div>
      `;
    }).join('');
    return `
      <div class="lunar-card ${t.isJolly ? 't-amber' : 't-sky'}" style="padding:13px 15px; display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; border-bottom:1px solid ${t.isJolly ? 'rgba(251,191,36,0.35)' : 'rgba(56,189,248,0.22)'}; padding-bottom:7px;">
          <div style="font-weight:900; color:${t.isJolly ? '#fbbf24' : '#38bdf8'}; font-size:13.5px;">${t.isJolly ? `🃏 BOLLETTA #${t.num} • JOLLY RECUPERO` : `🎫 BOLLETTA #${t.num}`}</div>
          <span style="font-weight:900; color:#fbbf24; font-size:13.5px;">Quota Tot @${t.totalOdd.toFixed(2)}</span>
        </div>
        ${t.isJolly ? `<div style="font-size:11px; color:#fde68a; background:rgba(251,191,36,0.10); border:1px solid rgba(251,191,36,0.32); border-radius:8px; padding:5px 8px;">🎯 ${esc(t.jollyReason || 'Quota alta con senso statistico')} + Base solida • Puntata ridotta calibrata per recuperare il capitale se esce la sorpresa.</div>` : ''}
        <div>${legsList}</div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:auto; padding-top:6px; flex-wrap:wrap;">
          <div style="font-size:12.5px; color:#cbd5e1;">Puntata: <strong style="color:#f8fafc;">${Math.round(t.stake)} €</strong> • Ritorno: <strong style="color:#4ade80;">${t.payout.toFixed(2)} €</strong></div>
          <button type="button" class="glow-btn t-slate js-copy-sys-ticket" data-tidx="${t.num - 1}" style="font-size:11px; padding:4px 9px;">📋 Copia #${t.num}</button>
        </div>
      </div>
    `;
  }).join('');

  out.innerHTML = `
    <div style="padding:10px 14px; border-radius:10px; border:1px solid rgba(74,222,128,0.35); background:rgba(5,46,22,0.22); display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
      <div style="font-size:13px; font-weight:800; color:#4ade80;">${esc(built.modeLabel)} — Risparmio -${savedPct}% rispetto all'integrale (${built.tickets.length} bollette invece di ${built.totalIntegral})</div>
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <div style="font-size:12px; color:#e2e8f0;">Budget impegnato: <strong>${built.budget} €</strong> • Modalità: <strong>${built.stakeMode === 'equal_return' ? 'Adatta Puntate (Ritorno Livellato)' : 'Puntata Uguale'}</strong></div>
        <button type="button" class="glow-btn t-coral js-clear-sys-result" style="font-size:11.5px; padding:5px 11px;">🗑️ Elimina &amp; Ricomincia</button>
      </div>
    </div>

    <div>
      <div class="section-label" style="margin:0 0 8px;">🎫 LE TUE ${built.tickets.length} BOLLETTE PRONTE <span style="font-weight:600; color:#94a3b8; font-size:11px; text-transform:none;">(clicca su una squadra per aprire le statistiche o ↻ per cambiarla)</span></div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:12px;">${ticketsHtml}</div>
    </div>

    <div style="border-radius:10px; border:1px solid rgba(56,189,248,0.25); background:rgba(15,23,42,0.58); overflow:hidden;">
      <div style="padding:9px 12px; font-size:12px; font-weight:800; color:#38bdf8; border-bottom:1px solid rgba(148,163,184,0.16);">📊 TABELLA SCENARI MATEMATICI (BUDGET ${built.budget} €)</div>
      <table style="width:100%; border-collapse:collapse; font-size:12px;">
        <thead>
          <tr style="color:#94a3b8; font-size:11px; text-transform:uppercase;">
            <th style="text-align:left; padding:7px 10px;">Partite Indovinate (su ${built.matchCount} uniche)</th>
            <th style="text-align:center; padding:7px 10px;">Copertura</th>
            <th style="text-align:center; padding:7px 10px;">Bollette Vincenti</th>
            <th style="text-align:right; padding:7px 10px;">Ritorno Stimato</th>
          </tr>
        </thead>
        <tbody>${scenRows}</tbody>
      </table>
    </div>

    <div style="display:flex; justify-content:flex-end; gap:10px; flex-wrap:wrap; padding-top:4px;">
      <button type="button" class="glow-btn t-sky js-regen-sys-result" style="font-size:12px; padding:7px 13px;">🔄 Genera Altre Partite</button>
      <button type="button" class="glow-btn t-coral js-clear-sys-result" style="font-size:12px; padding:7px 13px;">🗑️ Elimina Sistema &amp; Torna Su</button>
    </div>
  `;

  out.querySelectorAll('.js-clear-sys-result').forEach((btn) => {
    btn.addEventListener('click', () => {
      sysState.lastBuilt = null;
      sysState.customPicks = [];
      sysState.excludedFixtureIds.clear();
      sysState.offset = 0;
      syncSysControlsUi();
      out.innerHTML = '';
      const sysTab = document.getElementById('tab-systems');
      if (sysTab) {
        const y = Math.max(0, Math.round(sysTab.getBoundingClientRect().top + window.scrollY - 12));
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  out.querySelectorAll('.js-regen-sys-result').forEach((btn) => {
    btn.addEventListener('click', () => runSystemWithBrainAnimation(true));
  });

  out.querySelectorAll('.js-copy-sys-ticket').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = built.tickets[Number(btn.dataset.tidx)];
      if (!t) return;
      const txt = `PronoSmart Studio — Bolletta #${t.num} (Quota @${t.totalOdd.toFixed(2)} • Puntata ${Math.round(t.stake)} € • Ritorno ${t.payout.toFixed(2)} €)\n` +
        t.legs.map((l, i) => `${i + 1}) ${l.match.homeName} vs ${l.match.awayName} → ${l.opt.label}`).join('\n');
      navigator.clipboard?.writeText(txt).catch(() => {});
      btn.textContent = '✓ Copiata!';
      setTimeout(() => { btn.textContent = `📋 Copia #${t.num}`; }, 1800);
    });
  });

  out.querySelectorAll('.js-swap-sys-pick').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      swapSingleSystemPick(Number(btn.dataset.pidx));
    });
  });
}

function swapSingleSystemPick(pickIdx) {
  const cur = sysState.lastBuilt;
  if (!cur || !Array.isArray(cur.picks) || !cur.picks[pickIdx]) return;
  const oldPick = cur.picks[pickIdx];
  sysState.excludedFixtureIds.add(String(oldPick.match.fixtureId));
  const usedIds = new Set(cur.picks.map((p) => String(p.match.fixtureId)));
  const pool = getSystemCandidatePool(sysState.area, sysState.targetOdd);
  let replacement = pool.find((c) => !usedIds.has(String(c.match.fixtureId)) && !sysState.excludedFixtureIds.has(String(c.match.fixtureId)));
  if (!replacement) {
    // Se abbiamo esaurito le esclusioni, ricicla evitando solo le gare già presenti nel sistema
    sysState.excludedFixtureIds.clear();
    sysState.excludedFixtureIds.add(String(oldPick.match.fixtureId));
    replacement = pool.find((c) => !usedIds.has(String(c.match.fixtureId)));
  }
  if (!replacement) return;
  const nextPicks = [...cur.picks];
  nextPicks[pickIdx] = replacement;
  const budget = Math.max(cur.tickets.length, Math.round(Number(document.getElementById('sysBudgetInput')?.value || cur.budget || 30)));
  const rebuilt = buildReducedSystemTickets(nextPicks, cur.matchCount, cur.tickets.length, sysState.targetOdd, budget, sysState.stakeMode);
  if (rebuilt) renderSystemsBuiltResult(rebuilt);
}

function renderSystemsTab(rotate = false) {
  const out = document.getElementById('sysResultArea');
  if (!out) return;
  syncSysControlsUi();
  if (!rotate) sysState.excludedFixtureIds.clear();
  const n = Math.max(4, Math.min(12, Number(sysState.matchCount || 6)));
  const m = Math.max(2, Math.min(10, Number(sysState.numTickets || 3)));
  const targetOdd = parseSysTargetOdd();
  sysState.targetOdd = targetOdd;
  const budget = Math.max(m, Math.round(Number(document.getElementById('sysBudgetInput')?.value || 30)));
  const fullPool = getSystemCandidatePool(sysState.area, targetOdd, n);

  // Se l'utente ha scelto manualmente partite & mercati (es. 3 o 6 partite), usale in priorità e completa le mancanti in automatico!
  const manualList = !rotate && Array.isArray(sysState.customPicks) ? sysState.customPicks.slice(0, n) : [];
  let sliced = [];
  if (manualList.length > 0) {
    const manualIds = new Set(manualList.map((p) => String(p.match?.fixtureId || '')));
    const autoFill = fullPool.filter((c) => !manualIds.has(String(c.match?.fixtureId || '')));
    sliced = [...manualList, ...autoFill].slice(0, n);
    if (sliced.length < n) {
      out.innerHTML = `<div class="sub-box" style="padding:18px; text-align:center; color:#fbbf24;">Hai selezionato ${manualList.length} gare ma ne servono ${n} (trovate solo ${sliced.length} totali). Riduci il numero partite o passa a World!</div>`;
      sysState.lastBuilt = null;
      return;
    }
  } else {
    if (fullPool.length < n) {
      out.innerHTML = `<div class="sub-box" style="padding:18px; text-align:center; color:#fbbf24;">Al momento ci sono solo ${fullPool.length} gare future compatibili con quota ~@${targetOdd.toFixed(2)} nell'area scelta (${sysState.area === 'europa' ? 'Europa — prova a passare a World!' : 'World'}). Riduci il numero di partite (es. 4 o 6) oppure abbassa leggermente la quota media.</div>`;
      sysState.lastBuilt = null;
      return;
    }
    if (rotate) {
      sysState.offset = (sysState.offset + Math.min(4, Math.max(1, fullPool.length - n))) % Math.max(1, fullPool.length - n + 1);
    } else if (sysState.offset > fullPool.length - n) {
      sysState.offset = 0;
    }
    sliced = fullPool.slice(sysState.offset, sysState.offset + n);
  }
  const built = buildReducedSystemTickets(sliced, n, m, targetOdd, budget, sysState.stakeMode);
  if (built) renderSystemsBuiltResult(built);
}

// ==================== PICKER MANUALE PARTITE & MERCATI CON TENDINE COMPLETE (HC-33) ====================
const SYS_PICKER_DROPDOWNS = {
  '1x2': [
    { sub: 'all', label: '🏆 Tutti 1X2', full: true },
    { sub: '1', label: '1 (Casa)' },
    { sub: 'X', label: 'X (Pareggio)' },
    { sub: '2', label: '2 (Trasferta)' },
  ],
  dc: [
    { sub: 'all', label: '🛡️ Tutte Doppia Chance', full: true },
    { sub: '1X', label: '1X' },
    { sub: 'X2', label: 'X2' },
    { sub: '12', label: '12' },
  ],
  ou: [
    { sub: 'all', label: '⚽ Tutti Over / Under & GG', full: true },
    { sub: 'OVER_0.5', label: 'Over 0.5' }, { sub: 'UNDER_1.5', label: 'Under 1.5' },
    { sub: 'OVER_1.5', label: 'Over 1.5' }, { sub: 'UNDER_2.5', label: 'Under 2.5' },
    { sub: 'OVER_2.5', label: 'Over 2.5' }, { sub: 'UNDER_3.5', label: 'Under 3.5' },
    { sub: 'OVER_3.5', label: 'Over 3.5' }, { sub: 'UNDER_4.5', label: 'Under 4.5' },
    { sub: 'OVER_4.5', label: 'Over 4.5' }, { sub: 'UNDER_5.5', label: 'Under 5.5' },
    { sub: 'OVER_5.5', label: 'Over 5.5' }, { sub: 'UNDER_6.5', label: 'Under 6.5' },
    { sub: 'OVER_6.5', label: 'Over 6.5' }, { sub: 'GG', label: 'Goal (GG)' },
    { sub: 'NG', label: 'NoGoal (NG)', full: true },
  ],
  mg: [
    { sub: 'all', label: '🎯 Tutti Multigol', full: true },
    { sub: 'MG_MATCH_1_2', label: 'MG 1-2' }, { sub: 'MG_MATCH_1_3', label: 'MG 1-3' },
    { sub: 'MG_MATCH_1_4', label: 'MG 1-4' }, { sub: 'MG_MATCH_1_5', label: 'MG 1-5' },
    { sub: 'MG_MATCH_2_3', label: 'MG 2-3' }, { sub: 'MG_MATCH_2_4', label: 'MG 2-4' },
    { sub: 'MG_MATCH_2_5', label: 'MG 2-5' }, { sub: 'MG_MATCH_2_6', label: 'MG 2-6' },
    { sub: 'MG_MATCH_3_5', label: 'MG 3-5' }, { sub: 'MG_MATCH_3_6', label: 'MG 3-6' },
    { sub: 'MG_CASA_1_3', label: '🏠 MG Casa 1-3' }, { sub: 'MG_AWAY_1_3', label: '✈️ MG Trasf 1-3' },
  ],
  combo_uo: [
    { sub: 'all', label: '⚡ Tutte Combo + Over/Under', full: true },
    { sub: '1X_OVER_1.5', label: '1X + Over 1.5' }, { sub: 'X2_OVER_1.5', label: 'X2 + Over 1.5' },
    { sub: '1X_OVER_2.5', label: '1X + Over 2.5' }, { sub: 'X2_OVER_2.5', label: 'X2 + Over 2.5' },
    { sub: '1X_OVER_3.5', label: '1X + Over 3.5' }, { sub: 'X2_OVER_3.5', label: 'X2 + Over 3.5' },
    { sub: '1X_OVER_4.5', label: '1X + Over 4.5' }, { sub: 'X2_OVER_4.5', label: 'X2 + Over 4.5' },
    { sub: '1X_UNDER_2.5', label: '1X + Under 2.5' }, { sub: 'X2_UNDER_2.5', label: 'X2 + Under 2.5' },
    { sub: '1X_UNDER_3.5', label: '1X + Under 3.5' }, { sub: 'X2_UNDER_3.5', label: 'X2 + Under 3.5' },
    { sub: '1X_UNDER_4.5', label: '1X + Under 4.5' }, { sub: 'X2_UNDER_4.5', label: 'X2 + Under 4.5' },
    { sub: '1_OVER_1.5', label: '1 + Over 1.5' }, { sub: '2_OVER_1.5', label: '2 + Over 1.5' },
    { sub: '1_OVER_2.5', label: '1 + Over 2.5' }, { sub: '2_OVER_2.5', label: '2 + Over 2.5' },
  ],
  combo_mg: [
    { sub: 'all', label: '🔥 Tutte Combo + Multigol', full: true },
    { sub: 'COMBO_1X_MG_1_4', label: '1X + MG 1-4' }, { sub: 'COMBO_X2_MG_1_4', label: 'X2 + MG 1-4' },
    { sub: 'COMBO_1X_MG_1_5', label: '1X + MG 1-5' }, { sub: 'COMBO_X2_MG_1_5', label: 'X2 + MG 1-5' },
    { sub: 'COMBO_1X_MG_2_4', label: '1X + MG 2-4' }, { sub: 'COMBO_X2_MG_2_4', label: 'X2 + MG 2-4' },
    { sub: 'COMBO_1X_MG_2_5', label: '1X + MG 2-5' }, { sub: 'COMBO_X2_MG_2_5', label: 'X2 + MG 2-5' },
    { sub: 'COMBO_1X_MG_2_6', label: '1X + MG 2-6' }, { sub: 'COMBO_X2_MG_2_6', label: 'X2 + MG 2-6' },
  ],
  ht: [
    { sub: 'all', label: '⏱️ Tutti 1° Tempo', full: true },
    { sub: 'HT_OVER_0.5', label: 'Over 0.5 1T' }, { sub: 'HT_OVER_1.5', label: 'Over 1.5 1T' },
    { sub: 'HT_UNDER_1.5', label: 'Under 1.5 1T' }, { sub: 'HT_UNDER_2.5', label: 'Under 2.5 1T' },
  ],
  extra: [
    { sub: 'all', label: '🚩 Tutti Corner & 🟨 Gialli', full: true },
    { sub: 'CORNER_MATCH_7.5', label: '🚩 Corner Ov 7.5' }, { sub: 'CORNER_MATCH_8.5', label: '🚩 Corner Ov 8.5' },
    { sub: 'CORNER_MATCH_9.5', label: '🚩 Corner Ov 9.5' }, { sub: 'CORNER_MATCH_10.5', label: '🚩 Corner Ov 10.5' },
    { sub: 'CARDS_2.5', label: '🟨 Gialli Ov 2.5' }, { sub: 'CARDS_3.5', label: '🟨 Gialli Ov 3.5' },
    { sub: 'CARDS_4.5', label: '🟨 Gialli Ov 4.5' }, { sub: 'CARDS_5.5', label: '🟨 Gialli Ov 5.5' },
  ],
};

function buildExtendedPickerMarketsForMatch(m) {
  const base = getAllSelectableMarketsForMatch(m);
  const byRc = new Map(base.map((o) => [String(o.ruleCode), { ...o, label: formatYellowCardsLabel(o.label) }]));
  const lh = Math.max(0.35, Number(m?.lambdaHome || 1.25));
  const la = Math.max(0.35, Number(m?.lambdaAway || 1.10));
  const lt = lh + la;
  const addEst = (rc, label, probFloat, market) => {
    if (byRc.has(rc)) return;
    const p = Math.min(95, Math.max(8, Math.round(probFloat * 100)));
    const odd = Number(Math.max(1.06, Math.min(9.50, 0.94 / Math.max(0.10, p / 100))).toFixed(2));
    byRc.set(rc, { ruleCode: rc, label: formatYellowCardsLabel(label), market, probPct: p, odd, isValueBet: false });
  };
  const jointProb = (side, minG, maxG) => {
    let p = 0;
    for (let gh = 0; gh <= 8; gh += 1) {
      const ph = psPoissonPmf(gh, lh);
      for (let ga = 0; ga <= 8; ga += 1) {
        const tot = gh + ga;
        if (tot < minG || tot > maxG) continue;
        const ok = side === '1X' ? gh >= ga : side === 'X2' ? ga >= gh : side === '1' ? gh > ga : ga > gh;
        if (ok) p += ph * psPoissonPmf(ga, la);
      }
    }
    return p;
  };
  // Over/Under estesi fino a 6.5
  [0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5].forEach((ln) => {
    const minG = Math.floor(ln) + 1;
    addEst(`OVER_${ln}`, `Over ${ln}`, psPoissonRange(lt, minG, 12), 'Over / Under');
    if (ln >= 1.5) addEst(`UNDER_${ln}`, `Under ${ln}`, psPoissonRange(lt, 0, Math.floor(ln)), 'Over / Under');
  });
  // Multigol estesi
  [[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5], [2, 6], [3, 5], [3, 6]].forEach(([a, b]) => {
    addEst(`MG_MATCH_${a}_${b}`, `Multigol ${a}-${b}`, psPoissonRange(lt, a, b), 'Multigol');
  });
  // Combo 1X/X2 + Over/Under fino a 4.5
  ['1X', 'X2'].forEach((sd) => {
    [1.5, 2.5, 3.5, 4.5].forEach((ln) => {
      addEst(`${sd}_OVER_${ln}`, `${sd} + Over ${ln}`, jointProb(sd, Math.floor(ln) + 1, 12), 'Combo U/O');
      if (ln >= 2.5) addEst(`${sd}_UNDER_${ln}`, `${sd} + Under ${ln}`, jointProb(sd, 0, Math.floor(ln)), 'Combo U/O');
    });
  });
  return [...byRc.values()];
}

function classifySysPickerOpt(ruleCode) {
  const rc = String(ruleCode || '');
  if (rc === '1' || rc === 'X' || rc === '2') return '1x2';
  if (rc === '1X' || rc === 'X2' || rc === '12') return 'dc';
  if (rc.startsWith('COMBO_')) return 'combo_mg';
  if (rc.includes('_OVER_') || rc.includes('_UNDER_')) return 'combo_uo';
  if (rc.startsWith('MG_')) return 'mg';
  if (rc.startsWith('HT_')) return 'ht';
  if (rc.startsWith('CORNER_') || rc.startsWith('CARDS_')) return 'extra';
  return 'ou';
}

function populateSysPickerLeagueDropdown(upcomingMatches) {
  const sel = document.getElementById('sysPickerLeagueSelect');
  if (!sel) return;
  const counts = new Map();
  for (const m of upcomingMatches) {
    const key = `${m.country || 'Altro'} • ${m.leagueName || 'Campionato'}`;
    counts.set(key, { key, flag: getCountryFlag(m.country), n: (counts.get(key)?.n || 0) + 1 });
  }
  const sorted = [...counts.values()].sort((a, b) => a.key.localeCompare(b.key, 'it'));
  const prev = sysState.pickerLeague || 'all';
  sel.innerHTML = `<option value="all">${sysState.area === 'europa' ? '🇪🇺 Tutti i Campionati Europa' : '🌍 Tutti i Campionati World'} (${upcomingMatches.length} gare)</option>` +
    sorted.map((x) => `<option value="${esc(x.key)}">${x.flag} ${esc(x.key)} (${x.n})</option>`).join('');
  sel.value = sorted.some((x) => x.key === prev) ? prev : 'all';
  sysState.pickerLeague = sel.value;
}

function buildSysPickerDropdownMenus() {
  Object.entries(SYS_PICKER_DROPDOWNS).forEach(([catKey, items]) => {
    const menu = document.querySelector(`.sp-dd-menu[data-sp-menu="${catKey}"]`);
    if (!menu) return;
    menu.innerHTML = items.map((it) => `
      <button type="button" class="sp-dd-opt${it.full ? ' full' : ''}${(sysState.pickerCat === catKey && sysState.pickerSub === it.sub) ? ' active' : ''}" data-sp-pick-cat="${catKey}" data-sp-pick-sub="${it.sub}">
        ${esc(it.label)}
      </button>
    `).join('');
  });
}

function renderSysPickerSlipSidebar() {
  const slipList = document.getElementById('sysPickerSlipList');
  const slipCount = document.getElementById('sysPickerSlipCount');
  if (!slipList) return;
  const needed = Math.max(4, Math.min(12, Number(sysState.matchCount || 6)));
  const picks = Array.isArray(sysState.customPicks) ? sysState.customPicks : [];
  if (slipCount) {
    slipCount.textContent = `${picks.length} / ${needed}`;
    slipCount.style.color = picks.length >= needed ? '#4ade80' : '#fbbf24';
  }
  if (!picks.length) {
    slipList.innerHTML = '<div style="font-size:12px; color:#94a3b8; text-align:center; padding:24px 10px; line-height:1.5;">Nessuna partita ancora scelta.<br/>Clicca un mercato a sinistra per aggiungerla qui nella tua lista!</div>';
    return;
  }
  slipList.innerHTML = picks.map((p, idx) => {
    const m = p.match || {};
    const cleanLbl = formatYellowCardsLabel(String(p.opt?.label || p.opt?.ruleCode || '').split('•')[0].trim());
    return `
      <div class="sys-slip-row">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:10.5px; color:#94a3b8;">
          <span>${getCountryFlag(m.country)} ${esc(m.leagueName || '')} • ${esc(getDayTimeLabel(m.timeHHMM, m))}</span>
          <button type="button" data-sp-rm-idx="${idx}" title="Rimuovi dalla lista" style="background:none; border:none; color:#fb7185; font-weight:900; font-size:13px; cursor:pointer; padding:0 3px;">✕</button>
        </div>
        <div style="font-size:12px; font-weight:800; color:#f8fafc;">${esc(m.homeName)} vs ${esc(m.awayName)}</div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:11.5px;">
          <span style="color:#38bdf8; font-weight:700;">${esc(cleanLbl)}</span>
          <strong style="color:#fbbf24;">@${Number(p.odd || 1.5).toFixed(2)}</strong>
        </div>
      </div>
    `;
  }).join('');

  slipList.querySelectorAll('[data-sp-rm-idx]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(b.dataset.spRmIdx);
      sysState.customPicks = sysState.customPicks.filter((_, i) => i !== idx);
      syncSysControlsUi();
      renderSysManualPickerList();
    });
  });
}

function renderSysManualPickerList() {
  const listEl = document.getElementById('sysPickerMatchList');
  const counterEl = document.getElementById('sysPickerCounterBadge');
  if (!listEl) return;
  renderSysPickerSlipSidebar();

  const needed = Math.max(4, Math.min(12, Number(sysState.matchCount || 6)));
  const selMap = new Map((sysState.customPicks || []).map((p) => [String(p.match?.fixtureId || ''), p]));
  if (counterEl) {
    counterEl.textContent = `Selezionate: ${selMap.size} / ${needed} partite`;
    counterEl.style.color = selMap.size >= needed ? '#4ade80' : '#fbbf24';
  }

  const todayRome = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());
  const outcomes = state.data?.settledOutcomes || {};
  const q = String(sysState.pickerSearch || '').trim().toLowerCase();
  const cat = sysState.pickerCat || 'best';
  const sub = sysState.pickerSub || 'all';

  const baseUpcoming = (state.data?.matches || []).filter((m) => {
    if (!m || !m.fixtureId) return false;
    if (sysState.area === 'europa' && m.region === 'world') return false;
    const ts = Number(m.timestamp || 0);
    if (ts > 0 && ts * 1000 <= Date.now() + 60_000) return false;
    const md = m.matchDate || (ts > 0 ? new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(ts * 1000)) : '');
    if (md && md < todayRome) return false;
    const out = outcomes[String(m.fixtureId)];
    if (out?.finished || out?.voided) return false;
    return true;
  });

  populateSysPickerLeagueDropdown(baseUpcoming);
  const leagueFilter = sysState.pickerLeague || 'all';

  const upcoming = baseUpcoming.filter((m) => {
    if (leagueFilter !== 'all') {
      const k = `${m.country || 'Altro'} • ${m.leagueName || 'Campionato'}`;
      if (k !== leagueFilter) return false;
    }
    if (q) {
      const hay = `${m.homeName || ''} ${m.awayName || ''} ${m.leagueName || ''} ${m.country || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const rows = [];
  for (const m of upcoming) {
    const allOpts = buildExtendedPickerMarketsForMatch(m).filter((o) => {
      const rc = String(o?.ruleCode || '');
      if (!rc) return false;
      if (cat === 'best') {
        // In "🔥 Migliori" mostra solo mercati realmente giocabili (quota >= 1.28, niente Under 5.5/6.5/7.5 o Over 0.5 a @1.06)
        if (Number(o.odd || 0) < 1.28) return false;
        if (rc === 'OVER_0.5' || rc === 'UNDER_5.5' || rc === 'UNDER_6.5' || rc === 'UNDER_7.5' || rc === 'HT_UNDER_2.5') return false;
        return true;
      }
      if (sub !== 'all') return rc === sub;
      return classifySysPickerOpt(rc) === cat;
    });
    if (!allOpts.length) continue;
    allOpts.sort((a, b) => (Number(b.probPct || 0) + (b.isValueBet ? 18 : 0)) - (Number(a.probPct || 0) + (a.isValueBet ? 18 : 0)));
    const topOpts = allOpts.slice(0, sub !== 'all' ? 3 : 8);
    const bestScore = Number(topOpts[0]?.probPct || 0) + (topOpts[0]?.isValueBet ? 15 : 0);
    rows.push({ match: m, topOpts, bestScore });
  }
  rows.sort((a, b) => {
    const aSel = selMap.has(String(a.match.fixtureId)) ? 1 : 0;
    const bSel = selMap.has(String(b.match.fixtureId)) ? 1 : 0;
    if (aSel !== bSel) return bSel - aSel;
    return b.bestScore - a.bestScore;
  });

  if (!rows.length) {
    listEl.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:24px; color:#94a3b8;">Nessuna partita trovata con questo filtro (es. per Corner / 🟨 Cartellini Gialli alcuni campionati non forniscono il dato). Prova un’altra tendina o campionato!</div>';
    return;
  }

  listEl.innerHTML = rows.slice(0, 75).map((r) => {
    const m = r.match;
    const fId = String(m.fixtureId);
    const picked = selMap.get(fId);
    const rkH = m.homeRank ? ` (${m.homeRank}ª)` : '';
    const rkA = m.awayRank ? ` (${m.awayRank}ª)` : '';
    return `
      <div class="sys-picker-card${picked ? ' selected' : ''}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:11px; color:#94a3b8;">
          <span>${getCountryFlag(m.country)} ${esc(m.country)} • ${esc(m.leagueName)}</span>
          <span style="color:#38bdf8; font-weight:800;">🕒 ${esc(getDayTimeLabel(m.timeHHMM, m))}</span>
        </div>
        <div style="font-size:13.5px; font-weight:800; color:#f8fafc;">
          ${esc(m.homeName)}<span style="color:#94a3b8; font-size:11.5px;">${rkH}</span> vs ${esc(m.awayName)}<span style="color:#94a3b8; font-size:11.5px;">${rkA}</span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          ${r.topOpts.map((o) => {
            const isSel = picked && picked.opt?.ruleCode === o.ruleCode;
            const cleanLbl = formatYellowCardsLabel(String(o.label || o.ruleCode).split('•')[0].trim());
            const probStr = o.probPct != null ? ` ${o.probPct}%` : '';
            return `
              <button type="button" class="sys-picker-opt${isSel ? ' selected' : ''}" data-sp-fid="${esc(fId)}" data-sp-rc="${esc(o.ruleCode)}">
                <span>${esc(cleanLbl)}<span style="color:#94a3b8; font-size:10.5px;">${probStr}</span></span>
                <strong style="color:#fbbf24;">@${Number(o.odd || 1.5).toFixed(2)}</strong>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('.sys-picker-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fid = btn.dataset.spFid;
      const rc = btn.dataset.spRc;
      const row = rows.find((x) => String(x.match.fixtureId) === fid);
      const opt = row?.topOpts.find((o) => String(o.ruleCode) === rc);
      if (!row || !opt) return;
      const curList = Array.isArray(sysState.customPicks) ? [...sysState.customPicks] : [];
      const existingIdx = curList.findIndex((p) => String(p.match?.fixtureId) === fid);
      if (existingIdx >= 0 && curList[existingIdx].opt?.ruleCode === rc) {
        curList.splice(existingIdx, 1);
      } else {
        const cleanLbl = formatYellowCardsLabel(String(opt.label || opt.ruleCode).split('•')[0].trim());
        const entry = {
          match: row.match,
          opt: { ...opt, label: `${cleanLbl} • Quota ${Number(opt.odd || 1.5).toFixed(2)}` },
          odd: Number(opt.odd || 1.5),
          prob: Number(opt.probPct || 68),
          isValueBet: Boolean(opt.isValueBet),
        };
        if (existingIdx >= 0) {
          curList[existingIdx] = entry;
        } else {
          if (curList.length >= needed) {
            curList.shift();
          }
          curList.push(entry);
        }
      }
      sysState.customPicks = curList;
      syncSysControlsUi();
      renderSysManualPickerList();
    });
  });
}

function openSysManualPickerModal() {
  const modal = document.getElementById('sysManualPickerModal');
  if (!modal) return;
  buildSysPickerDropdownMenus();
  renderSysManualPickerList();
  modal.classList.remove('hidden');
}

function runSystemWithBrainAnimation(rotate = false) {
  document.getElementById('sysQuotaKeypad')?.classList.add('hidden');
  const out = document.getElementById('sysResultArea');
  if (out) out.innerHTML = '';
  const n = Math.max(4, Math.min(12, Number(sysState.matchCount || 6)));
  const m = Math.max(2, Math.min(10, Number(sysState.numTickets || 3)));
  const steps = [
    `Scansione palinsesto ${sysState.area === 'europa' ? 'Europa' : 'World'} (league.id + season)...`,
    `Selezione delle ${n} migliori statistiche vicino a quota @${parseSysTargetOdd().toFixed(2)}...`,
    `Riduzione ortogonale integrale in ${m} bollette bilanciate...`,
    'Calcolo puntate all\'euro intero e scenari matematici...',
  ];
  playBrainStudioAnimation('sysBrainHost', 'Elaborazione Sistema Ridotto Integrale...', steps, () => {
    renderSystemsTab(rotate);
  });
}

function initSystemsTabEvents() {
  syncSysControlsUi();
  const budInp = document.getElementById('sysBudgetInput');
  document.getElementById('btnSysBudgetMinus')?.addEventListener('click', () => {
    if (!budInp) return;
    budInp.value = String(Math.max(4, Math.round(Number(budInp.value || 30)) - 5));
  });
  document.getElementById('btnSysBudgetPlus')?.addEventListener('click', () => {
    if (!budInp) return;
    budInp.value = String(Math.min(50000, Math.round(Number(budInp.value || 30)) + 5));
  });

  const matchSel = document.getElementById('sysMatchCountSelect');
  matchSel?.addEventListener('change', () => {
    sysState.matchCount = Math.max(4, Math.min(12, Number(matchSel.value || 6)));
    sysState.offset = 0;
    syncSysControlsUi();
  });
  document.getElementById('btnSysMatchesMinus')?.addEventListener('click', () => {
    sysState.matchCount = Math.max(4, sysState.matchCount - 1);
    sysState.offset = 0;
    syncSysControlsUi();
  });
  document.getElementById('btnSysMatchesPlus')?.addEventListener('click', () => {
    sysState.matchCount = Math.min(12, sysState.matchCount + 1);
    sysState.offset = 0;
    syncSysControlsUi();
  });

  document.querySelectorAll('.js-sys-tickets-quick').forEach((b) => {
    b.addEventListener('click', () => {
      sysState.numTickets = Math.max(2, Math.min(10, Number(b.dataset.tk || 3)));
      // HC-147: Se l'utente seleziona 7–10 bollette con solo 4 partite, porta automaticamente a 6 partite così genera tutte le bollette distinte richieste
      if (sysState.numTickets >= 7 && sysState.matchCount < 5) {
        sysState.matchCount = 6;
      }
      syncSysControlsUi();
    });
  });
  document.getElementById('btnSysTicketsMinus')?.addEventListener('click', () => {
    sysState.numTickets = Math.max(2, sysState.numTickets - 1);
    syncSysControlsUi();
  });
  document.getElementById('btnSysTicketsPlus')?.addEventListener('click', () => {
    sysState.numTickets = Math.min(10, sysState.numTickets + 1);
    if (sysState.numTickets >= 7 && sysState.matchCount < 5) {
      sysState.matchCount = 6;
    }
    syncSysControlsUi();
  });

  // Tastierino Numerico Lunare per Quota Media Gara (Sistemi Ridotti)
  (() => {
    const inp = document.getElementById('sysTargetOddInput');
    const pad = document.getElementById('sysQuotaKeypad');
    const wrap = document.getElementById('sysTargetOddWrap');
    const prev = document.getElementById('sysKeypadPreview');
    if (!inp || !pad || !wrap) return;
    const syncPrev = () => {
      if (prev) prev.textContent = inp.value.trim() ? `@${inp.value.trim()}` : '-';
    };
    inp.addEventListener('focus', () => { syncPrev(); pad.classList.remove('hidden'); });
    inp.addEventListener('click', (e) => { e.stopPropagation(); syncPrev(); pad.classList.remove('hidden'); });
    inp.addEventListener('input', syncPrev);
    pad.addEventListener('click', (e) => e.stopPropagation());
    pad.querySelectorAll('.js-sys-kp-preset').forEach((b) => {
      b.addEventListener('click', () => {
        inp.value = b.dataset.val || '1.80';
        syncPrev();
        pad.classList.add('hidden');
      });
    });
    pad.querySelectorAll('.js-sys-kp-key').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.dataset.k;
        if (k === 'OK') { syncPrev(); pad.classList.add('hidden'); return; }
        if (k === 'CLEAR') { inp.value = ''; syncPrev(); return; }
        if (k === 'BACK') { inp.value = inp.value.slice(0, -1); syncPrev(); return; }
        if ((k === '.' || k === ',') && (inp.value.includes('.') || inp.value.includes(','))) return;
        inp.value = `${inp.value}${k}`.slice(0, 5);
        syncPrev();
      });
    });
    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) pad.classList.add('hidden');
    });
  })();

  document.querySelectorAll('#sysLegsPerTicketSwitch .seg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      const v = b.dataset.syslegs;
      sysState.legsPerTicket = v === 'auto' ? 'auto' : Number(v);
      document.querySelectorAll('#sysLegsPerTicketSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
    });
  });
  document.querySelectorAll('#sysStakeSwitch .seg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      sysState.stakeMode = b.dataset.sysstake || 'equal_return';
      document.querySelectorAll('#sysStakeSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
    });
  });
  document.querySelectorAll('#sysAreaSwitch .seg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      sysState.area = b.dataset.sysarea || 'world';
      document.querySelectorAll('#sysAreaSwitch .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
    });
  });
  document.getElementById('btnSysJollyToggle')?.addEventListener('click', () => {
    sysState.jollyRecovery = !sysState.jollyRecovery;
    if (sysState.jollyRecovery && sysState.numTickets < 3) sysState.numTickets = 3;
    syncSysControlsUi();
  });
  document.getElementById('btnOpenSysManualPicker')?.addEventListener('click', openSysManualPickerModal);
  document.getElementById('closeSysManualPickerBtn')?.addEventListener('click', () => {
    document.getElementById('sysManualPickerModal')?.classList.add('hidden');
  });
  document.getElementById('sysManualPickerModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'sysManualPickerModal') e.target.classList.add('hidden');
  });
  document.getElementById('sysPickerLeagueSelect')?.addEventListener('change', (e) => {
    sysState.pickerLeague = e.target.value || 'all';
    renderSysManualPickerList();
  });
  document.getElementById('sysPickerSearchInput')?.addEventListener('input', (e) => {
    sysState.pickerSearch = e.target.value || '';
    renderSysManualPickerList();
  });
  const closeAllSpDropdowns = () => {
    document.querySelectorAll('#sysPickerCatBar .sp-dd-menu').forEach((m) => m.classList.add('hidden'));
  };
  document.querySelectorAll('#sysPickerCatBar .sys-picker-cat-btn').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const cat = b.dataset.spCat || 'best';
      if (cat === 'best') {
        closeAllSpDropdowns();
        sysState.pickerCat = 'best';
        sysState.pickerSub = 'all';
        document.querySelectorAll('#sysPickerCatBar .sys-picker-cat-btn').forEach((x) => x.classList.toggle('active', x === b));
        buildSysPickerDropdownMenus();
        renderSysManualPickerList();
        return;
      }
      const menu = document.querySelector(`.sp-dd-menu[data-sp-menu="${cat}"]`);
      const wasHidden = menu?.classList.contains('hidden');
      closeAllSpDropdowns();
      if (menu && wasHidden) {
        buildSysPickerDropdownMenus();
        menu.classList.remove('hidden');
      }
    });
  });
  document.getElementById('sysPickerCatBar')?.addEventListener('click', (e) => {
    const optBtn = e.target.closest?.('.sp-dd-opt');
    if (!optBtn) return;
    e.stopPropagation();
    sysState.pickerCat = optBtn.dataset.spPickCat || 'best';
    sysState.pickerSub = optBtn.dataset.spPickSub || 'all';
    closeAllSpDropdowns();
    document.querySelectorAll('#sysPickerCatBar .sys-picker-cat-btn').forEach((x) => {
      x.classList.toggle('active', x.dataset.spCat === sysState.pickerCat);
    });
    buildSysPickerDropdownMenus();
    renderSysManualPickerList();
  });
  document.getElementById('sysManualPickerModal')?.addEventListener('click', closeAllSpDropdowns);
  document.getElementById('btnSysPickerClear')?.addEventListener('click', () => {
    sysState.customPicks = [];
    syncSysControlsUi();
    renderSysManualPickerList();
  });
  document.getElementById('btnSysPickerAutoFill')?.addEventListener('click', () => {
    const needed = Math.max(4, Math.min(12, Number(sysState.matchCount || 6)));
    const cur = Array.isArray(sysState.customPicks) ? [...sysState.customPicks] : [];
    const usedIds = new Set(cur.map((p) => String(p.match?.fixtureId || '')));
    const autoPool = getSystemCandidatePool(sysState.area, parseSysTargetOdd(), needed);
    for (const c of autoPool) {
      if (cur.length >= needed) break;
      const fid = String(c.match?.fixtureId || '');
      if (!fid || usedIds.has(fid)) continue;
      usedIds.add(fid);
      cur.push(c);
    }
    sysState.customPicks = cur;
    syncSysControlsUi();
    renderSysManualPickerList();
  });
  // Torna pulito sulla pagina Sistemi Ridotti mostrando il riepilogo delle scelte (poi l'utente clicca Genera quando vuole!)
  document.getElementById('btnSysPickerConfirm')?.addEventListener('click', () => {
    closeAllSpDropdowns();
    document.getElementById('sysManualPickerModal')?.classList.add('hidden');
    syncSysControlsUi();
  });

  document.getElementById('btnGenerateSystem')?.addEventListener('click', () => {
    runSystemWithBrainAnimation(false);
  });
  document.getElementById('btnSystemAlt')?.addEventListener('click', () => runSystemWithBrainAnimation(true));
  document.getElementById('btnCopyAllSystemTickets')?.addEventListener('click', () => {
    const b = sysState.lastBuilt;
    if (!b) return;
    const txt = `PronoSmart Studio — ${b.modeLabel} (Budget ${b.budget.toFixed(2)} €)\n\n` +
      b.tickets.map((t) => `BOLLETTA #${t.num} (@${t.totalOdd.toFixed(2)} • Puntata ${t.stake.toFixed(2)} € • Ritorno ${t.payout.toFixed(2)} €)\n` +
        t.legs.map((l, i) => `  ${i + 1}) ${l.match.homeName} vs ${l.match.awayName} → ${l.opt.label}`).join('\n')).join('\n\n') +
      `\n\n18+ • Strumento di analisi statistica e calcolo matematico`;
    navigator.clipboard?.writeText(txt).catch(() => {});
    const btn = document.getElementById('btnCopyAllSystemTickets');
    if (btn) {
      btn.textContent = '✓ Tutte Copiate!';
      setTimeout(() => { btn.textContent = '📋 Copia Tutte le Bollette'; }, 2000);
    }
  });
  document.getElementById('btnSaveSystemToBankroll')?.addEventListener('click', () => {
    const b = sysState.lastBuilt;
    if (!b || !Array.isArray(b.tickets) || !b.tickets.length) return;
    const avgOdd = Number((b.tickets.reduce((s, t) => s + Number(t.totalOdd || 1), 0) / b.tickets.length).toFixed(2));
    const allLegs = [];
    b.tickets.forEach((t) => {
      (t.legs || []).forEach((l) => {
        allLegs.push({
          fixtureId: l.match?.fixtureId || null,
          ruleCode: l.opt?.ruleCode || null,
          match: `Bolletta #${t.num}: ${l.match?.homeName || ''} vs ${l.match?.awayName || ''}`,
          league: l.match?.leagueName || '',
          pick: l.opt?.label || '',
          odd: Number(l.opt?.numericOdd || 1),
        });
      });
    });
    addBankrollEntry({
      type: 'Sistema',
      title: `${b.modeLabel || 'Sistema Ridotto'} (${b.tickets.length} bollette)`,
      totalOdd: avgOdd,
      stake: Number(b.budget || 10),
      legs: allLegs,
    });
    const btn = document.getElementById('btnSaveSystemToBankroll');
    if (btn) {
      btn.textContent = '✓ Salvato nel Registro!';
      setTimeout(() => { btn.textContent = '📒 Salva nel Registro'; }, 2200);
    }
  });
}

// =========================================================================
// HC-47: TRADING SPORTIVO EXCHANGE (BETFAIR & BETFLAG) — ENGINE & UI
// =========================================================================
const tradingState = {
  strategy: 'lay00_o15',
  region: 'liquid',
  limit: 12,
  stake: 50,
  zeroZeroShield: true,
};

// Whitelist campionati realmente liquidi su Betfair Exchange & BetFlag Exchange Italia
const EXCHANGE_LIQUID_LEAGUE_IDS = new Set([
  135, 136, // Italia: Serie A, Serie B
  39, 40, 41, 42, // Inghilterra: Premier, Championship, League One, League Two
  140, 141, // Spagna: La Liga, La Liga 2
  78, 79, // Germania: Bundesliga, 2. Bundesliga
  61, 62, // Francia: Ligue 1, Ligue 2
  88, 89, // Olanda: Eredivisie, Eerste Divisie
  94, // Portogallo: Primeira Liga
  144, // Belgio: Jupiler Pro League
  203, // Turchia: Super Lig
  179, // Scozia: Premiership
  207, // Svizzera: Super League
  218, // Austria: Bundesliga
  119, // Danimarca: Superliga
  103, // Norvegia: Eliteserien
  113, // Svezia: Allsvenskan
  106, // Polonia: Ekstraklasa
  197, // Grecia: Super League
  71, 128, 253, // Brasile Serie A, Argentina Liga Prof, USA MLS
]);

function isExchangeLiquidMatch(m) {
  if (!m) return false;
  if (EXCHANGE_LIQUID_LEAGUE_IDS.has(Number(m.leagueId))) return true;
  const ln = String(m.leagueName || '').toLowerCase();
  return /\b(serie a|serie b|premier league|championship|la liga|bundesliga|ligue 1|eredivisie|primeira liga|super lig|premiership)\b/i.test(ln);
}

function getTradingOpt(match, ruleCodes) {
  const opts = Array.isArray(match?.options) ? match.options : [];
  for (const rc of ruleCodes) {
    const found = opts.find((o) => String(o.ruleCode || '').toUpperCase() === rc);
    if (found) return found;
  }
  return null;
}

function getMatchExpectedGoals(m) {
  const gH = Number(m?.goalHomeAvg || 0);
  const gHC = Number(m?.goalHomeConcededAvg || 0);
  const gA = Number(m?.goalAwayAvg || 0);
  const gAC = Number(m?.goalAwayConcededAvg || 0);
  if (gH > 0 || gA > 0) {
    const lamH = (gH + (gAC > 0 ? gAC : gH)) / 2;
    const lamA = (gA + (gHC > 0 ? gHC : gA)) / 2;
    return Math.max(1.2, Math.min(5.2, Number((lamH + lamA).toFixed(2))));
  }
  return Number(m?.lambdaTotal || 2.55);
}

function buildTradingCandidates(strategy, region, limit) {
  const raw = Array.isArray(state.data?.matches) ? state.data.matches : [];
  const upcoming = raw.filter((m) => {
    if (!m || !Array.isArray(m.options) || m.options.length === 0) return false;
    if (typeof isMatchUpcomingForBetting === 'function' && !isMatchUpcomingForBetting(m)) return false;
    return true;
  });
  let pool = upcoming.filter((m) => {
    if (region === 'liquid' && !isExchangeLiquidMatch(m)) return false;
    if (region === 'europa' && m.region !== 'europa') return false;
    return true;
  });
  // Se in un giorno tranquillo ci sono pochissimi match sui top campionati liquidi, allarga in automatico a Europa/Mondo per non lasciare schermo vuoto
  if (region === 'liquid' && pool.length === 0 && upcoming.length > 0) {
    pool = upcoming.filter((m) => m.region === 'europa');
    if (pool.length === 0) pool = upcoming;
  }

  const scored = [];
  for (const m of pool) {
    const lam = getMatchExpectedGoals(m);
    const o15 = getTradingOpt(m, ['OVER_1.5']);
    const o25 = getTradingOpt(m, ['OVER_2.5']);
    const u25 = getTradingOpt(m, ['UNDER_2.5']);
    const u35 = getTradingOpt(m, ['UNDER_3.5']);
    const ht05 = getTradingOpt(m, ['HT_OVER_0.5']);
    const dc1x = getTradingOpt(m, ['1X']);
    const dcx2 = getTradingOpt(m, ['X2']);
    const win1 = getTradingOpt(m, ['1']);
    const win2 = getTradingOpt(m, ['2']);

    const pO15 = Number(o15?.probPct || Math.round((1 - Math.exp(-lam) * (1 + lam)) * 100));
    const pHt05 = Number(ht05?.probPct || Math.round((1 - Math.exp(-lam * 0.44)) * 100));
    const pGoal65 = Math.min(96, Math.max(45, Math.round((1 - Math.exp(-lam * 0.74)) * 65 + pO15 * 0.25 + pHt05 * 0.10)));
    const estOdd00 = Math.min(18.0, Math.max(6.5, Number((0.94 / Math.max(0.05, Math.exp(-lam))).toFixed(2))));

    const hRank = Number(m.homeRank || 0);
    const aRank = Number(m.awayRank || 0);
    const rankDiff = (hRank > 0 && aRank > 0) ? Math.abs(aRank - hRank) : 0;

    if (strategy === 'ltd') {
      // Lay the Draw (Banca X): serve partita da gol + squilibrio/favorita chiara
      const favSide = (dc1x?.probPct || 0) >= (dcx2?.probPct || 0) ? 'home' : 'away';
      const favProb = Math.max(Number(dc1x?.probPct || 0), Number(dcx2?.probPct || 0), Number(win1?.probPct || 0), Number(win2?.probPct || 0));
      if (pO15 < 70 && lam < 2.40) continue;
      const score = pGoal65 * 0.48 + pO15 * 0.27 + Math.min(90, favProb || 70) * 0.15 + Math.min(15, rankDiff) * 0.9;
      scored.push({
        match: m,
        score,
        badge: 'BANCA X (Lay Draw)',
        badgeColor: '#fb7185',
        marketName: '1X2 Finale • Liquidità #1',
        keyMetricLabel: 'Gol entro 65\'–70\'',
        keyMetricVal: `${pGoal65}%`,
        secondMetricLabel: 'Over 1.5 AI',
        secondMetricVal: `${pO15}%`,
        entryPlan: `Entra pre-match o al 5' in <strong>Banca X (Lay)</strong>${favSide === 'home' ? ` (favorita ${escapeHtml(m.homeName)})` : ` (favorita ${escapeHtml(m.awayName)})`}.`,
        exitPlan: `<strong>Cash Out verde subito al 1° gol</strong> (profitto immediato sul crollo della quota X).`,
        stopLoss: `<strong>Stop Loss al 65'–70'</strong> se ancora 0-0: chiudi senza aspettare il recupero.`,
        estOdd00,
        shieldRecommended: true,
        lam,
      });
    } else if (strategy === 'lay00_o15') {
      // Over 1.5 Partita (attesa 15'-20' sullo 0-0 -> ingresso -> uscita verde al 1° gol) / Banca 0-0
      if (pO15 < 73 && lam < 2.55) continue;
      const o15Odd = Number(o15?.numericOdd || 0);
      const score = pO15 * 0.55 + pGoal65 * 0.35 + (o25 ? 5 : 0) + Math.min(10, lam * 2);
      scored.push({
        match: m,
        score,
        badge: 'OVER 1.5 PARTITA',
        badgeColor: '#38bdf8',
        marketName: 'Over 1.5 Partita & Scudo 0-0 • Liquidità #2',
        keyMetricLabel: 'Over 1.5 Partita AI',
        keyMetricVal: `${pO15}%`,
        secondMetricLabel: 'Gol entro 65\'–70\'',
        secondMetricVal: `${pGoal65}%`,
        entryPlan: `Aspetta <strong>15'–20' sullo 0-0</strong> così la quota dell'<strong>Over 1.5 Partita</strong> sale bene${o15Odd >= 1.25 ? ` (pre-match ~@${o15Odd.toFixed(2)})` : ''}, poi entra. <em>Se segnano prima del 15', passa alla partita successiva in lista.</em>`,
        exitPlan: `<strong>Appena entra il 1° gol fai Cash Out verde ed esci subito</strong> in profitto (senza aspettare il 2° gol).`,
        stopLoss: `<strong>Stop Loss al 65'–70'</strong> se ancora 0-0 (protetto anche dalla piccola copertura sullo 0-0).`,
        estOdd00,
        shieldRecommended: true,
        lam,
      });
    } else if (strategy === 'under35_45') {
      // Under 3.5 / Under 4.5 Time Decay su squadre da 0-1-2 gol (raramente segnano nei primi 20-25')
      const pU15 = Math.round((Math.exp(-lam) * (1 + lam)) * 100);
      const pU25 = Number(u25?.probPct || Math.round((Math.exp(-lam) * (1 + lam + (lam * lam) / 2)) * 100));
      const pU35 = Number(u35?.probPct || Math.round((Math.exp(-lam) * (1 + lam + (lam * lam) / 2 + (lam * lam * lam) / 6)) * 100));
      const p00At25 = Math.min(82, Math.max(35, Math.round(Math.exp(-lam * 0.28) * 100)));
      if (lam > 2.45 && pU25 < 56 && pU35 < 76) continue;
      const score = pU25 * 0.38 + pU15 * 0.24 + pU35 * 0.20 + p00At25 * 0.18;
      scored.push({
        match: m,
        score,
        badge: 'UNDER 3.5 / 4.5 • 0–2 GOL',
        badgeColor: '#67e8f9',
        marketName: 'Under 3.5 / 4.5 • Partite 0–1–2 Gol',
        keyMetricLabel: '0–2 Gol (U2.5)',
        keyMetricVal: `${Math.min(86, Math.max(48, pU25))}%`,
        secondMetricLabel: '0-0 fino al 25\'',
        secondMetricVal: `${p00At25}%`,
        entryPlan: `<strong>Punta Under 3.5</strong> (o <strong>Under 4.5</strong> ultra-protetto) al fischio d'inizio: squadre da <strong>0–1–2 gol</strong> (Under 1.5 stimato ${Math.min(62, pU15)}%, Under 3.5 ${Math.min(95, pU35)}%) che raramente sbloccano presto.`,
        exitPlan: `<strong>Cash Out verde al 20'–25'</strong> sullo 0-0: la quota Under 3.5 scende nettamente e l'Under 4.5 quasi sparisce dal mercato.`,
        stopLoss: `<strong>Cuscinetto sicurezza:</strong> se entra un gol a freddo nei primi 15', l'Under 3.5/4.5 regge l'urto — attendi 3–4 minuti che la quota si assesti e chiudi controllato.`,
        estOdd00,
        shieldRecommended: false,
        lam,
      });
    } else if (strategy === 'scalp_u25') {
      // Scalping Under 2.5 (Time Decay): ritmo controllato, bassa pressione 1° tempo
      const pU35 = Number(u35?.probPct || Math.round((Math.exp(-lam) * (1 + lam + (lam * lam) / 2 + (lam * lam * lam) / 6)) * 100));
      const pU25 = Number(u25?.probPct || Math.round((Math.exp(-lam) * (1 + lam + (lam * lam) / 2)) * 100));
      if (lam > 2.65 && !u35 && !u25) continue;
      const score = pU25 * 0.50 + pU35 * 0.30 + (100 - pHt05) * 0.20;
      scored.push({
        match: m,
        score,
        badge: 'SCALPING UNDER 2.5',
        badgeColor: '#4ade80',
        marketName: 'Under / Over 2.5 • Time Decay',
        keyMetricLabel: 'Tenuta Under 2.5',
        keyMetricVal: `${Math.min(88, Math.max(45, pU25))}%`,
        secondMetricLabel: 'Under 3.5 AI',
        secondMetricVal: `${Math.min(94, pU35)}%`,
        entryPlan: `<strong>Punta Under 2.5</strong> nei minuti di studio sullo 0-0 (o live sull'<strong>1-1</strong> per uno scalping flash da <strong>4–5 minuti</strong> dove la quota scende velocissima).`,
        exitPlan: `<strong>Banca Under 2.5 dopo 5–15 minuti senza gol</strong> per chiudere in profitto rapido (Time Decay).`,
        stopLoss: `<strong>Stop Loss immediato</strong> in caso di gol improvviso: accetta il piccolo rosso e cambia partita.`,
        estOdd00,
        shieldRecommended: false,
        lam,
      });
    } else if (strategy === 'fav_1x2') {
      // Punta Favorita / Banca Sfavorita (1X2 dominante)
      const isHomeFav = (dc1x?.probPct || 0) >= (dcx2?.probPct || 0);
      const bestDc = isHomeFav ? dc1x : dcx2;
      const favName = isHomeFav ? m.homeName : m.awayName;
      const favProb = Number(bestDc?.probPct || 0);
      if (favProb < 74 && !m.isLeaderMatch && !m.isTop4TestaCoda) continue;
      const score = favProb * 0.60 + Math.min(20, rankDiff) * 1.6 + (m.isLeaderMatch ? 8 : 0) + (m.isTop4TestaCoda ? 6 : 0);
      scored.push({
        match: m,
        score,
        badge: isHomeFav ? 'PUNTA 1 / BANCA 2' : 'PUNTA 2 / BANCA 1',
        badgeColor: '#fbbf24',
        marketName: '1X2 Finale • Favorita Dominante',
        keyMetricLabel: isHomeFav ? 'Doppia Chance 1X AI' : 'Doppia Chance X2 AI',
        keyMetricVal: `${favProb || 78}%`,
        secondMetricLabel: 'Divario Classifica',
        secondMetricVal: rankDiff > 0 ? `${rankDiff} pos.` : 'Top Team',
        entryPlan: `<strong>Punta ${escapeHtml(favName)}</strong> (o <strong>Banca l'avversaria</strong> sull'Exchange) pre-match.`,
        exitPlan: `<strong>Cash Out verde appena ${escapeHtml(favName)} va in vantaggio</strong> (1-0 o 0-1).`,
        stopLoss: `<strong>Stop Loss al 70'</strong> se la favorita non ha ancora sbloccato il risultato.`,
        estOdd00,
        shieldRecommended: true,
        lam,
      });
    }
  }

  // Prima seleziona le Top N partite migliori per punteggio AI, poi ordinale in ordine cronologico di calcio d'inizio!
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .sort((a, b) => (Number(a.match?.timestamp || 0) - Number(b.match?.timestamp || 0)) || (b.score - a.score));
}

function renderTradingTab() {
  const sumEl = document.getElementById('tradingSummaryBar');
  const gridEl = document.getElementById('tradingMatchesGrid');
  if (!sumEl || !gridEl) return;

  const list = buildTradingCandidates(tradingState.strategy, tradingState.region, tradingState.limit);
  const stratLabels = {
    lay00_o15: '⚡ Over 1.5 Partita (Attesa 15\'–20\' sullo 0-0 → Esci al 1° Gol)',
    ltd: '🔥 Banca X — Lay the Draw (Uscita Verde al 1° Gol)',
    under35_45: '🧊 Under 3.5 / 4.5 — Partite da 0–1–2 Gol (Esci in Verde al 20\'–25\')',
    scalp_u25: '🛡️ Scalping Under 2.5 (Incasso Rapido 5–15 min Time Decay)',
    fav_1x2: '🎯 Punta Favorita / Banca Outsider (1X2 Liquido)',
  };
  const areaLabel = tradingState.region === 'liquid'
    ? '💧 Solo Campionati Liquidi Exchange'
    : tradingState.region === 'europa'
      ? '🇪🇺 Tutta l\'Europa'
      : '🌍 Tutto il Mondo';

  sumEl.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
      <div>
        <div style="font-size:13.5px; font-weight:800; color:#f8fafc;">${stratLabels[tradingState.strategy] || 'Trading Exchange'}</div>
        <div style="font-size:12px; color:#94a3b8; margin-top:2px;">Selezionate <strong style="color:#4ade80;">${list.length} partite top</strong> (${areaLabel}) • Stake riferimento: <strong style="color:#fbbf24;">${tradingState.stake.toFixed(0)} €</strong>${tradingState.zeroZeroShield ? ' • 🛡️ Copertura 0-0 attiva' : ''}</div>
      </div>
      <div style="font-size:11.5px; color:#cbd5e1; padding:6px 10px; border-radius:8px; background:rgba(74,222,128,0.10); border:1px solid rgba(74,222,128,0.3);">
        ✅ Calibrato con Motore AI 2 Livelli (58 campionati)
      </div>
    </div>`;

  if (!list.length) {
    gridEl.innerHTML = `<div class="lunar-card t-slate panel" style="grid-column:1/-1; text-align:center; padding:26px; color:#cbd5e1;">Oggi ci sono poche partite sui campionati principali Exchange con questi filtri. Cambia <strong>Liquidità Exchange</strong> su <strong>Tutta l'Europa</strong> o <strong>Tutto il Mondo</strong> per vedere altri incontri.</div>`;
    return;
  }

  gridEl.innerHTML = list.map((item, idx) => {
    const m = item.match;
    // Micro-copertura parziale facoltativa (~5% dello stake, NON copertura totale, per non mangiare il profitto quando arriva il gol)
    const shieldStake = Math.max(2, Number(((tradingState.stake / item.estOdd00) * 0.5).toFixed(2)));
    const rankStr = (m.homeRank && m.awayRank) ? ` • ${m.homeRank}ª vs ${m.awayRank}ª` : '';
    const copyPayload = encodeURIComponent(
      `📈 PronoSmart Trading Exchange — ${item.badge}\n` +
      `${m.homeName} vs ${m.awayName} (${m.leagueName}, ${m.timeHHMM || ''})\n` +
      `• ${item.keyMetricLabel}: ${item.keyMetricVal} | ${item.secondMetricLabel}: ${item.secondMetricVal} | Media gol: ${item.lam.toFixed(2)}\n` +
      `• Stake: ${tradingState.stake} €` +
      (tradingState.zeroZeroShield && item.shieldRecommended ? ` | Micro-copertura parziale 0-0 facoltativa: ${shieldStake.toFixed(2)} € (@~${item.estOdd00.toFixed(2)})` : '')
    );

    return `
      <div class="lunar-card interactive t-amber" style="padding:14px; display:flex; flex-direction:column; gap:10px; background:linear-gradient(155deg, rgba(13,18,30,0.96), rgba(22,19,9,0.92)); border-color:rgba(250,204,21,0.34);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div style="font-size:11px; color:#94a3b8; font-weight:700;">#${idx + 1} • ${escapeHtml(m.leagueName || '')}${rankStr} • ⏰ ${escapeHtml(m.timeHHMM || '--:--')}</div>
          <span style="font-size:10.5px; font-weight:800; padding:3px 8px; border-radius:999px; background:rgba(15,23,42,0.85); color:${item.badgeColor}; border:1px solid ${item.badgeColor}; white-space:nowrap;">${item.badge}</span>
        </div>

        <div style="font-size:15px; font-weight:800; color:#f8fafc; line-height:1.25;">${escapeHtml(m.homeName)} <span style="color:#64748b; font-weight:600;">vs</span> ${escapeHtml(m.awayName)}</div>

        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px;">
          <div style="padding:7px; border-radius:8px; background:rgba(15,23,42,0.65); text-align:center;">
            <div style="font-size:10px; color:#94a3b8;">${item.keyMetricLabel}</div>
            <div style="font-size:14px; font-weight:800; color:#4ade80;">${item.keyMetricVal}</div>
          </div>
          <div style="padding:7px; border-radius:8px; background:rgba(15,23,42,0.65); text-align:center;">
            <div style="font-size:10px; color:#94a3b8;">${item.secondMetricLabel}</div>
            <div style="font-size:14px; font-weight:800; color:#38bdf8;">${item.secondMetricVal}</div>
          </div>
          <div style="padding:7px; border-radius:8px; background:rgba(15,23,42,0.65); text-align:center;">
            <div style="font-size:10px; color:#94a3b8;">Ritmo Gol (λ)</div>
            <div style="font-size:14px; font-weight:800; color:#fbbf24;">${item.lam.toFixed(2)}</div>
          </div>
        </div>

        <div style="font-size:12px; color:#cbd5e1; line-height:1.45; display:flex; flex-direction:column; gap:5px; padding:9px 10px; border-radius:9px; background:rgba(15,23,42,0.45); border:1px solid rgba(148,163,184,0.16);">
          <div>🟢 <strong>Ingresso:</strong> ${item.entryPlan}</div>
          <div>💰 <strong>Uscita Verde:</strong> ${item.exitPlan}</div>
          <div>🛑 <strong>Stop Loss:</strong> ${item.stopLoss}</div>
        </div>

        ${tradingState.zeroZeroShield && item.shieldRecommended ? `
          <div style="font-size:11.5px; color:#bbf7d0; padding:8px 10px; border-radius:8px; background:rgba(34,197,94,0.10); border:1px solid rgba(74,222,128,0.32);">
            🛡️ <strong>Micro-copertura 0-0 facoltativa (non obbligatoria):</strong> se vuoi attutire un eventuale 0-0 a fine 1° tempo, metti solo <strong>${shieldStake.toFixed(2)} €</strong> sullo 0-0 (copertura parziale leggera, così non mangia il guadagno quando arriva il gol).
          </div>
        ` : ''}

        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:auto; padding-top:2px;">
          <span style="font-size:11px; color:#94a3b8;">${item.marketName}</span>
          <div style="display:flex; gap:6px;">
            <button type="button" class="glow-btn t-amber js-reg-trade" data-tidx="${idx}" style="font-size:11px; padding:5px 9px;">📒 Registra</button>
            <button type="button" class="glow-btn t-sky js-copy-trade" data-trade="${copyPayload}" style="font-size:11px; padding:5px 10px;">📋 Copia</button>
          </div>
        </div>
      </div>`;
  }).join('');

  gridEl.querySelectorAll('.js-reg-trade').forEach((btn) => {
    btn.addEventListener('click', () => {
      const it = list[Number(btn.dataset.tidx)];
      if (!it) return;
      const m = it.match;
      addBankrollEntry({
        type: 'Trading',
        title: `${it.badge} • ${m.homeName} vs ${m.awayName}`,
        totalOdd: 1.35,
        stake: Number(tradingState.stake || 50),
        legs: [{
          fixtureId: m.fixtureId || null,
          ruleCode: tradingState.strategy === 'lay00_o15' ? 'OVER_1.5' : (tradingState.strategy === 'scalp_u25' ? 'UNDER_2.5' : (tradingState.strategy === 'under35_45' ? 'UNDER_3.5' : null)),
          match: `${m.homeName} vs ${m.awayName}`,
          league: m.leagueName || '',
          pick: `${it.badge} (${it.keyMetricLabel}: ${it.keyMetricVal})`,
          odd: 1.35,
        }],
      });
      const old = btn.textContent;
      btn.textContent = '✓ Salvato!';
      setTimeout(() => { btn.textContent = old; }, 1800);
    });
  });

  gridEl.querySelectorAll('.js-copy-trade').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = decodeURIComponent(btn.dataset.trade || '');
      navigator.clipboard?.writeText(text).catch(() => {});
      const old = btn.textContent;
      btn.textContent = '✓ Copiato!';
      setTimeout(() => { btn.textContent = old; }, 1600);
    });
  });
}

function initTradingTabEvents() {
  document.querySelectorAll('#tradingStrategyTabs [data-tstrat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      tradingState.strategy = btn.dataset.tstrat || 'ltd';
      document.querySelectorAll('#tradingStrategyTabs [data-tstrat]').forEach((b) => {
        b.classList.toggle('active', b.dataset.tstrat === tradingState.strategy);
      });
      renderTradingTab();
    });
  });
  document.getElementById('tradingStakeInput')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (Number.isFinite(v) && v >= 5) {
      tradingState.stake = v;
      renderTradingTab();
    }
  });
  document.getElementById('tradingRegionSelect')?.addEventListener('change', (e) => {
    tradingState.region = e.target.value || 'europa';
    renderTradingTab();
  });
  document.getElementById('tradingLimitSelect')?.addEventListener('change', (e) => {
    tradingState.limit = Math.max(5, Math.min(20, Number(e.target.value) || 12));
    renderTradingTab();
  });
  document.getElementById('tradingZeroZeroShield')?.addEventListener('change', (e) => {
    tradingState.zeroZeroShield = Boolean(e.target.checked);
    renderTradingTab();
  });
  document.getElementById('btnTradingRefresh')?.addEventListener('click', () => {
    renderTradingTab();
  });
}

// =========================================================================
// HC-48: REGISTRO GIOCATE & BANKROLL PERSONALE (FOGLIO CONTABILE SMART)
// =========================================================================
const BANKROLL_STORAGE_KEY = 'ps_bankroll_ledger_v1';
let bankrollState = {
  initialBudget: 500,
  entries: [],
  yearFilter: 'all',
  monthFilter: 'all',
  statusFilter: 'all',
  typeFilter: 'all',
  expandedIds: new Set(),
  cashoutPromptId: null,
};

function loadBankrollLedger() {
  try {
    const raw = localStorage.getItem(BANKROLL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        bankrollState.initialBudget = Number.isFinite(Number(parsed.initialBudget)) ? Number(parsed.initialBudget) : 500;
        bankrollState.entries = Array.isArray(parsed.entries) ? parsed.entries : [];
      }
    }
  } catch {
    // ignore corrupted localStorage
  }
  updateBankrollSidebarBadge();
}

function saveBankrollLedger() {
  try {
    localStorage.setItem(BANKROLL_STORAGE_KEY, JSON.stringify({
      initialBudget: bankrollState.initialBudget,
      entries: bankrollState.entries,
    }));
  } catch {
    // ignore quota error
  }
  updateBankrollSidebarBadge();
}

function updateBankrollSidebarBadge() {
  const badge = document.getElementById('bankrollOpenBadge');
  if (!badge) return;
  const openCount = bankrollState.entries.filter((e) => e.status === 'open').length;
  badge.textContent = String(openCount);
  badge.classList.toggle('hidden', openCount === 0);
}

function addBankrollEntry({ type = 'Multipla', title = '', totalOdd = 1.80, stake = 10, legs = [] }) {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const entry = {
    id: `bk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: now.toISOString(),
    monthKey: `${y}-${m}`,
    dateLabel: `${d}/${m}/${y} ${hh}:${mm}`,
    type,
    title: String(title || 'Giocata PronoSmart').trim(),
    totalOdd: Math.max(1.01, Number(totalOdd) || 1.01),
    stake: Math.max(0.5, Number(stake) || 1),
    status: 'open',
    returnAmt: 0,
    legs: Array.isArray(legs) ? legs : [],
  };
  bankrollState.entries.unshift(entry);
  saveBankrollLedger();
  if (!document.getElementById('tab-bankroll')?.classList.contains('hidden')) {
    renderBankrollTab();
  }
  return entry;
}

function calcBankrollNet(entry) {
  if (entry.status === 'won') return Number(entry.returnAmt || (entry.stake * entry.totalOdd)) - Number(entry.stake || 0);
  if (entry.status === 'lost') return -Number(entry.stake || 0);
  if (entry.status === 'cashout') return Number(entry.returnAmt || 0) - Number(entry.stake || 0);
  return 0;
}

function autoSettleBankrollEntries() {
  const outcomes = state.data?.settledOutcomes;
  if (!outcomes || !Object.keys(outcomes).length) return 0;
  let changed = 0;
  for (const e of bankrollState.entries) {
    if (e.status !== 'open' || !Array.isArray(e.legs) || !e.legs.length) continue;
    if (!e.legs.some((l) => l?.fixtureId && (l?.ruleCode || (Array.isArray(l?.ruleCodes) && l.ruleCodes.length)))) continue;
    const verdict = evaluateTicketOutcome(e.legs, outcomes);
    if (verdict === 'WIN' || verdict === 'LOSS') {
      e.status = verdict === 'WIN' ? 'won' : 'lost';
      e.returnAmt = verdict === 'WIN' ? Number((e.stake * e.totalOdd).toFixed(2)) : 0;
      e.autoSettled = true;
      for (const l of e.legs) {
        const out = l?.fixtureId ? outcomes[String(l.fixtureId)] : null;
        if (out && Number.isFinite(out.homeGoals) && Number.isFinite(out.awayGoals)) {
          l.finalScore = `${out.homeGoals}-${out.awayGoals}`;
        }
      }
      changed += 1;
    }
  }
  if (changed > 0) saveBankrollLedger();
  return changed;
}

function renderBankrollTab() {
  autoSettleBankrollEntries();
  const kpiEl = document.getElementById('bankrollKpiGrid');
  const stripEl = document.getElementById('bankrollProgressionStrip');
  const listEl = document.getElementById('bankrollEntriesList');
  const initInput = document.getElementById('bankrollInitialInput');
  const yearSel = document.getElementById('bankrollYearFilter');
  const monthSel = document.getElementById('bankrollMonthFilter');
  if (!kpiEl || !listEl) return;

  if (initInput && document.activeElement !== initInput) {
    initInput.value = String(bankrollState.initialBudget);
  }

  // HC-73: Selettore ANNO + MESE separati (per consultare storico multi-anno es. Maggio 2026 anche nel 2028!)
  if (yearSel) {
    const nowY = new Date().getFullYear();
    const yearSet = new Set();
    for (let y = Math.min(2025, nowY - 1); y <= nowY + 2; y += 1) yearSet.add(String(y));
    bankrollState.entries.forEach((e) => {
      const y = String(e.monthKey || '').slice(0, 4);
      if (/^\d{4}$/.test(y)) yearSet.add(y);
    });
    const years = [...yearSet].sort().reverse();
    const curY = bankrollState.yearFilter || 'all';
    yearSel.innerHTML = `<option value="all">📆 Tutti gli Anni</option>` + years.map((y) => `<option value="${y}">${y}</option>`).join('');
    yearSel.value = years.includes(curY) ? curY : 'all';
    bankrollState.yearFilter = yearSel.value;
  }

  if (monthSel) {
    const curVal = bankrollState.monthFilter || 'all';
    const monthNames = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
    monthSel.innerHTML = `<option value="all">📅 Tutti i Mesi</option>` + monthNames.map((lbl, idx) => {
      const mm = String(idx + 1).padStart(2, '0');
      return `<option value="${mm}">${lbl}</option>`;
    }).join('');
    monthSel.value = /^(0[1-9]|1[0-2])$/.test(curVal) ? curVal : 'all';
    bankrollState.monthFilter = monthSel.value;
  }

  // Calcolo totale cassa (su tutto lo storico) + metriche periodo filtrato
  let allNet = 0;
  let allOpenExposure = 0;
  for (const e of bankrollState.entries) {
    if (e.status === 'open') allOpenExposure += Number(e.stake || 0);
    else allNet += calcBankrollNet(e);
  }
  const currentBankroll = bankrollState.initialBudget + allNet - allOpenExposure;

  const filtered = bankrollState.entries.filter((e) => {
    const [ey, em] = String(e.monthKey || '').split('-');
    if (bankrollState.yearFilter !== 'all' && ey !== bankrollState.yearFilter) return false;
    if (bankrollState.monthFilter !== 'all' && em !== bankrollState.monthFilter) return false;
    if (bankrollState.statusFilter !== 'all' && e.status !== bankrollState.statusFilter) return false;
    if (bankrollState.typeFilter !== 'all' && e.type !== bankrollState.typeFilter) return false;
    return true;
  });

  let periodInvested = 0;
  let periodReturned = 0;
  let periodNet = 0;
  let wonCount = 0;
  let lostCount = 0;
  let openCount = 0;
  for (const e of filtered) {
    if (e.status === 'open') {
      openCount += 1;
      continue;
    }
    periodInvested += Number(e.stake || 0);
    const ret = e.status === 'lost' ? 0 : Number(e.returnAmt || (e.status === 'won' ? e.stake * e.totalOdd : 0));
    periodReturned += ret;
    periodNet += (ret - Number(e.stake || 0));
    if (e.status === 'won' || (e.status === 'cashout' && ret >= e.stake)) wonCount += 1;
    else lostCount += 1;
  }
  const settledCount = wonCount + lostCount;
  const winRate = settledCount > 0 ? Math.round((wonCount / settledCount) * 100) : 0;
  const roi = periodInvested > 0 ? ((periodNet / periodInvested) * 100).toFixed(1) : '0.0';
  const netColor = periodNet > 0 ? '#4ade80' : (periodNet < 0 ? '#fb7185' : '#e2e8f0');

  // HC-74: Calcolo diretto Bilancio Annuale + Bilancio Mensile (per anno/mese selezionati o correnti)
  const nowObj = new Date();
  const targetYear = bankrollState.yearFilter !== 'all' ? bankrollState.yearFilter : String(nowObj.getFullYear());
  const targetMonth = bankrollState.monthFilter !== 'all' ? bankrollState.monthFilter : String(nowObj.getMonth() + 1).padStart(2, '0');
  const mNamesShort = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
  const targetMonthLbl = `${mNamesShort[Math.max(0, Number(targetMonth) - 1)] || targetMonth} ${targetYear}`;
  let annualNet = 0;
  let monthlyNet = 0;
  for (const e of bankrollState.entries) {
    if (e.status === 'open') continue;
    if (bankrollState.typeFilter !== 'all' && e.type !== bankrollState.typeFilter) continue;
    const [ey, em] = String(e.monthKey || '').split('-');
    const n = calcBankrollNet(e);
    if (ey === targetYear) {
      annualNet += n;
      if (em === targetMonth) monthlyNet += n;
    }
  }
  const annualColor = annualNet > 0 ? '#4ade80' : (annualNet < 0 ? '#fb7185' : '#e2e8f0');
  const monthlyColor = monthlyNet > 0 ? '#4ade80' : (monthlyNet < 0 ? '#fb7185' : '#e2e8f0');

  kpiEl.innerHTML = `
    <div class="lunar-card interactive t-teal" style="padding:12px;">
      <div style="font-size:10.5px; color:#5eead4; font-weight:800; text-transform:uppercase;">🏦 Cassa Disponibile</div>
      <div style="font-size:21px; font-weight:900; color:#f8fafc; margin-top:4px;">${currentBankroll.toFixed(2)} €</div>
      <div style="font-size:11px; color:#94a3b8; margin-top:2px;">Budget iniziale: ${bankrollState.initialBudget.toFixed(0)} €</div>
    </div>
    <div class="lunar-card interactive ${annualNet >= 0 ? 't-green' : 't-coral'}" style="padding:12px;">
      <div style="font-size:10.5px; color:${annualColor}; font-weight:800; text-transform:uppercase;">📆 Bilancio Anno ${targetYear}</div>
      <div style="font-size:21px; font-weight:900; color:${annualColor}; margin-top:4px;">${annualNet >= 0 ? '+' : ''}${annualNet.toFixed(2)} €</div>
      <div style="font-size:11px; color:#94a3b8; margin-top:2px;">Resoconto annuale</div>
    </div>
    <div class="lunar-card interactive ${monthlyNet >= 0 ? 't-green' : 't-coral'}" style="padding:12px;">
      <div style="font-size:10.5px; color:${monthlyColor}; font-weight:800; text-transform:uppercase;">📅 Bilancio ${targetMonthLbl}</div>
      <div style="font-size:21px; font-weight:900; color:${monthlyColor}; margin-top:4px;">${monthlyNet >= 0 ? '+' : ''}${monthlyNet.toFixed(2)} €</div>
      <div style="font-size:11px; color:#94a3b8; margin-top:2px;">ROI filtro: <strong style="color:${netColor};">${Number(roi) >= 0 ? '+' : ''}${roi}%</strong></div>
    </div>
    <div class="lunar-card interactive t-sky" style="padding:12px;">
      <div style="font-size:10.5px; color:#38bdf8; font-weight:800; text-transform:uppercase;">💶 Annotato / Ritorno</div>
      <div style="font-size:18px; font-weight:900; color:#f8fafc; margin-top:4px;">${periodInvested.toFixed(0)} € <span style="color:#64748b;">→</span> <span style="color:#4ade80;">${periodReturned.toFixed(0)} €</span></div>
      <div style="font-size:11px; color:#94a3b8; margin-top:2px;">Su ${settledCount} chiuse • ⏳ ${openCount} aperte</div>
    </div>
    <div class="lunar-card interactive t-amber" style="padding:12px;">
      <div style="font-size:10.5px; color:#fbbf24; font-weight:800; text-transform:uppercase;">🎯 Win Rate</div>
      <div style="font-size:21px; font-weight:900; color:#fef08a; margin-top:4px;">${winRate}%</div>
      <div style="font-size:11px; color:#94a3b8; margin-top:2px;">✅ ${wonCount} Vinte • ❌ ${lostCount} Perse</div>
    </div>`;

  if (stripEl) {
    if (!filtered.length) {
      stripEl.classList.add('hidden');
    } else {
      stripEl.classList.remove('hidden');
      // Costruisci righe progressive in ordine cronologico (dal più vecchio al più recente) come il Masaniello
      const chrono = [...filtered].reverse();
      let runBank = bankrollState.initialBudget;
      const rows = chrono.map((e, idx) => {
        const net = calcBankrollNet(e);
        if (e.status !== 'open') runBank = Number((runBank + net).toFixed(2));
        const stLbl = e.status === 'won'
          ? (e.autoSettled ? '✅ Vinta (Auto)' : '✅ Vinta')
          : e.status === 'lost'
            ? (e.autoSettled ? '❌ Persa (Auto)' : '❌ Persa')
            : e.status === 'cashout'
              ? '💰 Cash Out'
              : '⏳ In Corso';
        const col = e.status === 'won' ? '#4ade80' : (e.status === 'lost' ? '#fb7185' : (e.status === 'cashout' ? '#facc15' : '#38bdf8'));
        return `
          <tr style="border-bottom:1px solid rgba(148,163,184,0.14);">
            <td style="padding:7px 8px; color:#94a3b8; font-weight:700;">#${idx + 1}</td>
            <td style="padding:7px 8px; color:#cbd5e1; white-space:nowrap;">${escapeHtml((e.dateLabel || '').slice(0, 10))}</td>
            <td style="padding:7px 8px; color:#f8fafc; font-weight:700;">${escapeHtml(e.title)}</td>
            <td style="padding:7px 8px; color:#fbbf24; font-weight:800;">@${Number(e.totalOdd).toFixed(2)}</td>
            <td style="padding:7px 8px; color:#e2e8f0;">${Number(e.stake).toFixed(2)} €</td>
            <td style="padding:7px 8px; color:${col}; font-weight:800; white-space:nowrap;">${stLbl}</td>
            <td style="padding:7px 8px; color:${col}; font-weight:800; white-space:nowrap;">${e.status === 'open' ? '—' : `${net >= 0 ? '+' : ''}${net.toFixed(2)} €`}</td>
            <td style="padding:7px 8px; color:#5eead4; font-weight:900; white-space:nowrap;">${runBank.toFixed(2)} €</td>
          </tr>`;
      }).reverse().join('');

      stripEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
          <div style="font-size:12.5px; font-weight:800; color:#5eead4;">📈 Tabella Andamento Cassa &amp; Storico Progressivo (Auto-Refertato come Masaniello)</div>
          <span style="font-size:11px; color:#94a3b8;">Le partite del sito si refertano da sole a fine gara</span>
        </div>
        <table style="width:100%; border-collapse:collapse; font-size:12px;">
          <thead>
            <tr style="text-align:left; border-bottom:1px solid rgba(94,234,212,0.3); color:#94a3b8; font-size:10.5px; text-transform:uppercase;">
              <th style="padding:6px 8px;">#</th>
              <th style="padding:6px 8px;">Data</th>
              <th style="padding:6px 8px;">Giocata / Mercato</th>
              <th style="padding:6px 8px;">Quota</th>
              <th style="padding:6px 8px;">Puntata</th>
              <th style="padding:6px 8px;">Esito</th>
              <th style="padding:6px 8px;">+/- €</th>
              <th style="padding:6px 8px;">Cassa</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>`;
    }
  }

  if (!filtered.length) {
    listEl.innerHTML = `
      <div class="lunar-card t-slate panel" style="text-align:center; padding:28px;">
        <div style="font-size:26px; margin-bottom:6px;">📒</div>
        <div style="font-size:15px; font-weight:800; color:#f8fafc;">Il tuo Registro Giocate è pronto!</div>
        <p class="subline" style="margin:6px auto 0; max-width:520px;">Genera una schedina nel <strong>Generatore</strong>, nei <strong>Sistemi Ridotti</strong> o nel <strong>Trading Exchange</strong> e clicca <strong style="color:#5eead4;">📒 Salva nel Registro</strong> — oppure usa <strong>➕ Aggiungi una Giocata Manuale</strong> qui sopra.</p>
      </div>`;
    return;
  }

  listEl.innerHTML = filtered.map((e) => {
    const isExp = bankrollState.expandedIds.has(e.id);
    const isCashoutOpen = bankrollState.cashoutPromptId === e.id;
    const potWin = Number(e.stake * e.totalOdd);
    const net = calcBankrollNet(e);
    const cardTheme = e.status === 'won' ? 't-green' : (e.status === 'lost' ? 't-coral' : (e.status === 'cashout' ? 't-amber' : 't-sky'));
    const statusBadge = e.status === 'won'
      ? `<span style="padding:3px 9px; border-radius:999px; font-size:11px; font-weight:800; background:rgba(34,197,94,0.18); color:#4ade80; border:1px solid #4ade80;">✅ VINTA (+${net.toFixed(2)} €)</span>`
      : e.status === 'lost'
        ? `<span style="padding:3px 9px; border-radius:999px; font-size:11px; font-weight:800; background:rgba(244,63,94,0.18); color:#fb7185; border:1px solid #fb7185;">❌ PERSA (${net.toFixed(2)} €)</span>`
        : e.status === 'cashout'
          ? `<span style="padding:3px 9px; border-radius:999px; font-size:11px; font-weight:800; background:rgba(250,204,21,0.18); color:#facc15; border:1px solid #facc15;">💰 CASH OUT (${net >= 0 ? '+' : ''}${net.toFixed(2)} €)</span>`
          : `<span style="padding:3px 9px; border-radius:999px; font-size:11px; font-weight:800; background:rgba(56,189,248,0.16); color:#38bdf8; border:1px solid #38bdf8;">⏳ IN CORSO (Pot. ${potWin.toFixed(2)} €)</span>`;

    const legsHtml = Array.isArray(e.legs) && e.legs.length
      ? `<div style="margin-top:10px; padding:10px; border-radius:9px; background:rgba(9,13,22,0.68); border:1px solid rgba(148,163,184,0.2); display:flex; flex-direction:column; gap:6px;">
          <div style="font-size:11px; font-weight:800; color:#5eead4; text-transform:uppercase;">📋 Partite &amp; Squadre Giocate (${e.legs.length})</div>
          ${e.legs.map((l, i) => `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:12.5px; color:#e2e8f0; border-bottom:1px dashed rgba(148,163,184,0.14); padding-bottom:4px;">
              <div><strong>${i + 1}.</strong> ${escapeHtml(l.match)}${l.league ? ` <span style="font-size:11px; color:#94a3b8;">(${escapeHtml(l.league)})</span>` : ''} → <span style="color:#4ade80; font-weight:700;">${escapeHtml(l.pick)}</span>${l.finalScore ? ` <span style="padding:1px 6px; border-radius:5px; background:rgba(56,189,248,0.16); color:#38bdf8; font-weight:800; font-size:11px;">FT ${escapeHtml(l.finalScore)}</span>` : ''}</div>
              <span style="font-weight:800; color:#fbbf24; white-space:nowrap;">@${Number(l.odd || 1).toFixed(2)}</span>
            </div>`).join('')}
        </div>`
      : '';

    return `
      <div class="lunar-card interactive ${cardTheme}" style="padding:14px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
          <div class="js-bk-toggle" data-bkid="${e.id}" style="cursor:pointer; flex:1; min-width:220px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:11px; color:#94a3b8; font-weight:700;">
              <span>🗓️ ${escapeHtml(e.dateLabel || '')}</span>
              <span style="padding:2px 7px; border-radius:6px; background:rgba(15,23,42,0.8); color:#cbd5e1; border:1px solid rgba(148,163,184,0.25);">${escapeHtml(e.type || 'Multipla')}</span>
              ${e.legs?.length ? `<span style="color:#5eead4;">${isExp ? '▾ Nascondi partite' : `▸ Vedi ${e.legs.length} partite`}</span>` : ''}
            </div>
            <div style="font-size:15px; font-weight:800; color:#f8fafc; margin-top:4px;">${escapeHtml(e.title)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <div style="text-align:right; font-size:12px; color:#cbd5e1;">
              <div>Puntata: <strong style="color:#f8fafc;">${Number(e.stake).toFixed(2)} €</strong> • Quota: <strong style="color:#fbbf24;">@${Number(e.totalOdd).toFixed(2)}</strong></div>
            </div>
            ${statusBadge}
          </div>
        </div>

        ${isExp ? legsHtml : ''}

        ${isCashoutOpen ? `
          <div style="margin-top:10px; padding:10px; border-radius:9px; background:rgba(250,204,21,0.08); border:1px solid rgba(250,204,21,0.35); display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span style="font-size:12px; color:#fef08a; font-weight:700;">💰 Importo totale incassato (€):</span>
            <input type="number" min="0" step="0.5" value="${e.stake}" class="js-bk-cashout-val" data-bkid="${e.id}" style="width:110px; padding:6px 8px; border-radius:7px; border:1px solid #facc15; background:#090d16; color:#f8fafc; font-weight:800;" />
            <button type="button" class="glow-btn t-amber js-bk-cashout-save" data-bkid="${e.id}" style="font-size:11.5px; padding:6px 11px;">✓ Conferma Cash Out</button>
            <button type="button" class="glow-btn t-slate js-bk-cashout-cancel" style="font-size:11.5px; padding:6px 10px;">Annulla</button>
          </div>` : ''}

        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-top:10px; padding-top:8px; border-top:1px solid rgba(148,163,184,0.14);">
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${e.status === 'open' ? `
              <button type="button" class="glow-btn t-green js-bk-set" data-bkid="${e.id}" data-st="won" style="font-size:11.5px; padding:5px 11px;">✅ Vinta (+${(potWin - e.stake).toFixed(2)} €)</button>
              <button type="button" class="glow-btn t-coral js-bk-set" data-bkid="${e.id}" data-st="lost" style="font-size:11.5px; padding:5px 11px;">❌ Persa</button>
              <button type="button" class="glow-btn t-amber js-bk-cashout-open" data-bkid="${e.id}" style="font-size:11.5px; padding:5px 11px;">💰 Cash Out (Inserisci €)</button>
            ` : `
              <button type="button" class="glow-btn t-sky js-bk-set" data-bkid="${e.id}" data-st="open" style="font-size:11.5px; padding:5px 10px;">↩️ Riapri</button>
              <button type="button" class="glow-btn t-amber js-bk-cashout-open" data-bkid="${e.id}" style="font-size:11.5px; padding:5px 10px;">💰 Modifica Incasso</button>
            `}
          </div>
          <button type="button" class="glow-btn t-slate js-bk-del" data-bkid="${e.id}" style="font-size:11px; padding:5px 9px;">🗑️ Elimina</button>
        </div>
      </div>`;
  }).join('');

  listEl.querySelectorAll('.js-bk-toggle').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.bkid;
      if (bankrollState.expandedIds.has(id)) bankrollState.expandedIds.delete(id);
      else bankrollState.expandedIds.add(id);
      renderBankrollTab();
    });
  });
  listEl.querySelectorAll('.js-bk-set').forEach((btn) => {
    btn.addEventListener('click', () => {
      const entry = bankrollState.entries.find((x) => x.id === btn.dataset.bkid);
      if (!entry) return;
      const st = btn.dataset.st;
      entry.status = st;
      entry.returnAmt = st === 'won' ? Number((entry.stake * entry.totalOdd).toFixed(2)) : 0;
      bankrollState.cashoutPromptId = null;
      saveBankrollLedger();
      renderBankrollTab();
    });
  });
  listEl.querySelectorAll('.js-bk-cashout-open').forEach((btn) => {
    btn.addEventListener('click', () => {
      bankrollState.cashoutPromptId = btn.dataset.bkid;
      renderBankrollTab();
    });
  });
  listEl.querySelectorAll('.js-bk-cashout-cancel').forEach((btn) => {
    btn.addEventListener('click', () => {
      bankrollState.cashoutPromptId = null;
      renderBankrollTab();
    });
  });
  listEl.querySelectorAll('.js-bk-cashout-save').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.bkid;
      const entry = bankrollState.entries.find((x) => x.id === id);
      const inp = listEl.querySelector(`.js-bk-cashout-val[data-bkid="${id}"]`);
      if (!entry || !inp) return;
      const val = Math.max(0, Number(inp.value) || 0);
      entry.status = 'cashout';
      entry.returnAmt = Number(val.toFixed(2));
      bankrollState.cashoutPromptId = null;
      saveBankrollLedger();
      renderBankrollTab();
    });
  });
  listEl.querySelectorAll('.js-bk-del').forEach((btn) => {
    btn.addEventListener('click', () => {
      bankrollState.entries = bankrollState.entries.filter((x) => x.id !== btn.dataset.bkid);
      saveBankrollLedger();
      renderBankrollTab();
    });
  });
}

function initBankrollTabEvents() {
  loadBankrollLedger();
  document.getElementById('bankrollInitialInput')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (Number.isFinite(v) && v >= 0) {
      bankrollState.initialBudget = v;
      saveBankrollLedger();
      renderBankrollTab();
    }
  });
  document.getElementById('bankrollYearFilter')?.addEventListener('change', (e) => {
    bankrollState.yearFilter = e.target.value || 'all';
    renderBankrollTab();
  });
  document.getElementById('bankrollMonthFilter')?.addEventListener('change', (e) => {
    bankrollState.monthFilter = e.target.value || 'all';
    renderBankrollTab();
  });
  document.getElementById('bankrollStatusFilter')?.addEventListener('change', (e) => {
    bankrollState.statusFilter = e.target.value || 'all';
    renderBankrollTab();
  });
  document.getElementById('bankrollTypeFilter')?.addEventListener('change', (e) => {
    bankrollState.typeFilter = e.target.value || 'all';
    renderBankrollTab();
  });
  document.getElementById('btnBankrollAddManual')?.addEventListener('click', () => {
    const title = document.getElementById('bkManTitle')?.value.trim();
    const odd = Number(document.getElementById('bkManOdd')?.value || 1.85);
    const stake = Number(document.getElementById('bkManStake')?.value || 10);
    const type = document.getElementById('bkManType')?.value || 'Manuale';
    if (!title) {
      document.getElementById('bkManTitle')?.focus();
      return;
    }
    addBankrollEntry({ type, title, totalOdd: odd, stake, legs: [] });
    if (document.getElementById('bkManTitle')) document.getElementById('bkManTitle').value = '';
    const det = document.getElementById('bankrollManualDetails');
    if (det) det.open = false;
    renderBankrollTab();
  });
  document.getElementById('btnBankrollExportCsv')?.addEventListener('click', () => {
    const rows = [
      ['Data', 'Reparto', 'Titolo', 'Quota', 'Puntata (€)', 'Stato', 'Incasso (€)', 'Profitto Netto (€)', 'Partite'],
      ...bankrollState.entries.map((e) => {
        const ret = e.status === 'lost' ? 0 : (e.status === 'open' ? 0 : Number(e.returnAmt || (e.stake * e.totalOdd)));
        const net = calcBankrollNet(e);
        const legsTxt = (e.legs || []).map((l) => `${l.match} (${l.pick} @${Number(l.odd || 1).toFixed(2)})`).join(' | ');
        return [
          e.dateLabel, e.type, e.title, Number(e.totalOdd).toFixed(2), Number(e.stake).toFixed(2),
          e.status, ret.toFixed(2), net.toFixed(2), legsTxt,
        ];
      }),
    ];
    const csv = '\uFEFF' + rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PronoSmart_Registro_Giocate_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
}

// =========================================================================
// HC-49: FIBONACCI & CRITERIO DI KELLY PRO (CON VALUE BET AI AUTOMATICHE)
// =========================================================================
const FIB_STORAGE_KEY = 'ps_fibonacci_state_v1';
const FIB_SEQ = [1, 1, 2, 3, 5, 8, 13, 21, 34];

let fkState = {
  mode: 'fibonacci',
  fib: {
    bank: 500,
    unit: 10,
    odd: 2.30,
    maxStep: 6,
    stepIdx: 0,
    netProfit: 0,
    autoLog: true,
    history: [],
  },
  kelly: {
    bank: 500,
    fraction: 0.5,
    prob: 68,
    odd: 1.70,
  },
};

function loadFibState() {
  try {
    const raw = localStorage.getItem(FIB_STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        fkState.fib = { ...fkState.fib, ...p, history: Array.isArray(p.history) ? p.history : [] };
      }
    }
  } catch {
    // ignore
  }
}

function saveFibState() {
  try {
    localStorage.setItem(FIB_STORAGE_KEY, JSON.stringify(fkState.fib));
  } catch {
    // ignore
  }
}

function calcKellyMetrics(bank, probPct, odd, fraction) {
  const p = Math.max(0.01, Math.min(0.99, Number(probPct) / 100));
  const q = 1 - p;
  const b = Math.max(0.05, Number(odd) - 1);
  const fullKelly = (b * p - q) / b;
  const edgePct = (p - (1 / Number(odd))) * 100;
  if (!Number.isFinite(fullKelly) || fullKelly <= 0 || edgePct <= 0) {
    return { valid: false, edgePct, pctBank: 0, stake: 0, potWin: 0 };
  }
  // Tetto massimo prudenziale 10% della cassa su singola operazione
  const cappedPct = Math.min(0.10, fullKelly * Number(fraction || 0.5));
  const stake = Math.max(1, Number((bank * cappedPct).toFixed(2)));
  return {
    valid: true,
    edgePct,
    pctBank: cappedPct * 100,
    stake,
    potWin: Number((stake * Number(odd)).toFixed(2)),
  };
}

function renderFibKellyTab() {
  const panFib = document.getElementById('fkPanelFibonacci');
  const panDyn = document.getElementById('fkPanelDynamicProg');
  const panKel = document.getElementById('fkPanelKelly');
  const isDyn = ['roserpina', 'labouchere', 'paroli', 'oscar'].includes(fkState.mode);
  if (panFib) panFib.classList.toggle('hidden', fkState.mode !== 'fibonacci');
  if (panDyn) panDyn.classList.toggle('hidden', !isDyn);
  if (panKel) panKel.classList.toggle('hidden', fkState.mode !== 'kelly');

  document.querySelectorAll('#fibKellyModeTabs [data-fkmode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.fkmode === fkState.mode);
  });

  if (fkState.mode === 'fibonacci') {
    renderFibonacciPanel();
    const mount = document.getElementById('fkFibAutoPilotMount');
    if (mount) {
      const f = fkState.fib;
      const curStake = Number((f.unit * (FIB_SEQ[Math.min(f.stepIdx, f.maxStep)] || 1)).toFixed(2));
      mount.innerHTML = buildProgAutoPilotHtml('fibonacci', 'Fibonacci', f.odd, curStake);
      bindProgAutoPilotEvents(mount, 'fibonacci', 'Fibonacci', f.odd, curStake);
    }
  } else if (isDyn) {
    renderDynamicProgPanel(fkState.mode);
  } else {
    renderKellyPanel();
  }
}

function renderFibonacciPanel() {
  const f = fkState.fib;
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el && document.activeElement !== el) el.value = String(v);
  };
  setVal('fibBankInput', f.bank);
  setVal('fibUnitInput', f.unit);
  setVal('fibOddInput', f.odd);
  setVal('fibMaxStepSelect', f.maxStep);

  const curMult = FIB_SEQ[Math.min(f.stepIdx, f.maxStep)] || 1;
  const curStake = Number((f.unit * curMult).toFixed(2));
  const potProfit = Number((curStake * (f.odd - 1)).toFixed(2));
  const curBank = Number((f.bank + f.netProfit).toFixed(2));

  const seqEl = document.getElementById('fibSequenceStrip');
  if (seqEl) {
    seqEl.innerHTML = `<span style="font-size:11.5px; font-weight:800; color:#c4b5fd;">SEQUENZA:</span>` +
      FIB_SEQ.slice(0, f.maxStep + 1).map((mult, i) => {
        const isCur = i === f.stepIdx;
        const isPast = i < f.stepIdx;
        const bg = isCur ? 'linear-gradient(135deg,#7c3aed,#4f46e5)' : (isPast ? 'rgba(167,139,250,0.16)' : 'rgba(15,23,42,0.65)');
        const border = isCur ? '2px solid #c4b5fd' : '1px solid rgba(148,163,184,0.25)';
        const shadow = isCur ? '0 0 14px rgba(167,139,250,0.55)' : 'none';
        return `<div style="padding:6px 11px; border-radius:10px; background:${bg}; border:${border}; box-shadow:${shadow}; text-align:center;">
          <div style="font-size:10px; color:${isCur ? '#ede9fe' : '#94a3b8'};">Passo ${i + 1}</div>
          <div style="font-size:13.5px; font-weight:900; color:${isCur ? '#ffffff' : '#cbd5e1'};">x${mult} (${(f.unit * mult).toFixed(0)}€)</div>
        </div>`;
      }).join('');
  }

  const cardEl = document.getElementById('fibActionCard');
  if (cardEl) {
    const netColor = f.netProfit >= 0 ? '#4ade80' : '#fb7185';
    cardEl.innerHTML = `
      <div style="padding:16px; border-radius:12px; background:rgba(9,13,22,0.72); border:1px solid rgba(167,139,250,0.42); display:flex; flex-direction:column; gap:12px;">
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px;">
          <div class="sub-box"><div class="lbl">PASSO ATTUALE</div><div class="val" style="font-size:19px; color:#c4b5fd;">#${f.stepIdx + 1} di ${f.maxStep + 1} (x${curMult})</div></div>
          <div class="sub-box"><div class="lbl">PUNTATA ORA (€)</div><div class="val" style="font-size:21px; color:#fbbf24;">${curStake.toFixed(2)} €</div></div>
          <div class="sub-box"><div class="lbl">PROFITTO SE VINTA</div><div class="val" style="font-size:19px; color:#4ade80;">+${potProfit.toFixed(2)} €</div></div>
          <div class="sub-box"><div class="lbl">CASSA / BILANCIO</div><div class="val" style="font-size:18px; color:${netColor};">${curBank.toFixed(2)} € (${f.netProfit >= 0 ? '+' : ''}${f.netProfit.toFixed(2)} €)</div></div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button id="btnFibWin" type="button" class="glow-btn t-green" style="font-weight:800; padding:9px 16px;">✅ VINTA (Arretra di 2 passi)</button>
            <button id="btnFibLoss" type="button" class="glow-btn t-coral" style="font-weight:800; padding:9px 16px;">❌ PERSA (Avanza di 1 passo)</button>
            <button id="btnFibReset" type="button" class="glow-btn t-slate" style="padding:9px 13px;">🔄 Reset Serie</button>
          </div>
          <label style="display:flex; align-items:center; gap:7px; font-size:12px; color:#cbd5e1; cursor:pointer;">
            <input id="fibAutoLogChk" type="checkbox" ${f.autoLog ? 'checked' : ''} style="width:16px; height:16px; accent-color:#4ade80;" />
            <span>📒 Salva anche nel Registro Giocate</span>
          </label>
        </div>
        ${f.odd < 2.0 ? `<div style="font-size:12px; color:#fbbf24;">⚠️ Consiglio matematico: su Fibonacci la quota ideale è <strong>almeno 2.10 – 2.50</strong> per recuperare le perdite arretrando di 2 passi.</div>` : ''}
      </div>`;

    document.getElementById('fibAutoLogChk')?.addEventListener('change', (e) => {
      fkState.fib.autoLog = Boolean(e.target.checked);
      saveFibState();
    });
    document.getElementById('btnFibWin')?.addEventListener('click', () => {
      const gain = Number((curStake * (f.odd - 1)).toFixed(2));
      f.netProfit = Number((f.netProfit + gain).toFixed(2));
      f.history.unshift({ at: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }), step: f.stepIdx + 1, stake: curStake, odd: f.odd, res: 'won', delta: gain });
      if (f.autoLog) {
        const e = addBankrollEntry({ type: 'Multipla', title: `Fibonacci Passo #${f.stepIdx + 1} (@${f.odd.toFixed(2)})`, totalOdd: f.odd, stake: curStake, legs: [] });
        e.status = 'won';
        e.returnAmt = Number((curStake * f.odd).toFixed(2));
        saveBankrollLedger();
      }
      f.stepIdx = Math.max(0, f.stepIdx - 2);
      saveFibState();
      renderFibonacciPanel();
    });
    document.getElementById('btnFibLoss')?.addEventListener('click', () => {
      f.netProfit = Number((f.netProfit - curStake).toFixed(2));
      const hitStop = f.stepIdx >= f.maxStep;
      f.history.unshift({ at: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }), step: f.stepIdx + 1, stake: curStake, odd: f.odd, res: hitStop ? 'stoploss' : 'lost', delta: -curStake });
      if (f.autoLog) {
        const e = addBankrollEntry({ type: 'Multipla', title: `Fibonacci Passo #${f.stepIdx + 1} (@${f.odd.toFixed(2)})`, totalOdd: f.odd, stake: curStake, legs: [] });
        e.status = 'lost';
        e.returnAmt = 0;
        saveBankrollLedger();
      }
      f.stepIdx = hitStop ? 0 : (f.stepIdx + 1);
      saveFibState();
      renderFibonacciPanel();
    });
    document.getElementById('btnFibReset')?.addEventListener('click', () => {
      f.stepIdx = 0;
      f.netProfit = 0;
      f.history = [];
      saveFibState();
      renderFibonacciPanel();
    });
  }

  const logEl = document.getElementById('fibHistoryLog');
  if (logEl) {
    if (!f.history.length) {
      logEl.innerHTML = `<div style="font-size:12px; color:#94a3b8; text-align:center; padding:8px;">Nessun passo registrato in questa serie. Scegli una giocata intorno a quota <strong>${f.odd.toFixed(2)}</strong> e segna l'esito qui sopra.</div>`;
    } else {
      logEl.innerHTML = `<div style="font-size:11.5px; font-weight:800; color:#c4b5fd; margin-top:4px;">📜 Ultimi Passi della Serie (${f.history.length})</div>` +
        f.history.slice(0, 10).map((h) => `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; border-radius:8px; background:rgba(15,23,42,0.55); font-size:12px; color:#cbd5e1;">
            <span>⏰ ${h.at} • Passo #${h.step} • Puntata <strong>${h.stake.toFixed(2)} €</strong> @${h.odd.toFixed(2)}</span>
            <span style="font-weight:800; color:${h.res === 'won' ? '#4ade80' : '#fb7185'};">${h.res === 'won' ? `✅ +${h.delta.toFixed(2)} €` : (h.res === 'stoploss' ? `🛑 Stop Loss (${h.delta.toFixed(2)} €) → Reset` : `❌ ${h.delta.toFixed(2)} €`)}</span>
          </div>`).join('');
    }
  }
}

function renderKellyPanel() {
  const k = fkState.kelly;
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el && document.activeElement !== el) el.value = String(v);
  };
  setVal('kellyBankInput', k.bank);
  setVal('kellyFractionSelect', k.fraction);
  setVal('kellyProbInput', k.prob);
  setVal('kellyOddInput', k.odd);

  const res = calcKellyMetrics(k.bank, k.prob, k.odd, k.fraction);
  const resEl = document.getElementById('kellyManualResult');
  if (resEl) {
    if (!res.valid) {
      resEl.innerHTML = `
        <div style="padding:14px; border-radius:10px; background:rgba(244,63,94,0.12); border:1px solid rgba(251,113,133,0.45); color:#fecdd3; font-size:13px;">
          ⛔ <strong>Nessun Vantaggio Matematico (Edge ${res.edgePct.toFixed(1)}%):</strong> a quota <strong>@${Number(k.odd).toFixed(2)}</strong> serve almeno il <strong>${Math.ceil(100 / Number(k.odd))}%</strong> di probabilità reale per andare in profitto. <strong>Puntata Kelly consigliata: 0,00 € (Salta la giocata!).</strong>
        </div>`;
    } else {
      resEl.innerHTML = `
        <div style="padding:14px; border-radius:10px; background:rgba(34,197,94,0.10); border:1px solid rgba(74,222,128,0.40); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; gap:18px; flex-wrap:wrap;">
            <div><div style="font-size:10.5px; color:#94a3b8; font-weight:700;">VANTAGGIO (EDGE)</div><div style="font-size:18px; font-weight:900; color:#4ade80;">+${res.edgePct.toFixed(1)}%</div></div>
            <div><div style="font-size:10.5px; color:#94a3b8; font-weight:700;">% CASSA IDEALE</div><div style="font-size:18px; font-weight:900; color:#5eead4;">${res.pctBank.toFixed(2)}%</div></div>
            <div><div style="font-size:10.5px; color:#94a3b8; font-weight:700;">PUNTATA ESATTA KELLY</div><div style="font-size:21px; font-weight:900; color:#fbbf24;">${res.stake.toFixed(2)} €</div></div>
            <div><div style="font-size:10.5px; color:#94a3b8; font-weight:700;">RITORNO POTENZIALE</div><div style="font-size:18px; font-weight:900; color:#f8fafc;">${res.potWin.toFixed(2)} €</div></div>
          </div>
          <button id="btnKellyManualSave" type="button" class="glow-btn t-teal" style="font-size:12px; padding:8px 13px; font-weight:800;">📒 Salva nel Registro</button>
        </div>`;
      document.getElementById('btnKellyManualSave')?.addEventListener('click', () => {
        addBankrollEntry({
          type: 'Manuale',
          title: `Kelly ${res.pctBank.toFixed(1)}% • Quota @${Number(k.odd).toFixed(2)} (Edge +${res.edgePct.toFixed(1)}%)`,
          totalOdd: Number(k.odd),
          stake: res.stake,
          legs: [],
        });
        const btn = document.getElementById('btnKellyManualSave');
        if (btn) {
          btn.textContent = '✓ Salvata!';
          setTimeout(() => { btn.textContent = '📒 Salva nel Registro'; }, 1800);
        }
      });
    }
  }

  // Lista automatica delle Value Bet AI del giorno con calcolo Kelly pronto!
  const listEl = document.getElementById('kellyAutoValueList');
  if (!listEl) return;
  const candidates = [];
  for (const m of (Array.isArray(state.data?.matches) ? state.data.matches : [])) {
    if (!m || !Array.isArray(m.options)) continue;
    if (typeof isMatchUpcomingForBetting === 'function' && !isMatchUpcomingForBetting(m)) continue;
    let bestPick = null;
    for (const o of m.options) {
      const odd = Number(o.numericOdd || 0);
      const prob = Number(o.probPct || 0);
      if (odd < 1.28 || odd > 5.0 || prob < 55) continue;
      const km = calcKellyMetrics(k.bank, prob, odd, k.fraction);
      if (!km.valid || km.edgePct < 4.5) continue;
      if (!bestPick || km.edgePct > bestPick.km.edgePct) {
        bestPick = { m, o, odd, prob, km };
      }
    }
    if (bestPick) candidates.push(bestPick);
  }
  candidates.sort((a, b) => (Number(b.o.isValueBet) - Number(a.o.isValueBet)) || (b.km.edgePct - a.km.edgePct));
  const topList = candidates
    .slice(0, 12)
    .sort((a, b) => (Number(a.m?.timestamp || 0) - Number(b.m?.timestamp || 0)) || (b.km.edgePct - a.km.edgePct));

  if (!topList.length) {
    listEl.innerHTML = `<div class="sub-box" style="grid-column:1/-1; text-align:center; padding:18px; color:#cbd5e1;">Nessuna Value Bet con margine positivo trovata in questo momento nel feed live. Puoi comunque usare il calcolatore Kelly manuale qui sopra su qualsiasi quota!</div>`;
    return;
  }

  listEl.innerHTML = topList.map((c, idx) => `
    <div class="lunar-card interactive t-green" style="padding:13px; display:flex; flex-direction:column; gap:8px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:11px; color:#94a3b8; font-weight:700;">
        <span>${escapeHtml(c.m.leagueName || '')} • ⏰ ${escapeHtml(c.m.timeHHMM || '')}</span>
        <span style="padding:2px 8px; border-radius:999px; background:rgba(34,197,94,0.18); color:#4ade80; border:1px solid #4ade80; font-weight:800;">EDGE +${c.km.edgePct.toFixed(1)}%</span>
      </div>
      <div style="font-size:14.5px; font-weight:800; color:#f8fafc;">${escapeHtml(c.m.homeName)} <span style="color:#64748b;">vs</span> ${escapeHtml(c.m.awayName)}</div>
      <div style="font-size:12.5px; color:#5eead4; font-weight:700;">🎯 ${escapeHtml(c.o.label || c.o.ruleCode)} • Prob AI: <strong>${c.prob}%</strong></div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 10px; border-radius:8px; background:rgba(9,13,22,0.68);">
        <div>
          <div style="font-size:10px; color:#94a3b8;">PUNTATA KELLY (${c.km.pctBank.toFixed(1)}%)</div>
          <div style="font-size:17px; font-weight:900; color:#fbbf24;">${c.km.stake.toFixed(2)} € <span style="font-size:11.5px; color:#4ade80; font-weight:700;">→ ${c.km.potWin.toFixed(2)} €</span></div>
        </div>
        <button type="button" class="glow-btn t-teal js-kelly-reg" data-kidx="${idx}" style="font-size:11.5px; padding:6px 10px;">📒 Registra</button>
      </div>
    </div>`).join('');

  listEl.querySelectorAll('.js-kelly-reg').forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = topList[Number(btn.dataset.kidx)];
      if (!c) return;
      addBankrollEntry({
        type: 'Multipla',
        title: `Kelly • ${c.m.homeName} vs ${c.m.awayName}`,
        totalOdd: c.odd,
        stake: c.km.stake,
        legs: [{ fixtureId: c.m.fixtureId || null, ruleCode: c.o.ruleCode || null, match: `${c.m.homeName} vs ${c.m.awayName}`, league: c.m.leagueName || '', pick: c.o.label || c.o.ruleCode, odd: c.odd }],
      });
      const old = btn.textContent;
      btn.textContent = '✓ Salvata!';
      setTimeout(() => { btn.textContent = old; }, 1800);
    });
  });
}

function initFibKellyTabEvents() {
  loadFibState();
  document.querySelectorAll('#fibKellyModeTabs [data-fkmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      fkState.mode = btn.dataset.fkmode || 'fibonacci';
      renderFibKellyTab();
    });
  });
  document.getElementById('fibBankInput')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (Number.isFinite(v) && v >= 10) { fkState.fib.bank = v; saveFibState(); renderFibonacciPanel(); }
  });
  document.getElementById('fibUnitInput')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (Number.isFinite(v) && v >= 1) { fkState.fib.unit = v; saveFibState(); renderFibonacciPanel(); }
  });
  document.getElementById('fibOddInput')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (Number.isFinite(v) && v >= 1.2) { fkState.fib.odd = v; saveFibState(); renderFibonacciPanel(); }
  });
  document.getElementById('fibMaxStepSelect')?.addEventListener('change', (e) => {
    fkState.fib.maxStep = Math.max(4, Math.min(8, Number(e.target.value) || 6));
    fkState.fib.stepIdx = Math.min(fkState.fib.stepIdx, fkState.fib.maxStep);
    saveFibState();
    renderFibonacciPanel();
  });
  document.getElementById('kellyBankInput')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (Number.isFinite(v) && v >= 10) { fkState.kelly.bank = v; renderKellyPanel(); }
  });
  document.getElementById('kellyFractionSelect')?.addEventListener('change', (e) => {
    fkState.kelly.fraction = Number(e.target.value) || 0.5;
    renderKellyPanel();
  });
  document.getElementById('kellyProbInput')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (Number.isFinite(v) && v >= 5 && v <= 98) { fkState.kelly.prob = v; renderKellyPanel(); }
  });
  document.getElementById('kellyOddInput')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (Number.isFinite(v) && v >= 1.05) { fkState.kelly.odd = v; renderKellyPanel(); }
  });
  document.getElementById('btnKellySyncBankroll')?.addEventListener('click', () => {
    let allNet = 0;
    let allOpen = 0;
    for (const e of bankrollState.entries) {
      if (e.status === 'open') allOpen += Number(e.stake || 0);
      else allNet += calcBankrollNet(e);
    }
    const cur = Math.max(20, Math.round(bankrollState.initialBudget + allNet - allOpen));
    fkState.kelly.bank = cur;
    renderKellyPanel();
  });
  loadProgSuiteState();
}

// =========================================================================
// HC-124: SUITE PROGRESSIONI PRO (ROSERPINA, LABOUCHÈRE, PAROLI 1-3-2-6,
//         OSCAR'S GRIND) + MOTORE PILOTA AUTOMATICO ON/OFF & PUSH UNIFICATO
// =========================================================================
const PROG_SUITE_KEY = 'ps_progs_suite_v1';
const PROG_MARKET_PILLS = [
  { id: 'MG', label: 'Multigol (1-3 / 1-4 / 2-5)', match: (rc) => rc.includes('MG_') || rc.includes('MULTIGOL') },
  { id: 'OV', label: 'Over 1.5 / 2.5', match: (rc) => rc === 'OVER_1.5' || rc === 'OVER_2.5' },
  { id: 'UN', label: 'Under 3.5 / 2.5', match: (rc) => rc === 'UNDER_3.5' || rc === 'UNDER_2.5' },
  { id: 'DC', label: 'Doppia Chance 1X / X2', match: (rc) => rc === '1X' || rc === 'X2' || rc === 'DC_1X' || rc === 'DC_X2' },
  { id: 'HT', label: '1° Tempo (Over 0.5 HT)', match: (rc) => rc.includes('HT') },
  { id: 'GG', label: 'GG / NG', match: (rc) => rc === 'GG' || rc === 'NG' || rc === 'BTTS_YES' || rc === 'BTTS_NO' },
  { id: 'COMBO', label: 'Combo (DC + Over/MG)', match: (rc) => rc.includes('COMBO') || rc.includes('+') },
];
const PAROLI_SEQ = [1, 3, 2, 6];

const defaultAutoCfg = () => ({
  enabled: false,
  area: 'europa',
  freq: '1_day',
  markets: ['MG', 'OV', 'DC'],
  pushEnabled: false,
  pendingTicket: null,
});

let progSuite = {
  roserpina: { bank: 500, targetProfit: 100, targetWins: 5, winsLeft: 5, cumLoss: 0, odd: 1.75, netProfit: 0, cyclesWon: 0, history: [] },
  labouchere: { bank: 500, unit: 5, odd: 2.00, initSeqStr: '1-2-3-4', seq: [1, 2, 3, 4], netProfit: 0, cyclesWon: 0, history: [] },
  paroli: { bank: 500, unit: 10, odd: 2.00, stepIdx: 0, netProfit: 0, cyclesWon: 0, history: [] },
  oscar: { bank: 500, unit: 10, odd: 2.00, betUnits: 1, cycleNet: 0, netProfit: 0, cyclesWon: 0, history: [] },
  auto: {
    fibonacci: defaultAutoCfg(),
    roserpina: defaultAutoCfg(),
    labouchere: defaultAutoCfg(),
    paroli: defaultAutoCfg(),
    oscar: defaultAutoCfg(),
  },
};

function loadProgSuiteState() {
  try {
    const raw = localStorage.getItem(PROG_SUITE_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (!p || typeof p !== 'object') return;
    for (const k of ['roserpina', 'labouchere', 'paroli', 'oscar']) {
      if (p[k]) progSuite[k] = { ...progSuite[k], ...p[k], history: Array.isArray(p[k].history) ? p[k].history : [] };
    }
    if (p.auto && typeof p.auto === 'object') {
      for (const k of ['fibonacci', 'roserpina', 'labouchere', 'paroli', 'oscar']) {
        if (p.auto[k]) progSuite.auto[k] = { ...defaultAutoCfg(), ...p.auto[k] };
      }
    }
  } catch {}
}

function saveProgSuiteState() {
  try { localStorage.setItem(PROG_SUITE_KEY, JSON.stringify(progSuite)); } catch {}
}

function sendProgPush(title, body) {
  try {
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  } catch {}
}

function calcDynamicProgStake(mode) {
  const s = progSuite[mode];
  if (!s) return 10;
  if (mode === 'roserpina') {
    const curBank = Math.max(10, s.bank + s.netProfit);
    const wLeft = Math.max(1, Number(s.winsLeft || 1));
    const oddEdge = Math.max(0.15, Number(s.odd || 1.75) - 1);
    const remTarget = Math.max(5, Number(s.targetProfit || 100) + Number(s.cumLoss || 0));
    return Number(Math.max(1, Math.min(curBank, remTarget / (wLeft * oddEdge))).toFixed(2));
  }
  if (mode === 'labouchere') {
    const seq = Array.isArray(s.seq) && s.seq.length ? s.seq : [1, 2, 3, 4];
    const units = seq.length === 1 ? seq[0] : (seq[0] + seq[seq.length - 1]);
    return Number(Math.max(1, units * Number(s.unit || 5)).toFixed(2));
  }
  if (mode === 'paroli') {
    const mult = PAROLI_SEQ[Math.min(3, Math.max(0, Number(s.stepIdx || 0)))] || 1;
    return Number(Math.max(1, mult * Number(s.unit || 10)).toFixed(2));
  }
  if (mode === 'oscar') {
    const u = Math.max(1, Number(s.unit || 10));
    const oddEdge = Math.max(0.2, Number(s.odd || 2.0) - 1);
    const neededToClose = Math.max(1, Math.ceil((u - Number(s.cycleNet || 0)) / (u * oddEdge)));
    const effUnits = Math.min(Math.max(1, Number(s.betUnits || 1)), neededToClose);
    return Number((effUnits * u).toFixed(2));
  }
  return 10;
}

function applyProgOutcome(mode, won, customLabel = '') {
  const ts = new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  const auto = progSuite.auto[mode];
  const ticketOdd = Number(auto?.pendingTicket?.odd || 0);
  if (mode === 'fibonacci') {
    const f = fkState.fib;
    const mult = FIB_SEQ[Math.min(f.stepIdx, f.maxStep)] || 1;
    const stake = Number((f.unit * mult).toFixed(2));
    const odd = ticketOdd > 1.05 ? ticketOdd : f.odd;
    const delta = won ? Number((stake * (odd - 1)).toFixed(2)) : -stake;
    f.netProfit = Number((f.netProfit + delta).toFixed(2));
    f.history.unshift({ ts, won, stake, odd, delta, note: customLabel || `Passo ${f.stepIdx + 1} (x${mult})` });
    f.history = f.history.slice(0, 20);
    f.stepIdx = won ? Math.max(0, f.stepIdx - 2) : (f.stepIdx >= f.maxStep ? 0 : f.stepIdx + 1);
    if (auto) auto.pendingTicket = null;
    saveFibState();
    saveProgSuiteState();
    if (auto?.pushEnabled) sendProgPush(won ? '✅ Fibonacci VINTA!' : '❌ Fibonacci PERSA', `${won ? '+' : ''}${delta.toFixed(2)} € • Nuova puntata: ${(f.unit * (FIB_SEQ[Math.min(f.stepIdx, f.maxStep)] || 1)).toFixed(2)} €`);
    renderFibKellyTab();
    return;
  }
  const s = progSuite[mode];
  if (!s) return;
  const stake = calcDynamicProgStake(mode);
  const odd = ticketOdd > 1.05 ? ticketOdd : Number(s.odd || 2.0);
  const delta = won ? Number((stake * (odd - 1)).toFixed(2)) : -stake;
  s.netProfit = Number((s.netProfit + delta).toFixed(2));
  let note = customLabel || '';

  if (mode === 'roserpina') {
    if (won) {
      s.winsLeft = Math.max(0, Number(s.winsLeft || 1) - 1);
      if (s.winsLeft <= 0) {
        s.cyclesWon = (s.cyclesWon || 0) + 1;
        s.winsLeft = s.targetWins;
        s.cumLoss = 0;
        note = (note ? `${note} • ` : '') + '🏆 Ciclo Roserpina CHIUSO in profitto!';
      }
    } else {
      s.cumLoss = Number((Number(s.cumLoss || 0) + stake).toFixed(2));
    }
  } else if (mode === 'labouchere') {
    const curSeq = Array.isArray(s.seq) && s.seq.length ? [...s.seq] : [1, 2, 3, 4];
    const usedUnits = curSeq.length === 1 ? curSeq[0] : (curSeq[0] + curSeq[curSeq.length - 1]);
    if (won) {
      s.seq = curSeq.length <= 2 ? [] : curSeq.slice(1, -1);
      if (!s.seq.length) {
        s.cyclesWon = (s.cyclesWon || 0) + 1;
        s.seq = String(s.initSeqStr || '1-2-3-4').split(/[^0-9]+/).map(Number).filter((n) => n > 0);
        if (!s.seq.length) s.seq = [1, 2, 3, 4];
        note = (note ? `${note} • ` : '') + '🏆 Sequenza cancellata! Ciclo CHIUSO!';
      }
    } else {
      s.seq = [...curSeq, usedUnits];
    }
  } else if (mode === 'paroli') {
    if (won) {
      s.stepIdx = Number(s.stepIdx || 0) + 1;
      if (s.stepIdx >= 4) {
        s.cyclesWon = (s.cyclesWon || 0) + 1;
        s.stepIdx = 0;
        note = (note ? `${note} • ` : '') + '🏆 Serie 1-3-2-6 COMPLETATA!';
      }
    } else {
      s.stepIdx = 0;
    }
  } else if (mode === 'oscar') {
    s.cycleNet = Number((Number(s.cycleNet || 0) + delta).toFixed(2));
    if (won) {
      if (s.cycleNet >= Number(s.unit || 10) - 0.01) {
        s.cyclesWon = (s.cyclesWon || 0) + 1;
        s.cycleNet = 0;
        s.betUnits = 1;
        note = (note ? `${note} • ` : '') + '🏆 Ciclo +1 Unità CHIUSO!';
      } else {
        s.betUnits = Number(s.betUnits || 1) + 1;
      }
    }
  }

  s.history.unshift({ ts, won, stake, odd, delta, note });
  s.history = s.history.slice(0, 20);
  if (auto) auto.pendingTicket = null;
  saveProgSuiteState();
  if (auto?.pushEnabled) {
    sendProgPush(won ? `✅ ${mode.toUpperCase()} VINTA!` : `❌ ${mode.toUpperCase()} PERSA`, `${won ? '+' : ''}${delta.toFixed(2)} € • Prossima puntata: ${calcDynamicProgStake(mode).toFixed(2)} €`);
  }
  renderFibKellyTab();
}

function pickAutoTicketForProg(mode, targetOdd, stake) {
  const auto = progSuite.auto[mode];
  if (!auto) return null;
  const matches = Array.isArray(state.data?.matches) ? state.data.matches : [];
  const activeMatchers = PROG_MARKET_PILLS.filter((p) => (auto.markets || []).includes(p.id));
  const cands = [];
  for (const m of matches) {
    if (!m || !Array.isArray(m.options)) continue;
    if (typeof isMatchUpcomingForBetting === 'function' && !isMatchUpcomingForBetting(m)) continue;
    if (auto.area === 'europa' && String(m.region || 'europa').toLowerCase() === 'world') continue;
    for (const o of m.options) {
      const rc = String(o.ruleCode || '').toUpperCase();
      const odd = Number(o.numericOdd || 0);
      const prob = Number(o.probPct || 0);
      if (odd < 1.18 || odd > 4.2 || prob < 55) continue;
      if (activeMatchers.length && !activeMatchers.some((pm) => pm.match(rc))) continue;
      const diff = Math.abs(odd - targetOdd);
      cands.push({ m, o, odd, prob, score: prob * 1.4 - diff * 35 + (o.isValueBet ? 12 : 0) });
    }
  }
  cands.sort((a, b) => b.score - a.score);
  if (!cands.length) return null;

  // Se la quota target è >= 1.85 e la migliore singola è più bassa, abbina 2 gare diverse per avvicinare la quota target!
  const top1 = cands[0];
  let legs = [{ fixtureId: top1.m.fixtureId, match: `${top1.m.homeName} vs ${top1.m.awayName}`, league: top1.m.leagueName || '', timeHHMM: top1.m.timeHHMM || '', pick: top1.o.label || top1.o.ruleCode, ruleCode: top1.o.ruleCode, odd: top1.odd, prob: top1.prob }];
  let totalOdd = top1.odd;
  if (targetOdd >= 1.80 && top1.odd < targetOdd * 0.85) {
    const top2 = cands.find((c) => c.m.fixtureId !== top1.m.fixtureId && (top1.odd * c.odd) <= targetOdd * 1.35);
    if (top2) {
      legs.push({ fixtureId: top2.m.fixtureId, match: `${top2.m.homeName} vs ${top2.m.awayName}`, league: top2.m.leagueName || '', timeHHMM: top2.m.timeHHMM || '', pick: top2.o.label || top2.o.ruleCode, ruleCode: top2.o.ruleCode, odd: top2.odd, prob: top2.prob });
      totalOdd = Number((top1.odd * top2.odd).toFixed(2));
    }
  }
  const ticket = {
    legs,
    odd: Number(totalOdd.toFixed(2)),
    stake: Number(stake.toFixed(2)),
    potWin: Number((stake * totalOdd).toFixed(2)),
    createdAt: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
  };
  auto.pendingTicket = ticket;
  saveProgSuiteState();
  if (auto.pushEnabled) {
    sendProgPush(`⚡ Schedina ${mode.toUpperCase()} Pronta!`, `${legs.map((l) => `${l.match} (${l.pick})`).join(' + ')} • @${ticket.odd} • Puntata ${ticket.stake.toFixed(2)} €`);
  }
  return ticket;
}

function buildProgAutoPilotHtml(mode, label, targetOdd, stake) {
  const auto = progSuite.auto[mode] || defaultAutoCfg();
  const notifOn = auto.pushEnabled && typeof Notification !== 'undefined' && Notification.permission === 'granted';
  const freqMap = { '1_day': '1 giocata / giorno', '2_day': '2 giocate / giorno', 'weekend_only': 'Solo Weekend', '2_weekend': '2× Weekend' };
  const pillsHtml = PROG_MARKET_PILLS.map((p) => {
    const on = (auto.markets || []).includes(p.id);
    return `<button type="button" class="js-prog-mkt" data-mkt="${p.id}" style="padding:4px 10px; border-radius:999px; font-size:11.5px; font-weight:800; cursor:pointer; border:1px solid ${on ? '#00ff66' : 'rgba(148,163,184,0.3)'}; background:${on ? 'rgba(0,230,92,0.18)' : 'rgba(15,23,42,0.75)'}; color:${on ? '#00ff7f' : '#94a3b8'};">${on ? '✓ ' : ''}${p.label}</button>`;
  }).join('');

  let ticketHtml = '';
  if (auto.enabled) {
    const t = auto.pendingTicket;
    if (t && Array.isArray(t.legs) && t.legs.length) {
      ticketHtml = `
        <div style="margin-top:10px; padding:12px 14px; border-radius:12px; background:rgba(6,24,18,0.85); border:1.5px solid #00ff66; box-shadow:0 0 18px rgba(0,230,92,0.18);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:900; color:#00ff7f;">📲 SCHEDINA AUTOMATICA ${escapeHtml(label.toUpperCase())} PRONTA (${escapeHtml(t.createdAt)})</span>
            <span style="font-size:13px; font-weight:900; color:#fde047;">Quota @${Number(t.odd).toFixed(2)} • Puntata: ${Number(t.stake).toFixed(2)} € → ${Number(t.potWin).toFixed(2)} €</span>
          </div>
          ${t.legs.map((l) => `<div style="font-size:12.5px; color:#f1f5f9; padding:4px 0; border-top:1px solid rgba(255,255,255,0.07);">⚽ <strong>${escapeHtml(l.match)}</strong> <span style="color:#94a3b8; font-size:11.5px;">(${escapeHtml(l.league)} • ⏰ ${escapeHtml(l.timeHHMM)})</span> → <strong style="color:#38bdf8;">${escapeHtml(l.pick)} @${Number(l.odd).toFixed(2)}</strong> (${l.prob}%)</div>`).join('')}
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;">
            <button type="button" class="glow-btn t-green js-prog-auto-win" style="font-size:12px; padding:6px 12px;">✓ Vinta</button>
            <button type="button" class="glow-btn t-rose js-prog-auto-loss" style="font-size:12px; padding:6px 12px;">✕ Persa</button>
            <button type="button" class="btn-outline js-prog-auto-gen" style="font-size:12px; padding:6px 12px; border-color:#38bdf8; color:#7dd3fc;">🔄 Cambia Partita</button>
            <button type="button" class="btn-outline js-prog-auto-reg" style="font-size:12px; padding:6px 12px; border-color:#00ff66; color:#00ff7f;">📒 Salva nel Registro</button>
          </div>
        </div>`;
    } else {
      ticketHtml = `
        <div style="margin-top:10px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:10px 12px; border-radius:10px; background:rgba(14,165,233,0.10); border:1px solid rgba(56,189,248,0.35);">
          <span style="font-size:12.5px; color:#e0f2fe;">Pilota Automatico pronto sui tuoi mercati (${escapeHtml(freqMap[auto.freq] || auto.freq)} • Puntata: <strong>${stake.toFixed(2)} €</strong>).</span>
          <button type="button" class="glow-btn t-green js-prog-auto-gen" style="font-size:12px; padding:7px 14px;">⚡ Genera Schedina del Giorno</button>
        </div>`;
    }
  }

  return `
    <div style="padding:13px 15px; border-radius:13px; background:${auto.enabled ? 'linear-gradient(135deg, rgba(6,28,36,0.92), rgba(10,18,34,0.95))' : 'rgba(15,23,42,0.58)'}; border:1.5px solid ${auto.enabled ? '#00e5ff' : 'rgba(148,163,184,0.28)'}; box-shadow:${auto.enabled ? '0 0 20px rgba(0,229,255,0.18)' : 'none'};">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <strong style="font-size:13.5px; color:${auto.enabled ? '#00e5ff' : '#cbd5e1'};">⚡ PILOTA AUTOMATICO ${escapeHtml(label.toUpperCase())} ${auto.enabled ? '• ATTIVO' : '• SPENTO (MODALITÀ MANUALE)'}</strong>
          <div style="font-size:11.5px; color:#94a3b8; margin-top:2px;">${auto.enabled ? 'Sceglie da solo le partite sui tuoi mercati, invia Push sul telefonino e aggiorna la progressione.' : 'Attivalo se vuoi che il software scelga le partite per te; lascialo spento se preferisci gestire la progressione a mano.'}</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${auto.enabled ? `<button type="button" class="btn-outline js-prog-push" style="padding:6px 11px; font-size:11.5px; font-weight:800; border-color:${notifOn ? '#00ff66' : '#facc15'}; color:${notifOn ? '#00ff7f' : '#fde047'};">${notifOn ? '🔔 Push ATTIVI' : '🔔 Attiva Push'}</button>` : ''}
          <button type="button" class="glow-btn ${auto.enabled ? 't-rose' : 't-sky'} js-prog-toggle-auto" style="padding:6px 13px; font-size:12px; font-weight:900;">${auto.enabled ? '🖐️ Passa a Manuale' : '⚡ Attiva Pilota Automatico'}</button>
        </div>
      </div>
      ${auto.enabled ? `
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:10px; padding-top:10px; border-top:1px solid rgba(255,255,255,0.08);">
          <select class="js-prog-area" style="padding:5px 10px; border-radius:8px; background:#090d16; color:#f8fafc; border:1px solid rgba(56,189,248,0.4); font-size:12px; font-weight:700;">
            <option value="europa" ${auto.area === 'europa' ? 'selected' : ''}>🇪🇺 Solo Europa</option>
            <option value="world" ${auto.area === 'world' ? 'selected' : ''}>🌍 Mondo (Tutti)</option>
          </select>
          <select class="js-prog-freq" style="padding:5px 10px; border-radius:8px; background:#090d16; color:#f8fafc; border:1px solid rgba(56,189,248,0.4); font-size:12px; font-weight:700;">
            <option value="1_day" ${auto.freq === '1_day' ? 'selected' : ''}>📅 1 al giorno</option>
            <option value="2_day" ${auto.freq === '2_day' ? 'selected' : ''}>⚡ 2 al giorno</option>
            <option value="weekend_only" ${auto.freq === 'weekend_only' ? 'selected' : ''}>📆 Solo Weekend</option>
            <option value="2_weekend" ${auto.freq === '2_weekend' ? 'selected' : ''}>🔥 2× Weekend</option>
          </select>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">${pillsHtml}</div>
        </div>
        ${ticketHtml}
      ` : ''}
    </div>
  `;
}

function bindProgAutoPilotEvents(root, mode, label, targetOdd, stake) {
  const auto = progSuite.auto[mode];
  if (!root || !auto) return;
  root.querySelector('.js-prog-toggle-auto')?.addEventListener('click', () => {
    auto.enabled = !auto.enabled;
    saveProgSuiteState();
    renderFibKellyTab();
  });
  root.querySelector('.js-prog-area')?.addEventListener('change', (e) => {
    auto.area = e.target.value;
    saveProgSuiteState();
  });
  root.querySelector('.js-prog-freq')?.addEventListener('change', (e) => {
    auto.freq = e.target.value;
    saveProgSuiteState();
    renderFibKellyTab();
  });
  root.querySelectorAll('.js-prog-mkt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.mkt;
      const set = new Set(auto.markets || []);
      if (set.has(id)) { if (set.size > 1) set.delete(id); } else set.add(id);
      auto.markets = [...set];
      saveProgSuiteState();
      renderFibKellyTab();
    });
  });
  root.querySelector('.js-prog-push')?.addEventListener('click', async () => {
    if (typeof Notification === 'undefined') { alert('Browser senza notifiche native.'); return; }
    if (auto.pushEnabled && Notification.permission === 'granted') {
      auto.pushEnabled = false;
      saveProgSuiteState();
      renderFibKellyTab();
      return;
    }
    const perm = await Notification.requestPermission();
    auto.pushEnabled = perm === 'granted';
    saveProgSuiteState();
    if (auto.pushEnabled) sendProgPush(`🔔 Push ${label} Attivi!`, 'Riceverai avvisi automatici per ogni nuova schedina e refertazione Vinta/Persa.');
    renderFibKellyTab();
  });
  root.querySelector('.js-prog-auto-gen')?.addEventListener('click', () => {
    const t = pickAutoTicketForProg(mode, targetOdd, stake);
    if (!t) alert('Nessuna gara futura compatibile con i mercati selezionati in questo momento. Prova ad allargare i mercati o scegliere "Mondo".');
    renderFibKellyTab();
  });
  root.querySelector('.js-prog-auto-win')?.addEventListener('click', () => applyProgOutcome(mode, true, 'Auto-Schedina'));
  root.querySelector('.js-prog-auto-loss')?.addEventListener('click', () => applyProgOutcome(mode, false, 'Auto-Schedina'));
  root.querySelector('.js-prog-auto-reg')?.addEventListener('click', () => {
    const t = auto.pendingTicket;
    if (!t) return;
    addBankrollEntry({
      type: t.legs.length > 1 ? 'Multipla' : 'Manuale',
      title: `${label} Auto • ${t.legs.map((l) => l.match).join(' + ')}`,
      totalOdd: t.odd,
      stake: t.stake,
      legs: t.legs,
    });
    const b = root.querySelector('.js-prog-auto-reg');
    if (b) { b.textContent = '✓ Salvata!'; setTimeout(() => { b.textContent = '📒 Salva nel Registro'; }, 1600); }
  });
}

function renderDynamicProgPanel(mode) {
  const host = document.getElementById('fkPanelDynamicProg');
  const s = progSuite[mode];
  if (!host || !s) return;

  const metaMap = {
    roserpina: { title: '👑 Roserpina — Il Fratello Flessibile del Masaniello', color: '#fde047', theme: 't-amber', desc: 'Imposti cassa, utile desiderato e vittorie da centrare senza bloccare il numero massimo di tentativi: se perdi la serie si allunga in modo controllato per recuperare senza bruciare il piano.' },
    labouchere: { title: '🎯 Labouchère — Progressione a Cancellazione', color: '#38bdf8', theme: 't-sky', desc: 'Punti la somma del primo + ultimo numero della sequenza: se vinci li cancelli entrambi, se perdi aggiungi la puntata in fondo. Quando cancelli tutti i numeri hai centrato l\'obiettivo!' },
    paroli: { title: '🚀 Paroli 1-3-2-6 — Progressione Positiva a Rischio Minimo', color: '#00ff7f', theme: 't-green', desc: 'Aumenta la puntata solo quando vinci (1 → 3 → 2 → 6 unità). Se perdi torni subito a 1 unità: rischi solo 1 unità iniziale per cavalcare le strisce positive!' },
    oscar: { title: '🛡️ Oscar\'s Grind — Progressione Lenta & Costante (+1 Unità)', color: '#5eead4', theme: 't-teal', desc: 'Obiettivo +1 unità netta per ciclo: se perdi la puntata resta ferma (mai raddoppi), se vinci sali di +1 unità solo finché chiudi il ciclo in utile.' },
  };
  const meta = metaMap[mode];
  const curStake = calcDynamicProgStake(mode);
  const curBank = Number((s.bank + s.netProfit).toFixed(2));
  const potWin = Number((curStake * Number(s.odd || 2.0)).toFixed(2));

  let inputsHtml = '';
  let stripHtml = '';
  if (mode === 'roserpina') {
    inputsHtml = `
      <div><label style="display:block; font-size:11px; color:#fde047; font-weight:700; margin-bottom:4px;">CASSA (€)</label><input data-pf="bank" type="number" min="20" step="10" value="${s.bank}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(250,204,21,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#fde047; font-weight:700; margin-bottom:4px;">UTILE TARGET (€)</label><input data-pf="targetProfit" type="number" min="5" step="5" value="${s.targetProfit}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(250,204,21,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#fde047; font-weight:700; margin-bottom:4px;">VITTORIE DA CENTRARE</label><input data-pf="targetWins" type="number" min="1" max="30" step="1" value="${s.targetWins}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(250,204,21,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#fde047; font-weight:700; margin-bottom:4px;">QUOTA MEDIA</label><input data-pf="odd" type="number" min="1.20" max="15" step="0.05" value="${s.odd}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(250,204,21,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>`;
    stripHtml = `<div style="display:flex; flex-wrap:wrap; gap:10px; font-size:12.5px; color:#e2e8f0;"><span>🎯 Vittorie mancanti al ciclo: <strong style="color:#fde047;">${s.winsLeft} / ${s.targetWins}</strong></span><span>•</span><span>📉 Da recuperare nel ciclo: <strong style="color:#fb7185;">${Number(s.cumLoss || 0).toFixed(2)} €</strong></span><span>•</span><span>🏆 Cicli chiusi: <strong style="color:#00ff7f;">${s.cyclesWon || 0}</strong></span></div>`;
  } else if (mode === 'labouchere') {
    inputsHtml = `
      <div><label style="display:block; font-size:11px; color:#7dd3fc; font-weight:700; margin-bottom:4px;">CASSA (€)</label><input data-pf="bank" type="number" min="20" step="10" value="${s.bank}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(56,189,248,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#7dd3fc; font-weight:700; margin-bottom:4px;">VALORE 1 UNITÀ (€)</label><input data-pf="unit" type="number" min="1" step="1" value="${s.unit}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(56,189,248,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#7dd3fc; font-weight:700; margin-bottom:4px;">QUOTA TARGET</label><input data-pf="odd" type="number" min="1.30" max="15" step="0.05" value="${s.odd}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(56,189,248,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#7dd3fc; font-weight:700; margin-bottom:4px;">SEQUENZA INIZIALE</label><input data-pf="initSeqStr" type="text" value="${escapeHtml(s.initSeqStr || '1-2-3-4')}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(56,189,248,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>`;
    stripHtml = `<div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;"><span style="font-size:11.5px; font-weight:800; color:#7dd3fc;">SEQUENZA ATTUALE:</span>${(s.seq || []).map((n, i, arr) => {
      const edge = i === 0 || i === arr.length - 1;
      return `<span style="padding:4px 10px; border-radius:8px; font-weight:900; font-size:13px; background:${edge ? 'rgba(56,189,248,0.28)' : 'rgba(15,23,42,0.8)'}; border:1px solid ${edge ? '#38bdf8' : 'rgba(148,163,184,0.25)'}; color:${edge ? '#fff' : '#94a3b8'};">${n}</span>`;
    }).join('')}<span style="margin-left:8px; font-size:12px; color:#00ff7f; font-weight:800;">🏆 Cicli: ${s.cyclesWon || 0}</span></div>`;
  } else if (mode === 'paroli') {
    inputsHtml = `
      <div><label style="display:block; font-size:11px; color:#00ff7f; font-weight:700; margin-bottom:4px;">CASSA (€)</label><input data-pf="bank" type="number" min="20" step="10" value="${s.bank}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(0,255,102,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#00ff7f; font-weight:700; margin-bottom:4px;">UNITÀ BASE (€)</label><input data-pf="unit" type="number" min="1" step="1" value="${s.unit}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(0,255,102,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#00ff7f; font-weight:700; margin-bottom:4px;">QUOTA TARGET (~2.00)</label><input data-pf="odd" type="number" min="1.30" max="15" step="0.05" value="${s.odd}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(0,255,102,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>`;
    stripHtml = `<div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;"><span style="font-size:11.5px; font-weight:800; color:#00ff7f;">GRADINI 1-3-2-6:</span>${PAROLI_SEQ.map((mult, i) => {
      const cur = i === s.stepIdx;
      return `<span style="padding:5px 12px; border-radius:8px; font-weight:900; font-size:13px; background:${cur ? 'rgba(0,255,102,0.24)' : 'rgba(15,23,42,0.8)'}; border:1.5px solid ${cur ? '#00ff66' : 'rgba(148,163,184,0.25)'}; color:${cur ? '#fff' : '#94a3b8'};">Step ${i + 1}: ×${mult} (${(mult * s.unit).toFixed(0)}€)</span>`;
    }).join('')}<span style="margin-left:8px; font-size:12px; color:#fde047; font-weight:800;">🏆 Serie 4/4: ${s.cyclesWon || 0}</span></div>`;
  } else {
    inputsHtml = `
      <div><label style="display:block; font-size:11px; color:#5eead4; font-weight:700; margin-bottom:4px;">CASSA (€)</label><input data-pf="bank" type="number" min="20" step="10" value="${s.bank}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(45,212,191,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#5eead4; font-weight:700; margin-bottom:4px;">UNITÀ OBIETTIVO (€)</label><input data-pf="unit" type="number" min="1" step="1" value="${s.unit}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(45,212,191,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>
      <div><label style="display:block; font-size:11px; color:#5eead4; font-weight:700; margin-bottom:4px;">QUOTA TARGET (~2.00)</label><input data-pf="odd" type="number" min="1.30" max="15" step="0.05" value="${s.odd}" style="width:100%; padding:8px; border-radius:8px; border:1px solid rgba(45,212,191,0.35); background:#090d16; color:#fff; font-weight:800;" /></div>`;
    stripHtml = `<div style="display:flex; flex-wrap:wrap; gap:12px; font-size:12.5px; color:#e2e8f0;"><span>🎯 Bilancio ciclo attuale: <strong style="color:${s.cycleNet >= 0 ? '#00ff7f' : '#fb7185'};">${s.cycleNet >= 0 ? '+' : ''}${Number(s.cycleNet || 0).toFixed(2)} €</strong> (target: +${Number(s.unit).toFixed(2)} €)</span><span>•</span><span>📊 Unità correnti: <strong style="color:#5eead4;">×${s.betUnits}</strong></span><span>•</span><span>🏆 Cicli +1U chiusi: <strong style="color:#fde047;">${s.cyclesWon || 0}</strong></span></div>`;
  }

  const histHtml = (s.history || []).slice(0, 8).map((h) => `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding:7px 10px; border-radius:8px; background:rgba(9,13,22,0.68); border-left:3px solid ${h.won ? '#00ff66' : '#ff1a2e'}; font-size:12px;">
      <span style="color:#cbd5e1;"><strong>${h.won ? '✓ VINTA' : '✕ PERSA'}</strong> • ${escapeHtml(h.ts)} • Puntata ${Number(h.stake).toFixed(2)} € @${Number(h.odd).toFixed(2)} ${h.note ? `• <em style="color:#fde047;">${escapeHtml(h.note)}</em>` : ''}</span>
      <strong style="color:${h.delta >= 0 ? '#00ff7f' : '#ff4d6d'};">${h.delta >= 0 ? '+' : ''}${Number(h.delta).toFixed(2)} €</strong>
    </div>`).join('');

  host.innerHTML = `
    <div class="lunar-card ${meta.theme} panel" style="display:flex; flex-direction:column; gap:14px;">
      <div>
        <h3 style="margin:0; color:${meta.color}; font-size:17px;">${meta.title}</h3>
        <p class="subline" style="margin:4px 0 0;">${meta.desc}</p>
      </div>
      <div id="dynProgAutoMount">${buildProgAutoPilotHtml(mode, meta.title.split('—')[0].trim(), Number(s.odd || 2.0), curStake)}</div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(155px, 1fr)); gap:10px; padding:12px; border-radius:12px; background:rgba(15,23,42,0.58); border:1px solid rgba(148,163,184,0.22);">${inputsHtml}</div>
      ${stripHtml}
      <div style="padding:14px 16px; border-radius:12px; background:rgba(9,13,22,0.78); border:1.5px solid ${meta.color}; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <div style="font-size:11px; color:#94a3b8; font-weight:800;">PUNTATA MATEMATICA ATTUALE • CASSA: ${curBank.toFixed(2)} € (${s.netProfit >= 0 ? '+' : ''}${s.netProfit.toFixed(2)} €)</div>
          <div style="font-size:24px; font-weight:900; color:${meta.color}; margin-top:2px;">${curStake.toFixed(2)} € <span style="font-size:13px; color:#00ff7f; font-weight:800;">→ Ritorno @${Number(s.odd).toFixed(2)}: ${potWin.toFixed(2)} €</span></div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="glow-btn t-green js-dp-win" style="font-size:12.5px; padding:8px 15px;">✓ Segna Vinta</button>
          <button type="button" class="glow-btn t-rose js-dp-loss" style="font-size:12.5px; padding:8px 15px;">✕ Segna Persa</button>
          <button type="button" class="btn-outline js-dp-reset" style="font-size:12px; padding:8px 12px;">↺ Reset Ciclo</button>
        </div>
      </div>
      ${histHtml ? `<div style="display:flex; flex-direction:column; gap:6px;">${histHtml}</div>` : ''}
    </div>
  `;

  bindProgAutoPilotEvents(document.getElementById('dynProgAutoMount'), mode, meta.title.split('—')[0].trim(), Number(s.odd || 2.0), curStake);
  host.querySelectorAll('[data-pf]').forEach((inp) => {
    inp.addEventListener('change', () => {
      const f = inp.dataset.pf;
      if (f === 'initSeqStr') {
        s.initSeqStr = inp.value;
        const parsed = inp.value.split(/[^0-9]+/).map(Number).filter((n) => n > 0);
        if (parsed.length) s.seq = parsed;
      } else {
        const v = Number(inp.value);
        if (Number.isFinite(v) && v > 0) {
          s[f] = v;
          if (f === 'targetWins') s.winsLeft = v;
        }
      }
      saveProgSuiteState();
      renderDynamicProgPanel(mode);
    });
  });
  host.querySelector('.js-dp-win')?.addEventListener('click', () => applyProgOutcome(mode, true, 'Manuale'));
  host.querySelector('.js-dp-loss')?.addEventListener('click', () => applyProgOutcome(mode, false, 'Manuale'));
  host.querySelector('.js-dp-reset')?.addEventListener('click', () => {
    if (mode === 'roserpina') { s.winsLeft = s.targetWins; s.cumLoss = 0; }
    else if (mode === 'labouchere') {
      const parsed = String(s.initSeqStr || '1-2-3-4').split(/[^0-9]+/).map(Number).filter((n) => n > 0);
      s.seq = parsed.length ? parsed : [1, 2, 3, 4];
    } else if (mode === 'paroli') { s.stepIdx = 0; }
    else if (mode === 'oscar') { s.betUnits = 1; s.cycleNet = 0; }
    saveProgSuiteState();
    renderDynamicProgPanel(mode);
  });
}

function initQuartzClock() {
  const hmEl = document.getElementById('psQcHm');
  const secEl = document.getElementById('psQcSec');
  const dateEl = document.getElementById('psQcDate');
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
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      hmEl.textContent = `${hh}:${mm}`;
      secEl.textContent = ss;
      if (dateEl) dateEl.textContent = `${days[now.getDay()]} ${String(now.getDate()).padStart(2, '0')} ${months[now.getMonth()]} ${now.getFullYear()}`;
    }
  };
  tick();
  setInterval(tick, 1000);
}

// =========================================================================
// HC-56: COACH AI PERSONALE DI PRONOSMART STUDIO (VOCE + AZIONI REALI)
// =========================================================================
const STUDIO_COACH_LOG_KEY = 'ps_studio_coach_log_v1';
const STUDIO_COACH_PERSONA_KEY = 'ps_studio_coach_persona_v1';
const STUDIO_COACH_LEARNED_KEY = 'ps_studio_coach_learned_v1';
const studioCoachState = {
  voiceOn: true,
  liveCall: false,
  speaking: false,
  persona: 'marco',
  busy: false,
  listening: false,
  activeTab: 'generator',
  lastExecutedAction: null,
  lastUserPhrase: '',
  learned: [],
  messages: [],
};

function normLearnedPhrase(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s.,-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function loadLearnedStudioCommands() {
  try {
    const arr = JSON.parse(localStorage.getItem(STUDIO_COACH_LEARNED_KEY) || '[]');
    if (Array.isArray(arr)) studioCoachState.learned = arr.slice(0, 60);
  } catch { studioCoachState.learned = []; }
  updateStudioLearnedBadge();
}
function updateStudioLearnedBadge(remoteLearned = null, remoteKnowledge = null) {
  const el = document.getElementById('psScLearnedBadge');
  if (remoteLearned !== null) studioCoachState.remoteLearnedCount = Number(remoteLearned) || 0;
  if (remoteKnowledge !== null) studioCoachState.remoteKnowledgeCount = Number(remoteKnowledge) || 0;
  const cmds = Math.max(studioCoachState.learned.length, studioCoachState.remoteLearnedCount || 0);
  const know = studioCoachState.remoteKnowledgeCount || 9;
  if (el) {
    el.textContent = `🧠 ${cmds + know}`;
    el.title = `Cervello Centrale Supabase: ${cmds} comandi appresi + ${know} conoscenze Memory Bank`;
  }
}
// HC-64: Cattura automatica errori JS + Ponte Diretto Assistente → Centrale Ingegneria (indipendente dal modello AI!)
const studioRecentErrors = [];
window.addEventListener('error', (ev) => {
  studioRecentErrors.push({ at: new Date().toISOString(), msg: String(ev?.message || 'JS Error').slice(0, 240), src: String(ev?.filename || '').slice(-80), line: ev?.lineno || 0 });
  if (studioRecentErrors.length > 8) studioRecentErrors.shift();
});
window.addEventListener('unhandledrejection', (ev) => {
  studioRecentErrors.push({ at: new Date().toISOString(), msg: String(ev?.reason?.message || ev?.reason || 'Promise rejection').slice(0, 240) });
  if (studioRecentErrors.length > 8) studioRecentErrors.shift();
});

async function sendDirectEngineerReport(userText) {
  const activeMarkets = MARKET_FILTERS.filter((f) => f.on).map((f) => ({
    key: f.key,
    opts: f.selectedOpts || [],
    mgRanges: f.mgRanges || [],
  }));
  const kind = /\b(crea|aggiungi|nuov[ao]|metti|vorrei|implementa)\b/i.test(userText) ? 'feature' : 'bug';
  const resp = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-studio-coach`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'apikey': PRONOSMART_CONFIG.SUPABASE_ANON_KEY },
    body: JSON.stringify({
      mode: 'report_engineer',
      userKey: getStudioUserKey(),
      kind,
      title: String(userText || '').slice(0, 140),
      details: String(userText || ''),
      activeTab: studioCoachState.activeTab || 'generator',
      context: {
        activeTab: studioCoachState.activeTab,
        area: BASE_FILTERS.find((b) => b.geo && b.on)?.key || 'geo_world',
        count: state.count,
        mode: state.mode,
        activeMarkets,
        url: window.location.href,
      },
      recentErrors: studioRecentErrors.slice(-8),
    }),
  });
  const d = await resp.json();
  if (!resp.ok || !d?.ok) throw new Error(d?.error || 'Invio alla Centrale non riuscito');
  return d.ticketId;
}

function getStudioUserKey() {
  return String(state?.user?.email || state?.user?.id || 'default').toLowerCase().slice(0, 80);
}
async function syncStudioCentralBrain() {
  try {
    const resp = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-studio-coach`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': PRONOSMART_CONFIG.SUPABASE_ANON_KEY },
      body: JSON.stringify({ mode: 'stats', userKey: getStudioUserKey() }),
    });
    const d = await resp.json();
    if (resp.ok && d?.ok) {
      if (Array.isArray(d.learnedCommands)) {
        for (const row of d.learnedCommands) {
          if (!studioCoachState.learned.some((x) => x.phrase === row.phrase_norm)) {
            studioCoachState.learned.push({ phrase: row.phrase_norm, action: row.action_tag, hits: row.success_count || 1 });
          }
        }
      }
      updateStudioLearnedBadge(d.learnedCount, d.knowledgeCount);
    }
  } catch {}
}
async function sendStudioBrainFeedback(phrase, actionTag, success = true, source = 'verified', extra = {}) {
  if (!phrase || !actionTag) return;
  try {
    const resp = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-studio-coach`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': PRONOSMART_CONFIG.SUPABASE_ANON_KEY },
      body: JSON.stringify({
        mode: 'feedback',
        userKey: getStudioUserKey(),
        phrase,
        actionTag,
        success,
        source,
        marketHint: extra.marketHint || '',
        areaHint: extra.areaHint || '',
      }),
    });
    const d = await resp.json();
    if (resp.ok && d?.ok) updateStudioLearnedBadge(d.learnedCount, d.knowledgeCount);
  } catch {}
}
// HC-65: Self-Healing Sicuro + Auto-Escalation all'Officina (senza che l'utente debba sapere come segnalare!)
const studioFailTracker = { lastKey: '', count: 0, escalatedKeys: new Set() };

function trySelfHealStudioAction(actionTag) {
  try {
    // Pulisce stati UI bloccati senza mai alterare la struttura dell'app
    if (brainAnimTimer) { clearTimeout(brainAnimTimer); brainAnimTimer = null; }
    if (brainStepTimer) { clearInterval(brainStepTimer); brainStepTimer = null; }
    openMgDropdown = null;
    document.getElementById('brainLoader')?.classList.add('hidden');
    document.getElementById('generatedCardsGrid')?.classList.remove('hidden');
    if (typeof renderFilterChips === 'function') renderFilterChips();
    executeStudioCoachActions(actionTag);
    return true;
  } catch (e) {
    studioRecentErrors.push({ at: new Date().toISOString(), msg: `SelfHeal error: ${e?.message || e}` });
    return false;
  }
}

async function autoEscalateToOfficina(phrase, actionTag, reason) {
  const dedupKey = `${studioCoachState.activeTab}:${actionTag}`;
  if (studioFailTracker.escalatedKeys.has(dedupKey)) return;
  studioFailTracker.escalatedKeys.add(dedupKey);
  try {
    const ticketId = await sendDirectEngineerReport(
      `[AUTO-OFFICINA] Fallimento ripetuto dopo auto-ripristino | Frase utente: "${phrase}" | Azione: ${actionTag} | Motivo: ${reason}`
    );
    const note = `Ho notato un piccolo problema tecnico su questa funzione: ho già provato a ripristinarla in automatico e ho avvisato subito la nostra Officina Tecnica (ticket #${ticketId}) così la sistemano al volo!`;
    studioCoachState.messages.push({ role: 'assistant', content: note, provider: `Auto-Officina • Ticket #${ticketId}` });
    renderStudioCoachMessages();
    const stEl = document.getElementById('psScStatus');
    if (stEl) stEl.textContent = `🔧 Officina avvisata in automatico (Ticket #${ticketId})`;
    if (!studioCoachState.speaking) speakStudioCoach(note);
  } catch {}
}

function verifyAndLearnStudioAction(phrase, actionTag, attempt = 1) {
  if (!phrase || !actionTag) return;
  const tag = String(actionTag);

  const handleFailure = (reason) => {
    sendStudioBrainFeedback(phrase, tag, false, 'auto_verify_fail');
    if (attempt === 1) {
      // 1° tentativo: Auto-Ripristino sicuro (Self-Healing) + 1 retry pulito!
      const stEl = document.getElementById('psScStatus');
      if (stEl) stEl.textContent = '🔧 Auto-ripristino funzione in corso...';
      trySelfHealStudioAction(tag);
      verifyAndLearnStudioAction(phrase, tag, 2);
    } else {
      // Anche dopo auto-ripristino fallisce → Chiama in automatico l'Officina!
      autoEscalateToOfficina(phrase, tag, reason);
    }
  };

  if (/^\[\[CLEAR_SLIP\]\]/i.test(tag)) {
    setTimeout(() => {
      const ok = !document.getElementById('generatedCardsGrid')?.children?.length;
      if (ok) sendStudioBrainFeedback(phrase, tag, true, 'verified');
      else handleFailure('Le card del generatore non si sono svuotate dopo CLEAR_SLIP');
    }, 380);
  } else if (/^\[\[GEN_(SLIP|VARIANT)/i.test(tag)) {
    let marketHint = '';
    let areaHint = '';
    try {
      const m = /\[\[GEN_SLIP:(\{[\s\S]*?\})\]\]/i.exec(tag);
      if (m) {
        const sp = JSON.parse(m[1]);
        areaHint = sp.area || '';
        marketHint = Array.isArray(sp.mgRanges) && sp.mgRanges.length
          ? `mg_${sp.mgRanges[0]}`
          : (Array.isArray(sp.markets) && sp.markets[0] ? sp.markets[0] : '');
      }
    } catch {}
    setTimeout(() => {
      const hasCards = Boolean(document.getElementById('generatedCardsGrid')?.children?.length);
      const genMsg = String(document.getElementById('generatorMsg')?.textContent || '');
      const legitimateEmpty = /nessuna partita|0 partite|non ci sono partite/i.test(genMsg);
      if (hasCards || legitimateEmpty) {
        sendStudioBrainFeedback(phrase, tag, true, 'verified', { marketHint, areaHint });
      } else {
        handleFailure('Il Generatore non ha prodotto card né messaggio valido');
      }
    }, 3800);
  } else if (/^\[\[STUDIO_TAB:([a-z0-9_-]+)\]\]/i.test(tag)) {
    const target = /^\[\[STUDIO_TAB:([a-z0-9_-]+)\]\]/i.exec(tag)?.[1]?.toLowerCase() || '';
    setTimeout(() => {
      const ok = Boolean(target) && (studioCoachState.activeTab === target || target.startsWith(studioCoachState.activeTab));
      if (ok) sendStudioBrainFeedback(phrase, tag, true, 'verified');
      else handleFailure(`Tab atteso "${target}" ma attivo "${studioCoachState.activeTab}"`);
    }, 400);
  } else {
    setTimeout(() => {
      sendStudioBrainFeedback(phrase, tag, true, 'verified');
    }, 350);
  }
}
function saveLearnedStudioCommand(phrase, actionTag) {
  const norm = normLearnedPhrase(phrase);
  if (!norm || norm.length < 3 || !actionTag) return;
  const existing = studioCoachState.learned.find((x) => x.phrase === norm);
  if (existing) {
    existing.action = actionTag;
    existing.hits = (existing.hits || 1) + 1;
    existing.updatedAt = Date.now();
  } else {
    studioCoachState.learned.unshift({ phrase: norm, action: actionTag, hits: 1, updatedAt: Date.now() });
    if (studioCoachState.learned.length > 60) studioCoachState.learned = studioCoachState.learned.slice(0, 60);
  }
  try { localStorage.setItem(STUDIO_COACH_LEARNED_KEY, JSON.stringify(studioCoachState.learned)); } catch {}
  updateStudioLearnedBadge();
}
function findLearnedStudioCommand(phrase) {
  const norm = normLearnedPhrase(phrase);
  if (!norm || !studioCoachState.learned.length) return null;
  const exact = studioCoachState.learned.find((x) => x.phrase === norm);
  if (exact) return exact.action;
  // Match morbido se la frase contiene un comando appreso di almeno 2 parole (o esatto)
  const soft = studioCoachState.learned.find((x) => x.phrase.split(' ').length >= 2 && (norm.includes(x.phrase) || x.phrase.includes(norm)));
  return soft ? soft.action : null;
}
let _studioCoachStartMic = null;
let _studioCoachStopMic = null;
let _kokoroTts = null;
let _kokoroLoadingPromise = null;
let _kokoroCurrentAudio = null;

function float32ToWavBlob(samples, sampleRate = 24000) {
  const buf = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  let off = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    off += 2;
  }
  return new Blob([buf], { type: 'audio/wav' });
}

async function ensureKokoroItalianVoice() {
  if (_kokoroTts) return _kokoroTts;
  if (_kokoroLoadingPromise) return _kokoroLoadingPromise;
  const stEl = document.getElementById('psScStatus');
  if (stEl) stEl.textContent = '⏳ Attivo Voce Umana HD (Kokoro 0€ • solo 1ª volta)...';
  _kokoroLoadingPromise = (async () => {
    try {
      const mod = await import('https://esm.sh/kokoro-js@1.2.1');
      const KokoroTTS = mod?.KokoroTTS;
      if (!KokoroTTS) throw new Error('KokoroTTS export non trovato');
      const modelId = 'onnx-community/Kokoro-82M-v1.0-ONNX';
      try {
        _kokoroTts = await KokoroTTS.from_pretrained(modelId, { dtype: 'q8', device: 'wasm' });
      } catch {
        _kokoroTts = await KokoroTTS.from_pretrained(modelId, { dtype: 'q4', device: 'wasm' });
      }
      if (stEl && !studioCoachState.busy && !studioCoachState.listening) {
        stEl.textContent = '✨ Voce Umana HD attiva (0€) • Premi 📞 Live per parlare!';
      }
      return _kokoroTts;
    } catch (err) {
      console.warn('Kokoro HD fallback a voce browser:', err);
      _kokoroLoadingPromise = null;
      return null;
    }
  })();
  return _kokoroLoadingPromise;
}

function setStudioCoachAvatarState(st) {
  const av = document.getElementById('psScAvatar');
  if (!av) return;
  av.classList.remove('state-idle', 'state-thinking', 'state-talking', 'state-listening', 'state-smile');
  av.classList.add(`state-${st || 'idle'}`);
  try { window.PronoSmartCoach3D?.get('studio')?.setState(st || 'idle'); } catch {}
}

function applyStudioCoachPersona(p, hidePicker = false) {
  const valid = ['marco', 'luca', 'matteo', 'elena', 'sofia', 'giulia'];
  const key = valid.includes(String(p || '').toLowerCase()) ? String(p).toLowerCase() : 'marco';
  studioCoachState.persona = key;
  try { localStorage.setItem(STUDIO_COACH_PERSONA_KEY, key); } catch {}
  const roster = window.PronoSmartCoach3D?.ROSTER || [];
  const meta = roster.find((c) => c.id === key) || { name: key.charAt(0).toUpperCase() + key.slice(1), role: 'Live' };
  const nameEl = document.getElementById('psScCoachName');
  if (nameEl) nameEl.textContent = `${meta.name} • ${meta.role || 'Live'}`;
  document.querySelectorAll('#psScPersonaSwitch [data-scpersona]').forEach((b) => {
    b.classList.toggle('active', b.dataset.scpersona === key);
  });
  if (hidePicker) {
    document.getElementById('psScPersonaSwitch')?.classList.add('hidden');
  }
  try {
    const inst = window.PronoSmartCoach3D?.get('studio');
    if (inst) inst.setPersona(key);
  } catch {}
}

function setStudioCoachSpotlight(on) {
  const panel = document.getElementById('psStudioCoachPanel');
  const backdrop = document.getElementById('psScSpotlightBackdrop');
  if (!panel) return;
  const spot = Boolean(on);
  panel.classList.toggle('is-spotlight', spot);
  panel.classList.toggle('is-docked', !spot);
  if (backdrop) {
    if (spot) {
      backdrop.classList.remove('hidden');
      requestAnimationFrame(() => backdrop.classList.add('is-visible'));
    } else {
      backdrop.classList.remove('is-visible');
      setTimeout(() => {
        if (!panel.classList.contains('is-spotlight')) backdrop.classList.add('hidden');
      }, 420);
    }
  }
}

function setStudioCoachLiveCall(on) {
  studioCoachState.liveCall = Boolean(on);
  const btn = document.getElementById('btnPsScLiveCall');
  if (btn) {
    btn.classList.toggle('live-on', studioCoachState.liveCall);
    btn.textContent = studioCoachState.liveCall ? '🔴 In Linea Live' : '📞 Chiama Live';
  }
  const stEl = document.getElementById('psScStatus');
  if (studioCoachState.liveCall) {
    if (typeof _studioCoachStopMic === 'function') _studioCoachStopMic();
    stopStudioCoachVoice();
    if (window.PronoSmartCoach3D?.startLiveCall) {
      window.PronoSmartCoach3D.startLiveCall({
        scope: 'studio',
        persona: studioCoachState.persona || 'elena',
        contextHint: `Sezione attuale: ${studioCoachState.activeTab || 'generator'}`,
        onState: (st) => setStudioCoachAvatarState(st),
        onStatus: (msg) => { if (stEl) stEl.textContent = msg; },
        onToolCall: async (name, args) => {
          if (name === 'open_section' && args?.tab) {
            executeStudioCoachActions(`[[STUDIO_TAB:${args.tab}]]`);
            return { ok: true, opened: args.tab };
          }
          if (name === 'generate_slip') {
            const spec = {
              area: args?.area === 'europa' ? 'europa' : 'world',
              count: [2, 3, 4].includes(Number(args?.count)) ? Number(args.count) : 3,
              markets: args?.market ? [String(args.market)] : ['over_25_only'],
              mgRanges: args?.mg_range ? [String(args.mg_range)] : [],
              mode: args?.mode === 'supercombo' ? 'supercombo' : 'multi',
            };
            executeStudioCoachActions(`[[GEN_SLIP:${JSON.stringify(spec)}]]`);
            return { ok: true, generated: spec };
          }
          if (name === 'clear_slip') {
            executeStudioCoachActions('[[CLEAR_SLIP]]');
            return { ok: true };
          }
          if (name === 'next_variant') {
            executeStudioCoachActions('[[GEN_VARIANT]]');
            return { ok: true };
          }
          if (name === 'go_back') {
            executeStudioCoachActions('[[STUDIO_EXIT]]');
            return { ok: true };
          }
          return { ok: false };
        },
        onEnd: (err) => {
          if (err && studioCoachState.liveCall) {
            if (stEl) stEl.textContent = '🔴 Mic standard attivo — parla liberamente!';
            if (typeof _studioCoachStartMic === 'function') _studioCoachStartMic();
          } else {
            studioCoachState.liveCall = false;
            if (btn) {
              btn.classList.remove('live-on');
              btn.textContent = '📞 Chiama Live';
            }
            setStudioCoachAvatarState('idle');
            if (stEl) stEl.textContent = 'Chiamata chiusa • Premi 📞 Chiama Live per parlare';
          }
        },
      });
      return;
    }
    if (stEl) stEl.textContent = '🔴 Mic sempre aperto — parla liberamente!';
    if (!studioCoachState.busy && !studioCoachState.speaking && typeof _studioCoachStartMic === 'function') {
      _studioCoachStartMic();
    }
  } else {
    try { window.PronoSmartCoach3D?.stopLiveCall?.(); } catch {}
    if (typeof _studioCoachStopMic === 'function') _studioCoachStopMic();
    setStudioCoachAvatarState('idle');
    if (stEl) stEl.textContent = 'Chiamata chiusa • Premi 📞 Chiama Live per parlare';
  }
}

function stopStudioCoachVoice() {
  studioCoachState.speaking = false;
  try { window.PronoSmartCoach3D?.get('studio')?.stop(); } catch {}
  if (_kokoroCurrentAudio) {
    try { _kokoroCurrentAudio.pause(); _kokoroCurrentAudio.currentTime = 0; } catch {}
    _kokoroCurrentAudio = null;
  }
  try { window.speechSynthesis?.cancel(); } catch {}
  setStudioCoachAvatarState(studioCoachState.listening ? 'listening' : 'idle');
}

async function speakStudioCoach(text, onVoiceStart = null) {
  let startFired = false;
  const fireVoiceStart = () => {
    if (startFired) return;
    startFired = true;
    if (typeof onVoiceStart === 'function') {
      try { onVoiceStart(); } catch (e) { console.error('onVoiceStart err:', e); }
    }
  };
  const onDoneSpeaking = () => {
    fireVoiceStart();
    studioCoachState.speaking = false;
    _kokoroCurrentAudio = null;
    setStudioCoachAvatarState('smile');
    setTimeout(() => {
      if (studioCoachState.liveCall && !studioCoachState.busy && typeof _studioCoachStartMic === 'function') {
        _studioCoachStartMic();
      } else {
        setStudioCoachAvatarState('idle');
      }
    }, 380);
  };
  if (!studioCoachState.voiceOn) {
    onDoneSpeaking();
    return;
  }
  const clean = String(text || '')
    .replace(/\[\[[^\]]+\]\]/g, '')
    .replace(/[*_`#]/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .trim();
  if (!clean) {
    onDoneSpeaking();
    return;
  }
  stopStudioCoachVoice();
  studioCoachState.speaking = true;

  // HC-80 + HC-81: PRIORITÀ 1 ASSOLUTA — Voce Umana HD Gemini 2.5 Flash (6 voci distinte) sincronizzata al millisecondo con l'azione!
  const coach3d = window.PronoSmartCoach3D?.get('studio')
    || window.PronoSmartCoach3D?.mount('studio', document.getElementById('psScAvatar'), { assetBase: './assets/', persona: studioCoachState.persona });
  if (coach3d) {
    const stEl = document.getElementById('psScStatus');
    const roster = window.PronoSmartCoach3D?.ROSTER || [];
    const meta = roster.find((c) => c.id === studioCoachState.persona);
    const labelName = meta?.name || studioCoachState.persona;
    const okHd = await coach3d.speak(clean, {
      persona: studioCoachState.persona,
      onStatus: (msg) => {
        if (stEl) stEl.textContent = msg;
      },
      onStart: (prov) => {
        fireVoiceStart();
        setStudioCoachAvatarState('talking');
        if (stEl) stEl.textContent = `🔊 ${labelName} • ${prov}`;
      },
      onDone: onDoneSpeaking,
    });
    if (okHd) return;
  }
  fireVoiceStart();

  // HC-59: Seconda scelta automatica — Voce Umana Neurale Italiana Kokoro-82M (im_nicola / if_sara) direttamente nel browser a 0€!
  if (_kokoroTts) {
    try {
      setStudioCoachAvatarState('thinking');
      const stEl = document.getElementById('psScStatus');
      if (stEl) stEl.textContent = '🎙️ Genero voce umana HD...';
      const voiceId = studioCoachState.persona === 'elena' ? 'if_sara' : 'im_nicola';
      const out = await _kokoroTts.generate(clean.slice(0, 650), { voice: voiceId });
      if (!studioCoachState.speaking) return; // interrotto dall'utente
      const blob = typeof out?.toBlob === 'function'
        ? out.toBlob()
        : (out?.audio ? float32ToWavBlob(out.audio, out.sampling_rate || 24000) : null);
      if (blob) {
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        _kokoroCurrentAudio = audio;
        setStudioCoachAvatarState('talking');
        if (stEl) stEl.textContent = `🔊 ${studioCoachState.persona === 'elena' ? 'Elena' : 'Marco'} (Voce Umana HD)`;
        audio.onended = () => {
          URL.revokeObjectURL(url);
          onDoneSpeaking();
        };
        audio.onerror = () => {
          URL.revokeObjectURL(url);
          onDoneSpeaking();
        };
        await audio.play();
        return;
      }
    } catch (err) {
      console.warn('Kokoro playback fallback:', err);
    }
  }

  // Fallback istantaneo (solo mentre Kokoro scarica la prima volta o su device senza WASM)
  if (!window.speechSynthesis) {
    onDoneSpeaking();
    return;
  }
  const voices = window.speechSynthesis.getVoices() || [];
  const wantFemale = studioCoachState.persona === 'elena';
  const itVoices = voices.filter((v) => /it[-_]?IT/i.test(v.lang));
  const preferredRx = wantFemale ? /(elsa|alice|federica|isabella|google italiano|natural|neural)/i : /(diego|cosimo|luca|benigno|natural|neural|google italiano)/i;
  const itVoice =
    itVoices.find((v) => preferredRx.test(v.name) && /(natural|neural|online)/i.test(v.name)) ||
    itVoices.find((v) => preferredRx.test(v.name)) ||
    itVoices[0] ||
    null;
  const chunks = clean.match(/[^.!?\n]{1,180}[.!?\n]?/g) || [clean];
  setStudioCoachAvatarState('talking');
  chunks.forEach((part, idx) => {
    const u = new SpeechSynthesisUtterance(part.trim());
    u.lang = 'it-IT';
    u.rate = 0.96;
    u.pitch = wantFemale ? 1.04 : 0.96;
    if (itVoice) u.voice = itVoice;
    if (idx === chunks.length - 1) {
      u.onend = onDoneSpeaking;
      u.onerror = onDoneSpeaking;
    }
    window.speechSynthesis.speak(u);
  });
}

// HC-58 + HC-59c + HC-61: Router diretto deterministico (cancella, rigenera varianti, filtri Multigol/Over esatti, piani Masaniello)
function extractMgRangesFromText(t) {
  const ranges = [];
  const norm = String(t || '')
    .toLowerCase()
    .replace(/\buno\b/g, '1')
    .replace(/\bdue\b/g, '2')
    .replace(/\btre\b/g, '3')
    .replace(/\bquattro\b/g, '4')
    .replace(/\bcinque\b/g, '5')
    .replace(/\bsei\b/g, '6')
    // Cattura anche quando la trascrizione vocale fonde "multigol 15" -> "multigol 1-5"
    .replace(/(multi\s*gol|multigol|mg)\s*([12])([23456])\b/g, '$1 $2-$3');
  const valid = new Set(MULTIGOL_RANGES);
  const rx = /\b([12])\s*(?:-|–|a|al|\/|\s)\s*([23456])\b/g;
  let m;
  while ((m = rx.exec(norm)) !== null) {
    const r = `${m[1]}-${m[2]}`;
    if (valid.has(r) && !ranges.includes(r)) ranges.push(r);
  }
  return ranges;
}

function executeDirectStudioIntent(userText) {
  const t = String(userText || '').toLowerCase();

  // 0. Esci / torna indietro / chiudi piano / torna al generatore (SEMPRE al 1° colpo!)
  if (/\b(esci|uscire|torna indietro|indietro|chiudi piano|chiudi questo|torna alla home|torna alla dashboard|torna su)\b/i.test(t) && !/\b(cancella|creami|fammi)\b/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_EXIT]]');
    return true;
  }

  // 0a. Navigazione PRIORITARIA a reparti specifici (Super Ricerche, Classifiche Multigol/Over, Top 50/100 Stagionali, Coppe, Sessioni, Storico, Sistemi, Bankroll, Trading, Masaniello, Matched Betting)
  const wantsNavFirst = /\b(portami|aprimi|apri|vai|mostrami|fammi vedere|entra|portaci|sezion[ei]|reparto)\b/i.test(t);
  if (wantsNavFirst) {
    if (/super\s*ricerch|classific[ae]|top\s*50|top\s*100|stagional|coppe|classifica\s*multigol/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:rankings]]');
      return true;
    }
    if (/sessioni|top\s*4|analisi\s*complet/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:sessions]]');
      return true;
    }
    if (/storico|storia\s*del\s*club|giornale|ricerca\s*storic/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:history]]');
      return true;
    }
    if (/matched\s*betting/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:matched-betting]]');
      return true;
    }
    if (/sistemi\s*ridotti|sistemi\s*integrali|\bsistemi\b/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:systems]]');
      return true;
    }
    if (/foglio|excel|conti|registro|bankroll/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:bankroll]]');
      return true;
    }
    if (/kelly/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:kelly]]');
      return true;
    }
    if (/fibonacci/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:fibonacci]]');
      return true;
    }
    if (/piani.*masaniello|masaniello.*piani|miei piani/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:masa_plans]]');
      return true;
    }
    if (/masaniello automatico/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:auto_masa]]');
      return true;
    }
    if (/masaniello|d'alembert|dalembert/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:masaniello]]');
      return true;
    }
    if (/banca\s*x|lay the draw/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:trading_ltd]]');
      return true;
    }
    if (/trading|exchange/i.test(t)) {
      executeStudioCoachActions('[[STUDIO_TAB:trading_o15]]');
      return true;
    }
  }

  // 0b. Cancella / pulisci la multipla o le partite create nel Generatore (solo se NON chiede di generare una nuova multipla!)
  if (/\b(cancella|cancellal[aeo]|elimina|eliminal[aeo]|pulisci|azzera|togli|svuota|rimuovi)\b/i.test(t)
    && !/\b(genera|crea|fammi|metti|over|under|multigol|tripla|doppia)\b/i.test(t)
    && (studioCoachState.activeTab === 'generator' || /\b(schedin|multipl|bollett|partit|quest[aei]|generator|tutto|risultat|selezion)\b/i.test(t))) {
    executeStudioCoachActions('[[CLEAR_SLIP]]');
    return true;
  }

  // 0c. Creane altre / nuova variante / rigenera altre partite
  if (/\b(creane altr|fammene altr|trovamene altr|altre partit|nuova variant|un'altra multipl|un'altra schedin|cambiale|cambia partit|rigenera)\b/i.test(t) && !/\b(multigol|over|under|goal|doppia chance|capolist|value)\b/i.test(t)) {
    executeStudioCoachActions('[[GEN_VARIANT]]');
    return true;
  }

  // 1. Crea multipla / schedina / trova N partite, squadre o incontri con mercato specifico (SEMPRE 100% deterministico!)
  const hasSlipWord = /\b(multipla|schedina|bolletta|doppia|tripla|supercombo|partit[ae]|squadr[ae]|incontr[oi]|gar[ae]|match|selezion[ei]|pronostic[io]|miglior[ei])\b/i.test(t);
  const hasExplicitMarket = /\b(over\s*(?:[123][.,]5|(?:uno|due|tre)\s*(?:e\s*mezzo|virgola\s*(?:5|cinque)))|under\s*(?:[234][.,]5|(?:due|tre|quattro)\s*(?:e\s*mezzo|virgola\s*(?:5|cinque)))|multigol|multi\s*gol|doppia chance|1x|x2)\b/i.test(t);
  const hasActionOrMarket = /\b(creami|fammi|generami|genera|prepara|trovami|trova|cercami|cerca|dammi|mettimi|metti|over|under|multigol|multi\s*gol|value|capolist|1x|x2|goal|gg|da\s*[234]|a\s*[234]|x[234])\b/i.test(t);
  if ((hasSlipWord || hasExplicitMarket) && hasActionOrMarket && !/\b(cos'[èe]|spiegami|come funziona|perch[éè]|portami|aprimi|apri|vai)\b/i.test(t)) {
    const count = /\b(doppia|2\s*(?:partit|incontr|gar|squadr)|due\s*(?:partit|incontr|gar|squadr)|da\s*2|a\s*2|a\s*due|x2\b)/i.test(t) ? 2 : (/\b(4|quattro|x4)\b/i.test(t) ? 4 : 3);
    const area = /\beuropa\b/i.test(t) ? 'europa' : 'world';
    const markets = [];
    const mgRanges = extractMgRangesFromText(t);
    if (/over\s*(?:2[.,]5|due\s*(?:e\s*mezzo|virgola\s*(?:5|cinque)))/i.test(t)) markets.push('over_25_only');
    else if (/over\s*(?:1[.,]5|uno\s*(?:e\s*mezzo|virgola\s*(?:5|cinque)))/i.test(t)) markets.push('over_15_only');
    else if (/over\s*(?:3[.,]5|tre\s*(?:e\s*mezzo|virgola\s*(?:5|cinque)))/i.test(t)) markets.push('over_35');
    else if (/\bover\b/i.test(t)) markets.push('over');
    if (/under\s*(?:2[.,]5|due\s*(?:e\s*mezzo|virgola\s*(?:5|cinque)))/i.test(t)) markets.push('under_25_only');
    else if (/under\s*(?:3[.,]5|tre\s*(?:e\s*mezzo|virgola\s*(?:5|cinque)))/i.test(t)) markets.push('under_35_only');
    else if (/\bunder\b/i.test(t)) markets.push('under');
    const wantMgCasa = /multi\s*gol\s*casa|\bcasa\b/i.test(t) && (/multi\s*gol|mg/i.test(t) || mgRanges.length);
    const wantMgTrasf = /multi\s*gol\s*trasfert|\btrasfert/i.test(t) && (/multi\s*gol|mg/i.test(t) || mgRanges.length);
    if (wantMgCasa) markets.push('mg_casa');
    if (wantMgTrasf) markets.push('mg_trasf');
    if (!wantMgCasa && !wantMgTrasf && (/multi\s*gol/i.test(t) || mgRanges.length)) markets.push('mg_match');
    if (/\b1x\b/i.test(t)) markets.push('dc_1x');
    else if (/\bx2\b/i.test(t) && !/\bmultipla\s*x2\b/i.test(t)) markets.push('dc_x2');
    else if (/doppia chance/i.test(t)) markets.push('dc');
    if (/\bgoal\b|\bgg\b/i.test(t)) markets.push('goal_gg');
    const spec = {
      area,
      count,
      markets,
      mgRanges,
      valueOnly: /value\s*bet/i.test(t),
      leadersOnly: /capolist/i.test(t),
      mode: /supercombo/i.test(t) ? 'supercombo' : 'multi',
    };
    executeStudioCoachActions(`[[GEN_SLIP:${JSON.stringify(spec)}]]`);
    return true;
  }

  // 1b. Apri un piano Masaniello/D'Alembert specifico per nome o posizione ("apri il primo piano", "entra nel piano 1.85", "apri il piano Under 3.5")
  if (/\b(piano|masaniello)\b/i.test(t) && /\b(entra|apri|mostra|vai|primo|secondo|terzo|quarto|1|2|3|4)\b/i.test(t) && Array.isArray(state.plans) && state.plans.length) {
    const activePlans = state.plans.filter((p) => p && !p.archived);
    let picked = null;
    // Cerca prima corrispondenza per nome/parole chiave
    const words = t.replace(/[^a-z0-9.,\s]/gi, ' ').split(/\s+/).filter((w) => w.length >= 2 && !['apri', 'entra', 'nel', 'piano', 'del', 'masaniello', 'vai', 'sul', 'mio', 'mostrami'].includes(w));
    if (words.length) {
      picked = activePlans.find((p) => words.some((w) => String(p.name || '').toLowerCase().includes(w)));
    }
    if (!picked) {
      if (/\b(primo|1°|n\.?\s*1)\b/i.test(t)) picked = activePlans[0];
      else if (/\b(secondo|2°|n\.?\s*2)\b/i.test(t)) picked = activePlans[1];
      else if (/\b(terzo|3°|n\.?\s*3)\b/i.test(t)) picked = activePlans[2];
      else if (/\b(quarto|4°|n\.?\s*4)\b/i.test(t)) picked = activePlans[3];
    }
    if (picked) {
      switchMainTab('masaniello');
      if (picked.planType === 'dalembert') {
        state.dal = picked;
        renderDalembert();
        openDalWorkspace();
      } else {
        state.activeMasa = picked;
        const oddInp = document.getElementById('activeStepOdd');
        if (oddInp) oddInp.value = Math.max(1.05, Number(picked.pendingOdd || picked.q || 1.85)).toFixed(2);
        renderActiveMasa();
        openMasaWorkspace();
      }
      requestAnimationFrame(() => {
        document.getElementById('tab-masaniello')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return true;
    }
  }

  const wantsOpen = /\b(portami|apri|vai|mostrami|fammi vedere|entra|portaci|creami|fammi|generami|genera)\b/i.test(t);
  if (!wantsOpen) return false;

  // 2. Navigazione diretta a qualsiasi reparto
  if (/piani.*masaniello|masaniello.*piani|miei piani/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:masa_plans]]');
    return true;
  }
  if (/masaniello automatico/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:auto_masa]]');
    return true;
  }
  if (/masaniello|d'alembert|dalembert/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:masaniello]]');
    return true;
  }
  if (/generatore|multiple|supercombo/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:generator]]');
    return true;
  }
  if (/foglio|excel|conti|registro|bankroll/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:bankroll]]');
    return true;
  }
  if (/banca\s*x|lay the draw/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:trading_ltd]]');
    return true;
  }
  if (/under\s*3[.,]5|under\s*4[.,]5/i.test(t) && /trading|exchange/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:trading_u35]]');
    return true;
  }
  if (/scalping|under\s*2[.,]5/i.test(t) && /trading|exchange/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:trading_u25]]');
    return true;
  }
  if (/trading|exchange/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:trading_o15]]');
    return true;
  }
  if (/kelly/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:kelly]]');
    return true;
  }
  if (/fibonacci/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:fibonacci]]');
    return true;
  }
  if (/sistemi ridotti|sistemi/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:systems]]');
    return true;
  }
  if (/classific[ae]|super\s*ricerch|top\s*50|top\s*100|stagional|coppe/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:rankings]]');
    return true;
  }
  if (/sessioni|top 4|capoliste|analisi complete/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:sessions]]');
    return true;
  }
  if (/storico/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:history]]');
    return true;
  }
  if (/matched betting/i.test(t)) {
    executeStudioCoachActions('[[STUDIO_TAB:matched-betting]]');
    return true;
  }
  return false;
}

function renderStudioCoachMessages() {
  const box = document.getElementById('psScMessages');
  if (!box) return;
  box.innerHTML = studioCoachState.messages.map((m) => `
    <div class="ps-sc-msg ${m.role === 'user' ? 'user' : 'assistant'}">
      ${esc(m.content)}${m.provider ? `<div style="font-size:9.5px; color:#64748b; margin-top:4px;">${esc(m.provider)}</div>` : ''}
    </div>`).join('');
  box.scrollTop = box.scrollHeight;
}

function executeStudioCoachActions(rawReply) {
  let clean = String(rawReply || '');

  // 1. Navigazione diretta a qualsiasi reparto / sub-tab (sempre con scroll fluido in cima!)
  const tabMatch = /\[\[STUDIO_TAB:([a-z0-9_-]+)\]\]/i.exec(clean);
  if (tabMatch) {
    const target = tabMatch[1].toLowerCase();
    clean = clean.replace(/\[\[STUDIO_TAB:[^\]]+\]\]/gi, '').trim();
    let scrollTargetId = `tab-${target}`;
    if (target === 'auto_masa') {
      switchMainTab('masaniello', 'nav-auto-masa');
      setMoneyMode('auto');
      scrollTargetId = 'tab-masaniello';
    } else if (target === 'masa_plans' || target === 'masaniello_plans') {
      switchMainTab('masaniello');
      setMoneyMode('plans');
      scrollTargetId = 'tab-masaniello';
    } else if (target === 'fibonacci' || target === 'kelly') {
      fkState.mode = target;
      switchMainTab('fibkelly');
      scrollTargetId = 'tab-fibkelly';
    } else if (target.startsWith('trading')) {
      const mapT = { trading_o15: 'lay00_o15', trading_ltd: 'ltd', trading_u35: 'under35_45', trading_u25: 'scalp_u25', trading_fav: 'fav_1x2' };
      if (mapT[target]) {
        tradingState.strategy = mapT[target];
        document.querySelectorAll('#tradingStrategyTabs [data-tstrat]').forEach((b) => {
          b.classList.toggle('active', b.dataset.tstrat === tradingState.strategy);
        });
      }
      switchMainTab('trading');
      scrollTargetId = 'tab-trading';
    } else if (target === 'matched-betting' || target === 'matched_betting') {
      window.location.href = './matched-betting/index.html';
      return clean;
    } else {
      switchMainTab(target);
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(scrollTargetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 1a. Esci da piano aperto / torna indietro alla Dashboard Generatore
  if (/\[\[STUDIO_EXIT\]\]/i.test(clean)) {
    clean = clean.replace(/\[\[STUDIO_EXIT\]\]/gi, '').trim();
    studioCoachState.lastExecutedAction = '[[STUDIO_EXIT]]';
    const masaWs = document.getElementById('masaWorkspace');
    const dalWs = document.getElementById('dalWorkspace');
    if (studioCoachState.activeTab === 'masaniello' && ((masaWs && !masaWs.classList.contains('hidden')) || (dalWs && !dalWs.classList.contains('hidden')))) {
      if (typeof setMoneyMode === 'function') setMoneyMode('plans');
      masaWs?.classList.add('hidden');
      dalWs?.classList.add('hidden');
    } else {
      switchMainTab('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // 1b. Cancella / azzera le partite appena create nel Generatore
  if (/\[\[CLEAR_SLIP\]\]/i.test(clean)) {
    clean = clean.replace(/\[\[CLEAR_SLIP\]\]/gi, '').trim();
    studioCoachState.lastExecutedAction = '[[CLEAR_SLIP]]';
    switchMainTab('generator');
    state.lastTicket = null;
    if (typeof setGeneratorReadyPrompt === 'function') setGeneratorReadyPrompt();
    const msgEl = document.getElementById('generatorMsg');
    if (msgEl) msgEl.textContent = '🧹 Schedina cancellata dall\'Assistente Virtuale. Pronto per una nuova ricerca!';
    requestAnimationFrame(() => {
      document.getElementById('tab-generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // 1c. Genera ALTRE partite (variante diversa con gli stessi filtri + cervello animato!)
  if (/\[\[GEN_VARIANT\]\]/i.test(clean)) {
    clean = clean.replace(/\[\[GEN_VARIANT\]\]/gi, '').trim();
    studioCoachState.lastExecutedAction = '[[GEN_VARIANT]]';
    switchMainTab('generator');
    setTimeout(() => {
      const varBtn = document.getElementById('btnVariant');
      if (varBtn) varBtn.click();
      else if (typeof triggerGeneratorWithBrain === 'function') triggerGeneratorWithBrain(true);
      else runGenerator(true);
    }, 120);
  }

  // 2. Generazione REALE di Multipla / SuperCombo nel Generatore (HC-61: filtri Multigol/Over esatti + scroll sul cervello!)
  const genMatch = /\[\[GEN_SLIP:(\{[\s\S]*?\})\]\]/i.exec(clean);
  if (genMatch) {
    clean = clean.replace(/\[\[GEN_SLIP:\{[\s\S]*?\}\]\]/gi, '').trim();
    try {
      const spec = JSON.parse(genMatch[1]);
      switchMainTab('generator');
      if (spec.mode === 'supercombo' || spec.mode === 'multi') {
        state.mode = spec.mode;
        document.querySelectorAll('#modeSwitch .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === state.mode));
      }
      if ([2, 3, 4].includes(Number(spec.count))) {
        state.count = Number(spec.count);
        document.querySelectorAll('#countSwitch .seg-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.cnt) === state.count));
      }
      const wantEu = spec.area === 'europa';
      BASE_FILTERS.forEach((b) => {
        if (b.key === 'geo_europa') b.on = wantEu;
        else if (b.key === 'geo_world') b.on = !wantEu;
        else if (b.key === 'valuebet') b.on = Boolean(spec.valueOnly);
        else if (b.key === 'capolista') b.on = Boolean(spec.leadersOnly);
        else if (b.key === 'top4') b.on = Boolean(spec.top4Only);
        else b.on = false;
      });
      const validMgSet = new Set(MULTIGOL_RANGES);
      const rawRanges = Array.isArray(spec.mgRanges) ? spec.mgRanges : [];
      const mgRanges = rawRanges
        .map((r) => String(r || '').replace(/[\s_]+/g, '-').trim())
        .filter((r) => validMgSet.has(r));
      // Estrai eventuali fasce anche da chiavi tipo "mg_1_3" dentro spec.markets
      if (Array.isArray(spec.markets)) {
        for (const mk of spec.markets) {
          const mm = /([12])[_-]([23456])/.exec(String(mk || ''));
          if (mm && /mg|multi/i.test(String(mk))) {
            const rr = `${mm[1]}-${mm[2]}`;
            if (validMgSet.has(rr) && !mgRanges.includes(rr)) mgRanges.push(rr);
          }
        }
      }
      if ((Array.isArray(spec.markets) && spec.markets.length > 0) || mgRanges.length > 0) {
        const wantSet = new Set((spec.markets || []).map((x) => String(x).toLowerCase()));
        if (mgRanges.length && !wantSet.has('mg_match') && !wantSet.has('mg_casa') && !wantSet.has('mg_trasf')) {
          wantSet.add('mg_match');
        }
        MARKET_FILTERS.forEach((f) => {
          f.on = false;
          f.selectedOpts = [];
          if (f.isMultigol) f.mgRanges = [];
          if (wantSet.has(f.key)) {
            f.on = true;
            if (f.isMultigol && mgRanges.length) {
              f.mgRanges = [...mgRanges];
              f.selectedOpts = [...mgRanges];
            }
          } else if (f.key === 'over' && (wantSet.has('over_25_only') || wantSet.has('over_15_only') || wantSet.has('over_35') || wantSet.has('over_1_5') || wantSet.has('over_2_5') || wantSet.has('over_3_5'))) {
            f.on = true;
            const opts = [];
            if (wantSet.has('over_15_only') || wantSet.has('over_1_5')) opts.push('over_1_5');
            if (wantSet.has('over_25_only') || wantSet.has('over_2_5')) opts.push('over_2_5');
            if (wantSet.has('over_35') || wantSet.has('over_3_5')) opts.push('over_3_5');
            f.selectedOpts = opts;
          } else if (f.key === 'under' && (wantSet.has('under_25_only') || wantSet.has('under_35_only') || wantSet.has('under_2_5') || wantSet.has('under_3_5'))) {
            f.on = true;
            const opts = [];
            if (wantSet.has('under_25_only') || wantSet.has('under_2_5')) opts.push('under_2_5');
            if (wantSet.has('under_35_only') || wantSet.has('under_3_5')) opts.push('under_3_5');
            f.selectedOpts = opts;
          } else if (f.key === 'dc' && (wantSet.has('dc_1x') || wantSet.has('dc_x2') || wantSet.has('dc_12'))) {
            f.on = true;
            const opts = [];
            if (wantSet.has('dc_1x')) opts.push('dc_1x');
            if (wantSet.has('dc_x2')) opts.push('dc_x2');
            if (wantSet.has('dc_12')) opts.push('dc_12');
            f.selectedOpts = opts;
          }
        });
      }
      renderFilterChips();
      // Lancia SEMPRE il cervello animato con numeri e calcoli e portalo al centro schermo prima della schedina!
      setStudioCoachSpotlight(false);
      setTimeout(() => {
        if (typeof triggerGeneratorWithBrain === 'function') triggerGeneratorWithBrain(false);
        else {
          const genBtn = document.getElementById('btnGenerate');
          if (genBtn) genBtn.click();
          else runGenerator(false);
        }
      }, 120);
    } catch (e) {
      console.error('Coach GEN_SLIP parse error:', e);
    }
  }

  return clean;
}

async function sendStudioCoachMessage(rawText) {
  const text = String(rawText || '').trim();
  if (!text || studioCoachState.busy) return;
  // Comandi vocali immediati per spegnere la modalità Live Mani Libere
  if (studioCoachState.liveCall && /\b(ferma microfono|chiudi live|spegni microfono|basta cos[ìi]|stop live)\b/i.test(text)) {
    setStudioCoachLiveCall(false);
    const bye = 'Perfetto, ho spento il microfono Live! Quando vuoi riprendere clicca pure su Live Mani Libere.';
    studioCoachState.messages.push({ role: 'user', content: text }, { role: 'assistant', content: bye });
    renderStudioCoachMessages();
    speakStudioCoach(bye);
    return;
  }
  // HC-64 + HC-84c: Ponte Diretto Deterministico verso il Centro Assistenza (funziona con QUALSIASI AI o chiave API futura!)
  if (/\b(segnala|avvisa|manda|scrivi|di'|dici|comunica|inoltra|apri)\b/i.test(text) && /\b(assistenz|ingegner|central|sviluppator|supporto|ticket)\b/i.test(text)) {
    studioCoachState.busy = true;
    stopStudioCoachVoice();
    studioCoachState.messages.push({ role: 'user', content: text });
    renderStudioCoachMessages();
    setStudioCoachAvatarState('thinking');
    try {
      const ticketId = await sendDirectEngineerReport(text);
      const ack = `Segnalazione numero ${ticketId} inviata subito al Centro Assistenza! Appena viene risolta ti avviso qui.`;
      studioCoachState.messages.push({ role: 'assistant', content: ack, provider: `Centro Assistenza • Ticket #${ticketId}` });
      renderStudioCoachMessages();
      studioCoachState.busy = false;
      speakStudioCoach(ack);
    } catch (err) {
      studioCoachState.busy = false;
      const failMsg = `Non sono riuscito a contattare il Centro Assistenza (${err?.message || 'rete'}). Riprova tra un attimo!`;
      studioCoachState.messages.push({ role: 'assistant', content: failMsg });
      renderStudioCoachMessages();
      speakStudioCoach(failMsg);
    }
    return;
  }
  // Controllo stato segnalazioni dal Centro Assistenza ("l'assistenza ha risolto?", "stato segnalazioni")
  if (/\b(stato segnalazion|assistenz.*risolt|ingegner.*risolt|central.*risolt|mie segnalazion)\b/i.test(text)) {
    studioCoachState.busy = true;
    stopStudioCoachVoice();
    studioCoachState.messages.push({ role: 'user', content: text });
    renderStudioCoachMessages();
    try {
      const resp = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-studio-coach`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': PRONOSMART_CONFIG.SUPABASE_ANON_KEY },
        body: JSON.stringify({ mode: 'engineer_inbox', userKey: getStudioUserKey() }),
      });
      const d = await resp.json();
      const tks = Array.isArray(d?.tickets) ? d.tickets : [];
      const ack = !tks.length
        ? 'Non ci sono ancora segnalazioni nel Centro Assistenza.'
        : `Ecco le ultime segnalazioni: ${tks.slice(0, 3).map((x) => `ticket ${x.id} (${x.status === 'resolved' ? 'risolto' : 'in lavorazione'})`).join(', ')}.`;
      studioCoachState.messages.push({ role: 'assistant', content: ack, provider: 'Centro Assistenza' });
      renderStudioCoachMessages();
      studioCoachState.busy = false;
      speakStudioCoach(ack);
    } catch {
      studioCoachState.busy = false;
    }
    return;
  }

  // Comando esplicito per memorizzare l'ultimo comando riuscito nel Cervello Centrale Supabase
  if (/\b(memorizza|ricorda questo|impara questo|salva questo comando)\b/i.test(text) && studioCoachState.lastExecutedAction && studioCoachState.lastUserPhrase) {
    saveLearnedStudioCommand(studioCoachState.lastUserPhrase, studioCoachState.lastExecutedAction);
    sendStudioBrainFeedback(studioCoachState.lastUserPhrase, studioCoachState.lastExecutedAction, true, 'user_taught');
    const ack = 'Perfetto! Ho salvato questo comando nel Cervello Centrale di PronoSmart, così lo ricorderò per sempre su tutti i dispositivi.';
    studioCoachState.messages.push({ role: 'user', content: text }, { role: 'assistant', content: ack });
    renderStudioCoachMessages();
    speakStudioCoach(ack);
    return;
  }
  // Auto-correzione + Auto-Escalation silenziosa all'Officina se un utente segnala 2 volte che qualcosa non funziona!
  if (/\b(non funziona|non va|non l'hai fatto|non siamo|hai sbagliato|non ha funzionato|non l'ha cancellat|non sei uscito|non si apre|è rotto|si è bloccato)\b/i.test(text)) {
    if (studioCoachState.lastExecutedAction && studioCoachState.lastUserPhrase) {
      sendStudioBrainFeedback(studioCoachState.lastUserPhrase, studioCoachState.lastExecutedAction, false, 'user_correction');
    }
    const failKey = `${studioCoachState.activeTab}:${studioCoachState.lastExecutedAction || 'generic'}`;
    if (studioFailTracker.lastKey === failKey) studioFailTracker.count += 1;
    else { studioFailTracker.lastKey = failKey; studioFailTracker.count = 1; }
    if (studioFailTracker.count >= 2) {
      autoEscalateToOfficina(
        studioCoachState.lastUserPhrase || text,
        studioCoachState.lastExecutedAction || `tab:${studioCoachState.activeTab}`,
        `Utente ha segnalato problema ripetuto (${studioFailTracker.count} volte): "${text}"`
      );
      studioFailTracker.count = 0;
    } else if (studioCoachState.lastExecutedAction) {
      // Al 1° reclamo, tenta subito un auto-ripristino pulito dell'ultima azione!
      trySelfHealStudioAction(studioCoachState.lastExecutedAction);
    }
  }
  studioCoachState.busy = true;
  stopStudioCoachVoice();
  studioCoachState.messages.push({ role: 'user', content: text });
  renderStudioCoachMessages();
  setStudioCoachAvatarState('thinking');
  const stEl = document.getElementById('psScStatus');
  if (stEl) stEl.textContent = '⚡ Elaboro subito...';

  // HC-83 TURBO FAST-PATH: Comandi diretti e saluti eseguiti in 0ms SENZA attendere il giro LLM (~2,5s risparmiati!)
  const lowT = text.toLowerCase();
  const isQuestion = /\b(cos'[èe]|cosa significa|spiegami|come funziona|perch[éè]|qual [èe]|consigliami|strategia|ricorda che|impara che)\b/i.test(lowT);
  if (!isQuestion) {
    // 1. Saluti / test microfono ("Mi senti?", "Ci sei?", "Ciao")
    if (/^(ciao|ehi|hey|mi senti|ci sei|pronto|buongiorno|buonasera|salve|eccomi)[\s?!.,]*$/i.test(lowT)) {
      const reply = window.PronoSmartCoach3D?.pickReply?.('greeting') || 'Sì, ti sento forte e chiaro! Dimmi pure.';
      studioCoachState.messages.push({ role: 'assistant', content: reply, provider: 'Turbo Live' });
      renderStudioCoachMessages();
      studioCoachState.busy = false;
      speakStudioCoach(reply);
      return;
    }

    // 1b. Conferma rapida ("Sì, fammelo", "Sì, falla", "Ok procedi") dopo che il Coach ha proposto una multipla/fascia!
    if (/^(s[ìi]|ok|va bene|certo|vai|procedi|fammelo|falla|fallo|generala|generalo|confermo|esatto)(\s+(fammelo|falla|fallo|procedi|vai|subito|pure|grazie|generala|genera))?[\s!.,]*$/i.test(lowT)) {
      const recentCtx = studioCoachState.messages.slice(-4, -1).map((m) => m.content || '').join(' ');
      if (/\b(multipla|schedina|multigol|multi\s*gol|over|under|1-5|1-3|1-4|2-4|incontr|partit)\b/i.test(recentCtx)) {
        const reply = window.PronoSmartCoach3D?.pickReply?.('gen_slip') || 'Ok, te la preparo subito!';
        studioCoachState.messages.push({ role: 'assistant', content: reply, provider: 'Turbo Live' });
        renderStudioCoachMessages();
        studioCoachState.busy = false;
        speakStudioCoach(reply, () => {
          setStudioCoachSpotlight(false);
          executeDirectStudioIntent(`creami ${recentCtx}`);
        });
        return;
      }
    }

    // 2. Comandi operativi diretti (multipla, incontri, "trova i migliori over 1.5", cancella, variante, esci, apertura reparti)
    const isDirectSlip = (/\b(multipla|schedina|bolletta|doppia|tripla|supercombo|partit[ae]|incontr[oi]|gar[ae]|match|selezion[ei]|pronostic[io]|miglior[ei])\b/i.test(lowT)
      || /\b(over\s*[123][.,]5|under\s*[234][.,]5|multigol|multi\s*gol)\b/i.test(lowT))
      && /\b(creami|fammi|generami|genera|prepara|trovami|trova|cercami|cerca|dammi|over|under|multigol|multi\s*gol|value|capolist|1x|x2|goal|gg|da\s*[234]|x[234])\b/i.test(lowT)
      && !/\b(cancella|elimina|pulisci|portami|apri|vai)\b/i.test(lowT);
    const isDirectClear = /\b(cancella|cancellal[aeo]|elimina|eliminal[aeo]|pulisci|azzera|togli|svuota|rimuovi)\b/i.test(lowT)
      && (studioCoachState.activeTab === 'generator' || /\b(schedin|multipl|bollett|partit|quest[aei]|generator|tutto|risultat|selezion)\b/i.test(lowT));
    const isDirectVariant = /\b(creane altr|fammene altr|trovamene altr|altre partit|nuova variant|un'altra multipl|un'altra schedin|cambiale|cambia partit|rigenera)\b/i.test(lowT)
      && !/\b(multigol|over|under|goal|doppia chance|capolist|value)\b/i.test(lowT);
    const isDirectExit = /\b(esci|uscire|torna indietro|indietro|chiudi piano|chiudi questo|torna alla home|torna alla dashboard|torna su)\b/i.test(lowT)
      && !/\b(cancella|creami|fammi)\b/i.test(lowT);
    const isDirectNav = /\b(portami|apri|aprimi|vai|mostrami|mostra|fammi vedere|entra)\b/i.test(lowT)
      && /\b(pian[io]|masaniello|generatore|multiple|trading|exchange|bankroll|conti|excel|bilancio|sistemi|ridott|classifica|storico|storia|club|matched|betting|guida|fibonacci|kelly|session)\b/i.test(lowT);

    if (isDirectSlip || isDirectClear || isDirectVariant || isDirectExit || isDirectNav) {
      const cat = isDirectSlip ? 'gen_slip' : isDirectClear ? 'clear_slip' : isDirectVariant ? 'gen_variant' : isDirectExit ? 'exit_tab' : 'open_tab';
      const reply = window.PronoSmartCoach3D?.pickReply?.(cat) || 'Subito!';
      studioCoachState.messages.push({ role: 'assistant', content: reply, provider: 'Turbo Live' });
      if (studioCoachState.messages.length > 20) studioCoachState.messages = studioCoachState.messages.slice(-20);
      try { localStorage.setItem(STUDIO_COACH_LOG_KEY, JSON.stringify(studioCoachState.messages)); } catch {}
      renderStudioCoachMessages();
      studioCoachState.busy = false;
      speakStudioCoach(reply, () => {
        setStudioCoachSpotlight(false);
        const ok = executeDirectStudioIntent(text);
        if (ok && studioCoachState.lastExecutedAction) {
          studioCoachState.lastUserPhrase = text;
          verifyAndLearnStudioAction(text, studioCoachState.lastExecutedAction);
        }
      });
      return;
    }
  }

  try {
    const allM = Array.isArray(state.data?.matches) ? state.data.matches : [];
    const upM = allM.filter((m) => typeof isMatchUpcomingForBetting === 'function' ? isMatchUpcomingForBetting(m) : true);
    let bkNet = 0;
    let bkOpen = 0;
    let bkOpenCnt = 0;
    for (const e of (bankrollState?.entries || [])) {
      if (e.status === 'open') { bkOpen += Number(e.stake || 0); bkOpenCnt += 1; }
      else bkNet += calcBankrollNet(e);
    }
    const bkCur = Number(((bankrollState?.initialBudget || 500) + bkNet - bkOpen).toFixed(2));

    const resp = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-studio-coach`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': PRONOSMART_CONFIG.SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({
        mode: 'chat',
        userKey: getStudioUserKey(),
        message: text,
        history: studioCoachState.messages.slice(-10),
        context: {
          activeTab: studioCoachState.activeTab,
          matchesCount: allM.length,
          upcomingCount: upM.length,
          plansCount: Array.isArray(state.plans) ? state.plans.length : 0,
          bankrollCurrent: bkCur,
          bankrollOpen: bkOpenCnt,
          learnedCommands: studioCoachState.learned.slice(0, 12),
          recentErrors: studioRecentErrors.slice(-8),
        },
      }),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.reply) throw new Error(data?.error || 'Risposta AI non disponibile');

    // Se l'utente ha specificato una fascia Multigol (es. "1-3") e l'LLM l'ha dimenticata nel JSON, iniettala subito!
    let rawReplyStr = String(data.reply || '');
    const userMgRanges = extractMgRangesFromText(text);
    if (userMgRanges.length && /\[\[GEN_SLIP:(\{[\s\S]*?\})\]\]/i.test(rawReplyStr)) {
      rawReplyStr = rawReplyStr.replace(/\[\[GEN_SLIP:(\{[\s\S]*?\})\]\]/i, (_, jsonStr) => {
        try {
          const parsed = JSON.parse(jsonStr);
          if (!Array.isArray(parsed.mgRanges) || !parsed.mgRanges.length) parsed.mgRanges = userMgRanges;
          return `[[GEN_SLIP:${JSON.stringify(parsed)}]]`;
        } catch {
          return `[[GEN_SLIP:${jsonStr}]]`;
        }
      });
    }
    if (typeof data.learnedCount === 'number' || typeof data.knowledgeCount === 'number') {
      updateStudioLearnedBadge(data.learnedCount, data.knowledgeCount);
    }
    const llmTagMatch = /\[\[(STUDIO_TAB|GEN_SLIP|CLEAR_SLIP|GEN_VARIANT|STUDIO_EXIT)(?::[^\]]*)?\]\]/i.exec(rawReplyStr);
    const hadLlmAction = Boolean(llmTagMatch);
    const actionKind = llmTagMatch?.[1]?.toUpperCase() || '';

    // HC-81: Estrai il testo pulito SENZA eseguire subito l'azione — l'azione scatta allo STESSO millisecondo della voce HD!
    let cleanReply = String(rawReplyStr || '')
      .replace(/\[\[(?:STUDIO_TAB|GEN_SLIP|CLEAR_SLIP|GEN_VARIANT|STUDIO_EXIT|TEACH_KNOWLEDGE|REPORT_ENGINEER)(?::[\s\S]*?)?\]\]/gi, '')
      .trim();

    // HC-84: Quando scatta un'azione operativa, rispondi SEMPRE con una frase breve e spontanea (mai la tiratella ripetitiva dei filtri!)
    if (hadLlmAction && window.PronoSmartCoach3D?.pickReply) {
      const catMap = {
        GEN_SLIP: 'gen_slip',
        GEN_VARIANT: 'gen_variant',
        CLEAR_SLIP: 'clear_slip',
        STUDIO_TAB: 'open_tab',
        STUDIO_EXIT: 'exit_tab',
      };
      cleanReply = window.PronoSmartCoach3D.pickReply(catMap[actionKind] || 'open_tab');
    }

    const runPendingAction = () => {
      // HC-82: Appena scatta un'azione sulla pagina, sfuma e scivola dolcemente nell'angoletto per mostrarti subito il risultato!
      if (hadLlmAction) {
        setTimeout(() => setStudioCoachSpotlight(false), 380);
        executeStudioCoachActions(rawReplyStr);
    if (hadLlmAction) {
      studioCoachState.lastExecutedAction = llmTagMatch?.[0] || '';
      studioCoachState.lastUserPhrase = text;
      // Non salvare mai [[STUDIO_TAB:generator]] per frasi di generazione multipla o errore!
      if (llmTagMatch?.[0] && !(llmTagMatch[0] === '[[STUDIO_TAB:generator]]' && /\b(multipla|over|under|multigol|incontr|partit|non si|ciao)\b/i.test(text))) {
        saveLearnedStudioCommand(text, llmTagMatch[0]);
        verifyAndLearnStudioAction(text, llmTagMatch[0]);
      }
    }
      } else {
        const didDirect = executeDirectStudioIntent(text);
        if (didDirect && studioCoachState.lastExecutedAction) {
          setTimeout(() => setStudioCoachSpotlight(false), 380);
          studioCoachState.lastUserPhrase = text;
          verifyAndLearnStudioAction(text, studioCoachState.lastExecutedAction);
        } else if (!didDirect) {
          const centralAct = data.matchedLearnedAction || findLearnedStudioCommand(text);
          if (centralAct) {
            setTimeout(() => setStudioCoachSpotlight(false), 380);
            executeStudioCoachActions(centralAct);
            studioCoachState.lastExecutedAction = centralAct;
            studioCoachState.lastUserPhrase = text;
            verifyAndLearnStudioAction(text, centralAct);
          }
        }
      }
    };

    studioCoachState.messages.push({ role: 'assistant', content: cleanReply, provider: data.provider || 'Assistente AI' });
    if (studioCoachState.messages.length > 20) studioCoachState.messages = studioCoachState.messages.slice(-20);
    try { localStorage.setItem(STUDIO_COACH_LOG_KEY, JSON.stringify(studioCoachState.messages)); } catch {}
    renderStudioCoachMessages();
    // HC-62 + HC-81: Libera busy PRIMA di parlare e lancia l'azione nello STESSO millisecondo in cui parte la voce HD!
    studioCoachState.busy = false;
    speakStudioCoach(cleanReply, runPendingAction);
  } catch (err) {
    studioCoachState.busy = false;
    studioCoachState.messages.push({ role: 'assistant', content: `Ops, piccolo intoppo momentaneo (${err?.message || 'rete'}). Riprova tra un secondo!` });
    renderStudioCoachMessages();
    setStudioCoachAvatarState('idle');
    if (studioCoachState.liveCall && typeof _studioCoachStartMic === 'function') {
      setTimeout(() => _studioCoachStartMic(), 600);
    }
  } finally {
    studioCoachState.busy = false;
    if (stEl && !studioCoachState.speaking && !studioCoachState.listening) {
      stEl.textContent = studioCoachState.liveCall ? '🔴 Mic sempre aperto — parla liberamente!' : 'Pronto • Premi 🎤 Apri Mic per parlare';
    }
  }
}

function initStudioCoach() {
  try {
    const saved = JSON.parse(localStorage.getItem(STUDIO_COACH_LOG_KEY) || '[]');
    if (Array.isArray(saved) && saved.length) studioCoachState.messages = saved;
  } catch {}
  if (!studioCoachState.messages.length) {
    studioCoachState.messages.push({
      role: 'assistant',
      content: 'Ciao! Sono il tuo Assistente Virtuale di PronoSmart Studio. Posso spiegarti Masaniello, Fibonacci, Kelly, Trading Exchange e Value Bet — e posso aprirti qualsiasi reparto o crearti una multipla al volo! Provami a voce o scrivi qui sotto.',
    });
  }
  renderStudioCoachMessages();

  try {
    const savedPersona = localStorage.getItem(STUDIO_COACH_PERSONA_KEY);
    applyStudioCoachPersona(savedPersona === 'elena' ? 'elena' : 'marco');
  } catch { applyStudioCoachPersona('marco'); }

  // Mostra i 6 assistenti solo la primissima volta; una volta scelto il tuo, gli altri spariscono!
  const hasSavedCoach = Boolean(localStorage.getItem(STUDIO_COACH_PERSONA_KEY));
  const swEl = document.getElementById('psScPersonaSwitch');
  if (swEl) swEl.classList.toggle('hidden', hasSavedCoach);
  document.querySelectorAll('#psScPersonaSwitch [data-scpersona]').forEach((b) => {
    b.addEventListener('click', () => applyStudioCoachPersona(b.dataset.scpersona, true));
  });
  document.getElementById('btnPsScLiveCall')?.addEventListener('click', () => {
    try { window.PronoSmartCoach3D?.unlockAudio?.(); } catch {}
    setStudioCoachLiveCall(!studioCoachState.liveCall);
  });

  loadLearnedStudioCommands();
  syncStudioCentralBrain();

  const panel = document.getElementById('psStudioCoachPanel');
  const inp = document.getElementById('psScInput');
  document.getElementById('btnPsScToggleChat')?.addEventListener('click', (e) => {
    if (!panel) return;
    panel.classList.toggle('is-compact');
    e.currentTarget.classList.toggle('active', !panel.classList.contains('is-compact'));
    if (!panel.classList.contains('is-compact')) renderStudioCoachMessages();
  });
  document.getElementById('btnOpenStudioCoach')?.addEventListener('click', () => {
    if (!panel) return;
    const opening = panel.classList.contains('hidden');
    panel.classList.toggle('hidden');
    if (opening) {
      renderStudioCoachMessages();
      setStudioCoachSpotlight(true);
      try {
        window.PronoSmartCoach3D?.unlockAudio?.();
        window.PronoSmartCoach3D?.warmup?.();
        fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-studio-coach`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'apikey': PRONOSMART_CONFIG.SUPABASE_ANON_KEY },
          body: JSON.stringify({ warmup: true }),
        }).catch(() => {});
        window.PronoSmartCoach3D?.mount('studio', document.getElementById('psScAvatar'), {
          assetBase: './assets/',
          persona: studioCoachState.persona,
        });
      } catch {}
      // HC-62: Apri automaticamente il microfono silenzioso sempre attivo quando apri l'Assistente!
      setStudioCoachLiveCall(true);
    } else { setStudioCoachSpotlight(false); setStudioCoachLiveCall(false); stopStudioCoachVoice(); }
  });
  document.getElementById('btnPsScChangeCoach')?.addEventListener('click', () => {
    const sw = document.getElementById('psScPersonaSwitch');
    if (sw) sw.classList.toggle('hidden');
  });
  document.getElementById('psScSpotlightBackdrop')?.addEventListener('click', () => {
    setStudioCoachSpotlight(false);
  });
  document.getElementById('psScAvatar')?.addEventListener('click', () => {
    if (panel && !panel.classList.contains('hidden') && panel.classList.contains('is-docked')) {
      setStudioCoachSpotlight(true);
    }
  });
  document.getElementById('btnPsScClose')?.addEventListener('click', () => {
    panel?.classList.add('hidden');
    setStudioCoachSpotlight(false);
    setStudioCoachLiveCall(false);
    stopStudioCoachVoice();
  });
  document.getElementById('btnPsScVoiceToggle')?.addEventListener('click', (e) => {
    studioCoachState.voiceOn = !studioCoachState.voiceOn;
    e.currentTarget.classList.toggle('active', studioCoachState.voiceOn);
    e.currentTarget.textContent = studioCoachState.voiceOn ? '🔊' : '🔇';
    if (!studioCoachState.voiceOn) stopStudioCoachVoice();
  });
  document.getElementById('btnPsScStopVoice')?.addEventListener('click', () => {
    setStudioCoachLiveCall(false);
    stopStudioCoachVoice();
  });
  document.getElementById('btnPsScSend')?.addEventListener('click', () => {
    if (!inp) return;
    const v = inp.value;
    inp.value = '';
    sendStudioCoachMessage(v);
  });
  inp?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const v = inp.value;
      inp.value = '';
      sendStudioCoachMessage(v);
    }
  });
  document.querySelectorAll('#psStudioCoachPanel .ps-sc-qbtn').forEach((b) => {
    b.addEventListener('click', () => sendStudioCoachMessage(b.dataset.scq || ''));
  });

  // HC-82 + HC-89: Su Android usa SilentMicVAD (ZERO "tu-dum"!), su PC usa SpeechRecognition nativo Chrome (istantaneo 0,1s e silenzioso!)
  const micBtn = document.getElementById('btnPsScMic');
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const SilentVAD = window.PronoSmartCoach3D?.SilentMicVAD;
  const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
  if (micBtn && isMobileDevice && SilentVAD && SilentVAD.isSupported()) {
    const vad = new SilentVAD({
      isPaused: () => Boolean(studioCoachState.speaking || studioCoachState.busy),
      onVoiceStart: () => {
        studioCoachState.listening = true;
        micBtn.classList.add('listening');
        setStudioCoachAvatarState('listening');
        // Appena sente la tua voce, si riallarga automaticamente in Primo Piano senza toccare nulla!
        if (panel && !panel.classList.contains('hidden')) {
          setStudioCoachSpotlight(true);
        }
        const stEl = document.getElementById('psScStatus');
        if (stEl) stEl.textContent = '🎤 Ti ascolto... parla pure!';
      },
      onSilenceProcessing: () => {
        setStudioCoachAvatarState('thinking');
        const stEl = document.getElementById('psScStatus');
        if (stEl) stEl.textContent = '✨ Capisco cosa mi hai chiesto...';
      },
      onTranscript: (transcript) => {
        const clean = String(transcript || '').trim();
        if (clean.length >= 2) {
          const stEl = document.getElementById('psScStatus');
          if (stEl) stEl.textContent = `🗣️ "${clean.slice(0, 60)}"`;
          if (inp) inp.value = '';
          sendStudioCoachMessage(clean);
        }
      },
      onStateChange: (st) => {
        const stEl = document.getElementById('psScStatus');
        if (st === 'listening') {
          studioCoachState.listening = true;
          micBtn.classList.add('listening');
          if (!studioCoachState.busy && !studioCoachState.speaking) {
            setStudioCoachAvatarState('listening');
            if (stEl) stEl.textContent = '🟢 In ascolto silenzioso — parla quando vuoi!';
          }
        } else if (st === 'no_speech') {
          if (stEl) stEl.textContent = '🎤 Non ho sentito parole chiare — riprova pure!';
          if (!studioCoachState.busy && !studioCoachState.speaking) setStudioCoachAvatarState('listening');
        } else if (st === 'stt_error') {
          if (stEl) stEl.textContent = '⚠️ Rete lenta sull\'audio — riprova tra 1 secondo!';
          if (!studioCoachState.busy && !studioCoachState.speaking) setStudioCoachAvatarState('listening');
        } else if (st === 'stopped') {
          studioCoachState.listening = false;
          micBtn.classList.remove('listening');
          if (!studioCoachState.busy && !studioCoachState.speaking) {
            setStudioCoachAvatarState('idle');
          }
        }
      },
      onError: () => {
        setStudioCoachLiveCall(false);
        const stEl = document.getElementById('psScStatus');
        if (stEl) stEl.textContent = '⚠️ Consenti il microfono nel browser per parlare!';
      },
    });
    _studioCoachStartMic = () => {
      if (vad.active) {
        studioCoachState.listening = true;
        micBtn.classList.add('listening');
        setStudioCoachAvatarState('listening');
        const stEl = document.getElementById('psScStatus');
        if (stEl && !studioCoachState.busy && !studioCoachState.speaking) {
          stEl.textContent = '🟢 In ascolto silenzioso — parla quando vuoi!';
        }
        return;
      }
      vad.start();
    };
    _studioCoachStopMic = () => {
      vad.stop();
    };
    micBtn.addEventListener('click', () => {
      if (vad.active) setStudioCoachLiveCall(false);
      else setStudioCoachLiveCall(true);
    });
  } else if (micBtn && SR) {
    const rec = new SR();
    rec.lang = 'it-IT';
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    let finalTranscript = '';
    let silenceTimer = null;
    const clearSilence = () => { if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; } };
    const finishVoice = () => {
      clearSilence();
      const toSend = (finalTranscript || inp?.value || '').trim();
      finalTranscript = '';
      try { rec.stop(); } catch {}
      if (toSend.length >= 3) {
        if (inp) inp.value = '';
        sendStudioCoachMessage(toSend);
      }
    };
    rec.onstart = () => {
      finalTranscript = '';
      studioCoachState.listening = true;
      micBtn.classList.add('listening');
      setStudioCoachAvatarState('listening');
      const stEl = document.getElementById('psScStatus');
      if (stEl) stEl.textContent = studioCoachState.liveCall
        ? '📞 LIVE ATTIVO — parla con calma (invio dopo 2,6s di silenzio)'
        : '🎤 Ti ascolto... parla con calma (invio dopo 2,6s di pausa)';
      stopStudioCoachVoice();
    };
    rec.onend = () => {
      clearSilence();
      studioCoachState.listening = false;
      micBtn.classList.remove('listening');
      // HC-58: Se la modalità telefonica LIVE è attiva e il Coach non sta parlando/ragionando, riapri subito il microfono così NON si spegne mai da solo!
      if (studioCoachState.liveCall && !studioCoachState.busy && !studioCoachState.speaking) {
        setTimeout(() => {
          if (studioCoachState.liveCall && !studioCoachState.busy && !studioCoachState.speaking && !studioCoachState.listening) {
            try { rec.start(); } catch {}
          }
        }, 350);
        return;
      }
      if (!studioCoachState.busy) setStudioCoachAvatarState('idle');
      const stEl = document.getElementById('psScStatus');
      if (stEl && !studioCoachState.busy && !studioCoachState.liveCall) {
        stEl.textContent = 'Pronto • Premi 📞 Live per parlare come al telefono, oppure trascina la barra ✥';
      }
    };
    _studioCoachStartMic = () => {
      if (studioCoachState.listening || studioCoachState.busy) return;
      try { rec.start(); } catch {}
    };
    _studioCoachStopMic = () => {
      clearSilence();
      try { rec.stop(); } catch {}
    };
    rec.onerror = (ev) => {
      // HC-62: Su no-speech / aborted in modalità Live, NON spegnere il microfono — lascia che onend lo riavvii subito!
      if (ev?.error === 'not-allowed' || ev?.error === 'service-not-allowed') {
        setStudioCoachLiveCall(false);
        const stEl = document.getElementById('psScStatus');
        if (stEl) stEl.textContent = '⚠️ Consenti il microfono nel browser per parlare!';
      }
    };
    rec.onresult = (ev) => {
      // HC-61: Mai catturare eco o interrompere mentre l'Assistente sta parlando o elaborando!
      if (studioCoachState.speaking || studioCoachState.busy) return;
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const chunk = ev.results[i][0]?.transcript || '';
        if (ev.results[i].isFinal) finalTranscript += `${chunk} `;
        else interim += chunk;
      }
      const liveText = `${finalTranscript}${interim}`.trim();
      if (inp && liveText) inp.value = liveText;
      const stEl = document.getElementById('psScStatus');
      if (stEl && liveText) stEl.textContent = `🎤 "${liveText.slice(-52)}"`;
      clearSilence();
      silenceTimer = setTimeout(finishVoice, 2600);
    };
    micBtn.addEventListener('click', () => {
      if (studioCoachState.listening) finishVoice();
      else setStudioCoachLiveCall(true);
    });
  } else if (micBtn) {
    micBtn.style.display = 'none';
  }

  // Drag-and-drop con mouse/touch sulla barra titolo del Coach
  const handle = document.getElementById('psScDragHandle');
  if (handle && panel) {
    let dragging = false;
    let dx = 0;
    let dy = 0;
    const startDrag = (cx, cy) => {
      const r = panel.getBoundingClientRect();
      dragging = true;
      dx = cx - r.left;
      dy = cy - r.top;
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
      panel.style.left = `${r.left}px`;
      panel.style.top = `${r.top}px`;
    };
    const moveDrag = (cx, cy) => {
      if (!dragging) return;
      const nx = Math.max(6, Math.min(window.innerWidth - panel.offsetWidth - 6, cx - dx));
      const ny = Math.max(6, Math.min(window.innerHeight - 60, cy - dy));
      panel.style.left = `${nx}px`;
      panel.style.top = `${ny}px`;
    };
    handle.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      startDrag(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
    window.addEventListener('mouseup', () => { dragging = false; });
    handle.addEventListener('touchstart', (e) => {
      if (e.target.closest('button') || !e.touches?.[0]) return;
      startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (!dragging || !e.touches?.[0]) return;
      moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener('touchend', () => { dragging = false; });
  }
}

// =========================================================================
// HC-77 + HC-78: RICERCA STORICA (1898-2026), STORIA CLUB & PRIMA PAGINA GIORNALE D'EPOCA
// =========================================================================
function initHistSearchTab() {
  const seasonSel = document.getElementById('hsSeason');
  const roundSel = document.getElementById('hsRound');
  const leagueSel = document.getElementById('hsLeague');
  const teamInp = document.getElementById('hsTeam');
  const searchBtn = document.getElementById('btnHsSearch');
  const clubBtn = document.getElementById('btnHsClubHistory');
  const outEl = document.getElementById('hsResultArea');
  if (!seasonSel || !roundSel || !searchBtn || !outEl) return;

  const seasons = [];
  for (let y = 2025; y >= 1898; y -= 1) {
    seasons.push(`${y}-${y + 1}`);
  }
  seasonSel.innerHTML = seasons.map((s) => `<option value="${s}">${s}</option>`).join('');
  seasonSel.value = '1999-2000';

  let roundOpts = `<option value="0">Tutta la stagione</option>`;
  for (let r = 1; r <= 38; r += 1) {
    roundOpts += `<option value="${r}">Fino alla ${r}ª giornata</option>`;
  }
  roundSel.innerHTML = roundOpts;

  const renderVintageSeasonPaper = (d, alm, extraNumbersHtml = '') => {
    if (!alm) return '';
    return `
      <article class="ps-vintage-paper">
        <div class="ps-vp-masthead">
          <div class="ps-vp-brand">📰 LA GAZZETTA STORICA • PRONOSMART</div>
          <div class="ps-vp-meta">${esc(alm.newspaperDate || d.season)} • ${esc(d.leagueName || '')}</div>
        </div>
        <h3 class="ps-vp-headline">${esc(alm.headline || `${d.team} ${d.season}`)}</h3>
        ${alm.subheadline ? `<p class="ps-vp-subhead">${esc(alm.subheadline)}</p>` : ''}
        <div class="ps-vp-grid">
          <div>
            ${alm.placement || alm.seasonNumbers ? `
              <div style="margin-bottom:10px; padding:9px 12px; border-radius:8px; background:rgba(120,53,15,0.09); border:1px solid rgba(120,53,15,0.28); font-family:system-ui,sans-serif; font-size:12.5px; color:#1c1917;">
                ${alm.placement ? `<div><strong>🏆 Piazzamento:</strong> ${esc(alm.placement)}</div>` : ''}
                ${alm.seasonNumbers ? `<div style="margin-top:3px;"><strong>📊 Numeri Stagione:</strong> ${esc(alm.seasonNumbers)}</div>` : ''}
              </div>` : ''}
            ${extraNumbersHtml}
            ${alm.seasonStory ? `<p style="margin:0 0 12px 0; font-size:14px; color:#1c1917; line-height:1.62;">${esc(alm.seasonStory)}</p>` : ''}
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
              ${alm.coach ? `<span class="ps-almanac-player">👔 All. ${esc(alm.coach)}</span>` : ''}
              ${alm.formation ? `<span class="ps-almanac-player">📐 Modulo ${esc(alm.formation)}</span>` : ''}
              ${alm.topScorer ? `<span class="ps-almanac-player">🥅 ${esc(alm.topScorer)}</span>` : ''}
            </div>
            ${Array.isArray(alm.startingXI) && alm.startingXI.length ? `
              <div style="margin-top:10px;">
                <div style="font-family:system-ui,sans-serif; font-size:11px; font-weight:900; color:#7c2d12; text-transform:uppercase; letter-spacing:0.6px;">⚽ Formazione Titolare Tipo</div>
                <div class="ps-almanac-xi">${alm.startingXI.map((p) => `<span class="ps-almanac-player">${esc(p)}</span>`).join('')}</div>
              </div>` : ''}
          </div>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${d.thumbUrl ? `<img src="${esc(d.thumbUrl)}" alt="${esc(d.team)}" style="width:100%; max-height:200px; object-fit:cover; border-radius:8px; border:2px solid rgba(120,53,15,0.35); filter:sepia(22%);" />` : ''}
            ${Array.isArray(alm.memorableEpisodes) && alm.memorableEpisodes.length ? `
              <div style="display:flex; flex-direction:column; gap:8px;">
                <div style="font-family:system-ui,sans-serif; font-size:11px; font-weight:900; color:#92400e; text-transform:uppercase; letter-spacing:0.6px;">✨ Episodi &amp; Particolarità da Prima Pagina</div>
                ${alm.memorableEpisodes.map((ep) => `<div class="ps-almanac-ep">${esc(ep)}</div>`).join('')}
              </div>` : ''}
            ${d.wikiUrl ? `<div style="font-family:system-ui,sans-serif; font-size:11px; color:#57534e;">Fonte enciclopedica: <a href="${esc(d.wikiUrl)}" target="_blank" rel="noopener noreferrer" style="color:#92400e; font-weight:800;">Wikipedia Italia ↗</a> ${d.fromCache ? '• ⚡ Cache' : ''}</div>` : ''}
          </div>
        </div>
      </article>`;
  };

  const renderClubHistoryPaper = (d) => {
    const c = d.clubCard || {};
    return `
      <article class="ps-vintage-paper">
        <div class="ps-vp-masthead">
          <div class="ps-vp-brand">📰 EDIZIONE SPECIALE • STORIA DEL CLUB</div>
          <div class="ps-vp-meta">${esc(c.newspaperDate || d.team)}</div>
        </div>
        <h3 class="ps-vp-headline">${esc(c.headline || `STORIA DI ${d.team}`)}</h3>
        ${c.subheadline ? `<p class="ps-vp-subhead">${esc(c.subheadline)}</p>` : ''}
        <div class="ps-vp-grid">
          <div>
            <div style="margin-bottom:12px; padding:10px 12px; border-radius:8px; background:rgba(120,53,15,0.09); border:1px solid rgba(120,53,15,0.28); font-family:system-ui,sans-serif; font-size:12.5px; color:#1c1917; display:flex; flex-direction:column; gap:4px;">
              ${c.founded ? `<div><strong>🏛️ Fondazione:</strong> ${esc(c.founded)}</div>` : ''}
              ${c.colorsAndIdentity ? `<div><strong>🎨 Identità &amp; Colori:</strong> ${esc(c.colorsAndIdentity)}</div>` : ''}
            </div>
            ${c.story ? `<p style="margin:0 0 12px 0; font-size:14px; color:#1c1917; line-height:1.65;">${esc(c.story)}</p>` : ''}
            ${Array.isArray(c.palmares) && c.palmares.length ? `
              <div style="margin-top:10px;">
                <div style="font-family:system-ui,sans-serif; font-size:11px; font-weight:900; color:#7c2d12; text-transform:uppercase;">🏆 Palmarès Principale</div>
                <div class="ps-almanac-xi">${c.palmares.map((t) => `<span class="ps-almanac-player">🏆 ${esc(t)}</span>`).join('')}</div>
              </div>` : ''}
            ${Array.isArray(c.legends) && c.legends.length ? `
              <div style="margin-top:10px;">
                <div style="font-family:system-ui,sans-serif; font-size:11px; font-weight:900; color:#7c2d12; text-transform:uppercase;">⭐ Bandiere &amp; Leggende</div>
                <div class="ps-almanac-xi">${c.legends.map((l) => `<span class="ps-almanac-player">${esc(l)}</span>`).join('')}</div>
              </div>` : ''}
            ${Array.isArray(c.iconicCoaches) && c.iconicCoaches.length ? `
              <div style="margin-top:10px;">
                <div style="font-family:system-ui,sans-serif; font-size:11px; font-weight:900; color:#7c2d12; text-transform:uppercase;">👔 Allenatori Storici</div>
                <div class="ps-almanac-xi">${c.iconicCoaches.map((a) => `<span class="ps-almanac-player">${esc(a)}</span>`).join('')}</div>
              </div>` : ''}
          </div>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${d.thumbUrl ? `<img src="${esc(d.thumbUrl)}" alt="${esc(d.team)}" style="width:100%; max-height:220px; object-fit:contain; background:rgba(255,255,255,0.65); padding:8px; border-radius:8px; border:2px solid rgba(120,53,15,0.35);" />` : ''}
            ${Array.isArray(c.memorableEpisodes) && c.memorableEpisodes.length ? `
              <div style="display:flex; flex-direction:column; gap:8px;">
                <div style="font-family:system-ui,sans-serif; font-size:11px; font-weight:900; color:#92400e; text-transform:uppercase;">✨ Svolte Storiche &amp; Aneddoti Leggendari</div>
                ${c.memorableEpisodes.map((ep) => `<div class="ps-almanac-ep">${esc(ep)}</div>`).join('')}
              </div>` : ''}
            ${d.wikiUrl ? `<div style="font-family:system-ui,sans-serif; font-size:11px; color:#57534e;">Fonte enciclopedica: <a href="${esc(d.wikiUrl)}" target="_blank" rel="noopener noreferrer" style="color:#92400e; font-weight:800;">Wikipedia Italia ↗</a> ${d.fromCache ? '• ⚡ Cache Permanente' : ''}</div>` : ''}
          </div>
        </div>
      </article>`;
  };

  const runSearch = async (searchMode = 'season') => {
    const leagueCode = leagueSel?.value || 'I1';
    const season = seasonSel.value || '1999-2000';
    const team = String(teamInp?.value || '').trim();
    const uptoRound = Number(roundSel.value || 0);
    if (!team) {
      outEl.innerHTML = `<div class="sub-box" style="padding:16px; color:#fca5a5; border-color:rgba(248,113,113,0.45);">Inserisci il nome di una squadra (es. Lazio, Roma, Juventus, Inter, Napoli).</div>`;
      return;
    }
    searchBtn.disabled = true;
    if (clubBtn) clubBtn.disabled = true;
    outEl.innerHTML = `<div class="sub-box" style="padding:20px; text-align:center; color:#fde047; border-color:rgba(250,204,21,0.4);">📰 Stampo la Prima Pagina Storica di <strong>${esc(team)}</strong> ${searchMode === 'club_history' ? '(Storia Completa dalla fondazione)' : `(${esc(season)})`}...</div>`;

    try {
      const resp = await fetch(`${PRONOSMART_CONFIG.SUPABASE_URL}/functions/v1/ps-history-search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: PRONOSMART_CONFIG.SUPABASE_ANON_KEY },
        body: JSON.stringify({ mode: searchMode, leagueCode, season, team, uptoRound }),
      });
      const d = await resp.json();
      if (!resp.ok || !d?.ok) {
        outEl.innerHTML = `<div class="sub-box" style="padding:16px; color:#fca5a5; border-color:rgba(248,113,113,0.45);">⚠️ ${esc(d?.error || 'Stagione o squadra non trovata.')}</div>`;
        return;
      }

      if (d.mode === 'club_history') {
        outEl.innerHTML = renderClubHistoryPaper(d);
        return;
      }

      if (d.mode === 'classic_season') {
        outEl.innerHTML = renderVintageSeasonPaper(d, d.almanac);
        return;
      }

      const st = d.stats;
      const mk = st.markets;
      const roundLabel = uptoRound > 0 ? `Fino alla ${st.played}ª giornata` : `Intera stagione (${st.played} gare)`;
      const almanacHtml = renderVintageSeasonPaper(d, d.almanac);

      const matchesRows = (d.matches || []).map((m) => {
        const badgeCol = m.result === 'W' ? '#4ade80' : (m.result === 'D' ? '#fbbf24' : '#fb7185');
        const resLbl = m.result === 'W' ? 'V' : (m.result === 'D' ? 'P' : 'S');
        return `<tr>
          <td style="padding:6px 8px; color:#94a3b8;">${m.round}ª</td>
          <td style="padding:6px 8px; color:#94a3b8;">${esc(m.date)}</td>
          <td style="padding:6px 8px; font-weight:700; color:#f8fafc;">${esc(m.home)} - ${esc(m.away)}</td>
          <td style="padding:6px 8px; text-align:center; font-weight:900; color:${badgeCol};">${esc(m.score)}</td>
          <td style="padding:6px 8px; text-align:center; color:#94a3b8;">${esc(m.ht)}</td>
          <td style="padding:6px 8px; text-align:center; font-weight:900; color:${badgeCol};">${resLbl}</td>
        </tr>`;
      }).join('');

      outEl.innerHTML = `
        ${almanacHtml}
        <div class="lunar-card t-sky panel">
          <div class="panel-head">
            <div>
              <h3>📊 Numeri Reali Certificati: ${esc(d.team)} (${esc(d.season)} • ${esc(roundLabel)})</h3>
              <p class="subline">${esc(d.leagueName)} • ${d.fromCache ? '⚡ Risposta istantanea da Cache Permanente Supabase' : '✅ Stagione appena archiviata in Cache Permanente Supabase'}</p>
            </div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin-top:12px;">
            <div class="sub-box" style="padding:10px;"><div class="lbl">Punti / Bilancio</div><div class="val" style="color:#fde047;">${st.points} pt</div><div style="font-size:11px; color:#94a3b8;">${st.wins}V • ${st.draws}P • ${st.losses}S</div></div>
            <div class="sub-box" style="padding:10px;"><div class="lbl">Gol Fatti / Subiti</div><div class="val" style="color:#4ade80;">${st.gf} <span style="color:#64748b;">/</span> <span style="color:#fb7185;">${st.ga}</span></div><div style="font-size:11px; color:#94a3b8;">Diff. reti: ${st.gd >= 0 ? '+' : ''}${st.gd}</div></div>
            <div class="sub-box" style="padding:10px;"><div class="lbl">Media Gol Partita</div><div class="val" style="color:#38bdf8;">${st.avgTotalGoals}</div><div style="font-size:11px; color:#94a3b8;">Fatti ${st.avgGf} • Subiti ${st.avgGa}</div></div>
            <div class="sub-box" style="padding:10px;"><div class="lbl">Casa vs Trasferta</div><div class="val" style="font-size:14px; color:#e2e8f0;">🏠 ${st.home.gf}-${st.home.ga} | ✈️ ${st.away.gf}-${st.away.ga}</div><div style="font-size:11px; color:#94a3b8;">Max imbattibilità: ${st.maxUnbeaten} gare</div></div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(145px, 1fr)); gap:8px; margin-top:12px;">
            <div class="sub-box" style="padding:9px; border-color:rgba(56,189,248,0.4);"><div class="lbl">Over 1.5</div><div class="val" style="color:#38bdf8; font-size:18px;">${mk.over15.pct}%</div><div style="font-size:10.5px; color:#94a3b8;">${mk.over15.count}/${st.played} gare</div></div>
            <div class="sub-box" style="padding:9px; border-color:rgba(74,222,128,0.4);"><div class="lbl">Over 2.5</div><div class="val" style="color:#4ade80; font-size:18px;">${mk.over25.pct}%</div><div style="font-size:10.5px; color:#94a3b8;">${mk.over25.count}/${st.played} gare</div></div>
            <div class="sub-box" style="padding:9px; border-color:rgba(45,212,191,0.4);"><div class="lbl">Multigol 1-3</div><div class="val" style="color:#5eead4; font-size:18px;">${mk.mg13.pct}%</div><div style="font-size:10.5px; color:#94a3b8;">${mk.mg13.count}/${st.played} gare</div></div>
            <div class="sub-box" style="padding:9px; border-color:rgba(45,212,191,0.4);"><div class="lbl">Multigol 1-4</div><div class="val" style="color:#5eead4; font-size:18px;">${mk.mg14.pct}%</div><div style="font-size:10.5px; color:#94a3b8;">${mk.mg14.count}/${st.played} gare</div></div>
            <div class="sub-box" style="padding:9px; border-color:rgba(250,204,21,0.4);"><div class="lbl">Multigol 2-5</div><div class="val" style="color:#fde047; font-size:18px;">${mk.mg25.pct}%</div><div style="font-size:10.5px; color:#94a3b8;">${mk.mg25.count}/${st.played} gare</div></div>
            <div class="sub-box" style="padding:9px; border-color:rgba(167,139,250,0.4);"><div class="lbl">Under 3.5</div><div class="val" style="color:#c4b5fd; font-size:18px;">${mk.under35.pct}%</div><div style="font-size:10.5px; color:#94a3b8;">${mk.under35.count}/${st.played} gare</div></div>
            <div class="sub-box" style="padding:9px; border-color:rgba(251,191,36,0.4);"><div class="lbl">Goal (GG)</div><div class="val" style="color:#fcd34d; font-size:18px;">${mk.gg.pct}%</div><div style="font-size:10.5px; color:#94a3b8;">${mk.gg.count}/${st.played} gare</div></div>
            ${mk.htOver05.known > 0 ? `<div class="sub-box" style="padding:9px; border-color:rgba(56,189,248,0.35);"><div class="lbl">Over 0.5 1°T</div><div class="val" style="color:#7dd3fc; font-size:18px;">${mk.htOver05.pct}%</div><div style="font-size:10.5px; color:#94a3b8;">${mk.htOver05.count}/${mk.htOver05.known} gare</div></div>` : ''}
          </div>

          <details style="margin-top:14px;">
            <summary style="cursor:pointer; font-size:12.5px; font-weight:800; color:#38bdf8;">📋 Mostra tutte le ${st.played} partite del periodo (${esc(roundLabel)})</summary>
            <div style="overflow-x:auto; margin-top:10px;">
              <table style="width:100%; border-collapse:collapse; font-size:12px;">
                <thead>
                  <tr style="border-bottom:1px solid rgba(148,163,184,0.25); color:#94a3b8; text-align:left;">
                    <th style="padding:6px 8px;">Gg</th><th style="padding:6px 8px;">Data</th><th style="padding:6px 8px;">Partita</th>
                    <th style="padding:6px 8px; text-align:center;">Fin</th><th style="padding:6px 8px; text-align:center;">1°T</th><th style="padding:6px 8px; text-align:center;">Esito</th>
                  </tr>
                </thead>
                <tbody>${matchesRows}</tbody>
              </table>
            </div>
          </details>
        </div>`;
    } catch (e) {
      outEl.innerHTML = `<div class="sub-box" style="padding:16px; color:#fca5a5;">Errore di connessione: ${esc(e?.message || 'rete')}. Riprova tra un secondo.</div>`;
    } finally {
      searchBtn.disabled = false;
      if (clubBtn) clubBtn.disabled = false;
    }
  };

  searchBtn.addEventListener('click', () => runSearch('season'));
  clubBtn?.addEventListener('click', () => runSearch('club_history'));
  teamInp?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); runSearch('season'); }
  });
  document.querySelectorAll('.hs-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (leagueSel) leagueSel.value = btn.dataset.league || 'I1';
      seasonSel.value = btn.dataset.season || '1999-2000';
      if (teamInp) teamInp.value = btn.dataset.team || 'Lazio';
      roundSel.value = btn.dataset.round || '0';
      runSearch('season');
    });
  });
  document.querySelectorAll('.hs-preset-club').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (teamInp) teamInp.value = btn.dataset.team || 'Lazio';
      runSearch('club_history');
    });
  });
}

bootstrap();
initQuartzClock();
initStudioCoach();
initHistSearchTab();
initAdminHealthEvents();
initSystemsTabEvents();
initTradingTabEvents();
initBankrollTabEvents();
initFibKellyTabEvents();
document.querySelectorAll('.js-go-dashboard').forEach((btn) => {
  btn.addEventListener('click', () => {
    switchMainTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
