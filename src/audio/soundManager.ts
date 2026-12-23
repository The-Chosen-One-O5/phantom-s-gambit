import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';
import type { PieceType } from '../types';
import { MittensVoice } from './mittensVoice';

export type SfxName =
  | 'thud'
  | 'select'
  | 'slash'
  | 'magic'
  | 'crush'
  | 'charge'
  | 'jab'
  | 'candle_roar'
  | 'gasp'
  | 'gunshot'
  | 'shatter'
  | 'heartbeat'
  | 'whisper_chime'
  | 'bulb_pop';

export class SoundManager {
  private audio: AudioManager;
  private mittensVoice = new MittensVoice();
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.78,
      muteStorageKey: 'phantoms_gambit_muted',
      defaultSfxMinGapMs: 40,
    });
    this.mittensVoice.setMuted(this.audio.isMuted());
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    await this.audio.load({
      bgm: 'assets/audio/horror_bgm.mp3',
      thud: 'assets/audio/thud.wav',
      select: 'assets/audio/select.wav',
      slash: 'assets/audio/slash.wav',
      magic: 'assets/audio/magic.wav',
      crush: 'assets/audio/crush.wav',
      charge: 'assets/audio/charge.wav',
      jab: 'assets/audio/jab.wav',
      candle_roar: 'assets/audio/candle_roar.wav',
      gasp: 'assets/audio/gasp.wav',
      gunshot: 'assets/audio/gunshot.wav',
      shatter: 'assets/audio/shatter.wav',
      heartbeat: 'assets/audio/heartbeat.wav',
      whisper_chime: 'assets/audio/whisper_chime.wav',
      bulb_pop: 'assets/audio/bulb_pop.wav',
    });
    this.mittensVoice.preloadIntro();
    this.loaded = true;
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted && this.loaded) {
      this.audio.playBgm('bgm', { loop: true, volume: 0.44, fadeMs: 900 });
      this.bgmStarted = true;
    }
  }

  public play(name: SfxName, volume = 0.8, jitter = 0.06): void {
    if (!this.loaded) return;
    this.audio.playSfx(name, { volume, jitter });
  }

  public speakMittens(text: string, maniacal = false, distorted = false): void {
    this.mittensVoice.speak(text, {
      maniacal,
      distorted,
      audioCtx: this.audio.context,
      sfxGain: this.audio.sfxGain,
    });
  }

  public stopMittensVoice(): void {
    this.mittensVoice.stop();
  }

  public playCaptureAttack(piece: PieceType): void {
    switch (piece) {
      case 'q':
        this.play('slash', 0.92, 0.05);
        break;
      case 'b':
        this.play('magic', 0.88, 0.05);
        break;
      case 'r':
        this.play('crush', 0.95, 0.04);
        break;
      case 'n':
        this.play('charge', 0.86, 0.06);
        break;
      case 'p':
      case 'k':
        this.play('jab', 0.84, 0.06);
        break;
    }
  }

  public toggleMute(): boolean {
    this.audio.toggleMute();
    const muted = this.audio.isMuted();
    this.mittensVoice.setMuted(muted);
    return muted;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.mittensVoice.stop();
    this.audio.dispose();
  }
}
