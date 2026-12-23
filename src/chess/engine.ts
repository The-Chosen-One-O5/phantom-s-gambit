import type { ChessMove, Color, Difficulty, Piece, PieceType } from '../types';

export interface CastlingRights {
  wK: boolean;
  wQ: boolean;
  bK: boolean;
  bQ: boolean;
}

interface UndoState {
  move: ChessMove;
  movedPiece: Piece;
  capturedPiece: Piece | null;
  capturedSq: number;
  castling: CastlingRights;
  enPassant: number | null;
  halfMoveClock: number;
  fullMoveNumber: number;
  prevType: PieceType;
}

const PIECE_VALUES: Record<PieceType, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

// Piece-Square Tables (rank 0 = white's 1st rank, rank 7 = white's 8th rank)
// Defined from rank 7 down to rank 0 for readability, indexed by (7 - rank) * 8 + file for White
const PST_PAWN = [
  0,  0,  0,  0,  0,  0,  0,  0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
  5,  5, 10, 27, 27, 10,  5,  5,
  0,  0,  0, 24, 24,  0,  0,  0,
  5, -5,-10,  0,  0,-10, -5,  5,
  5, 10, 10,-22,-22, 10, 10,  5,
  0,  0,  0,  0,  0,  0,  0,  0,
];

const PST_KNIGHT = [
 -50,-40,-30,-30,-30,-30,-40,-50,
 -40,-20,  0,  0,  0,  0,-20,-40,
 -30,  0, 10, 15, 15, 10,  0,-30,
 -30,  5, 15, 20, 20, 15,  5,-30,
 -30,  0, 15, 20, 20, 15,  0,-30,
 -30,  5, 10, 15, 15, 10,  5,-30,
 -40,-20,  0,  5,  5,  0,-20,-40,
 -50,-40,-30,-30,-30,-30,-40,-50,
];

const PST_BISHOP = [
 -20,-10,-10,-10,-10,-10,-10,-20,
 -10,  0,  0,  0,  0,  0,  0,-10,
 -10,  0,  5, 10, 10,  5,  0,-10,
 -10,  5,  5, 10, 10,  5,  5,-10,
 -10,  0, 10, 10, 10, 10,  0,-10,
 -10, 10, 10, 10, 10, 10, 10,-10,
 -10,  5,  0,  0,  0,  0,  5,-10,
 -20,-10,-10,-10,-10,-10,-10,-20,
];

const PST_ROOK = [
  0,  0,  0,  0,  0,  0,  0,  0,
  5, 10, 10, 10, 10, 10, 10,  5,
 -5,  0,  0,  0,  0,  0,  0, -5,
 -5,  0,  0,  0,  0,  0,  0, -5,
 -5,  0,  0,  0,  0,  0,  0, -5,
 -5,  0,  0,  0,  0,  0,  0, -5,
 -5,  0,  0,  0,  0,  0,  0, -5,
  0,  0,  0,  5,  5,  0,  0,  0,
];

const PST_QUEEN = [
 -20,-10,-10, -5, -5,-10,-10,-20,
 -10,  0,  0,  0,  0,  0,  0,-10,
 -10,  0,  5,  5,  5,  5,  0,-10,
  -5,  0,  5,  5,  5,  5,  0, -5,
   0,  0,  5,  5,  5,  5,  0, -5,
 -10,  5,  5,  5,  5,  5,  0,-10,
 -10,  0,  5,  0,  0,  0,  0,-10,
 -20,-10,-10, -5, -5,-10,-10,-20,
];

const PST_KING = [
 -30,-40,-40,-50,-50,-40,-40,-30,
 -30,-40,-40,-50,-50,-40,-40,-30,
 -30,-40,-40,-50,-50,-40,-40,-30,
 -30,-40,-40,-50,-50,-40,-40,-30,
 -20,-30,-30,-40,-40,-30,-30,-20,
 -10,-20,-20,-20,-20,-20,-20,-10,
  20, 20,  0,  0,  0,  0, 20, 20,
  20, 30, 10,  0,  0, 10, 30, 20,
];

const PST_KING_ENDGAME = [
 -50,-40,-30,-20,-20,-30,-40,-50,
 -30,-20,-10,  0,  0,-10,-20,-30,
 -30,-10, 20, 30, 30, 20,-10,-30,
 -30,-10, 30, 40, 40, 30,-10,-30,
 -30,-10, 30, 40, 40, 30,-10,-30,
 -30,-10, 20, 30, 30, 20,-10,-30,
 -30,-30,  0,  0,  0,  0,-30,-30,
 -50,-30,-30,-30,-30,-30,-30,-50,
];

const PST_MAP: Record<PieceType, number[]> = {
  p: PST_PAWN,
  n: PST_KNIGHT,
  b: PST_BISHOP,
  r: PST_ROOK,
  q: PST_QUEEN,
  k: PST_KING,
};

export function sqToAlgebraic(sq: number): string {
  const file = sq & 7;
  const rank = sq >> 3;
  return String.fromCharCode(97 + file) + String(rank + 1);
}

export function algebraicToSq(str: string): number {
  if (str.length < 2) return -1;
  const file = str.charCodeAt(0) - 97;
  const rank = parseInt(str[1], 10) - 1;
  if (file < 0 || file > 7 || rank < 0 || rank > 7) return -1;
  return rank * 8 + file;
}

export function oppositeColor(c: Color): Color {
  return c === 'w' ? 'b' : 'w';
}

export class ChessEngine {
  public board: (Piece | null)[] = new Array(64).fill(null);
  public turn: Color = 'w';
  public castling: CastlingRights = { wK: true, wQ: true, bK: true, bQ: true };
  public enPassant: number | null = null;
  public halfMoveClock = 0;
  public fullMoveNumber = 1;
  public history: ChessMove[] = [];
  private undoStack: UndoState[] = [];
  private positionCounts = new Map<string, number>();

