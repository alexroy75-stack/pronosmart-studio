// PronoSmart Studio & Matched Betting PRO — Living Photorealistic Coach Engine (6 Assistenti) + Voce Umana HD (Gemini 2.5 Flash)
// 100% 0 €/mese • 6 Assistenti Fotorealistici (3 Uomini + 3 Donne) • Sincronizzazione Voce+Azione • Video-Loop Ready (.mp4)

const TTS_ENDPOINT = 'https://rtrvbecwxmhztbqqmywc.supabase.co/functions/v1/ps-tts';

const COACH_ROSTER = [
  { id: 'marco',  name: 'Marco',  gender: 'M', voice: 'Orus',   role: 'Analista Senior',     img: 'coach-marco.jpg',  video: { file: 'coach-marco-live.mp4', idleFrame: 1.25, talkStart: 2.15, talkSkipFrom: 7.65, talkSkipTo: 9.85, talkEnd: 18.65 } },
  { id: 'elena',  name: 'Elena',  gender: 'F', voice: 'Aoede',  role: 'Consulente PRO',      img: 'coach-elena.jpg',  video: { file: 'coach-elena-live.mp4', idleFrame: 1.15, talkStart: 2.10, talkSkipFrom: 7.55, talkSkipTo: 10.15, talkEnd: 19.15 } },
  { id: 'luca',   name: 'Luca',   gender: 'M', voice: 'Charon', role: 'Stratega Quote',      img: 'coach-luca.jpg' },
  { id: 'matteo', name: 'Matteo', gender: 'M', voice: 'Puck',   role: 'Specialista Live',    img: 'coach-matteo.jpg' },
  { id: 'sofia',  name: 'Sofia',  gender: 'F', voice: 'Kore',   role: 'Esperta Statistiche', img: 'coach-sofia.jpg' },
  { id: 'giulia', name: 'Giulia', gender: 'F', voice: 'Leda',   role: 'Guida Passo-Passo',   img: 'coach-giulia.jpg' },
];

const SPONTANEOUS_POOLS = {
  gen_slip: [
    'Ok, te la tiro fuori subito!',
    'Subito, sta arrivando!',
    'Certo, eccola qui pronta!',
    'Vado al volo, guarda qui!',
    'Perfetto, te la metto giù adesso!',
    'Arriva subito, un attimo!',
    'Fatto, dagli un’occhiata!',
    'Ecco qui, pronta per te!',
  ],
  gen_variant: [
    'Subito, te ne cerco altre!',
    'Ok, cambio partite al volo!',
    'Certo, arrivano altre selezioni!',
    'Ecco una nuova combinazione!',
    'Perfetto, rimescolo e te la porto!',
  ],
  clear_slip: [
    'Fatto, tutto pulito!',
    'Ok, cancellata subito!',
    'Pulito! Dimmi pure la prossima.',
    'Via tutto, spazio libero!',
    'Perfetto, ho svuotato la schedina.',
  ],
  open_tab: [
    'Subito, ci siamo!',
    'Ecco, ti porto lì al volo!',
    'Ok, aperto!',
    'Perfetto, eccoci qui!',
    'Andiamo subito!',
    'Pronto, sei dentro!',
  ],
  exit_tab: [
    'Fatto, tornati indietro!',
    'Ok, eccoci fuori!',
    'Perfetto, chiuso subito!',
    'Subito, torniamo alla base!',
  ],
  pause: [
    'Certo, fai con tutta calma! Io resto qui.',
    'Tranquillo, ti aspetto qui appena sei pronto.',
    'Ok, mi fermo. Chiamami quando vuoi riprendere!',
  ],
  greeting: [
    'Sì, ti sento forte e chiaro! Dimmi pure.',
    'Eccomi, ti sento benissimo! Cosa facciamo?',
    'Presente! Dimmi tutto.',
    'Certo che ti sento! Dimmi cosa ti serve.',
  ],
};

const lastPickedIdx = {};
function pickSpontaneousReply(category) {
  const pool = SPONTANEOUS_POOLS[category] || SPONTANEOUS_POOLS.open_tab;
  if (!pool.length) return 'Subito!';
  let idx = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && idx === lastPickedIdx[category]) {
    idx = (idx + 1) % pool.length;
  }
  lastPickedIdx[category] = idx;
  return pool[idx];
}

const ttsCache = new Map();
const MAX_CACHE = 80;
const IDB_NAME = 'ps_hd_tts_cache_v1';
const IDB_STORE = 'clips';
let _idbPromise = null;

