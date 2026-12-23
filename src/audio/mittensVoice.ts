import { MITTENS_LINES } from '../chess/dialogue';

/**
 * Natural neural TTS voice player for Mittens (Round Two Boss).
 * Plays pre-generated natural neural speech clips (.mp3) via Web Audio
 * (with HTMLAudioElement fallback and clean cancellation so lines never
 * overlap), eliminating robotic Web Speech pitch-shifting and synth drones.
 */

const MITTENS_CLIP_ENTRIES: ReadonlyArray<readonly [string, string]> = [
  [MITTENS_LINES.intro, 'assets/audio/mittens/intro.mp3'],
  [MITTENS_LINES.opening[1], 'assets/audio/mittens/fear_mind_killer.mp3'],
  [MITTENS_LINES.opening[2], 'assets/audio/mittens/light_twice_bright.mp3'],
  [MITTENS_LINES.castle[0], 'assets/audio/mittens/castle_walls.mp3'],
  [MITTENS_LINES.castle[1], 'assets/audio/mittens/castle_tuck.mp3'],
  [MITTENS_LINES.blunder[0], 'assets/audio/mittens/blunder_fatal.mp3'],
  [MITTENS_LINES.sacrifice[0], 'assets/audio/mittens/sacrifice_quaint.mp3'],
  [MITTENS_LINES.sacrifice[1], 'assets/audio/mittens/sacrifice_abyss.mp3'],
  [MITTENS_LINES.hostRook[0], 'assets/audio/mittens/rook_slides.mp3'],
  [MITTENS_LINES.hostRook[1], 'assets/audio/mittens/rook_fortress.mp3'],
  [MITTENS_LINES.hostPawn[0], 'assets/audio/mittens/pawn_forward.mp3'],
  [MITTENS_LINES.hostPawn[1], 'assets/audio/mittens/pawn_predator.mp3'],
  [MITTENS_LINES.hostCapture[0], 'assets/audio/mittens/capture_crunch.mp3'],
  [MITTENS_LINES.hostCapture[2], 'assets/audio/mittens/capture_stray.mp3'],
  [MITTENS_LINES.playerCapture[0], 'assets/audio/mittens/player_capture_claws.mp3'],
  [MITTENS_LINES.playerCapture[1], 'assets/audio/mittens/player_capture_comfort.mp3'],
  [MITTENS_LINES.playerCapture[2], 'assets/audio/mittens/player_capture_bite.mp3'],
  [MITTENS_LINES.ambientEerie[0], 'assets/audio/mittens/ambient_timelines.mp3'],
  [MITTENS_LINES.ambientEerie[1], 'assets/audio/mittens/ambient_jungle.mp3'],
  [MITTENS_LINES.ambientEerie[2], 'assets/audio/mittens/ambient_grandmasters.mp3'],
  [MITTENS_LINES.ambientEerie[5], 'assets/audio/mittens/ambient_appetizer.mp3'],
  [MITTENS_LINES.checkPlayer[0], 'assets/audio/mittens/check_mouse.mp3'],
  [MITTENS_LINES.checkPlayer[1], 'assets/audio/mittens/check_throat.mp3'],
  [MITTENS_LINES.checkmateLoss[0], 'assets/audio/mittens/checkmate_loss.mp3'],
  [MITTENS_LINES.checkmateWin[0], 'assets/audio/mittens/checkmate_win.mp3'],
  [MITTENS_LINES.draw[0], 'assets/audio/mittens/draw_prophecy.mp3'],
];