  constructor() {
    this.reset();
  }

  public reset(): void {
    this.board = new Array(64).fill(null);
    this.turn = 'w';
    this.castling = { wK: true, wQ: true, bK: true, bQ: true };
    this.enPassant = null;
    this.halfMoveClock = 0;
    this.fullMoveNumber = 1;
    this.history = [];
    this.undoStack = [];
    this.positionCounts.clear();
    this.tt.clear();

    const backRank: PieceType[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
    for (let f = 0; f < 8; f++) {
      this.board[f] = { id: `w_${backRank[f]}_${f}`, type: backRank[f], color: 'w' };
      this.board[8 + f] = { id: `w_p_${f}`, type: 'p', color: 'w' };
      this.board[48 + f] = { id: `b_p_${f}`, type: 'p', color: 'b' };
      this.board[56 + f] = { id: `b_${backRank[f]}_${f}`, type: backRank[f], color: 'b' };
    }
    this.recordPosition();
  }

  private getPositionKey(): string {
    let s = '';
    for (let i = 0; i < 64; i++) {
      const p = this.board[i];
      s += p ? (p.color === 'w' ? p.type.toUpperCase() : p.type) : '.';
    }
    s += `|${this.turn}|${this.castling.wK ? 'K' : ''}${this.castling.wQ ? 'Q' : ''}${this.castling.bK ? 'k' : ''}${this.castling.bQ ? 'q' : ''}|${this.enPassant ?? '-'}`;
    return s;
  }

  private recordPosition(): void {
    const key = this.getPositionKey();
    this.positionCounts.set(key, (this.positionCounts.get(key) ?? 0) + 1);
  }

  public findKing(color: Color): number {
    for (let i = 0; i < 64; i++) {
      const p = this.board[i];
      if (p && p.color === color && p.type === 'k') return i;
    }
    return -1;
  }

  public isSquareAttacked(sq: number, byColor: Color): boolean {
    const r = sq >> 3;
    const f = sq & 7;

    // Pawn attacks
    const pawnRank = byColor === 'w' ? r - 1 : r + 1;
    if (pawnRank >= 0 && pawnRank < 8) {
      if (f > 0) {
        const p = this.board[pawnRank * 8 + (f - 1)];
        if (p && p.color === byColor && p.type === 'p') return true;
      }
      if (f < 7) {
        const p = this.board[pawnRank * 8 + (f + 1)];
        if (p && p.color === byColor && p.type === 'p') return true;
      }
    }

    // Knight attacks
    const knightDeltas = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ];
    for (const [dr, df] of knightDeltas) {
      const nr = r + dr;
      const nf = f + df;
      if (nr >= 0 && nr < 8 && nf >= 0 && nf < 8) {
        const p = this.board[nr * 8 + nf];
        if (p && p.color === byColor && p.type === 'n') return true;
      }
    }

    // King attacks
    for (let dr = -1; dr <= 1; dr++) {
      for (let df = -1; df <= 1; df++) {
        if (dr === 0 && df === 0) continue;
        const nr = r + dr;
        const nf = f + df;
        if (nr >= 0 && nr < 8 && nf >= 0 && nf < 8) {
          const p = this.board[nr * 8 + nf];
          if (p && p.color === byColor && p.type === 'k') return true;
        }
      }
    }

    // Rook / Queen orthogonal rays
    const ortho = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [dr, df] of ortho) {
      let nr = r + dr;
      let nf = f + df;
      while (nr >= 0 && nr < 8 && nf >= 0 && nf < 8) {
        const p = this.board[nr * 8 + nf];
        if (p) {
          if (p.color === byColor && (p.type === 'r' || p.type === 'q')) return true;
          break;
        }
        nr += dr;
        nf += df;
      }
    }

    // Bishop / Queen diagonal rays
    const diag = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    for (const [dr, df] of diag) {
      let nr = r + dr;
      let nf = f + df;
      while (nr >= 0 && nr < 8 && nf >= 0 && nf < 8) {
        const p = this.board[nr * 8 + nf];
        if (p) {
          if (p.color === byColor && (p.type === 'b' || p.type === 'q')) return true;
          break;
        }
        nr += dr;
        nf += df;
      }
    }

