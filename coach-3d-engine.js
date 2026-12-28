// PronoSmart Studio & Matched Betting PRO — Living Photorealistic Coach Engine (6 Assistenti) + Voce Umana HD (Gemini 2.5 Flash)
// 100% 0 €/mese • 6 Assistenti Fotorealistici (3 Uomini + 3 Donne) • Sincronizzazione Voce+Azione • Video-Loop Ready (.mp4)

const TTS_ENDPOINT = 'https://rtrvbecwxmhztbqqmywc.supabase.co/functions/v1/ps-tts';

const COACH_ROSTER = [
  { id: 'marco',  name: 'Marco',  gender: 'M', voice: 'Orus',   role: 'Analista Senior',     img: 'coach-marco.jpg' },
  { id: 'luca',   name: 'Luca',   gender: 'M', voice: 'Charon', role: 'Stratega Quote',      img: 'coach-luca.jpg' },
  { id: 'matteo', name: 'Matteo', gender: 'M', voice: 'Puck',   role: 'Specialista Live',    img: 'coach-matteo.jpg' },
  { id: 'elena',  name: 'Elena',  gender: 'F', voice: 'Aoede',  role: 'Consulente PRO',      img: 'coach-elena.jpg' },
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
const MAX_CACHE = 50;
let _warmedUp = false;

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

async function fetchHdTts(text, persona = 'marco', signal = null) {
  const clean = String(text || '')
    .replace(/\[\[[^\]]+\]\]/g, '')
    .replace(/[*_`#>~]/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 680);
  if (!clean) return null;

  const pKey = String(persona || 'marco').toLowerCase();
  const cacheKey = `${pKey}::${clean}`;
  if (ttsCache.has(cacheKey)) return ttsCache.get(cacheKey);

  const ctrl = new AbortController();
  const timeout = setTimeout(() => ctrl.abort(), 16000);
  const onExternalAbort = () => ctrl.abort();
  if (signal) signal.addEventListener('abort', onExternalAbort, { once: true });

  try {
    const resp = await fetch(TTS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: clean, persona: pKey }),
      signal: ctrl.signal,
    });
    if (!resp.ok) throw new Error(`TTS HTTP ${resp.status}`);
    const data = await resp.json();
    if (!data?.ok || !data?.audioBase64) throw new Error(data?.error || 'Audio HD non disponibile');
    if (ttsCache.size >= MAX_CACHE) {
      const firstKey = ttsCache.keys().next().value;
      if (firstKey) ttsCache.delete(firstKey);
    }
    ttsCache.set(cacheKey, data);
    return data;
  } finally {
    clearTimeout(timeout);
    if (signal) signal.removeEventListener('abort', onExternalAbort);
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

    const img = document.createElement('img');
    img.className = 'ps-live-portrait-img';
    img.alt = 'Assistente PronoSmart';
    img.decoding = 'async';

    // Video-loop ready: se presenti ./assets/coach-<id>-idle.mp4 o -talk.mp4 si attivano automaticamente!
    const vidIdle = document.createElement('video');
    vidIdle.className = 'ps-live-portrait-vid ps-vid-idle hidden';
    vidIdle.muted = true;
    vidIdle.loop = true;
    vidIdle.playsInline = true;
    vidIdle.autoplay = true;

    const vidTalk = document.createElement('video');
    vidTalk.className = 'ps-live-portrait-vid ps-vid-talk hidden';
    vidTalk.muted = true;
    vidTalk.loop = true;
    vidTalk.playsInline = true;

    const ring = document.createElement('div');
    ring.className = 'ps-live-voice-ring';

    const wave = document.createElement('div');
    wave.className = 'ps-live-eq';
    wave.innerHTML = '<span></span><span></span><span></span><span></span><span></span>';

    wrap.appendChild(img);
    wrap.appendChild(vidIdle);
    wrap.appendChild(vidTalk);
    wrap.appendChild(ring);
    wrap.appendChild(wave);
    this.containerEl.appendChild(wrap);

    this.wrapEl = wrap;
    this.imgEl = img;
    this.vidIdle = vidIdle;
    this.vidTalk = vidTalk;
    this.ringEl = ring;
    this.waveBars = Array.from(wave.querySelectorAll('span'));

    this.setPersona(this.persona);
    return true;
  }

  setPersona(personaId) {
    const found = COACH_ROSTER.find((c) => c.id === String(personaId || '').toLowerCase()) || COACH_ROSTER[0];
    this.persona = found.id;
    if (this.imgEl) {
      this.imgEl.src = `${this.assetBase}${found.img}?v=20261228_6c1`;
      this.imgEl.alt = `Assistente ${found.name}`;
    }
    // Check optional mp4 video loops without console noise
    if (this.vidIdle) {
      this.vidIdle.classList.add('hidden');
      this.vidIdle.removeAttribute('src');
    }
    if (this.vidTalk) {
      this.vidTalk.classList.add('hidden');
      this.vidTalk.removeAttribute('src');
    }
  }

  setState(state) {
    if (!this.wrapEl) return;
    this.wrapEl.classList.remove('state-idle', 'state-thinking', 'state-talking', 'state-listening', 'state-smile');
    this.wrapEl.classList.add(`state-${state || 'idle'}`);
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

  async speak(text, { persona, onStart, onDone, onStatus } = {}) {
    this.stop();
    const usePersona = persona || this.persona || 'marco';
    const ctrl = new AbortController();
    this.currentAbort = ctrl;
    this.speaking = true;

    try {
      this.setState('thinking');
      if (typeof onStatus === 'function') onStatus('✨ Un attimo...');
      const tts = await fetchHdTts(text, usePersona, ctrl.signal);
      if (!this.speaking || ctrl.signal.aborted || !tts) return false;

      const blobUrl = base64ToBlobUrl(tts.audioBase64, tts.mimeType || 'audio/wav');
      const audio = new Audio(blobUrl);
      audio.crossOrigin = 'anonymous';
      this.currentAudio = audio;

      let started = false;
      const fireStart = () => {
        if (started) return;
        started = true;
        this.setState('talking');
        this._startMeter(audio);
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

const PronoSmartCoach3D = {
  ROSTER: COACH_ROSTER,
  pickReply: pickSpontaneousReply,
  warmup: warmupTts,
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
  async speakDirect(text, { persona = 'marco', onStart, onDone, onStatus } = {}) {
    const temp = new LivingCoachInstance(null, { persona });
    return temp.speak(text, { persona, onStart, onDone, onStatus });
  },
  fetchHdTts,
};

window.PronoSmartCoach3D = PronoSmartCoach3D;
export { PronoSmartCoach3D, COACH_ROSTER, pickSpontaneousReply, fetchHdTts };
