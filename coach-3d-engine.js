// PronoSmart Studio & Matched Betting PRO — Shared 3D Humanoid Avatar (TalkingHead CC0) + HD Human Voice Engine (Gemini 2.5 Flash TTS)
// 100% 0 €/month fixed cost • Commercial-safe CC0 3D Avatar (mpfb.glb) + Real-time WebGL Lip-Sync

const TTS_ENDPOINT = 'https://rtrvbecwxmhztbqqmywc.supabase.co/functions/v1/ps-tts';
const CC0_AVATAR_URL = 'https://raw.githubusercontent.com/met4citizen/TalkingHead/main/avatars/mpfb.glb';

const ttsCache = new Map();
const MAX_CACHE = 40;

function base64ToArrayBuffer(b64) {
  const bin = atob(b64);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

function base64ToBlobUrl(b64, mime = 'audio/wav') {
  const buf = base64ToArrayBuffer(b64);
  return URL.createObjectURL(new Blob([buf], { type: mime }));
}

async function fetchHdTts(text, persona = 'elena', signal = null) {
  const clean = String(text || '')
    .replace(/\[\[[^\]]+\]\]/g, '')
    .replace(/[*_`#>~]/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 680);
  if (!clean) return null;

  const pKey = String(persona || 'elena').toLowerCase();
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

class Coach3DInstance {
  constructor(containerEl, opts = {}) {
    this.containerEl = containerEl;
    this.opts = opts;
    this.head = null;
    this.loading = false;
    this.ready = false;
    this.failed = false;
    this.currentAudio = null;
    this.currentAbort = null;
    this.doneTimer = null;
    this.speaking = false;
    this.canvasHost = null;
    this.loaderEl = null;
  }

  async init() {
    if (this.ready || this.loading || !this.containerEl) return this.ready;
    this.loading = true;
    this.failed = false;

    try {
      this.containerEl.classList.add('ps-3d-mounted');
      this.canvasHost = this.containerEl.querySelector('.ps-3d-canvas-host');
      if (!this.canvasHost) {
        this.canvasHost = document.createElement('div');
        this.canvasHost.className = 'ps-3d-canvas-host';
        this.canvasHost.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border-radius:inherit;overflow:hidden;z-index:2;background:radial-gradient(circle at 50% 28%, rgba(34,197,94,0.22), rgba(15,23,42,0.96) 72%);';
        this.containerEl.appendChild(this.canvasHost);
      }

      this.loaderEl = this.containerEl.querySelector('.ps-3d-loader');
      if (!this.loaderEl) {
        this.loaderEl = document.createElement('div');
        this.loaderEl.className = 'ps-3d-loader';
        this.loaderEl.style.cssText = 'position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:rgba(9,14,24,0.82);color:#86efac;font-size:10px;font-weight:800;text-align:center;padding:6px;border-radius:inherit;pointer-events:none;';
        this.loaderEl.innerHTML = '<span>🧬 Avatar 3D</span><span class="ps-3d-pct" style="font-size:11px;color:#fff;">0%</span>';
        this.containerEl.appendChild(this.loaderEl);
      }
      const pctEl = this.loaderEl.querySelector('.ps-3d-pct');

      const { TalkingHead } = await import('talkinghead');
      const head = new TalkingHead(this.canvasHost, {
        lipsyncModules: ['en'],
        cameraView: this.opts.cameraView || 'head',
        cameraDistance: this.opts.cameraDistance ?? 0.35,
        cameraY: this.opts.cameraY ?? 0.03,
        cameraRotateEnable: false,
        cameraPanEnable: false,
        cameraZoomEnable: false,
        lightAmbientColor: 0xffffff,
        lightAmbientIntensity: 2.3,
        lightDirectColor: 0xfff5e8,
        lightDirectIntensity: 26,
        lightDirectPhi: 0.9,
        lightDirectTheta: 1.8,
        modelFPS: 30,
        modelPixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      });

      await head.showAvatar(
        {
          url: CC0_AVATAR_URL,
          body: 'F',
          avatarMood: 'happy',
          baseline: {
            headRotateX: -0.01,
            eyeBlinkLeft: 0.05,
            eyeBlinkRight: 0.05,
          },
          modelDynamicBones: [
            { bone: 'Ponytail1', type: 'mix2', stiffness: 100, damping: 4, limits: [null, null, [null, 0.02], null], pivot: true },
            { bone: 'Ponytail2', type: 'mix2', stiffness: 150, damping: 4, limits: [null, null, [null, 0.01], null] },
            { bone: 'Ponytail3', type: 'mix2', stiffness: 200, damping: 4, limits: [null, null, [null, 0.01], null] },
          ],
        },
        (ev) => {
          if (pctEl && ev && ev.lengthComputable && ev.total > 0) {
            const pct = Math.min(99, Math.round((ev.loaded / ev.total) * 100));
            pctEl.textContent = `${pct}%`;
          }
        },
      );

      this.head = head;
      this.ready = true;
      this.loading = false;
      if (this.loaderEl) this.loaderEl.style.display = 'none';
      this.containerEl.classList.add('ps-3d-ready');
      try { head.lookAtCamera(4000); } catch {}
      return true;
    } catch (err) {
      console.warn('[PronoSmartCoach3D] 3D Avatar init fallback:', err);
      this.loading = false;
      this.failed = true;
      if (this.loaderEl) this.loaderEl.style.display = 'none';
      if (this.canvasHost) this.canvasHost.style.display = 'none';
      return false;
    }
  }

  setState(state) {
    if (!this.ready || !this.head) return;
    try {
      if (state === 'smile' || state === 'happy') {
        this.head.setMood('happy');
        this.head.lookAtCamera(2500);
      } else if (state === 'thinking') {
        this.head.setMood('neutral');
      } else if (state === 'listening') {
        this.head.setMood('happy');
        this.head.lookAtCamera(5000);
      } else if (state === 'talking') {
        this.head.setMood('happy');
        this.head.lookAtCamera(8000);
      } else {
        this.head.setMood('neutral');
      }
    } catch {}
  }

  stop() {
    this.speaking = false;
    if (this.currentAbort) {
      try { this.currentAbort.abort(); } catch {}
      this.currentAbort = null;
    }
    if (this.doneTimer) {
      clearTimeout(this.doneTimer);
      this.doneTimer = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {}
      this.currentAudio = null;
    }
    if (this.head) {
      try { this.head.stopSpeaking(); } catch {}
    }
  }

  async speak(text, { persona = 'elena', onStart, onDone, onStatus } = {}) {
    this.stop();
    const ctrl = new AbortController();
    this.currentAbort = ctrl;
    this.speaking = true;

    try {
      if (typeof onStatus === 'function') onStatus('🎙️ Voce Umana HD in arrivo...');
      const tts = await fetchHdTts(text, persona, ctrl.signal);
      if (!this.speaking || ctrl.signal.aborted || !tts) return false;

      // Se l'Avatar 3D TalkingHead è pronto, usiamo speakAudio con lip-sync reale sui visemi!
      if (this.ready && this.head && this.head.audioCtx) {
        try {
          if (this.head.audioCtx.state === 'suspended') {
            await this.head.audioCtx.resume();
          }
          const arrBuf = base64ToArrayBuffer(tts.audioBase64);
          const audioBuffer = await this.head.audioCtx.decodeAudioData(arrBuf.slice(0));
          if (!this.speaking || ctrl.signal.aborted) return false;

          if (typeof onStart === 'function') onStart(tts.provider || 'Gemini 2.5 Flash HD');
          this.setState('talking');

          const durMs = Math.max(800, Math.round((audioBuffer.duration || 0) * 1000) || tts.durationMs || 2500);
          this.head.speakAudio(
            {
              audio: audioBuffer,
              words: Array.isArray(tts.words) ? tts.words : [],
              wtimes: Array.isArray(tts.wtimes) ? tts.wtimes : [],
              wdurations: Array.isArray(tts.wdurations) ? tts.wdurations : [],
            },
            { lipsyncLang: 'en' },
          );

          this.doneTimer = setTimeout(() => {
            if (!this.speaking) return;
            this.speaking = false;
            this.doneTimer = null;
            this.setState('smile');
            if (typeof onDone === 'function') onDone();
          }, durMs + 220);
          return true;
        } catch (lipErr) {
          console.warn('[PronoSmartCoach3D] Lip-sync audio fallback to HTML5 Audio:', lipErr);
        }
      }

      // Se l'avatar 3D sta ancora finendo di scaricare, riproduciamo comunque subito la Voce Umana HD!
      const blobUrl = base64ToBlobUrl(tts.audioBase64, tts.mimeType || 'audio/wav');
      const audio = new Audio(blobUrl);
      this.currentAudio = audio;
      if (typeof onStart === 'function') onStart(tts.provider || 'Gemini 2.5 Flash HD');

      audio.onended = () => {
        URL.revokeObjectURL(blobUrl);
        if (this.currentAudio === audio) this.currentAudio = null;
        this.speaking = false;
        if (typeof onDone === 'function') onDone();
      };
      audio.onerror = () => {
        URL.revokeObjectURL(blobUrl);
        if (this.currentAudio === audio) this.currentAudio = null;
        this.speaking = false;
        if (typeof onDone === 'function') onDone();
      };
      await audio.play();
      return true;
    } catch (err) {
      if (err?.name === 'AbortError') return true; // interrotto intenzionalmente
      console.warn('[PronoSmartCoach3D] HD TTS error:', err);
      this.speaking = false;
      return false;
    }
  }
}

const instances = new Map();

const PronoSmartCoach3D = {
  mount(key, containerEl, opts = {}) {
    if (!containerEl) return null;
    let inst = instances.get(key);
    if (!inst || inst.containerEl !== containerEl) {
      inst = new Coach3DInstance(containerEl, opts);
      instances.set(key, inst);
    }
    inst.init();
    return inst;
  },
  get(key) {
    return instances.get(key) || null;
  },
  async speakDirect(text, { persona = 'elena', onStart, onDone, onStatus } = {}) {
    const temp = new Coach3DInstance(null);
    return temp.speak(text, { persona, onStart, onDone, onStatus });
  },
  fetchHdTts,
};

window.PronoSmartCoach3D = PronoSmartCoach3D;
export { PronoSmartCoach3D, fetchHdTts };