function normalizeKey(text: string): string {
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

const CLIP_BY_TEXT = new Map<string, string>(
  MITTENS_CLIP_ENTRIES.map(([line, url]) => [normalizeKey(line), url])
);

export class MittensVoice {
  private muted = false;
  private playToken = 0;
  private activeStopFn: (() => void) | null = null;
  private arrayBufferCache = new Map<string, ArrayBuffer>();
  private decodedCache = new Map<string, AudioBuffer>();
  private inflightFetches = new Map<string, Promise<ArrayBuffer | null>>();
  private fallbackVoice: SpeechSynthesisVoice | null = null;
  private voicesInitialized = false;
  public lastClipUrl: string | null = null;

  constructor() {
    this.initFallbackVoices();
  }

  /** Pre-fetch the intro clip so Round Two begins speaking immediately. */
  public preloadIntro(): void {
    void this.fetchAudioBytes('assets/audio/mittens/intro.mp3');
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stop();
    }
  }

  public stop(): void {
    this.playToken++;
    if (this.activeStopFn) {
      const fn = this.activeStopFn;
      this.activeStopFn = null;
      try {
        fn();
      } catch {
        // Ignore cleanup errors
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancellation errors in restricted environments
      }
    }
  }

  public resolveClipUrl(text: string): string | null {
    return CLIP_BY_TEXT.get(normalizeKey(text)) ?? null;
  }

  public speak(
    text: string,
    opts?: {
      maniacal?: boolean;
      distorted?: boolean;
      audioCtx?: AudioContext | null;
      sfxGain?: GainNode | null;
    }
  ): void {
    if (this.muted || !text.trim()) return;

    this.stop();
    const token = this.playToken;
    const clipUrl = this.resolveClipUrl(text);
    const distorted = Boolean(opts?.distorted);

    if (clipUrl) {
      this.lastClipUrl = clipUrl;
      void this.playNeuralClip(clipUrl, token, distorted, opts?.audioCtx ?? null, opts?.sfxGain ?? null);
      return;
    }

    // Fallback for any unmapped dynamic text: natural-pitch Edge Neural / browser voice
    this.lastClipUrl = null;
    this.speakNaturalFallback(text);
  }

  private async fetchAudioBytes(url: string): Promise<ArrayBuffer | null> {
    const cached = this.arrayBufferCache.get(url);
    if (cached) return cached;

    let inflight = this.inflightFetches.get(url);
    if (!inflight) {
      inflight = fetch(url)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (buf) {
            this.arrayBufferCache.set(url, buf);
          }
          this.inflightFetches.delete(url);
          return buf;
        })
        .catch(() => {
          this.inflightFetches.delete(url);
          return null;
        });
      this.inflightFetches.set(url, inflight);
    }
    return inflight;
  }

  private async playNeuralClip(
    url: string,
    token: number,
    distorted: boolean,
    audioCtx: AudioContext | null,
    sfxGain: GainNode | null
  ): Promise<void> {
    // Subtle 5% slower pacing when under 1 minute — stays completely natural without robotic artifacts
    const playbackRate = distorted ? 0.95 : 1.0;

    if (audioCtx && audioCtx.state !== 'closed') {
      try {
        if (audioCtx.state === 'suspended') {
          await audioCtx.resume().catch(() => {});
        }
        if (token !== this.playToken || this.muted) return;

        let decoded = this.decodedCache.get(url);
        if (!decoded) {
          const raw = await this.fetchAudioBytes(url);
          if (!raw || token !== this.playToken || this.muted) return;
          // slice(0) because decodeAudioData detaches the passed ArrayBuffer
          decoded = await audioCtx.decodeAudioData(raw.slice(0));
          this.decodedCache.set(url, decoded);
        }
        if (token !== this.playToken || this.muted) return;

        const src = audioCtx.createBufferSource();
        src.buffer = decoded;
        src.playbackRate.value = playbackRate;

        const gain = audioCtx.createGain();
        gain.gain.value = 1.15;

        src.connect(gain);
        gain.connect(sfxGain ?? audioCtx.destination);

        let stopped = false;
        const stopNow = (): void => {
          if (stopped) return;
          stopped = true;
          try {
            const t = audioCtx.currentTime;
            gain.gain.cancelScheduledValues(t);
            gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
            src.stop(t + 0.06);
          } catch {
            // Already stopped
          }
        };
        this.activeStopFn = stopNow;
        src.onended = () => {
          if (this.activeStopFn === stopNow) {
            this.activeStopFn = null;
          }
        };

        src.start(0);
        return;
      } catch {
        // Fall through to HTMLAudioElement if Web Audio decode/playback fails
      }
    }

    if (token !== this.playToken || this.muted) return;
    this.playViaHtmlAudio(url, token, playbackRate);
  }

  private playViaHtmlAudio(url: string, token: number, playbackRate: number): void {
    try {
      const el = new Audio(url);
      el.volume = 0.95;
      el.playbackRate = playbackRate;

      const stopNow = (): void => {
        try {
          el.pause();
          el.currentTime = 0;
        } catch {
          // Ignore
        }
      };
      this.activeStopFn = stopNow;
      el.onended = () => {
        if (this.activeStopFn === stopNow) {
          this.activeStopFn = null;
        }
      };

      if (token !== this.playToken || this.muted) {
        stopNow();
        return;
      }
      void el.play().catch(() => {
        // Ignore autoplay rejection before user gesture
      });
    } catch {
      // Ignore in restricted environments
    }
  }

  private initFallbackVoices(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) {
      return;
    }
    const pickVoice = (): void => {
      try {
        const voices = window.speechSynthesis.getVoices();
        if (!voices || voices.length === 0) return;
        this.voicesInitialized = true;

        const enVoices = voices.filter((v) => /^en/i.test(v.lang));
        const pool = enVoices.length > 0 ? enVoices : voices;

        // Prefer natural Edge Neural voices first
        const preferredPatterns = [
          /microsoft christopher.*natural/i,
          /microsoft eric.*natural/i,
          /microsoft guy.*natural/i,
          /microsoft ryan.*natural/i,
          /natural/i,
          /neural/i,
          /google uk english male/i,
          /microsoft george/i,
          /daniel/i,
        ];
        for (const pat of preferredPatterns) {
          const match = pool.find((v) => pat.test(v.name));
          if (match) {
            this.fallbackVoice = match;
            return;
          }
        }
        this.fallbackVoice = pool[0] ?? null;
      } catch {
        // Ignore
      }
    };

    pickVoice();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
    } else if ('onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = pickVoice;
    }
  }

  private speakNaturalFallback(text: string): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) {
      return;
    }
    try {
      if (!this.voicesInitialized) {
        this.initFallbackVoices();
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      if (this.fallbackVoice) {
        utter.voice = this.fallbackVoice;
      }
      utter.lang = this.fallbackVoice?.lang || 'en-US';
      utter.pitch = 0.94;
      utter.rate = 0.96;
      utter.volume = 0.95;
      window.speechSynthesis.speak(utter);
    } catch {
      // Gracefully ignore in headless / restricted environments
    }
  }
}