function openTtsDb() {
  if (_idbPromise) return _idbPromise;
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  _idbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return _idbPromise;
}

async function idbGetClip(key) {
  try {
    const db = await openTtsDb();
    if (!db) return null;
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function idbPutClip(key, data) {
  try {
    const db = await openTtsDb();
    if (!db) return;
    await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put({
        key,
        audioBase64: data.audioBase64,
        mimeType: data.mimeType || 'audio/wav',
        provider: data.provider || 'Voce HD (Cache)',
        ts: Date.now(),
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {}
}

async function idbFindAnyPersonaClip(persona) {
  const prefix = `${persona}::`;
  for (const [k, v] of ttsCache.entries()) {
    if (k.startsWith(prefix) && v?.audioBase64) return v;
  }
  try {
    const db = await openTtsDb();
    if (!db) return null;
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? req.result : [];
        const hit = rows.find((r) => String(r.key || '').startsWith(prefix) && r.audioBase64);
        resolve(hit || null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}
let _warmedUp = false;
let _sharedAudioEl = null;
let _sharedAudioCtx = null;
let _audioUnlocked = false;
const SILENT_WAV_DATA_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function getSharedAudioEl() {
  if (!_sharedAudioEl) {
    _sharedAudioEl = new Audio();
    _sharedAudioEl.preload = 'auto';
  }
  return _sharedAudioEl;
}

function getSharedAudioCtx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!_sharedAudioCtx || _sharedAudioCtx.state === 'closed') {
    _sharedAudioCtx = new AC();
  }
  return _sharedAudioCtx;
}

function unlockAudio() {
  try {
    const ctx = getSharedAudioCtx();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  } catch {}
  if (_audioUnlocked) return;
  _audioUnlocked = true;
  try {
    const el = getSharedAudioEl();
    el.src = SILENT_WAV_DATA_URI;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(() => { el.pause(); el.currentTime = 0; }).catch(() => { _audioUnlocked = false; });
    }
  } catch {
    _audioUnlocked = false;
  }
}

function warmupTts() {
  if (_warmedUp) return;
  _warmedUp = true;
  fetch(TTS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ warmup: true }),
  }).catch(() => {});
}

function base64ToBlobUrl(b64, mime = 'audio/wav') {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes.buffer], { type: mime }));
}

