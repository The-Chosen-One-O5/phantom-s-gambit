import type { Color, Difficulty, PieceType } from '../types';

const PIECE_UNICODE_WHITE: Record<PieceType, string> = {
  p: '♙', n: '♘', b: '♗', r: '♖', q: '♕', k: '♔',
};
const PIECE_UNICODE_BLACK: Record<PieceType, string> = {
  p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚',
};

export interface HudCallbacks {
  onStart: (difficulty: Difficulty) => void;
  onRestart: () => void;
  onToggleCamera: () => void;
  onToggleMute: () => boolean;
}

export class HudController {
  private hudRoot = document.getElementById('hud-root')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private startBtn = document.getElementById('start-btn') as HTMLButtonElement;
  private diffStdBtn = document.getElementById('diff-standard') as HTMLButtonElement;
  private diffRuthBtn = document.getElementById('diff-ruthless') as HTMLButtonElement;
  private controlsHint = document.getElementById('controls-hint')!;

  private turnBadge = document.getElementById('turn-badge')!;
  private wickedBanner = document.getElementById('wicked-banner')!;
  private clockWhiteBox = document.getElementById('clock-white')!;
  private clockBlackBox = document.getElementById('clock-black')!;
  private clockWhiteVal = document.getElementById('clock-white-val')!;
  private clockBlackVal = document.getElementById('clock-black-val')!;

  private btnCam = document.getElementById('btn-cam') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private chatPanel = document.getElementById('chat-panel')!;
  private chatToggle = document.getElementById('chat-toggle') as HTMLButtonElement;
  private chatLog = document.getElementById('chat-log')!;
  private hostSubtitle = document.getElementById('host-subtitle')!;
  private hostSubtitleText = document.getElementById('host-subtitle-text')!;
  private hostSubtitleCursor = document.getElementById('host-subtitle-cursor')!;

  private capByPlayerIcons = document.getElementById('cap-by-player-icons')!;
  private capByHostIcons = document.getElementById('cap-by-host-icons')!;

  private promoModal = document.getElementById('promo-modal')!;
  private gameoverOverlay = document.getElementById('gameover-overlay')!;
  private gameoverTitle = document.getElementById('gameover-title')!;
  private gameoverReason = document.getElementById('gameover-reason')!;
  private gameoverStats = document.getElementById('gameover-stats')!;
  private restartBtn = document.getElementById('restart-btn') as HTMLButtonElement;

  private bloodVignette = document.getElementById('blood-vignette')!;
  private muzzleFlash = document.getElementById('muzzle-flash')!;

  private selectedDifficulty: Difficulty = 'standard';
  private subtitleTimer = 0;
  private twFullText = '';
  private twRevealedCount = 0;
  private twCharAccum = 0;
  private twCharInterval = 0.038;
  private twSide: 'left' | 'right' = 'right';
  private twCurrentWordEl: HTMLSpanElement | null = null;
  private wickedTimer = 0;
  private bloodPulse = 0;
  private muzzleAlpha = 0;
  private promoResolver: ((p: PieceType) => void) | null = null;

  constructor(callbacks: HudCallbacks) {
    // Coarse-pointer copy for touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      this.controlsHint.textContent = 'Tap a piece to select, then tap a highlighted square to move.';
    }

    this.diffStdBtn.addEventListener('click', () => {
      this.selectedDifficulty = 'standard';
      this.diffStdBtn.classList.add('selected');
      this.diffRuthBtn.classList.remove('selected');
    });
    this.diffRuthBtn.addEventListener('click', () => {
      this.selectedDifficulty = 'ruthless';
      this.diffRuthBtn.classList.add('selected');
      this.diffStdBtn.classList.remove('selected');
    });

    this.startBtn.addEventListener('click', () => {
      if (this.startBtn.disabled) return;
      callbacks.onStart(this.selectedDifficulty);
    });

    this.restartBtn.addEventListener('click', () => {
      callbacks.onRestart();
    });

    this.btnCam.addEventListener('click', () => {
      callbacks.onToggleCamera();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = callbacks.onToggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'SFX';
    });

    this.chatToggle.addEventListener('click', () => {
      const collapsed = this.chatPanel.classList.toggle('collapsed');
      this.chatToggle.textContent = collapsed ? 'Show' : 'Hide';
    });