    return false;
  }

  public isInCheck(color: Color = this.turn): boolean {
    const kSq = this.findKing(color);
    if (kSq < 0) return false;
    return this.isSquareAttacked(kSq, oppositeColor(color));
  }

  public generateLegalMoves(color: Color = this.turn, capturesOnly = false): ChessMove[] {
    const pseudo: ChessMove[] = [];
    const enemy = oppositeColor(color);

    for (let sq = 0; sq < 64; sq++) {
      const p = this.board[sq];
      if (!p || p.color !== color) continue;
      const r = sq >> 3;
      const f = sq & 7;

      if (p.type === 'p') {
        const dir = color === 'w' ? 1 : -1;
        const startRank = color === 'w' ? 1 : 6;
        const promoRank = color === 'w' ? 7 : 0;
        const nextR = r + dir;

        // Forward moves
        if (!capturesOnly && nextR >= 0 && nextR < 8) {
          const fwd = nextR * 8 + f;
          if (!this.board[fwd]) {
            if (nextR === promoRank) {
              for (const pr of ['q', 'r', 'b', 'n'] as PieceType[]) {
                pseudo.push({ from: sq, to: fwd, piece: 'p', color, promotion: pr });
              }
            } else {
              pseudo.push({ from: sq, to: fwd, piece: 'p', color });
              if (r === startRank) {
                const fwd2 = (r + dir * 2) * 8 + f;
                if (!this.board[fwd2]) {
                  pseudo.push({ from: sq, to: fwd2, piece: 'p', color });
                }
              }
            }
          }
        }

        // Captures + En Passant
        if (nextR >= 0 && nextR < 8) {
          for (const df of [-1, 1]) {
            const nf = f + df;
            if (nf < 0 || nf > 7) continue;
            const targetSq = nextR * 8 + nf;
            const target = this.board[targetSq];
            if (target && target.color === enemy) {
              if (nextR === promoRank) {
                for (const pr of ['q', 'r', 'b', 'n'] as PieceType[]) {
                  pseudo.push({
                    from: sq, to: targetSq, piece: 'p', color,
                    captured: target.type, capturedSquare: targetSq, promotion: pr,
                  });
                }
              } else {
                pseudo.push({
                  from: sq, to: targetSq, piece: 'p', color,
                  captured: target.type, capturedSquare: targetSq,
                });
              }
            } else if (this.enPassant === targetSq) {
              const epCapSq = r * 8 + nf;
              const epPawn = this.board[epCapSq];
              if (epPawn && epPawn.color === enemy && epPawn.type === 'p') {
                pseudo.push({
                  from: sq, to: targetSq, piece: 'p', color,
                  captured: 'p', capturedSquare: epCapSq, isEnPassant: true,
                });
              }
            }
          }
        }
      } else if (p.type === 'n') {
        const deltas = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
        for (const [dr, df] of deltas) {
          const nr = r + dr;
          const nf = f + df;
          if (nr < 0 || nr > 7 || nf < 0 || nf > 7) continue;
          const tSq = nr * 8 + nf;
          const target = this.board[tSq];
          if (!target) {
            if (!capturesOnly) pseudo.push({ from: sq, to: tSq, piece: 'n', color });
          } else if (target.color === enemy) {
            pseudo.push({ from: sq, to: tSq, piece: 'n', color, captured: target.type, capturedSquare: tSq });
          }
        }
      } else if (p.type === 'b' || p.type === 'r' || p.type === 'q') {
        const dirs: number[][] = [];
        if (p.type === 'b' || p.type === 'q') dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
        if (p.type === 'r' || p.type === 'q') dirs.push([1, 0], [-1, 0], [0, 1], [0, -1]);
        for (const [dr, df] of dirs) {
          let nr = r + dr;
          let nf = f + df;
          while (nr >= 0 && nr < 8 && nf >= 0 && nf < 8) {
            const tSq = nr * 8 + nf;
            const target = this.board[tSq];
            if (!target) {
              if (!capturesOnly) pseudo.push({ from: sq, to: tSq, piece: p.type, color });
            } else {
              if (target.color === enemy) {
                pseudo.push({ from: sq, to: tSq, piece: p.type, color, captured: target.type, capturedSquare: tSq });
              }
              break;
            }
            nr += dr;
            nf += df;
          }
        }
      } else if (p.type === 'k') {
        for (let dr = -1; dr <= 1; dr++) {
          for (let df = -1; df <= 1; df++) {
            if (dr === 0 && df === 0) continue;
            const nr = r + dr;
            const nf = f + df;
            if (nr < 0 || nr > 7 || nf < 0 || nf > 7) continue;
            const tSq = nr * 8 + nf;
            const target = this.board[tSq];
            if (!target) {
              if (!capturesOnly) pseudo.push({ from: sq, to: tSq, piece: 'k', color });
            } else if (target.color === enemy) {
              pseudo.push({ from: sq, to: tSq, piece: 'k', color, captured: target.type, capturedSquare: tSq });
            }
          }
        }

        // Castling
        if (!capturesOnly && !this.isSquareAttacked(sq, enemy)) {
          if (color === 'w' && sq === 4) {
            if (this.castling.wK && !this.board[5] && !this.board[6] &&
                this.board[7]?.type === 'r' && this.board[7]?.color === 'w' &&
                !this.isSquareAttacked(5, 'b') && !this.isSquareAttacked(6, 'b')) {
              pseudo.push({ from: 4, to: 6, piece: 'k', color: 'w', isCastleKing: true });
            }
            if (this.castling.wQ && !this.board[3] && !this.board[2] && !this.board[1] &&
                this.board[0]?.type === 'r' && this.board[0]?.color === 'w' &&
                !this.isSquareAttacked(3, 'b') && !this.isSquareAttacked(2, 'b')) {
              pseudo.push({ from: 4, to: 2, piece: 'k', color: 'w', isCastleQueen: true });
            }
          } else if (color === 'b' && sq === 60) {
            if (this.castling.bK && !this.board[61] && !this.board[62] &&
                this.board[63]?.type === 'r' && this.board[63]?.color === 'b' &&
                !this.isSquareAttacked(61, 'w') && !this.isSquareAttacked(62, 'w')) {
              pseudo.push({ from: 60, to: 62, piece: 'k', color: 'b', isCastleKing: true });
            }
            if (this.castling.bQ && !this.board[59] && !this.board[58] && !this.board[57] &&
                this.board[56]?.type === 'r' && this.board[56]?.color === 'b' &&
                !this.isSquareAttacked(59, 'w') && !this.isSquareAttacked(58, 'w')) {
              pseudo.push({ from: 60, to: 58, piece: 'k', color: 'b', isCastleQueen: true });
            }
          }
        }
      }
    }

    // Filter moves that leave own king in check
    const legal: ChessMove[] = [];
    for (const m of pseudo) {
      this.makeMoveInternal(m);
      if (!this.isInCheck(color)) {
        legal.push(m);
      }
      this.undoMoveInternal();
    }
    return legal;
  }

  public makeMoveInternal(move: ChessMove): void {
    const movedPiece = this.board[move.from]!;
    const capSq = move.capturedSquare ?? move.to;
    const capturedPiece = move.captured ? this.board[capSq] : null;

    this.undoStack.push({
      move,
      movedPiece,
      capturedPiece,
      capturedSq: capSq,
      castling: { ...this.castling },
      enPassant: this.enPassant,
      halfMoveClock: this.halfMoveClock,
      fullMoveNumber: this.fullMoveNumber,
      prevType: movedPiece.type,
    });

    this.board[move.from] = null;
    if (move.isEnPassant) {
      this.board[capSq] = null;
    }
    if (move.promotion) {
      movedPiece.type = move.promotion;
    }
    this.board[move.to] = movedPiece;

    // Castling rook shift
    if (move.isCastleKing) {
      const rookFrom = move.color === 'w' ? 7 : 63;
      const rookTo = move.color === 'w' ? 5 : 61;
      this.board[rookTo] = this.board[rookFrom];
      this.board[rookFrom] = null;
    } else if (move.isCastleQueen) {
      const rookFrom = move.color === 'w' ? 0 : 56;
      const rookTo = move.color === 'w' ? 3 : 59;
      this.board[rookTo] = this.board[rookFrom];
      this.board[rookFrom] = null;
    }

    // Update castling rights
    if (move.from === 4 || move.to === 4) { this.castling.wK = false; this.castling.wQ = false; }
    if (move.from === 60 || move.to === 60) { this.castling.bK = false; this.castling.bQ = false; }
    if (move.from === 0 || move.to === 0) this.castling.wQ = false;
    if (move.from === 7 || move.to === 7) this.castling.wK = false;
    if (move.from === 56 || move.to === 56) this.castling.bQ = false;
    if (move.from === 63 || move.to === 63) this.castling.bK = false;

    // En passant square
    if (move.piece === 'p' && Math.abs(move.to - move.from) === 16) {
      this.enPassant = (move.from + move.to) >> 1;
    } else {
      this.enPassant = null;
    }

    this.halfMoveClock = (move.piece === 'p' || move.captured) ? 0 : this.halfMoveClock + 1;
    if (this.turn === 'b') this.fullMoveNumber++;
    this.turn = oppositeColor(this.turn);
  }

  public undoMoveInternal(): void {
    const st = this.undoStack.pop();
    if (!st) return;
    const { move, movedPiece, capturedPiece, capturedSq } = st;

    this.turn = move.color;
    this.castling = st.castling;
    this.enPassant = st.enPassant;
    this.halfMoveClock = st.halfMoveClock;
    this.fullMoveNumber = st.fullMoveNumber;

    movedPiece.type = st.prevType;
    this.board[move.from] = movedPiece;
    this.board[move.to] = null;
    if (capturedPiece) {
      this.board[capturedSq] = capturedPiece;
    }

    if (move.isCastleKing) {
      const rookFrom = move.color === 'w' ? 7 : 63;
      const rookTo = move.color === 'w' ? 5 : 61;
      this.board[rookFrom] = this.board[rookTo];
      this.board[rookTo] = null;
    } else if (move.isCastleQueen) {
      const rookFrom = move.color === 'w' ? 0 : 56;
      const rookTo = move.color === 'w' ? 3 : 59;
      this.board[rookFrom] = this.board[rookTo];
      this.board[rookTo] = null;
    }
  }

  public commitMove(move: ChessMove): ChessMove {
    const san = this.formatSAN(move);
    const committed: ChessMove = { ...move, san };
    this.makeMoveInternal(committed);
    this.history.push(committed);
    this.recordPosition();
    return committed;
  }

  private formatSAN(move: ChessMove): string {
    let s = '';
    if (move.isCastleKing) {
      s = 'O-O';
    } else if (move.isCastleQueen) {
      s = 'O-O-O';
    } else {
      if (move.piece !== 'p') {
        s += move.piece.toUpperCase();
      } else if (move.captured) {
        s += String.fromCharCode(97 + (move.from & 7));
      }
      if (move.captured) s += 'x';
      s += sqToAlgebraic(move.to);
      if (move.promotion) s += '=' + move.promotion.toUpperCase();
    }

    this.makeMoveInternal(move);
    const inCheck = this.isInCheck(this.turn);
    const replies = this.generateLegalMoves(this.turn);
    this.undoMoveInternal();

    if (inCheck) {
      s += replies.length === 0 ? '#' : '+';
    }
    return s;
  }

  public getGameStatus(): { over: boolean; winner: Color | 'draw' | null; reason: string } {
    const legal = this.generateLegalMoves(this.turn);
    if (legal.length === 0) {
      if (this.isInCheck(this.turn)) {
        const winner = oppositeColor(this.turn);
        return { over: true, winner, reason: winner === 'w' ? 'Checkmate! You defeated the phantom.' : 'Checkmate.' };
      }
      return { over: true, winner: 'draw', reason: 'Stalemate.' };
    }
    if (this.halfMoveClock >= 100) {
      return { over: true, winner: 'draw', reason: 'Draw by 50-move rule.' };
    }
    const key = this.getPositionKey();
    if ((this.positionCounts.get(key) ?? 0) >= 3) {
      return { over: true, winner: 'draw', reason: 'Draw by threefold repetition.' };
    }
    if (this.isInsufficientMaterial()) {
      return { over: true, winner: 'draw', reason: 'Draw by insufficient material.' };
    }
    return { over: false, winner: null, reason: '' };
  }

  private isInsufficientMaterial(): boolean {
    const pieces: Piece[] = [];
    for (let i = 0; i < 64; i++) {
      const p = this.board[i];
      if (p && p.type !== 'k') pieces.push(p);
    }
    if (pieces.length === 0) return true;
    if (pieces.length === 1 && (pieces[0].type === 'n' || pieces[0].type === 'b')) return true;
    return false;
  }

  // Evaluate from perspective of side to move (material + PST + phase-aware king safety + development + pawn structure)
  public evaluate(): number {
    let whiteScore = 0;
    let blackScore = 0;
    let whiteNonPawnMat = 0;
    let blackNonPawnMat = 0;
    let whiteBishops = 0;
    let blackBishops = 0;
    let whiteKingSq = -1;
    let blackKingSq = -1;
    let whiteUndevelopedMinors = 0;
    let blackUndevelopedMinors = 0;
    let whiteQueenSq = -1;
    let blackQueenSq = -1;

    const whitePawnsPerFile = [0, 0, 0, 0, 0, 0, 0, 0];
    const blackPawnsPerFile = [0, 0, 0, 0, 0, 0, 0, 0];
    const whitePawnMaxRank = [-1, -1, -1, -1, -1, -1, -1, -1];
    const blackPawnMinRank = [8, 8, 8, 8, 8, 8, 8, 8];

    for (let sq = 0; sq < 64; sq++) {
      const p = this.board[sq];
      if (!p) continue;
      const r = sq >> 3;
      const f = sq & 7;
      const val = PIECE_VALUES[p.type];
      if (p.color === 'w') {
        if (p.type === 'k') {
          whiteKingSq = sq;
          whiteScore += val;
        } else {
          const idx = (7 - r) * 8 + f;
          whiteScore += val + PST_MAP[p.type][idx];
          if (p.type !== 'p') whiteNonPawnMat += val;
          if (p.type === 'b') whiteBishops++;
          else if (p.type === 'q') whiteQueenSq = sq;
          else if (p.type === 'p') {
            whitePawnsPerFile[f]++;
            if (r > whitePawnMaxRank[f]) whitePawnMaxRank[f] = r;
          }
          if (r === 0 && (p.type === 'n' || p.type === 'b')) {
            whiteUndevelopedMinors++;
          }
        }
      } else {
        if (p.type === 'k') {
          blackKingSq = sq;
          blackScore += val;
        } else {
          const idx = r * 8 + f;
          blackScore += val + PST_MAP[p.type][idx];
          if (p.type !== 'p') blackNonPawnMat += val;
          if (p.type === 'b') blackBishops++;
          else if (p.type === 'q') blackQueenSq = sq;
          else if (p.type === 'p') {
            blackPawnsPerFile[f]++;
            if (r < blackPawnMinRank[f]) blackPawnMinRank[f] = r;
          }
          if (r === 7 && (p.type === 'n' || p.type === 'b')) {
            blackUndevelopedMinors++;
          }
        }
      }
    }

    const isEndgame =
      (whiteQueenSq < 0 && blackQueenSq < 0) ||
      (whiteNonPawnMat <= 1400 && blackNonPawnMat <= 1400);

    // Phase-aware King PST + castled pawn shield in middlegame
    if (whiteKingSq >= 0) {
      const r = whiteKingSq >> 3;
      const f = whiteKingSq & 7;
      const idx = (7 - r) * 8 + f;
      whiteScore += isEndgame ? PST_KING_ENDGAME[idx] : PST_KING[idx];
      if (!isEndgame && r === 0 && (f >= 5 || f <= 2)) {
        const shieldFiles = f >= 5 ? [5, 6, 7] : [0, 1, 2];
        for (const sf of shieldFiles) {
          const p2 = this.board[8 + sf];
          const p3 = this.board[16 + sf];
          if (p2 && p2.color === 'w' && p2.type === 'p') whiteScore += 10;
          else if (p3 && p3.color === 'w' && p3.type === 'p') whiteScore += 5;
        }
      }
    }
    if (blackKingSq >= 0) {
      const r = blackKingSq >> 3;
      const f = blackKingSq & 7;
      const idx = r * 8 + f;
      blackScore += isEndgame ? PST_KING_ENDGAME[idx] : PST_KING[idx];
      if (!isEndgame && r === 7 && (f >= 5 || f <= 2)) {
        const shieldFiles = f >= 5 ? [5, 6, 7] : [0, 1, 2];
        for (const sf of shieldFiles) {
          const p7 = this.board[48 + sf];
          const p6 = this.board[40 + sf];
          if (p7 && p7.color === 'b' && p7.type === 'p') blackScore += 10;
          else if (p6 && p6.color === 'b' && p6.type === 'p') blackScore += 5;
        }
      }
    }

    // Opening development & early queen discipline (prevents aimless wandering)
    if (!isEndgame) {
      whiteScore -= whiteUndevelopedMinors * 8;
      blackScore -= blackUndevelopedMinors * 8;
      if (whiteQueenSq >= 0 && (whiteQueenSq >> 3) >= 2 && whiteUndevelopedMinors >= 3) {
        whiteScore -= 24;
      }
      if (blackQueenSq >= 0 && (blackQueenSq >> 3) <= 5 && blackUndevelopedMinors >= 3) {
        blackScore -= 24;
      }
    }

    // Bishop pair bonus
    if (whiteBishops >= 2) whiteScore += 36;
    if (blackBishops >= 2) blackScore += 36;

    // Doubled & isolated pawn structure
    for (let f = 0; f < 8; f++) {
      if (whitePawnsPerFile[f] > 1) whiteScore -= (whitePawnsPerFile[f] - 1) * 12;
      if (blackPawnsPerFile[f] > 1) blackScore -= (blackPawnsPerFile[f] - 1) * 12;

      if (whitePawnsPerFile[f] > 0) {
        const left = f > 0 ? whitePawnsPerFile[f - 1] : 0;
        const right = f < 7 ? whitePawnsPerFile[f + 1] : 0;
        if (left === 0 && right === 0) whiteScore -= 10;
      }
      if (blackPawnsPerFile[f] > 0) {
        const left = f > 0 ? blackPawnsPerFile[f - 1] : 0;
        const right = f < 7 ? blackPawnsPerFile[f + 1] : 0;
        if (left === 0 && right === 0) blackScore -= 10;
      }
    }

    // Rook open/semi-open files & passed pawn bonuses
    for (let sq = 0; sq < 64; sq++) {
      const p = this.board[sq];
      if (!p) continue;
      const r = sq >> 3;
      const f = sq & 7;
      if (p.type === 'r') {
        if (p.color === 'w') {
          if (whitePawnsPerFile[f] === 0) whiteScore += blackPawnsPerFile[f] === 0 ? 22 : 11;
        } else {
          if (blackPawnsPerFile[f] === 0) blackScore += whitePawnsPerFile[f] === 0 ? 22 : 11;
        }
      } else if (p.type === 'p') {
        if (p.color === 'w') {
          const blocked =
            (f > 0 && blackPawnMinRank[f - 1] > r && blackPawnMinRank[f - 1] < 8) ||
            (blackPawnMinRank[f] > r && blackPawnMinRank[f] < 8) ||
            (f < 7 && blackPawnMinRank[f + 1] > r && blackPawnMinRank[f + 1] < 8);
          if (!blocked && r >= 3) whiteScore += (r - 2) * (isEndgame ? 20 : 14);
        } else {
          const blocked =
            (f > 0 && whitePawnMaxRank[f - 1] < r && whitePawnMaxRank[f - 1] >= 0) ||
            (whitePawnMaxRank[f] < r && whitePawnMaxRank[f] >= 0) ||
            (f < 7 && whitePawnMaxRank[f + 1] < r && whitePawnMaxRank[f + 1] >= 0);
          if (!blocked && r <= 4) blackScore += (5 - r) * (isEndgame ? 20 : 14);
        }
      }
    }

    const diff = whiteScore - blackScore;
    return this.turn === 'w' ? diff : -diff;
  }

  private tt = new Map<string, { depth: number; score: number; flag: 0 | 1 | 2; bestKey: number }>();
  private killerMoves: number[][] = Array.from({ length: 16 }, () => [-1, -1]);
  private nodesSearched = 0;
  private searchAborted = false;

  private moveKey(m: ChessMove): number {
    return (m.from << 6) | m.to;
  }

  private orderMoves(moves: ChessMove[], ttBestKey = -1, ply = 0): ChessMove[] {
    const killers = ply < this.killerMoves.length ? this.killerMoves[ply] : null;
    return moves.sort((a, b) => {
      const kA = this.moveKey(a);
      const kB = this.moveKey(b);
      if (kA === ttBestKey) return -1;
      if (kB === ttBestKey) return 1;

      const scoreA =
        (a.captured ? 10 * PIECE_VALUES[a.captured] - PIECE_VALUES[a.piece] + 10000 : 0) +
        (a.promotion ? 8500 : 0) +
        (killers && (kA === killers[0] || kA === killers[1]) ? 5000 : 0) +
        (a.isCastleKing || a.isCastleQueen ? 60 : 0);
      const scoreB =
        (b.captured ? 10 * PIECE_VALUES[b.captured] - PIECE_VALUES[b.piece] + 10000 : 0) +
        (b.promotion ? 8500 : 0) +
        (killers && (kB === killers[0] || kB === killers[1]) ? 5000 : 0) +
        (b.isCastleKing || b.isCastleQueen ? 60 : 0);
      return scoreB - scoreA;
    });
  }

  private quiescence(alpha: number, beta: number, qDepth: number, deadline: number): number {
    this.nodesSearched++;
    if ((this.nodesSearched & 1023) === 0 && performance.now() > deadline) {
      this.searchAborted = true;
      return alpha;
    }

    const standPat = this.evaluate();
    if (standPat >= beta) return beta;
    if (alpha < standPat) alpha = standPat;
    if (qDepth <= 0) return alpha;

    const captures = this.orderMoves(this.generateLegalMoves(this.turn, true));
    for (const move of captures) {
      this.makeMoveInternal(move);
      const score = -this.quiescence(-beta, -alpha, qDepth - 1, deadline);
      this.undoMoveInternal();
      if (this.searchAborted) return alpha;
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }

  private negamax(
    depth: number,
    alpha: number,
    beta: number,
    deadline: number,
    ply: number,
    maxQDepth: number,
    useTT: boolean,
    maxCheckExtPly = 10
  ): number {
    this.nodesSearched++;
    if ((this.nodesSearched & 1023) === 0 && performance.now() > deadline) {
      this.searchAborted = true;
      return this.evaluate();
    }

    const alphaOrig = alpha;
    let ttBestKey = -1;
    let posKey = '';

    if (useTT || ply > 0) {
      posKey = this.getPositionKey();
      // Avoid accidental threefold repetition when ahead (or take it when losing)
      if (ply > 0 && (this.positionCounts.get(posKey) ?? 0) >= 2) {
        return 0;
      }
      if (useTT) {
        const entry = this.tt.get(posKey);
        if (entry) {
          ttBestKey = entry.bestKey;
          if (entry.depth >= depth) {
            if (entry.flag === 0) return entry.score;
            if (entry.flag === 1 && entry.score > alpha) alpha = entry.score;
            else if (entry.flag === 2 && entry.score < beta) beta = entry.score;
            if (alpha >= beta) return entry.score;
          }
        }
      }
    }

    const inCheck = this.isInCheck(this.turn);
    // Check extension so forced mate sequences and tactical checks are not missed
    const effDepth = inCheck && ply < maxCheckExtPly ? depth + 1 : depth;

    if (effDepth <= 0) {
      return this.quiescence(alpha, beta, maxQDepth, deadline);
    }

    const moves = this.orderMoves(this.generateLegalMoves(this.turn), ttBestKey, ply);
    if (moves.length === 0) {
      if (inCheck) {
        return -100000 + ply; // prefer faster mates
      }
      return 0; // stalemate
    }

    let best = -Infinity;
    let bestKey = this.moveKey(moves[0]);

    for (const m of moves) {
      this.makeMoveInternal(m);
      const score = -this.negamax(
        effDepth - 1,
        -beta,
        -alpha,
        deadline,
        ply + 1,
        maxQDepth,
        useTT,
        maxCheckExtPly
      );
      this.undoMoveInternal();

      if (this.searchAborted) return best === -Infinity ? this.evaluate() : best;

      if (score > best) {
        best = score;
        bestKey = this.moveKey(m);
      }
      if (score > alpha) alpha = score;
      if (alpha >= beta) {
        // Record quiet killer move for stronger pruning
        if (!m.captured && ply < this.killerMoves.length) {
          const mk = this.moveKey(m);
          if (this.killerMoves[ply][0] !== mk) {
            this.killerMoves[ply][1] = this.killerMoves[ply][0];
            this.killerMoves[ply][0] = mk;
          }
        }
        break;
      }
    }

    if (useTT && !this.searchAborted && Math.abs(best) < 90000) {
      if (this.tt.size > 65000) this.tt.clear();
      const flag: 0 | 1 | 2 = best <= alphaOrig ? 2 : best >= beta ? 1 : 0;
      this.tt.set(posKey, { depth: effDepth, score: best, flag, bestKey });
    }

    return best;
  }

  private pickBookMove(candidates: string[] | undefined, legalMoves: ChessMove[]): ChessMove | null {
    if (!candidates || candidates.length === 0) return null;
    const legalMatches: ChessMove[] = [];
    for (const uci of candidates) {
      const from = algebraicToSq(uci.slice(0, 2));
      const to = algebraicToSq(uci.slice(2, 4));
      const match = legalMoves.find((m) => m.from === from && m.to === to);
      if (match) legalMatches.push(match);
    }
    if (legalMatches.length === 0) return null;
    return legalMatches[Math.floor(Math.random() * legalMatches.length)];
  }

  /** Solid club-level (~1200 Elo) opening repertoire for Round One Levy (Black). */
  private lookupLevyBook(legalMoves: ChessMove[]): ChessMove | null {
    if (this.turn !== 'b') return null;
    const ply = this.history.length;
    if (ply === 1) {
      const w1 = `${sqToAlgebraic(this.history[0].from)}${sqToAlgebraic(this.history[0].to)}`;
      const book1: Record<string, string[]> = {
        e2e4: ['e7e5', 'e7e5', 'c7c6', 'e7e6'],
        d2d4: ['d7d5', 'd7d5', 'g8f6'],
        c2c4: ['e7e5', 'g8f6'],
        g1f3: ['d7d5', 'g8f6'],
        b2b3: ['e7e5', 'd7d5'],
        f2f4: ['d7d5'],
        b1c3: ['d7d5', 'e7e5'],
      };
      return this.pickBookMove(book1[w1], legalMoves);
    } else if (ply === 3) {
      const seq = this.history.map((h) => `${sqToAlgebraic(h.from)}${sqToAlgebraic(h.to)}`).join(' ');
      const book2: Record<string, string[]> = {
        'e2e4 e7e5 g1f3': ['b8c6', 'g8f6'],
        'e2e4 e7e5 f1c4': ['g8f6', 'f8c5', 'b8c6'],
        'e2e4 e7e5 b1c3': ['g8f6', 'b8c6'],
        'e2e4 e7e5 d2d4': ['e5d4'],
        'e2e4 c7c6 d2d4': ['d7d5'],
        'e2e4 c7c6 g1f3': ['d7d5'],
        'e2e4 c7c6 b1c3': ['d7d5'],
        'e2e4 e7e6 d2d4': ['d7d5'],
        'e2e4 e7e6 g1f3': ['d7d5'],
        'd2d4 d7d5 c2c4': ['e7e6', 'c7c6'],
        'd2d4 d7d5 g1f3': ['g8f6', 'e7e6'],
        'd2d4 d7d5 c1f4': ['g8f6', 'e7e6'],
        'd2d4 g8f6 c2c4': ['e7e6', 'd7d5'],
        'd2d4 g8f6 g1f3': ['d7d5', 'e7e6'],
      };
      return this.pickBookMove(book2[seq], legalMoves);
    }
    return null;
  }

  /** Sharp GM opening book responses for Mittens (Black) on early plies. */
  private lookupMittensBook(legalMoves: ChessMove[]): ChessMove | null {
    if (this.turn !== 'b') return null;
    const ply = this.history.length;
    if (ply === 1) {
      const w1 = `${sqToAlgebraic(this.history[0].from)}${sqToAlgebraic(this.history[0].to)}`;
      const bookReply: Record<string, string> = {
        e2e4: 'c7c5', // Sicilian Defense
        d2d4: 'g8f6', // Indian Defense
        c2c4: 'e7e5', // Reversed Sicilian
        g1f3: 'd7d5',
        f2f4: 'd7d5',
        b2b3: 'e7e5',
      };
      const target = bookReply[w1];
      if (target) {
        const from = algebraicToSq(target.slice(0, 2));
        const to = algebraicToSq(target.slice(2, 4));
        const match = legalMoves.find((m) => m.from === from && m.to === to);
        if (match) return match;
      }
    } else if (ply === 3) {
      const seq = this.history.map((h) => `${sqToAlgebraic(h.from)}${sqToAlgebraic(h.to)}`).join(' ');
      const book2: Record<string, string> = {
        'e2e4 c7c5 g1f3': 'd7d6',
        'e2e4 c7c5 b1c3': 'b8c6',
        'e2e4 c7c5 f1c4': 'e7e6',
        'd2d4 g8f6 c2c4': 'e7e6',
        'd2d4 g8f6 g1f3': 'd7d5',
      };
      const target = book2[seq];
      if (target) {
        const from = algebraicToSq(target.slice(0, 2));
        const to = algebraicToSq(target.slice(2, 4));
        const match = legalMoves.find((m) => m.from === from && m.to === to);
        if (match) return match;
      }
    }
    return null;
  }

  public findBestMove(difficulty: Difficulty = 'standard'): { move: ChessMove | null; score: number } {
    const moves = this.orderMoves(this.generateLegalMoves(this.turn));
    if (moves.length === 0) return { move: null, score: 0 };
    if (moves.length === 1) return { move: moves[0], score: this.evaluate() };

    if (difficulty === 'mittens') {
      const bookMove = this.lookupMittensBook(moves);
      if (bookMove) {
        return { move: bookMove, score: this.evaluate() };
      }
    } else {
      const bookMove = this.lookupLevyBook(moves);
      if (bookMove) {
        return { move: bookMove, score: this.evaluate() };
      }
    }

    // Difficulty calibration:
    // - standard (Levy Round One, ~1200 Elo): depth 4 + quiescence + TT so he spots basic tactics,
    //   avoids hanging pieces, and develops cleanly, with modest root imprecision on quiet near-equal
    //   moves so intermediate players can outplay him and reach Round Two.
    // - ruthless (Levy harder option, ~1500 Elo): depth 5 + TT, near-exact move choice.
    // - mittens (Round Two, maxed-out): depth 7 + TT + deep check extensions + zero noise.
    const isMittens = difficulty === 'mittens';
    const isStandard = difficulty === 'standard';
    const maxDepth = isMittens ? 7 : isStandard ? 4 : 5;
    const budgetMs = isMittens ? 650 : isStandard ? 360 : 450;
    const maxQDepth = isMittens ? 6 : isStandard ? 5 : 6;
    const maxCheckExtPly = isMittens ? 10 : isStandard ? 6 : 8;
    const deadline = performance.now() + budgetMs;

    this.nodesSearched = 0;
    this.searchAborted = false;
    for (let i = 0; i < this.killerMoves.length; i++) {
      this.killerMoves[i][0] = -1;
      this.killerMoves[i][1] = -1;
    }

    let bestMove = moves[0];
    let bestScore = -Infinity;
    let lastCompletedScores: { move: ChessMove; score: number }[] = [];
    const rootWindow = isStandard ? 55 : difficulty === 'ruthless' ? 18 : 0;

    // Iterative deepening from depth 1..maxDepth
    for (let d = 1; d <= maxDepth; d++) {
      // Search previous iteration's best move first for maximal alpha-beta cutoffs
      const ordered = this.orderMoves([...moves], this.moveKey(bestMove), 0);
      let iterBestMove = ordered[0];
      let iterBestScore = -Infinity;
      let alpha = -Infinity;
      const beta = Infinity;
      const iterScores: { move: ChessMove; score: number }[] = [];

      for (const m of ordered) {
        this.makeMoveInternal(m);
        const searchAlpha = alpha === -Infinity ? -Infinity : alpha - rootWindow;
        const score = -this.negamax(
          d - 1,
          -beta,
          -searchAlpha,
          deadline,
          1,
          maxQDepth,
          true,
          maxCheckExtPly
        );
        this.undoMoveInternal();

        if (this.searchAborted && d > 1) break;

        iterScores.push({ move: m, score });
        if (score > iterBestScore) {
          iterBestScore = score;
          iterBestMove = m;
        }
        if (score > alpha) alpha = score;
        if (performance.now() > deadline && d > 1) {
          this.searchAborted = true;
          break;
        }
      }

      if (!this.searchAborted || d === 1) {
        bestMove = iterBestMove;
        bestScore = iterBestScore;
        lastCompletedScores = iterScores;
      }
      if (this.searchAborted || performance.now() > deadline) break;
      // Early stop if forced mate found
      if (bestScore > 90000) break;
    }

    // Calibrated ~1200 Elo human-like positional imprecision for Levy (standard):
    // Never miss a forced mate or blunder material (>45 cp), but occasionally pick a sound
    // near-equal alternative so Levy plays like a solid 1200 club player rather than a sterile engine.
    if (isStandard && bestScore < 90000 && bestScore > -90000 && lastCompletedScores.length > 1) {
      const viable = lastCompletedScores.filter((entry) => entry.score >= bestScore - 45);
      if (viable.length > 1) {
        let picked = viable[0];
        let pickedNoisy = -Infinity;
        for (const entry of viable) {
          const noisy = entry.score + (Math.random() - 0.5) * 42;
          if (noisy > pickedNoisy) {
            pickedNoisy = noisy;
            picked = entry;
          }
        }
        bestMove = picked.move;
        bestScore = picked.score;
      }
    } else if (difficulty === 'ruthless' && bestScore < 90000 && lastCompletedScores.length > 1) {
      const viable = lastCompletedScores.filter((entry) => entry.score >= bestScore - 12);
      if (viable.length > 1) {
        const picked = viable[Math.floor(Math.random() * viable.length)];
        bestMove = picked.move;
        bestScore = picked.score;
      }
    }

    return { move: bestMove, score: bestScore };
  }

  /** Evaluates how good the player's last move was (detects blunders or daring sacrifices). */
  public classifyPlayerMove(prevEvalWhite: number, postEvalWhite: number, move: ChessMove): 'blunder' | 'sacrifice' | 'normal' {
    const drop = prevEvalWhite - postEvalWhite;
    if (drop > 210) return 'blunder';
    // Daring sacrifice: moving a heavy/minor piece onto an attacked square
    if ((move.piece === 'q' || move.piece === 'r' || move.piece === 'b' || move.piece === 'n') &&
        this.isSquareAttacked(move.to, 'b') &&
        !move.captured) {
      return 'sacrifice';
    }
    return 'normal';
  }
}