async function fetchHdTts(text, persona = 'marco', signal = null, voiceOverride = '') {
  const clean = String(text || '')
    .replace(/\[\[[^\]]+\]\]/g, '')
    .replace(/[*_`#>~]/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 680);
  if (!clean) return null;

  const pKey = String(persona || 'marco').toLowerCase();
  const vKey = String(voiceOverride || '').trim();
  const cacheKey = `${pKey}:${vKey}::${clean}`;
  if (ttsCache.has(cacheKey)) return ttsCache.get(cacheKey);

  // HC-83: Cache permanente IndexedDB (0 ms, 0 chiamate API, sopravvive al reload!)
  const persisted = await idbGetClip(cacheKey);
  if (persisted?.audioBase64) {
    ttsCache.set(cacheKey, persisted);
    return persisted;
  }

  const attemptFetch = async () => {
    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(), 9000);
    const onExternalAbort = () => ctrl.abort();
    if (signal) signal.addEventListener('abort', onExternalAbort, { once: true });
    try {
      const resp = await fetch(TTS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean, persona: pKey, voiceOverride: vKey || undefined }),
        signal: ctrl.signal,
      });
      if (!resp.ok) throw new Error(`TTS HTTP ${resp.status}`);
      const data = await resp.json();
      if (!data?.ok || !data?.audioBase64) throw new Error(data?.error || 'Audio HD non disponibile');
      return data;
    } finally {
      clearTimeout(timeout);
      if (signal) signal.removeEventListener('abort', onExternalAbort);
    }
  };

  try {
    const data = await attemptFetch();
    if (ttsCache.size >= MAX_CACHE) {
      const firstKey = ttsCache.keys().next().value;
      if (firstKey) ttsCache.delete(firstKey);
    }
    ttsCache.set(cacheKey, data);
    // Salva in IndexedDB solo se è vera voce HD (così non sovrascrive con la voce rapida di emergenza)
    if (!/Rapida/i.test(String(data.provider || ''))) {
      idbPutClip(cacheKey, data);
    }
    return data;
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    // Se il piano gratuito è momentaneamente saturo (429), NON cadere mai sulla voce robotica di Android se abbiamo una frase HD breve in cache dello stesso Coach!
    if (clean.length <= 60) {
      const cachedSame = await idbFindAnyPersonaClip(pKey);
      if (cachedSame?.audioBase64) return cachedSame;
    }
    throw err;
  }
}

class LivingCoachInstance {
  constructor(containerEl, opts = {}) {
    this.containerEl = containerEl;
    this.assetBase = opts.assetBase || './assets/';
    this.persona = opts.persona || 'marco';
    this.currentAudio = null;
    this.currentAbort = null;
    this.speaking = false;
    this.audioCtx = null;
    this.rafId = null;
    this.imgEl = null;
    this.vidIdle = null;
    this.vidTalk = null;
    this.ringEl = null;
    this.waveBars = [];
    this.mounted = false;
  }

  init() {
    if (!this.containerEl) return true;
    warmupTts();
    if (this.mounted && this.containerEl.querySelector('.ps-live-portrait-wrap')) {
      this.setPersona(this.persona);
      return true;
    }
    this.mounted = true;
    this.containerEl.classList.add('ps-3d-mounted', 'ps-3d-ready');
    this.containerEl.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.className = 'ps-live-portrait-wrap state-idle';
    wrap.style.cssText = 'position:relative;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%, rgba(14,165,233,0.22), rgba(7,11,20,0.96) 72%);border-radius:16px;overflow:hidden;';

    if (!document.getElementById('psVoiceOrbStyles')) {
      const st = document.createElement('style');
      st.id = 'psVoiceOrbStyles';
      st.textContent = `
        @keyframes psOrbPulse { 0%,100% { transform: scale(1); box-shadow: 0 0 24px rgba(56,189,248,0.55), 0 0 54px rgba(74,222,128,0.25); } 50% { transform: scale(1.09); box-shadow: 0 0 38px rgba(74,222,128,0.85), 0 0 72px rgba(56,189,248,0.45); } }
        @keyframes psOrbSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .ps-voice-orb-core { width: 82px; height: 82px; border-radius: 50%; background: radial-gradient(circle at 32% 30%, #e0f2fe 0%, #38bdf8 36%, #10b981 74%, #0f172a 100%); box-shadow: 0 0 26px rgba(56,189,248,0.55), inset 0 0 18px rgba(255,255,255,0.45); position: relative; transition: transform 0.16s ease, box-shadow 0.2s ease; }
        .ps-live-portrait-wrap.state-idle .ps-voice-orb-core { animation: psOrbPulse 3.2s ease-in-out infinite; }
        .ps-live-portrait-wrap.state-thinking .ps-voice-orb-core { background: radial-gradient(circle at 32% 30%, #f5d0fe 0%, #a855f7 40%, #38bdf8 80%, #0f172a 100%); animation: psOrbSpin 1.2s linear infinite; }
        .ps-live-portrait-wrap.state-talking .ps-voice-orb-core { background: radial-gradient(circle at 32% 30%, #dcfce7 0%, #4ade80 38%, #06b6d4 78%, #0f172a 100%); animation: psOrbPulse 0.65s ease-in-out infinite; }
        .ps-voice-orb-halo { position: absolute; width: 118px; height: 118px; border-radius: 50%; border: 1.5px solid rgba(56,189,248,0.38); pointer-events: none; }
        .ps-live-portrait-wrap.state-talking .ps-voice-orb-halo { border-color: rgba(74,222,128,0.75); transform: scale(1.12); transition: transform 0.2s ease; }
        .ps-voice-orb-tag { margin-top: 10px; font-size: 11px; font-weight: 800; letter-spacing: 0.4px; color: #bae6fd; background: rgba(15,23,42,0.75); border: 1px solid rgba(56,189,248,0.35); padding: 3px 10px; border-radius: 999px; }
      `;
      document.head.appendChild(st);
    }

    const halo = document.createElement('div');
    halo.className = 'ps-voice-orb-halo';

    const core = document.createElement('div');
    core.className = 'ps-voice-orb-core';

    const orbTag = document.createElement('div');
    orbTag.className = 'ps-voice-orb-tag';
    orbTag.textContent = '🎙️ Assistente Vocale HD';

    const ring = document.createElement('div');
    ring.className = 'ps-live-voice-ring';
    ring.style.zIndex = '3';

    const wave = document.createElement('div');
    wave.className = 'ps-live-eq';
    wave.style.zIndex = '4';
    wave.innerHTML = '<span></span><span></span><span></span><span></span><span></span>';

    wrap.appendChild(halo);
    wrap.appendChild(core);
    wrap.appendChild(orbTag);
    wrap.appendChild(ring);
    wrap.appendChild(wave);
    this.containerEl.appendChild(wrap);

    this.wrapEl = wrap;
    this.imgEl = null;
    this.vidEl = null;
    this.orbTagEl = orbTag;
    this.videoCfg = null;
    this.vidLoopId = null;
    this.currentState = 'idle';
    this.ringEl = ring;
    this.waveBars = Array.from(wave.querySelectorAll('span'));

    this.setPersona(this.persona);
    return true;
  }

  _startVideoRangeLoop() {
    if (this.vidLoopId) cancelAnimationFrame(this.vidLoopId);
    const tick = () => {
      if (!this.vidEl || !this.videoCfg || this.vidEl.classList.contains('hidden')) {
        this.vidLoopId = null;
        return;
      }
      if (this.currentState !== 'talking') {
        if (!this.vidEl.paused) this.vidEl.pause();
        this.vidLoopId = null;
        return;
      }
      const s = this.videoCfg.talkStart;
      const e = this.videoCfg.talkEnd;
      const ct = this.vidEl.currentTime || 0;
      if (this.videoCfg.talkSkipFrom && this.videoCfg.talkSkipTo && ct >= this.videoCfg.talkSkipFrom && ct < this.videoCfg.talkSkipTo - 0.1) {
        try { this.vidEl.currentTime = this.videoCfg.talkSkipTo; } catch {}
      } else if (ct < s - 0.08 || ct >= e) {
        try { this.vidEl.currentTime = s; } catch {}
      }
      if (this.vidEl.paused) {
        this.vidEl.play().catch(() => {});
      }
      this.vidLoopId = requestAnimationFrame(tick);
    };
    this.vidLoopId = requestAnimationFrame(tick);
  }

  setPersona(personaId) {
    const found = COACH_ROSTER.find((c) => c.id === String(personaId || '').toLowerCase()) || COACH_ROSTER[0];
    this.persona = found.id;
    this.videoCfg = null;
    if (this.orbTagEl) {
      this.orbTagEl.textContent = `🎙️ ${found.name} • Voce HD`;
    }
    return found;
  }

  setState(state) {
    this.currentState = state || 'idle';
    if (!this.wrapEl) return;
    this.wrapEl.classList.remove('state-idle', 'state-thinking', 'state-talking', 'state-listening', 'state-smile');
    this.wrapEl.classList.add(`state-${this.currentState}`);
    if (this.vidEl && this.videoCfg && !this.vidEl.classList.contains('hidden')) {
      if (this.currentState === 'talking') {
        const ct = this.vidEl.currentTime || 0;
        if (ct < this.videoCfg.talkStart || ct >= this.videoCfg.talkEnd) {
          try { this.vidEl.currentTime = this.videoCfg.talkStart; } catch {}
        }
        this.vidEl.play().catch(() => {});
        this._startVideoRangeLoop();
      } else {
        if (this.vidLoopId) { cancelAnimationFrame(this.vidLoopId); this.vidLoopId = null; }
        this.vidEl.pause();
        try { this.vidEl.currentTime = this.videoCfg.idleFrame ?? 1.2; } catch {}
      }
    }
  }

  _stopMeter() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.wrapEl) this.wrapEl.style.setProperty('--voice-lvl', '0');
    this.waveBars.forEach((b) => { b.style.height = '4px'; });
  }

  _startMeter(audioEl) {
    this._stopMeter();
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!this.audioCtx) this.audioCtx = new AC();
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume().catch(() => {});
      const src = this.audioCtx.createMediaElementSource(audioEl);
      const analyser = this.audioCtx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      analyser.connect(this.audioCtx.destination);
      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        if (!this.speaking) { this._stopMeter(); return; }
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 1; i < 14; i++) sum += data[i] || 0;
        const lvl = Math.min(1, sum / (13 * 135));
        if (this.wrapEl) this.wrapEl.style.setProperty('--voice-lvl', lvl.toFixed(3));
        this.waveBars.forEach((b, idx) => {
          const v = (data[idx * 2 + 2] || 0) / 255;
          b.style.height = `${Math.max(4, Math.round(4 + v * 18))}px`;
        });
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    } catch {
      // Safe fallback if browser restricts MediaElementSource
    }
  }

  stop() {
    this.speaking = false;
    this._stopMeter();
    if (this.currentAbort) {
      try { this.currentAbort.abort(); } catch {}
      this.currentAbort = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {}
      this.currentAudio = null;
    }
    this.setState('idle');
  }

  async speak(text, { persona, voiceOverride, onStart, onDone, onStatus } = {}) {
    this.stop();
    const usePersona = persona || this.persona || 'marco';
    const ctrl = new AbortController();
    this.currentAbort = ctrl;
    this.speaking = true;

    try {
      this.setState('thinking');
      if (typeof onStatus === 'function') onStatus('✨ Preparo la voce calda...');
      const tts = await fetchHdTts(text, usePersona, ctrl.signal, voiceOverride || '');
      if (!this.speaking || ctrl.signal.aborted || !tts) return false;

      const blobUrl = base64ToBlobUrl(tts.audioBase64, tts.mimeType || 'audio/wav');
      const audio = getSharedAudioEl();
      audio.pause();
      audio.src = blobUrl;
      audio.currentTime = 0;
      this.currentAudio = audio;

      let started = false;
      const fireStart = () => {
        if (started) return;
        started = true;
        this.setState('talking');
        if (typeof onStart === 'function') onStart(tts.provider || 'Voce HD');
      };

      audio.onplay = fireStart;
      audio.onended = () => {
        URL.revokeObjectURL(blobUrl);
        if (this.currentAudio === audio) this.currentAudio = null;
        this.speaking = false;
        this._stopMeter();
        this.setState('smile');
        if (typeof onDone === 'function') onDone();
      };
      audio.onerror = () => {
        URL.revokeObjectURL(blobUrl);
        if (this.currentAudio === audio) this.currentAudio = null;
        this.speaking = false;
        this._stopMeter();
        if (typeof onDone === 'function') onDone();
      };

      await audio.play();
      fireStart();
      return true;
    } catch (err) {
      if (err?.name === 'AbortError') return true;
      console.warn('[PronoSmartCoach3D] HD TTS error:', err);
      this.speaking = false;
      this._stopMeter();
      return false;
    }
  }
}

const instances = new Map();

async function transcribeSilentAudio(blob) {
  if (!blob || blob.size < 300) return '';
  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let bin = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    bin += String.fromCharCode(...bytes.subarray(i, i + step));
  }
  const audioBase64 = btoa(bin);
  const ctrl = new AbortController();
  const to = setTimeout(() => ctrl.abort(), 7000);
  try {
    const resp = await fetch(TTS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: ctrl.signal,
      body: JSON.stringify({
        mode: 'stt',
        audioBase64,
        mimeType: blob.type || 'audio/webm',
      }),
    });
    if (!resp.ok) throw new Error(`STT HTTP ${resp.status}`);
    const data = await resp.json();
    return String(data?.text || '').trim();
  } finally {
    clearTimeout(to);
  }
}

class SilentMicVAD {
  constructor({ isPaused, onVoiceStart, onSilenceProcessing, onTranscript, onError, onStateChange } = {}) {
    this.isPaused = typeof isPaused === 'function' ? isPaused : () => false;
    this.onVoiceStart = onVoiceStart;
    this.onSilenceProcessing = onSilenceProcessing;
    this.onTranscript = onTranscript;
    this.onError = onError;
    this.onStateChange = onStateChange;
    this.active = false;
    this.stream = null;
    this.audioCtx = null;
    this.analyser = null;
    this.rafId = null;
    this.recorder = null;
    this.chunks = [];
    this.recording = false;
    this.speechStartTs = 0;
    this.lastVoiceTs = 0;
    this.aboveFrames = 0;
    this.noiseFloor = 0.015;
    this.calibratingUntil = 0;
    this.transcribing = false;
  }

  static isSupported() {
    return Boolean(navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined');
  }

  async start() {
    if (this.active) return true;
    try {
      // CRITICO ANDROID: crea e sblocca AudioContext SINCRONAMENTE prima di await getUserMedia!
      const ctx = getSharedAudioCtx();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      this.audioCtx = ctx || getSharedAudioCtx();
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume().catch(() => {});
      }
      this.sourceNode = this.audioCtx.createMediaStreamSource(this.stream);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 512;
      this.sourceNode.connect(this.analyser);

      this.active = true;
      this.noiseFloor = 0.01;
      this.calibratingUntil = performance.now() + 350;
      this.aboveFrames = 0;
      if (typeof this.onStateChange === 'function') this.onStateChange('listening');
      this._loop();
      return true;
    } catch (err) {
      if (typeof this.onError === 'function') this.onError(err);
      return false;
    }
  }

  stop() {
    this.active = false;
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    if (this.recorder && this.recorder.state !== 'inactive') {
      try { this.recorder.onstop = null; this.recorder.stop(); } catch {}
    }
    this.recorder = null;
    this.recording = false;
    this.chunks = [];
    if (this.sourceNode) {
      try { this.sourceNode.disconnect(); } catch {}
      this.sourceNode = null;
    }
    if (this.stream) {
      try { this.stream.getTracks().forEach((t) => t.stop()); } catch {}
      this.stream = null;
    }
    this.analyser = null;
    if (typeof this.onStateChange === 'function') this.onStateChange('stopped');
  }

  _pickMimeType() {
    const prefs = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    for (const m of prefs) {
      try { if (MediaRecorder.isTypeSupported(m)) return m; } catch {}
    }
    return '';
  }

  _beginRecording() {
    if (this.recording || !this.stream || !this.active) return;
    this.chunks = [];
    this.recording = true;
    this.speechStartTs = performance.now();
    this.lastVoiceTs = this.speechStartTs;
    try {
      const mime = this._pickMimeType();
      this.recorder = mime ? new MediaRecorder(this.stream, { mimeType: mime }) : new MediaRecorder(this.stream);
      this.recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) this.chunks.push(ev.data);
      };
      this.recorder.onstop = async () => {
        const parts = this.chunks.slice();
        const mimeUsed = this.recorder?.mimeType || 'audio/webm';
        this.chunks = [];
        this.recording = false;
        if (!this.active || !parts.length) return;
        const blob = new Blob(parts, { type: mimeUsed });
        if (blob.size < 300) {
          if (this.active && typeof this.onStateChange === 'function') this.onStateChange('listening');
          return;
        }
        this.transcribing = true;
        if (typeof this.onSilenceProcessing === 'function') this.onSilenceProcessing();
        try {
          const text = await transcribeSilentAudio(blob);
          this.transcribing = false;
          if (this.active && text && text.length >= 2 && typeof this.onTranscript === 'function') {
            this.onTranscript(text);
          } else if (this.active && typeof this.onStateChange === 'function') {
            this.onStateChange('no_speech');
          }
        } catch (err) {
          this.transcribing = false;
          console.warn('[SilentMicVAD] STT err:', err);
          if (this.active && typeof this.onStateChange === 'function') this.onStateChange('stt_error');
        }
      };
      this.recorder.start(220);
      if (typeof this.onVoiceStart === 'function') this.onVoiceStart();
    } catch (err) {
      this.recording = false;
      console.warn('[SilentMicVAD] MediaRecorder start err:', err);
    }
  }

  _finishRecording() {
    if (!this.recording || !this.recorder) return;
    try {
      if (this.recorder.state !== 'inactive') this.recorder.stop();
    } catch {}
  }

  _loop() {
    if (!this.active || !this.analyser) return;
    const data = new Float32Array(this.analyser.fftSize);
    const step = () => {
      if (!this.active || !this.analyser) return;
      this.rafId = requestAnimationFrame(step);

      if (this.isPaused() || this.transcribing) {
        this.aboveFrames = 0;
        if (this.recording) {
          try { this.recorder.onstop = null; this.recorder.stop(); } catch {}
          this.recording = false;
          this.chunks = [];
        }
        return;
      }

      this.analyser.getFloatTimeDomainData(data);
      let sq = 0;
      for (let i = 0; i < data.length; i++) sq += data[i] * data[i];
      const rms = Math.sqrt(sq / data.length);
      const now = performance.now();

      if (now < this.calibratingUntil) {
        this.noiseFloor = Math.max(0.005, Math.min(0.04, this.noiseFloor * 0.85 + rms * 0.15));
        return;
      }

      const threshold = Math.max(0.011, this.noiseFloor * 1.85);
      if (rms > threshold) {
        this.aboveFrames += 1;
        this.lastVoiceTs = now;
        if (!this.recording && this.aboveFrames >= 3) {
          this._beginRecording();
        }
      } else {
        this.aboveFrames = Math.max(0, this.aboveFrames - 1);
        if (!this.recording) {
          // Adatta lentamente il rumore di fondo della stanza
          this.noiseFloor = Math.max(0.005, Math.min(0.038, this.noiseFloor * 0.992 + rms * 0.008));
        } else {
          const silenceMs = now - this.lastVoiceTs;
          const totalMs = now - this.speechStartTs;
          if (silenceMs >= 1050 || totalMs >= 12000) {
            this._finishRecording();
          }
        }
      }
    };
    this.rafId = requestAnimationFrame(step);
  }
}

class RealtimeVoiceCall {
  constructor() {
    this.pc = null;
    this.dc = null;
    this.stream = null;
    this.audioEl = null;
    this.active = false;
    this.idleTimer = null;
    this.opts = {};
  }

  _resetIdleTimer() {
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => {
      if (this.active) {
        this.opts.onStatus?.('📞 Chiamata chiusa per inattività (risparmio credito)');
        this.stop();
      }
    }, 180000);
  }

  async start(opts = {}) {
    this.stop();
    this.opts = opts || {};
    this.active = true;
    const {
      scope = 'studio',
      persona = 'elena',
      contextHint = '',
      onState = () => {},
      onStatus = () => {},
      onToolCall = async () => ({ ok: true }),
      onTranscript = () => {},
      onEnd = () => {},
    } = this.opts;

    try {
      onState('thinking');
      onStatus('📞 Connessione telefonata Live...');
      const tokRes = await fetch(TTS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'realtime_token', persona, scope, contextHint }),
      });
      const tokData = await tokRes.json().catch(() => ({}));
      if (!tokRes.ok || !tokData?.ok || !tokData?.token) {
        throw new Error(tokData?.error || 'Token Realtime non disponibile');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (!this.active) {
        stream.getTracks().forEach((t) => t.stop());
        return false;
      }
      this.stream = stream;

      const pc = new RTCPeerConnection();
      this.pc = pc;

      const audioEl = document.createElement('audio');
      audioEl.autoplay = true;
      audioEl.playsInline = true;
      audioEl.setAttribute('playsinline', '');
      audioEl.style.display = 'none';
      document.body.appendChild(audioEl);
      this.audioEl = audioEl;

      pc.ontrack = (ev) => {
        if (ev.streams && ev.streams[0]) {
          audioEl.srcObject = ev.streams[0];
          audioEl.play().catch(() => {});
        }
      };

      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      const dc = pc.createDataChannel('oai-events');
      this.dc = dc;

      dc.onopen = () => {
        if (!this.active) return;
        this._resetIdleTimer();
        onState('idle');
        onStatus('📞 In linea Live — parla liberamente!');
      };

      dc.onmessage = async (ev) => {
        if (!this.active) return;
        let msg = null;
        try { msg = JSON.parse(ev.data); } catch { return; }
        const t = String(msg?.type || '');
        if (t === 'input_audio_buffer.speech_started') {
          this._resetIdleTimer();
          onState('idle');
          onStatus('🎙️ Ti ascolto...');
        } else if (t === 'response.created') {
          this._resetIdleTimer();
          onState('thinking');
        } else if (t === 'output_audio_buffer.started' || t === 'response.output_audio.delta' || t === 'response.audio.delta') {
          this._resetIdleTimer();
          onState('talking');
          onStatus('🗣️ In linea Live (parla pure per interrompere)');
        } else if (t === 'output_audio_buffer.stopped' || t === 'response.done') {
          this._resetIdleTimer();
          onState('idle');
          onStatus('📞 In linea Live — parla liberamente!');
        } else if (t === 'response.output_audio_transcript.done' || t === 'response.audio_transcript.done') {
          const txt = String(msg?.transcript || '').trim();
          if (txt) {
            try { onTranscript('assistant', txt); } catch {}
          }
        } else if (t === 'conversation.item.input_audio_transcription.completed') {
          const txt = String(msg?.transcript || '').trim();
          const isWhisperGhost = /^(sottotitoli creati|amara\.org|al prossimo episodio|grazie a tutti|ci vediamo alla prossima|grazie per la visione|\.+)$/i.test(txt);
          if (txt && txt.length >= 2 && !isWhisperGhost) {
            try { onTranscript('user', txt); } catch {}
          }
        } else if (t === 'response.function_call_arguments.done') {
          this._resetIdleTimer();
          const fnName = String(msg.name || '');
          const callId = String(msg.call_id || '');
          let args = {};
          try { args = JSON.parse(msg.arguments || '{}'); } catch {}
          let out = { ok: true };
          try {
            out = (await onToolCall(fnName, args)) || { ok: true };
          } catch (e) {
            out = { ok: false, error: String(e?.message || e) };
          }
          if (this.dc && this.dc.readyState === 'open' && callId) {
            this.dc.send(JSON.stringify({
              type: 'conversation.item.create',
              item: { type: 'function_call_output', call_id: callId, output: JSON.stringify(out) },
            }));
            this.dc.send(JSON.stringify({ type: 'response.create' }));
          }
        }
      };

      dc.onclose = () => {
        if (this.active) this.stop();
      };

      pc.onconnectionstatechange = () => {
        if (['failed', 'disconnected', 'closed'].includes(pc.connectionState) && this.active) {
          this.stop();
        }
      };

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const sdpRes = await fetch(tokData.webrtcUrl || `https://api.openai.com/v1/realtime/calls?model=${encodeURIComponent(tokData.model || 'gpt-realtime-mini')}`, {
        method: 'POST',
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${tokData.token}`,
          'Content-Type': 'application/sdp',
        },
      });
      if (!sdpRes.ok) {
        throw new Error(`WebRTC HTTP ${sdpRes.status}`);
      }
      const answerSdp = await sdpRes.text();
      if (!this.active) return false;
      await pc.setRemoteDescription({ type: 'answer', sdp: answerSdp });
      this._resetIdleTimer();
      return true;
    } catch (err) {
      this.stop();
      onState('idle');
      onEnd(err);
      return false;
    }
  }

  stop() {
    const wasActive = this.active;
    this.active = false;
    if (this.idleTimer) { clearTimeout(this.idleTimer); this.idleTimer = null; }
    try { this.dc?.close(); } catch {}
    this.dc = null;
    try { this.pc?.close(); } catch {}
    this.pc = null;
    try { this.stream?.getTracks?.().forEach((t) => t.stop()); } catch {}
    this.stream = null;
    if (this.audioEl) {
      try { this.audioEl.pause(); this.audioEl.srcObject = null; this.audioEl.remove(); } catch {}
      this.audioEl = null;
    }
    if (wasActive && typeof this.opts?.onEnd === 'function') {
      try { this.opts.onEnd(null); } catch {}
    }
  }
  setMuted(muted) {
    this.muted = Boolean(muted);
    try {
      this.stream?.getAudioTracks?.().forEach((tr) => { tr.enabled = !this.muted; });
    } catch {}
    return this.muted;
  }
  isMuted() {
    return Boolean(this.muted);
  }
  injectText(text, triggerReply = true) {
    const clean = String(text || '').trim().slice(0, 6000);
    if (!clean || !this.active || !this.dc || this.dc.readyState !== 'open') return false;
    try {
      this.dc.send(JSON.stringify({
        type: 'conversation.item.create',
        item: {
          type: 'message',
          role: 'user',
          content: [{ type: 'input_text', text: clean }],
        },
      }));
      if (triggerReply) {
        this.dc.send(JSON.stringify({ type: 'response.create' }));
      }
      return true;
    } catch {
      return false;
    }
  }
}

const activeLiveCall = new RealtimeVoiceCall();

const PronoSmartCoach3D = {
  ROSTER: COACH_ROSTER,
  pickReply: pickSpontaneousReply,
  warmup: warmupTts,
  unlockAudio,
  SilentMicVAD,
  startLiveCall(opts) {
    return activeLiveCall.start(opts);
  },
  setLiveMuted(muted) {
    return activeLiveCall.setMuted(muted);
  },
  isLiveMuted() {
    return activeLiveCall.isMuted();
  },
  stopLiveCall() {
    activeLiveCall.stop();
  },
  isLiveCallActive() {
    return Boolean(activeLiveCall.active);
  },
  injectLiveText(text, triggerReply = true) {
    return activeLiveCall.injectText(text, triggerReply);
  },
  mount(key, containerEl, opts = {}) {
    if (!containerEl) return null;
    let inst = instances.get(key);
    if (!inst || inst.containerEl !== containerEl) {
      inst = new LivingCoachInstance(containerEl, opts);
      instances.set(key, inst);
    } else if (opts.persona) {
      inst.setPersona(opts.persona);
    }
    inst.init();
    return inst;
  },
  get(key) {
    return instances.get(key) || null;
  },
  unlockAudio,
  async speakDirect(text, { persona = 'marco', voiceOverride = '', onStart, onDone, onStatus } = {}) {
    const temp = new LivingCoachInstance(null, { persona });
    return temp.speak(text, { persona, voiceOverride, onStart, onDone, onStatus });
  },
  fetchHdTts,
};

window.PronoSmartCoach3D = PronoSmartCoach3D;
export { PronoSmartCoach3D, COACH_ROSTER, pickSpontaneousReply, fetchHdTts, SilentMicVAD };