    const promoButtons = this.promoModal.querySelectorAll<HTMLButtonElement>('.promo-choice');
    promoButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const piece = (btn.dataset.piece ?? 'q') as PieceType;
        this.promoModal.classList.remove('visible');
        if (this.promoResolver) {
          const resolve = this.promoResolver;
          this.promoResolver = null;
          resolve(piece);
        }
      });
    });
  }

  public markReady(isMuted: boolean): void {
    this.startBtn.disabled = false;
    this.startBtn.textContent = 'Sit at the Table';
    this.startBtn.setAttribute('data-gate', 'ready');
    this.btnMute.textContent = isMuted ? 'Muted' : 'SFX';
  }

  public showTitle(): void {
    this.titleOverlay.classList.remove('hidden');
    this.hudRoot.classList.add('hidden');
    this.gameoverOverlay.classList.remove('visible', 'victory');
    this.hideHostDialogue();
  }

  public hideTitle(): void {
    this.titleOverlay.classList.add('hidden');
    this.hudRoot.classList.remove('hidden');
  }

  public hideGameOver(): void {
    this.gameoverOverlay.classList.remove('visible', 'victory');
  }

  public setHostIdentity(host: 'levy' | 'mittens'): void {
    const label = this.clockBlackBox.querySelector('.clock-label');
    if (label) {
      label.textContent = host === 'mittens' ? 'Mittens' : 'Levy';
    }
  }

  public showGameOver(
    outcome: 'player_win' | 'host_win' | 'draw',
    reason: string,
    moves: number,
    captured: number,
    round: 1 | 2 = 1
  ): void {
    this.gameoverOverlay.classList.add('visible');
    if (outcome === 'player_win') {
      this.gameoverOverlay.classList.add('victory');
      this.gameoverTitle.textContent = round === 2 ? 'DESTROYER DEFEATED' : 'VICTORY';
    } else if (outcome === 'draw') {
      this.gameoverOverlay.classList.remove('victory');
      this.gameoverTitle.textContent = round === 2 ? 'PROPHECY UNFULFILLED' : 'STALEMATE';
    } else {
      this.gameoverOverlay.classList.remove('victory');
      this.gameoverTitle.textContent = round === 2 ? 'MEOW... CHECKMATE' : 'CHECKMATE';
    }
    this.gameoverReason.textContent = reason;
    const hostLabel = round === 2 ? 'Mittens' : 'Levy';
    this.gameoverStats.textContent = `Round ${round} (${hostLabel})  |  Moves: ${moves}  |  Pieces Taken: ${captured}`;
  }

  public updateTurn(turn: Color, inCheck: boolean, thinking: boolean, hostName: 'Levy' | 'Mittens' = 'Levy'): void {
    if (turn === 'w') {
      this.turnBadge.textContent = inCheck ? 'CHECK — Your Turn!' : 'Your Turn';
      this.turnBadge.classList.toggle('danger', inCheck);
    } else {
      this.turnBadge.textContent = thinking ? `${hostName} is Thinking...` : `${hostName}'s Turn`;
      this.turnBadge.classList.add('danger');
    }
    this.clockWhiteBox.classList.toggle('active', turn === 'w');
    this.clockBlackBox.classList.toggle('active', turn === 'b');
  }

  public updateClocks(playerSec: number, hostSec: number): void {
    this.clockWhiteVal.textContent = this.formatClock(playerSec);
    this.clockBlackVal.textContent = this.formatClock(hostSec);
    this.clockWhiteBox.classList.toggle('low-time', playerSec <= 30);
    this.clockBlackBox.classList.toggle('low-time', hostSec <= 30);
  }

  private formatClock(sec: number): string {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  public updateCaptured(byPlayer: PieceType[], byHost: PieceType[]): void {
    this.capByPlayerIcons.textContent = byPlayer.length
      ? byPlayer.map((p) => PIECE_UNICODE_BLACK[p]).join('')
      : '—';
    this.capByHostIcons.textContent = byHost.length
      ? byHost.map((p) => PIECE_UNICODE_WHITE[p]).join('')
      : '—';
  }

  public clearChat(): void {
    this.chatLog.innerHTML = '';
    this.hideHostDialogue();
  }

  private hideHostDialogue(): void {
    this.subtitleTimer = 0;
    this.twFullText = '';
    this.twRevealedCount = 0;
    this.twCharAccum = 0;
    this.twCurrentWordEl = null;
    this.hostSubtitleText.innerHTML = '';
    this.hostSubtitleCursor.classList.add('done');
    this.hostSubtitle.classList.remove('visible');
  }

  public pushChat(text: string, kind: 'host' | 'panic' | 'move' = 'host'): void {
    const div = document.createElement('div');
    div.className = `chat-line ${kind}`;
    div.textContent = text;
    this.chatLog.appendChild(div);
    while (this.chatLog.children.length > 36) {
      this.chatLog.removeChild(this.chatLog.firstChild!);
    }
    this.chatLog.scrollTop = this.chatLog.scrollHeight;
  }

  public speakHost(line: string, duration = 4.2): void {
    // Alternate left and right sides of Levy so lines feel unsettling and dynamic
    this.twSide = this.twSide === 'left' ? 'right' : 'left';
    this.hostSubtitle.classList.toggle('side-left', this.twSide === 'left');
    this.hostSubtitle.classList.toggle('side-right', this.twSide === 'right');

    this.twFullText = line;
    this.twRevealedCount = 0;
    this.twCharAccum = 0;
    this.twCurrentWordEl = null;
    this.hostSubtitleText.innerHTML = '';
    this.hostSubtitleCursor.classList.remove('done');

    // Typewriter pacing: fast enough to read cleanly, capped so long lines finish in <= 2.1s
    const len = Math.max(1, line.length);
    this.twCharInterval = Math.min(0.044, Math.max(0.022, 2.1 / len));
    const typingDuration = len * this.twCharInterval;
    this.subtitleTimer = Math.max(duration, typingDuration + 2.4);

    // Reveal first character immediately so the prompt appears responsive right away
    this.appendNextTypewriterChar();
    this.hostSubtitle.classList.add('visible');
    this.pushChat(line, 'host');
  }

  private appendNextTypewriterChar(): void {
    if (this.twRevealedCount >= this.twFullText.length) return;
    const idx = this.twRevealedCount;
    const ch = this.twFullText[idx];
    this.twRevealedCount++;

    if (ch === ' ') {
      this.twCurrentWordEl = null;
      this.hostSubtitleText.appendChild(document.createTextNode(' '));
    } else {
      if (!this.twCurrentWordEl) {
        // Measure upcoming word length so ultra-long words (e.g. "roooooooooookkkkkkkkkkkkkkkk...") can wrap cleanly
        let end = idx;
        while (end < this.twFullText.length && this.twFullText[end] !== ' ') end++;
        const wordSpan = document.createElement('span');
        wordSpan.className = end - idx > 16 ? 'tw-word breakable' : 'tw-word';
        this.hostSubtitleText.appendChild(wordSpan);
        this.twCurrentWordEl = wordSpan;
      }

      const charSpan = document.createElement('span');
      charSpan.className = idx % 2 === 0 ? 'tw-char' : 'tw-char alt';
      charSpan.style.setProperty('--jd', `${-((idx * 0.07) % 0.31).toFixed(2)}s`);
      charSpan.textContent = ch;
      this.twCurrentWordEl.appendChild(charSpan);
    }

    if (this.twRevealedCount >= this.twFullText.length) {
      this.hostSubtitleCursor.classList.add('done');
    }
  }

  public showWickedRule(title: string, description: string, duration = 4.5): void {
    this.wickedBanner.textContent = `${title} — ${description}`;
    this.wickedBanner.classList.add('visible');
    this.wickedTimer = duration;
  }

  public triggerBloodPulse(strength = 0.92): void {
    this.bloodPulse = Math.max(this.bloodPulse, strength);
  }

  public triggerMuzzleFlash(): void {
    this.muzzleAlpha = 1.0;
  }

  public promptPromotion(): Promise<PieceType> {
    this.promoModal.classList.add('visible');
    return new Promise<PieceType>((resolve) => {
      this.promoResolver = resolve;
    });
  }

  public tick(dt: number, inCheck: boolean, lowTime: boolean): void {
    if (this.twRevealedCount < this.twFullText.length) {
      this.twCharAccum += dt;
      while (this.twCharAccum >= this.twCharInterval && this.twRevealedCount < this.twFullText.length) {
        this.twCharAccum -= this.twCharInterval;
        this.appendNextTypewriterChar();
      }
    }

    if (this.subtitleTimer > 0) {
      this.subtitleTimer -= dt;
      if (this.subtitleTimer <= 0) {
        this.hostSubtitle.classList.remove('visible');
      }
    }
    if (this.wickedTimer > 0) {
      this.wickedTimer -= dt;
      if (this.wickedTimer <= 0) {
        this.wickedBanner.classList.remove('visible');
      }
    }

    if (this.bloodPulse > 0) {
      this.bloodPulse = Math.max(0, this.bloodPulse - dt * 0.55);
    }
    const baseDanger = inCheck ? 0.34 : lowTime ? 0.22 : 0;
    const pulse = baseDanger > 0 ? baseDanger * (0.75 + 0.25 * Math.sin(performance.now() * 0.008)) : 0;
    const finalBlood = Math.min(1, Math.max(this.bloodPulse, pulse));
    this.bloodVignette.style.opacity = finalBlood.toFixed(3);

    if (this.muzzleAlpha > 0) {
      this.muzzleAlpha = Math.max(0, this.muzzleAlpha - dt * 4.5);
      this.muzzleFlash.style.opacity = this.muzzleAlpha.toFixed(3);
    } else if (this.muzzleFlash.style.opacity !== '0') {
      this.muzzleFlash.style.opacity = '0';
    }
  }
}
