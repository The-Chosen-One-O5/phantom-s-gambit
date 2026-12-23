import * as THREE from 'three';
import { ChessEngine, algebraicToSq, sqToAlgebraic } from './chess/engine';
import {
  HOST_LINES,
  MITTENS_LINES,
  MITTENS_PANIC_FLOODS,
  MITTENS_WICKED_RULES,
  PANIC_FLOODS,
  WICKED_RULES,
  pickRandom,
} from './chess/dialogue';
import { HorrorChessScene } from './scene/horrorScene';
import { SoundManager } from './audio/soundManager';
import { HudController } from './ui/hud';
import type {
  ChessMove,
  Difficulty,
  GameOutcome,
  GameScreen,
  GameStateSnapshot,
  HostId,
  PieceType,
} from './types';

const INITIAL_CLOCK_SEC = 150; // Tense halved 2:30 blitz timer

class PhantomsGambitGame {
  private engine = new ChessEngine();
  private scene: HorrorChessScene;
  private sound = new SoundManager();
  private hud: HudController;
  private timer = new THREE.Timer();

  private screen: GameScreen = 'title';
  private outcome: GameOutcome = 'none';
  private difficulty: Difficulty = 'standard';
  private round: 1 | 2 = 1;
  private transitioningToRound2 = false;
  private paused = false;
  private ready = false;

  private selectedSquare: number | null = null;
  private legalMovesForSelected: ChessMove[] = [];
  private animating = false;
  private aiThinkTimer = 0;
  private aiPending = false;
  private ambientLineTimer = 14;
  private heartbeatTimer = 0;
  private darkRuleTurnsLeft = 0;

  private playerTime = INITIAL_CLOCK_SEC;
  private hostTime = INITIAL_CLOCK_SEC;
  private capturedByPlayer: PieceType[] = [];
  private capturedByHost: PieceType[] = [];
  private score = 0;

  public state: GameStateSnapshot;

  constructor() {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.scene = new HorrorChessScene(canvas);
    this.scene.setOnBulbShatter((_idx, remaining) => {
      this.sound.play('bulb_pop', 0.96, 0.08);
      if (remaining > 0) {
        this.hud.pushChat('CRACK — AN OVERHEAD BULB SHATTERS', 'panic');
      } else {
        this.hud.pushChat('ALL LIGHTS ARE GONE', 'panic');
      }
      this.syncSnapshot();
    });
    this.hud = new HudController({
      onStart: (diff) => this.startGame(diff),
      onRestart: () => this.restartGame(),
      onToggleCamera: () => {
        this.scene.toggleCameraMode();
        this.syncSnapshot();
      },
      onToggleMute: () => this.sound.toggleMute(),
    });

    this.state = this.buildSnapshot();
    this.registerWindowHandle();
    this.bindInput(canvas);
    window.addEventListener('resize', () => this.scene.handleResize());

    this.boot();
  }

  private get activeHostId(): HostId {
    return this.round === 2 ? 'mittens' : 'levy';
  }

  private get activeHostName(): 'Levy' | 'Mittens' {
    return this.round === 2 ? 'Mittens' : 'Levy';
  }

  private get activeLines() {
    return this.round === 2 ? MITTENS_LINES : HOST_LINES;
  }

  private get activePanicFloods(): string[] {
    return this.round === 2 ? MITTENS_PANIC_FLOODS : PANIC_FLOODS;
  }

  private get activeWickedRules() {
    return this.round === 2 ? MITTENS_WICKED_RULES : WICKED_RULES;
  }

  private speakActiveHost(line: string, duration = 4.2, maniacal = false): void {
    this.hud.speakHost(line, duration);
    if (this.round === 2) {
      this.sound.speakMittens(line, maniacal, this.scene.isMittensDistorted());
      if (maniacal || /hehe/i.test(line)) {
        this.scene.triggerMittensManiacalLaugh(maniacal ? 3.2 : 1.9);
      }
    }
  }

