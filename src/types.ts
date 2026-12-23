export type Color = 'w' | 'b';
export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';

export interface Piece {
  id: string;
  type: PieceType;
  color: Color;
}

export interface SquareCoord {
  rank: number; // 0 = rank 1 (white back rank), 7 = rank 8 (black back rank)
  file: number; // 0 = file a, 7 = file h
}

export interface ChessMove {
  from: number; // 0..63 (rank * 8 + file)
  to: number;
  piece: PieceType;
  color: Color;
  captured?: PieceType;
  capturedSquare?: number; // differs from `to` on en passant
  promotion?: PieceType;
  isCastleKing?: boolean;
  isCastleQueen?: boolean;
  isEnPassant?: boolean;
  san?: string;
}

export type GameScreen = 'title' | 'playing' | 'gameover';
export type GameOutcome = 'none' | 'player_win' | 'host_win' | 'draw';
export type Difficulty = 'standard' | 'ruthless' | 'mittens';
export type HostId = 'levy' | 'mittens';

export interface WickedRuleEffect {
  id: 'blood_tithe' | 'suffocating_dark' | 'trembling_hands' | 'shattered_nerve';
  title: string;
  description: string;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  outcome: GameOutcome;
  round: 1 | 2;
  hostName: 'Levy' | 'Mittens';
  transitioningToRound2: boolean;
  turn: Color;
  inCheck: boolean;
  score: number;
  lives: number;
  movesPlayed: number;
  playerTime: number;
  hostTime: number;
  capturedByPlayer: PieceType[];
  capturedByHost: PieceType[];
  difficulty: Difficulty;
  animating: boolean;
  bulbsIntact: number;
  hostDistorted: boolean;
  player: {
    selectedSquare: number | null;
    legalTargets: number[];
    cameraMode: 'normal' | 'high';
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
  startRoundTwo(): void;
  makeMove(fromAlgebraic: string, toAlgebraic: string): boolean;
  triggerCheckmateLoss(): void;
  triggerVictory(): void;
  triggerDraw(): void;
  shatterNextBulb(): boolean;
  triggerMicroTwitch(kind?: 'neck_snap' | 'shudder' | 'red_flash'): void;
  setLookOffset(yaw: number, pitch: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