  private async boot(): Promise<void> {
    await Promise.all([this.scene.init(), this.sound.preload()]);
    this.scene.syncBoard(this.engine.board);
    this.ready = true;
    this.hud.markReady(this.sound.isMuted());
    this.hud.setHostIdentity('levy');
    this.hud.updateClocks(this.playerTime, this.hostTime);
    this.syncSnapshot();
    requestAnimationFrame((t) => this.loop(t));
  }

  private bindInput(canvas: HTMLCanvasElement): void {
    let dragLooking = false;
    let lastLookX = 0;
    let lastLookY = 0;
    const heldLookKeys = new Set<string>();

    const syncKeyLook = (): void => {
      let yaw = 0;
      let pitch = 0;
      if (heldLookKeys.has('ArrowLeft') || heldLookKeys.has('q') || heldLookKeys.has('Q')) yaw += 0.52;
      if (heldLookKeys.has('ArrowRight') || heldLookKeys.has('e') || heldLookKeys.has('E')) yaw -= 0.52;
      if (heldLookKeys.has('ArrowUp')) pitch += 0.34;
      if (heldLookKeys.has('ArrowDown')) pitch -= 0.08;
      this.scene.setKeyLook(yaw, pitch);
    };

    canvas.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
    });

    canvas.addEventListener('pointermove', (ev) => {
      if (dragLooking) {
        const dx = ev.clientX - lastLookX;
        const dy = ev.clientY - lastLookY;
        lastLookX = ev.clientX;
        lastLookY = ev.clientY;
        this.scene.dragLookDelta(dx, dy);
        return;
      }
      this.scene.setHoverClientPos(ev.clientX, ev.clientY);
    });

    canvas.addEventListener('pointerdown', (ev) => {
      this.sound.unlockAndStartBgm();

      // Right-click or middle-click drag looks around within tight confinement limits
      if (ev.button === 2 || ev.button === 1) {
        dragLooking = true;
        lastLookX = ev.clientX;
        lastLookY = ev.clientY;
        this.scene.startDragLook();
        try {
          canvas.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore synthetic pointer events without active pointerId
        }
        return;
      }

      if (ev.button !== 0) return;
      if (
        this.screen !== 'playing' ||
        this.paused ||
        this.animating ||
        this.transitioningToRound2 ||
        this.engine.turn !== 'w'
      ) {
        return;
      }
      const sq = this.scene.pickSquareAtClientPos(ev.clientX, ev.clientY);
      if (sq === null) {
        this.clearSelection();
        return;
      }
      this.handleSquareClick(sq);
    });

    const stopDragLook = (ev: PointerEvent): void => {
      if (!dragLooking) return;
      dragLooking = false;
      this.scene.endDragLook();
      try {
        if (canvas.hasPointerCapture(ev.pointerId)) {
          canvas.releasePointerCapture(ev.pointerId);
        }
      } catch {
        // Ignore
      }
    };
    canvas.addEventListener('pointerup', stopDragLook);
    canvas.addEventListener('pointercancel', stopDragLook);

    // Keyboard shortcuts: V to toggle camera, M to mute, Q/E/Arrows to peek into darkness
    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'v' || ev.key === 'V') {
        this.scene.toggleCameraMode();
        this.syncSnapshot();
      } else if (ev.key === 'm' || ev.key === 'M') {
        this.sound.toggleMute();
      } else if (
        ev.key === 'ArrowLeft' ||
        ev.key === 'ArrowRight' ||
        ev.key === 'ArrowUp' ||
        ev.key === 'ArrowDown' ||
        ev.key === 'q' ||
        ev.key === 'Q' ||
        ev.key === 'e' ||
        ev.key === 'E'
      ) {
        heldLookKeys.add(ev.key);
        syncKeyLook();
      }
    });

    window.addEventListener('keyup', (ev) => {
      if (heldLookKeys.delete(ev.key)) {
        syncKeyLook();
      }
    });
  }

  public startGame(diff: Difficulty = this.difficulty): void {
    if (!this.ready) return;
    this.sound.unlockAndStartBgm();
    this.sound.stopMittensVoice();
    this.difficulty = diff === 'mittens' ? 'standard' : diff;
    this.round = 1;
    this.transitioningToRound2 = false;
    this.score = 0;
    this.resetMatchState('levy', false);
    this.screen = 'playing';
    this.hud.hideTitle();
    this.hud.hideGameOver();
    this.speakActiveHost(pickRandom(HOST_LINES.opening), 4.5);
    this.sound.play('whisper_chime', 0.65);
    this.syncSnapshot();
  }

  public restartGame(): void {
    this.startGame(this.difficulty);
  }

  /** Transitions directly into Round Two against Mittens (maxed-out Stockfish). */
  public enterRoundTwo(emerge = true): void {
    if (!this.ready) return;
    this.sound.unlockAndStartBgm();
    this.sound.stopMittensVoice();
    this.round = 2;
    this.transitioningToRound2 = false;
    this.resetMatchState('mittens', emerge);
    this.screen = 'playing';
    this.hud.hideTitle();
    this.hud.hideGameOver();
    this.hud.showWickedRule(
      'ROUND TWO — MITTENS',
      'Maxed-out Stockfish awakens from the ash.',
      5.2
    );
    this.hud.pushChat('LEVY SHATTERS INTO DRIFTING ASH...', 'panic');
    this.hud.pushChat('ROUND TWO — MITTENS SITS ACROSS THE TABLE', 'panic');
    this.sound.play('whisper_chime', 0.85);
    this.speakActiveHost(MITTENS_LINES.intro, 5.4, true);
    this.syncSnapshot();
  }

  private resetMatchState(host: HostId, emerge: boolean): void {
    this.engine.reset();
    this.scene.resetVisuals(host, emerge);
    this.scene.syncBoard(this.engine.board);
    this.scene.setPositionTension(0, false, false);
    this.outcome = 'none';
    this.selectedSquare = null;
    this.legalMovesForSelected = [];
    this.animating = false;
    this.aiPending = false;
    this.aiThinkTimer = 0;
    this.playerTime = INITIAL_CLOCK_SEC;
    this.hostTime = INITIAL_CLOCK_SEC;
    this.capturedByPlayer = [];
    this.capturedByHost = [];
    this.darkRuleTurnsLeft = 0;
    this.ambientLineTimer = host === 'mittens' ? 12 : 15;

    this.hud.setHostIdentity(host);
    this.hud.clearChat();
    this.hud.updateClocks(this.playerTime, this.hostTime);
    this.hud.updateCaptured(this.capturedByPlayer, this.capturedByHost);
    this.hud.updateTurn('w', false, false, host === 'mittens' ? 'Mittens' : 'Levy');
  }

  private clearSelection(): void {
    this.selectedSquare = null;
    this.legalMovesForSelected = [];
    this.scene.highlightSelection(null, []);
    this.syncSnapshot();
  }

  private async handleSquareClick(sq: number): Promise<void> {
    // Check if clicking a legal destination for the currently selected piece
    if (this.selectedSquare !== null) {
      const matching = this.legalMovesForSelected.filter((m) => m.to === sq);
      if (matching.length > 0) {
        let chosen = matching[0];
        if (matching.length > 1 && matching.some((m) => m.promotion)) {
          const promoPiece = await this.hud.promptPromotion();
          chosen = matching.find((m) => m.promotion === promoPiece) ?? matching[0];
        }
        this.executePlayerMove(chosen);
        return;
      }
    }

    // Otherwise try selecting a white piece on this square
    const piece = this.engine.board[sq];
    if (piece && piece.color === 'w') {
      this.selectedSquare = sq;
      this.legalMovesForSelected = this.engine.generateLegalMoves('w').filter((m) => m.from === sq);
      this.scene.highlightSelection(sq, this.legalMovesForSelected);
      this.sound.play('select', 0.55);
      this.syncSnapshot();
    } else {
      this.clearSelection();
    }
  }

  private executePlayerMove(move: ChessMove): void {
    const prevEvalWhite = this.engine.evaluate(); // side to move is 'w'
    const committed = this.engine.commitMove(move);
    // After commitMove, turn is 'b', so white's eval is -engine.evaluate()
    const postEvalWhite = -this.engine.evaluate();
    const moveQuality = this.engine.classifyPlayerMove(prevEvalWhite, postEvalWhite, committed);

    this.clearSelection();
    this.animating = true;
    this.scene.highlightLastMove(committed.from, committed.to);
    this.hud.pushChat(`${Math.ceil(this.engine.history.length / 2)}. ${committed.san ?? ''}`, 'move');

    if (this.darkRuleTurnsLeft > 0) {
      this.darkRuleTurnsLeft--;
      if (this.darkRuleTurnsLeft === 0) this.scene.setSuffocatingDark(0);
    }

    this.scene.animateMove(
      committed,
      () => {
        if (committed.captured) {
          this.sound.playCaptureAttack(committed.piece);
          this.capturedByPlayer.push(committed.captured);
          this.score += this.pieceScore(committed.captured);
          this.hud.updateCaptured(this.capturedByPlayer, this.capturedByHost);

          // Host panicked blood-red glare & ragged gasp!
          this.scene.triggerHostCapturePain();
          this.sound.play('gasp', 0.92, 0.04);
          this.speakActiveHost(pickRandom(this.activeLines.playerCapture), 4.0);
        } else {
          this.sound.play('thud', 0.82);
        }
      },
      () => {
        if (committed.promotion) {
          this.scene.promotePieceMesh(committed.to, committed.promotion);
        }
        this.animating = false;

        // Reactive host dialogue on castling, blunder, or sacrifice
        if (committed.isCastleKing || committed.isCastleQueen) {
          this.speakActiveHost(pickRandom(this.activeLines.castle), 4.2);
          this.sound.play('whisper_chime', 0.65);
        } else if (moveQuality === 'blunder') {
          this.speakActiveHost(pickRandom(this.activeLines.blunder), 4.4);
          this.hud.pushChat(pickRandom(this.activePanicFloods), 'panic');
          this.sound.play('whisper_chime', 0.72);
        } else if (moveQuality === 'sacrifice' && !committed.captured) {
          this.speakActiveHost(pickRandom(this.activeLines.sacrifice), 4.4);
          this.sound.play('whisper_chime', 0.72);
        }

        if (!this.checkAndHandleGameOver()) {
          this.updateCheckHighlight();
          this.syncPositionTension();
          this.hud.updateTurn('b', this.engine.isInCheck('b'), true, this.activeHostName);
          this.aiPending = true;
          this.aiThinkTimer = this.round === 2 ? 0.35 : 0.45;
        }
        this.syncSnapshot();
      }
    );
    this.syncSnapshot();
  }

  private runHostTurn(): void {
    this.aiPending = false;
    if (this.screen !== 'playing' || this.transitioningToRound2 || this.engine.turn !== 'b') return;

    const aiDifficulty: Difficulty = this.round === 2 ? 'mittens' : this.difficulty;
    const { move } = this.engine.findBestMove(aiDifficulty);
    if (!move) {
      this.checkAndHandleGameOver();
      return;
    }

    const committed = this.engine.commitMove(move);
    this.animating = true;
    this.scene.highlightLastMove(committed.from, committed.to);
    this.hud.pushChat(`... ${committed.san ?? ''}`, 'move');

    // Host piece-specific eerie muttering
    if (committed.piece === 'r' && Math.random() < 0.75) {
      this.speakActiveHost(pickRandom(this.activeLines.hostRook), 4.4);
      if (Math.random() < 0.5) {
        this.hud.pushChat(
          this.round === 2 ? 'MEOW MEOW MEOW MEOW MEOW' : 'ROOK ROOK ROOK ROOK ROOK ROOK',
          'panic'
        );
      }
    } else if (committed.piece === 'p' && Math.random() < 0.38) {
      this.speakActiveHost(pickRandom(this.activeLines.hostPawn), 4.2);
    }

    this.scene.animateMove(
      committed,
      () => {
        if (committed.captured) {
          this.sound.playCaptureAttack(committed.piece);
          this.capturedByHost.push(committed.captured);
          this.hud.updateCaptured(this.capturedByPlayer, this.capturedByHost);

          // WICKED RULE & TORTURE when player loses a piece!
          this.triggerWickedTorture();
        } else {
          this.sound.play('thud', 0.88);
        }
      },
      () => {
        if (committed.promotion) {
          this.scene.promotePieceMesh(committed.to, committed.promotion);
        }
        this.animating = false;

        if (!this.checkAndHandleGameOver()) {
          const inCheck = this.engine.isInCheck('w');
          this.updateCheckHighlight();
          this.syncPositionTension();
          this.hud.updateTurn('w', inCheck, false, this.activeHostName);
          if (inCheck) {
            this.speakActiveHost(pickRandom(this.activeLines.checkPlayer), 4.0, this.round === 2);
            this.hud.triggerBloodPulse(0.7);
            this.sound.play('heartbeat', 0.85);
          }
        }
        this.syncSnapshot();
      }
    );
    this.syncSnapshot();
  }

  private syncPositionTension(): void {
    const rawEval = this.engine.evaluate();
    const whiteEvalCp = this.engine.turn === 'w' ? rawEval : -rawEval;
    this.scene.setPositionTension(
      whiteEvalCp,
      this.engine.isInCheck('w'),
      this.engine.isInCheck('b')
    );
  }

  private triggerWickedTorture(): void {
    this.scene.triggerCandleBloodRoar(2.8);
    this.sound.play('candle_roar', 0.9);
    this.sound.play('heartbeat', 0.9);
    this.hud.triggerBloodPulse(0.95);
    this.speakActiveHost(pickRandom(this.activeLines.hostCapture), 4.2, this.round === 2);

    const rule = pickRandom(this.activeWickedRules);
    this.hud.showWickedRule(rule.title, rule.description, 4.6);

    switch (rule.id) {
      case 'blood_tithe':
        this.playerTime = Math.max(5, this.playerTime - 15);
        this.hud.updateClocks(this.playerTime, this.hostTime);
        this.syncMittensLowTimeDistortion();
        break;
      case 'suffocating_dark':
        this.darkRuleTurnsLeft = 2;
        this.scene.setSuffocatingDark(2);
        break;
      case 'trembling_hands':
        this.scene.triggerTremblingHands(6.5);
        break;
      case 'shattered_nerve':
        for (let i = 0; i < 3; i++) {
          this.hud.pushChat(pickRandom(this.activePanicFloods), 'panic');
        }
        break;
    }
  }

  private syncMittensLowTimeDistortion(): void {
    if (this.round !== 2) return;
    const shouldDistort = this.playerTime < 60;
    if (shouldDistort !== this.scene.isMittensDistorted()) {
      this.scene.setMittensDistorted(shouldDistort);
      if (shouldDistort) {
        this.sound.play('whisper_chime', 0.88, 0.04);
        this.hud.pushChat('LESS THAN A MINUTE LEFT... MITTENS IS WATCHING', 'panic');
      }
    }
  }

  private updateCheckHighlight(): void {
    if (this.engine.isInCheck(this.engine.turn)) {
      const kSq = this.engine.findKing(this.engine.turn);
      this.scene.highlightCheck(kSq >= 0 ? kSq : null);
    } else {
      this.scene.highlightCheck(null);
    }
  }

  private checkAndHandleGameOver(): boolean {
    const status = this.engine.getGameStatus();
    if (!status.over) return false;

    if (status.winner === 'w') {
      this.triggerVictoryFinale(status.reason);
    } else if (status.winner === 'b') {
      this.triggerCheckmateLossFinale(status.reason);
    } else {
      this.triggerDrawFinale(status.reason);
    }
    return true;
  }

  private triggerDrawFinale(reason = 'Stalemate.'): void {
    this.screen = 'gameover';
    this.outcome = 'draw';
    this.aiPending = false;
    const line = this.activeLines.draw[0];
    this.speakActiveHost(line, 5.0);
    const displayReason =
      this.round === 2
        ? `${reason} "The prophecy must remain unfulfilled. For now. Hehehe"`
        : reason;
    this.hud.showGameOver(
      'draw',
      displayReason,
      this.engine.history.length,
      this.capturedByPlayer.length,
      this.round
    );
    this.syncSnapshot();
  }

  private triggerCheckmateLossFinale(reason?: string): void {
    this.screen = 'gameover';
    this.outcome = 'host_win';
    this.aiPending = false;
    const isMittens = this.round === 2;
    const finalReason =
      reason ??
      (isMittens
        ? 'MEOW! Hehehehehehehehehehehe — Mittens claims another king in the eternal jungle.'
        : 'Checkmate. Levy raises his revolver...');

    this.speakActiveHost(this.activeLines.checkmateLoss[0], 4.5, isMittens);
    for (let i = 0; i < 4; i++) {
      this.hud.pushChat(pickRandom(this.activePanicFloods), 'panic');
    }
    this.scene.triggerCandleBloodRoar(4.0);
    this.scene.playCheckmateLossFinale(
      () => {
        this.sound.play(isMittens ? 'crush' : 'gunshot', 1.0, 0.02);
        this.hud.triggerMuzzleFlash();
        this.hud.triggerBloodPulse(1.0);
      },
      () => {
        this.hud.showGameOver(
          'host_win',
          finalReason,
          this.engine.history.length,
          this.capturedByPlayer.length,
          this.round
        );
        this.syncSnapshot();
      }
    );
    this.syncSnapshot();
  }

  private triggerVictoryFinale(reason?: string): void {
    this.aiPending = false;
    this.score += 1000;

    // ROUND ONE VICTORY: Levy shatters into drifting ash -> automatic transition into Round Two (Mittens)!
    if (this.round === 1) {
      this.transitioningToRound2 = true;
      this.animating = true;
      this.clearSelection();
      this.hud.speakHost(HOST_LINES.checkmateWin[0], 2.6);
      this.hud.showWickedRule('LEVY DEFEATED', 'His form fractures into drifting ash...', 2.6);
      this.scene.playVictoryFinale(
        () => {
          this.sound.play('shatter', 0.98);
        },
        () => {
          this.enterRoundTwo(true);
        }
      );
      this.syncSnapshot();
      return;
    }

    // ROUND TWO VICTORY (rare!): Mittens accuses you of cheating before catching itself & laughing!
    this.screen = 'gameover';
    this.outcome = 'player_win';
    const finalReason =
      reason ??
      'Impossible! You checkmated Mittens. "You\'re cheating! ...Haha, hehehe... how delightful!"';
    this.speakActiveHost(MITTENS_LINES.checkmateWin[0], 6.0, true);
    this.scene.playVictoryFinale(
      () => {
        this.sound.play('shatter', 0.98);
      },
      () => {
        this.hud.showGameOver(
          'player_win',
          finalReason,
          this.engine.history.length,
          this.capturedByPlayer.length,
          2
        );
        this.syncSnapshot();
      }
    );
    this.syncSnapshot();
  }

  private pieceScore(p: PieceType): number {
    switch (p) {
      case 'p': return 100;
      case 'n': return 300;
      case 'b': return 320;
      case 'r': return 500;
      case 'q': return 900;
      case 'k': return 1000;
    }
  }

  private stepSimulation(dt: number): void {
    if (this.paused) return;

    if (this.screen === 'playing' && !this.transitioningToRound2) {
      // Tick chess clocks when not mid-animation
      if (!this.animating) {
        if (this.engine.turn === 'w') {
          this.playerTime = Math.max(0, this.playerTime - dt);
          this.syncMittensLowTimeDistortion();
          if (this.playerTime <= 0) {
            this.triggerCheckmateLossFinale(
              this.round === 2
                ? 'Your clock bled dry. Mittens pounces from the dark.'
                : 'Your clock bled dry. The phantom pulls the trigger.'
            );
            return;
          }
        } else {
          this.hostTime = Math.max(0, this.hostTime - dt);
          if (this.hostTime <= 0) {
            this.triggerVictoryFinale(
              this.round === 2
                ? 'Mittens ran out of time—and still laughs as it dissolves into ash!'
                : 'Levy ran out of time and shatters into ash!'
            );
            return;
          }
        }
        this.hud.updateClocks(this.playerTime, this.hostTime);
      }

      // Trigger AI move after short atmospheric pause
      if (this.aiPending && !this.animating) {
        this.aiThinkTimer -= dt;
        if (this.aiThinkTimer <= 0) {
          this.runHostTurn();
        }
      }

      // Periodic eerie host muttering (Levy whispers or Mittens existential monologues)
      this.ambientLineTimer -= dt;
      if (this.ambientLineTimer <= 0) {
        this.ambientLineTimer = this.round === 2 ? 14 + Math.random() * 9 : 17 + Math.random() * 11;
        this.speakActiveHost(pickRandom(this.activeLines.ambientEerie), 4.8);
        this.sound.play('whisper_chime', 0.45);
      }

      // Heartbeat pulse when low on time
      if (this.playerTime <= 30) {
        this.heartbeatTimer -= dt;
        if (this.heartbeatTimer <= 0) {
          this.heartbeatTimer = this.playerTime <= 12 ? 0.85 : 1.35;
          this.sound.play('heartbeat', 0.55);
        }
      }
    }

    this.scene.update(dt);
    this.hud.tick(
      dt,
      this.screen === 'playing' && !this.transitioningToRound2 && this.engine.isInCheck('w'),
      this.screen === 'playing' && !this.transitioningToRound2 && this.playerTime <= 30
    );
    this.syncSnapshot();
  }

  private loop(timeMs: number): void {
    requestAnimationFrame((t) => this.loop(t));
    this.timer.update(timeMs);
    const dt = Math.min(this.timer.getDelta(), 0.05);
    this.stepSimulation(dt);
    this.scene.render();
  }

  private buildSnapshot(): GameStateSnapshot {
    return {
      screen: this.screen,
      outcome: this.outcome,
      round: this.round,
      hostName: this.activeHostName,
      transitioningToRound2: this.transitioningToRound2,
      turn: this.engine.turn,
      inCheck: this.engine.isInCheck(this.engine.turn),
      score: this.score,
      lives: Math.max(0, 16 - this.capturedByHost.length),
      movesPlayed: this.engine.history.length,
      playerTime: Math.round(this.playerTime * 10) / 10,
      hostTime: Math.round(this.hostTime * 10) / 10,
      capturedByPlayer: [...this.capturedByPlayer],
      capturedByHost: [...this.capturedByHost],
      difficulty: this.round === 2 ? 'mittens' : this.difficulty,
      animating: this.animating,
      bulbsIntact: this.scene.getIntactBulbCount(),
      hostDistorted: this.scene.isHostDistorted(),
      player: {
        selectedSquare: this.selectedSquare,
        legalTargets: this.legalMovesForSelected.map((m) => m.to),
        cameraMode: this.scene.cameraMode,
      },
    };
  }

  private syncSnapshot(): void {
    this.state = this.buildSnapshot();
    if (window.game) {
      window.game.state = this.state;
    }
  }

  private registerWindowHandle(): void {
    window.game = {
      state: this.state,
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(1 / 60);
        }
      },
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      startGame: () => this.startGame(this.difficulty),
      restartGame: () => this.restartGame(),
      startRoundTwo: () => this.enterRoundTwo(false),
      makeMove: (fromAlg: string, toAlg: string) => {
        if (
          this.screen !== 'playing' ||
          this.transitioningToRound2 ||
          this.engine.turn !== 'w' ||
          this.animating
        ) {
          return false;
        }
        const from = algebraicToSq(fromAlg);
        const to = algebraicToSq(toAlg);
        if (from < 0 || to < 0) return false;
        const moves = this.engine.generateLegalMoves('w');
        const found = moves.find((m) => m.from === from && m.to === to && (!m.promotion || m.promotion === 'q'));
        if (!found) return false;
        this.executePlayerMove(found);
        return true;
      },
      triggerCheckmateLoss: () => this.triggerCheckmateLossFinale(),
      triggerVictory: () => this.triggerVictoryFinale(),
      triggerDraw: () => this.triggerDrawFinale('Stalemate.'),
      shatterNextBulb: () => this.scene.shatterNextBulb(),
      triggerMicroTwitch: (kind) => this.scene.triggerMicroTwitch(kind),
      setLookOffset: (yaw, pitch) => this.scene.setLookOffset(yaw, pitch),
    };
    void sqToAlgebraic;
    void this.activeHostId;
  }
}

new PhantomsGambitGame();
