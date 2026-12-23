// src/main.ts
import * as THREE4 from "three";

// src/chess/engine.ts
var PIECE_VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 2e4
};
var PST_PAWN = [
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  50,
  50,
  50,
  50,
  50,
  50,
  50,
  50,
  10,
  10,
  20,
  30,
  30,
  20,
  10,
  10,
  5,
  5,
  10,
  27,
  27,
  10,
  5,
  5,
  0,
  0,
  0,
  24,
  24,
  0,
  0,
  0,
  5,
  -5,
  -10,
  0,
  0,
  -10,
  -5,
  5,
  5,
  10,
  10,
  -22,
  -22,
  10,
  10,
  5,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
];
var PST_KNIGHT = [
  -50,
  -40,
  -30,
  -30,
  -30,
  -30,
  -40,
  -50,
  -40,
  -20,
  0,
  0,
  0,
  0,
  -20,
  -40,
  -30,
  0,
  10,
  15,
  15,
  10,
  0,
  -30,
  -30,
  5,
  15,
  20,
  20,
  15,
  5,
  -30,
  -30,
  0,
  15,
  20,
  20,
  15,
  0,
  -30,
  -30,
  5,
  10,
  15,
  15,
  10,
  5,
  -30,
  -40,
  -20,
  0,
  5,
  5,
  0,
  -20,
  -40,
  -50,
  -40,
  -30,
  -30,
  -30,
  -30,
  -40,
  -50
];
var PST_BISHOP = [
  -20,
  -10,
  -10,
  -10,
  -10,
  -10,
  -10,
  -20,
  -10,
  0,
  0,
  0,
  0,
  0,
  0,
  -10,
  -10,
  0,
  5,
  10,
  10,
  5,
  0,
  -10,
  -10,
  5,
  5,
  10,
  10,
  5,
  5,
  -10,
  -10,
  0,
  10,
  10,
  10,
  10,
  0,
  -10,
  -10,
  10,
  10,
  10,
  10,
  10,
  10,
  -10,
  -10,
  5,
  0,
  0,
  0,
  0,
  5,
  -10,
  -20,
  -10,
  -10,
  -10,
  -10,
  -10,
  -10,
  -20
];
var PST_ROOK = [
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  5,
  10,
  10,
  10,
  10,
  10,
  10,
  5,
  -5,
  0,
  0,
  0,
  0,
  0,
  0,
  -5,
  -5,
  0,
  0,
  0,
  0,
  0,
  0,
  -5,
  -5,
  0,
  0,
  0,
  0,
  0,
  0,
  -5,
  -5,
  0,
  0,
  0,
  0,
  0,
  0,
  -5,
  -5,
  0,
  0,
  0,
  0,
  0,
  0,
  -5,
  0,
  0,
  0,
  5,
  5,
  0,
  0,
  0
];
var PST_QUEEN = [
  -20,
  -10,
  -10,
  -5,
  -5,
  -10,
  -10,
  -20,
  -10,
  0,
  0,
  0,
  0,
  0,
  0,
  -10,
  -10,
  0,
  5,
  5,
  5,
  5,
  0,
  -10,
  -5,
  0,
  5,
  5,
  5,
  5,
  0,
  -5,
  0,
  0,
  5,
  5,
  5,
  5,
  0,
  -5,
  -10,
  5,
  5,
  5,
  5,
  5,
  0,
  -10,
  -10,
  0,
  5,
  0,
  0,
  0,
  0,
  -10,
  -20,
  -10,
  -10,
  -5,
  -5,
  -10,
  -10,
  -20
];
var PST_KING = [
  -30,
  -40,
  -40,
  -50,
  -50,
  -40,
  -40,
  -30,
  -30,
  -40,
  -40,
  -50,
  -50,
  -40,
  -40,
  -30,
  -30,
  -40,
  -40,
  -50,
  -50,
  -40,
  -40,
  -30,
  -30,
  -40,
  -40,
  -50,
  -50,
  -40,
  -40,
  -30,
  -20,
  -30,
  -30,
  -40,
  -40,
  -30,
  -30,
  -20,
  -10,
  -20,
  -20,
  -20,
  -20,
  -20,
  -20,
  -10,
  20,
  20,
  0,
  0,
  0,
  0,
  20,
  20,
  20,
  30,
  10,
  0,
  0,
  10,
  30,
  20
];
var PST_KING_ENDGAME = [
  -50,
  -40,
  -30,
  -20,
  -20,
  -30,
  -40,
  -50,
  -30,
  -20,
  -10,
  0,
  0,
  -10,
  -20,
  -30,
  -30,
  -10,
  20,
  30,
  30,
  20,
  -10,
  -30,
  -30,
  -10,
  30,
  40,
  40,
  30,
  -10,
  -30,
  -30,
  -10,
  30,
  40,
  40,
  30,
  -10,
  -30,
  -30,
  -10,
  20,
  30,
  30,
  20,
  -10,
  -30,
  -30,
  -30,
  0,
  0,
  0,
  0,
  -30,
  -30,
  -50,
  -30,
  -30,
  -30,
  -30,
  -30,
  -30,
  -50
];
var PST_MAP = {
  p: PST_PAWN,
  n: PST_KNIGHT,
  b: PST_BISHOP,
  r: PST_ROOK,
  q: PST_QUEEN,
  k: PST_KING
};
function sqToAlgebraic(sq) {
  const file = sq & 7;
  const rank = sq >> 3;
  return String.fromCharCode(97 + file) + String(rank + 1);
}
function algebraicToSq(str) {
  if (str.length < 2) return -1;
  const file = str.charCodeAt(0) - 97;
  const rank = parseInt(str[1], 10) - 1;
  if (file < 0 || file > 7 || rank < 0 || rank > 7) return -1;
  return rank * 8 + file;
}
function oppositeColor(c) {
  return c === "w" ? "b" : "w";
}
var ChessEngine = class {
  board = new Array(64).fill(null);
  turn = "w";
  castling = { wK: true, wQ: true, bK: true, bQ: true };
  enPassant = null;
  halfMoveClock = 0;
  fullMoveNumber = 1;
  history = [];
  undoStack = [];
  positionCounts = /* @__PURE__ */ new Map();
  constructor() {
    this.reset();
  }
  reset() {
    this.board = new Array(64).fill(null);
    this.turn = "w";
    this.castling = { wK: true, wQ: true, bK: true, bQ: true };
    this.enPassant = null;
    this.halfMoveClock = 0;
    this.fullMoveNumber = 1;
    this.history = [];
    this.undoStack = [];
    this.positionCounts.clear();
    this.tt.clear();
    const backRank = ["r", "n", "b", "q", "k", "b", "n", "r"];
    for (let f = 0; f < 8; f++) {
      this.board[f] = { id: `w_${backRank[f]}_${f}`, type: backRank[f], color: "w" };
      this.board[8 + f] = { id: `w_p_${f}`, type: "p", color: "w" };
      this.board[48 + f] = { id: `b_p_${f}`, type: "p", color: "b" };
      this.board[56 + f] = { id: `b_${backRank[f]}_${f}`, type: backRank[f], color: "b" };
    }
    this.recordPosition();
  }
  getPositionKey() {
    let s = "";
    for (let i = 0; i < 64; i++) {
      const p = this.board[i];
      s += p ? p.color === "w" ? p.type.toUpperCase() : p.type : ".";
    }
    s += `|${this.turn}|${this.castling.wK ? "K" : ""}${this.castling.wQ ? "Q" : ""}${this.castling.bK ? "k" : ""}${this.castling.bQ ? "q" : ""}|${this.enPassant ?? "-"}`;
    return s;
  }
  recordPosition() {
    const key = this.getPositionKey();
    this.positionCounts.set(key, (this.positionCounts.get(key) ?? 0) + 1);
  }
  findKing(color) {
    for (let i = 0; i < 64; i++) {
      const p = this.board[i];
      if (p && p.color === color && p.type === "k") return i;
    }
    return -1;
  }
  isSquareAttacked(sq, byColor) {
    const r = sq >> 3;
    const f = sq & 7;
    const pawnRank = byColor === "w" ? r - 1 : r + 1;
    if (pawnRank >= 0 && pawnRank < 8) {
      if (f > 0) {
        const p = this.board[pawnRank * 8 + (f - 1)];
        if (p && p.color === byColor && p.type === "p") return true;
      }
      if (f < 7) {
        const p = this.board[pawnRank * 8 + (f + 1)];
        if (p && p.color === byColor && p.type === "p") return true;
      }
    }
    const knightDeltas = [
      [-2, -1],
      [-2, 1],
      [-1, -2],
      [-1, 2],
      [1, -2],
      [1, 2],
      [2, -1],
      [2, 1]
    ];
    for (const [dr, df] of knightDeltas) {
      const nr = r + dr;
      const nf = f + df;
      if (nr >= 0 && nr < 8 && nf >= 0 && nf < 8) {
        const p = this.board[nr * 8 + nf];
        if (p && p.color === byColor && p.type === "n") return true;
      }
    }
    for (let dr = -1; dr <= 1; dr++) {
      for (let df = -1; df <= 1; df++) {
        if (dr === 0 && df === 0) continue;
        const nr = r + dr;
        const nf = f + df;
        if (nr >= 0 && nr < 8 && nf >= 0 && nf < 8) {
          const p = this.board[nr * 8 + nf];
          if (p && p.color === byColor && p.type === "k") return true;
        }
      }
    }
    const ortho = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [dr, df] of ortho) {
      let nr = r + dr;
      let nf = f + df;
      while (nr >= 0 && nr < 8 && nf >= 0 && nf < 8) {
        const p = this.board[nr * 8 + nf];
        if (p) {
          if (p.color === byColor && (p.type === "r" || p.type === "q")) return true;
          break;
        }
        nr += dr;
        nf += df;
      }
    }
    const diag = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    for (const [dr, df] of diag) {
      let nr = r + dr;
      let nf = f + df;
      while (nr >= 0 && nr < 8 && nf >= 0 && nf < 8) {
        const p = this.board[nr * 8 + nf];
        if (p) {
          if (p.color === byColor && (p.type === "b" || p.type === "q")) return true;
          break;
        }
        nr += dr;
        nf += df;
      }
    }
    return false;
  }
  isInCheck(color = this.turn) {
    const kSq = this.findKing(color);
    if (kSq < 0) return false;
    return this.isSquareAttacked(kSq, oppositeColor(color));
  }
  generateLegalMoves(color = this.turn, capturesOnly = false) {
    const pseudo = [];
    const enemy = oppositeColor(color);
    for (let sq = 0; sq < 64; sq++) {
      const p = this.board[sq];
      if (!p || p.color !== color) continue;
      const r = sq >> 3;
      const f = sq & 7;
      if (p.type === "p") {
        const dir = color === "w" ? 1 : -1;
        const startRank = color === "w" ? 1 : 6;
        const promoRank = color === "w" ? 7 : 0;
        const nextR = r + dir;
        if (!capturesOnly && nextR >= 0 && nextR < 8) {
          const fwd = nextR * 8 + f;
          if (!this.board[fwd]) {
            if (nextR === promoRank) {
              for (const pr of ["q", "r", "b", "n"]) {
                pseudo.push({ from: sq, to: fwd, piece: "p", color, promotion: pr });
              }
            } else {
              pseudo.push({ from: sq, to: fwd, piece: "p", color });
              if (r === startRank) {
                const fwd2 = (r + dir * 2) * 8 + f;
                if (!this.board[fwd2]) {
                  pseudo.push({ from: sq, to: fwd2, piece: "p", color });
                }
              }
            }
          }
        }
        if (nextR >= 0 && nextR < 8) {
          for (const df of [-1, 1]) {
            const nf = f + df;
            if (nf < 0 || nf > 7) continue;
            const targetSq = nextR * 8 + nf;
            const target = this.board[targetSq];
            if (target && target.color === enemy) {
              if (nextR === promoRank) {
                for (const pr of ["q", "r", "b", "n"]) {
                  pseudo.push({
                    from: sq,
                    to: targetSq,
                    piece: "p",
                    color,
                    captured: target.type,
                    capturedSquare: targetSq,
                    promotion: pr
                  });
                }
              } else {
                pseudo.push({
                  from: sq,
                  to: targetSq,
                  piece: "p",
                  color,
                  captured: target.type,
                  capturedSquare: targetSq
                });
              }
            } else if (this.enPassant === targetSq) {
              const epCapSq = r * 8 + nf;
              const epPawn = this.board[epCapSq];
              if (epPawn && epPawn.color === enemy && epPawn.type === "p") {
                pseudo.push({
                  from: sq,
                  to: targetSq,
                  piece: "p",
                  color,
                  captured: "p",
                  capturedSquare: epCapSq,
                  isEnPassant: true
                });
              }
            }
          }
        }
      } else if (p.type === "n") {
        const deltas = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
        for (const [dr, df] of deltas) {
          const nr = r + dr;
          const nf = f + df;
          if (nr < 0 || nr > 7 || nf < 0 || nf > 7) continue;
          const tSq = nr * 8 + nf;
          const target = this.board[tSq];
          if (!target) {
            if (!capturesOnly) pseudo.push({ from: sq, to: tSq, piece: "n", color });
          } else if (target.color === enemy) {
            pseudo.push({ from: sq, to: tSq, piece: "n", color, captured: target.type, capturedSquare: tSq });
          }
        }
      } else if (p.type === "b" || p.type === "r" || p.type === "q") {
        const dirs = [];
        if (p.type === "b" || p.type === "q") dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
        if (p.type === "r" || p.type === "q") dirs.push([1, 0], [-1, 0], [0, 1], [0, -1]);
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
      } else if (p.type === "k") {
        for (let dr = -1; dr <= 1; dr++) {
          for (let df = -1; df <= 1; df++) {
            if (dr === 0 && df === 0) continue;
            const nr = r + dr;
            const nf = f + df;
            if (nr < 0 || nr > 7 || nf < 0 || nf > 7) continue;
            const tSq = nr * 8 + nf;
            const target = this.board[tSq];
            if (!target) {
              if (!capturesOnly) pseudo.push({ from: sq, to: tSq, piece: "k", color });
            } else if (target.color === enemy) {
              pseudo.push({ from: sq, to: tSq, piece: "k", color, captured: target.type, capturedSquare: tSq });
            }
          }
        }
        if (!capturesOnly && !this.isSquareAttacked(sq, enemy)) {
          if (color === "w" && sq === 4) {
            if (this.castling.wK && !this.board[5] && !this.board[6] && this.board[7]?.type === "r" && this.board[7]?.color === "w" && !this.isSquareAttacked(5, "b") && !this.isSquareAttacked(6, "b")) {
              pseudo.push({ from: 4, to: 6, piece: "k", color: "w", isCastleKing: true });
            }
            if (this.castling.wQ && !this.board[3] && !this.board[2] && !this.board[1] && this.board[0]?.type === "r" && this.board[0]?.color === "w" && !this.isSquareAttacked(3, "b") && !this.isSquareAttacked(2, "b")) {
              pseudo.push({ from: 4, to: 2, piece: "k", color: "w", isCastleQueen: true });
            }
          } else if (color === "b" && sq === 60) {
            if (this.castling.bK && !this.board[61] && !this.board[62] && this.board[63]?.type === "r" && this.board[63]?.color === "b" && !this.isSquareAttacked(61, "w") && !this.isSquareAttacked(62, "w")) {
              pseudo.push({ from: 60, to: 62, piece: "k", color: "b", isCastleKing: true });
            }
            if (this.castling.bQ && !this.board[59] && !this.board[58] && !this.board[57] && this.board[56]?.type === "r" && this.board[56]?.color === "b" && !this.isSquareAttacked(59, "w") && !this.isSquareAttacked(58, "w")) {
              pseudo.push({ from: 60, to: 58, piece: "k", color: "b", isCastleQueen: true });
            }
          }
        }
      }
    }
    const legal = [];
    for (const m of pseudo) {
      this.makeMoveInternal(m);
      if (!this.isInCheck(color)) {
        legal.push(m);
      }
      this.undoMoveInternal();
    }
    return legal;
  }
  makeMoveInternal(move) {
    const movedPiece = this.board[move.from];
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
      prevType: movedPiece.type
    });
    this.board[move.from] = null;
    if (move.isEnPassant) {
      this.board[capSq] = null;
    }
    if (move.promotion) {
      movedPiece.type = move.promotion;
    }
    this.board[move.to] = movedPiece;
    if (move.isCastleKing) {
      const rookFrom = move.color === "w" ? 7 : 63;
      const rookTo = move.color === "w" ? 5 : 61;
      this.board[rookTo] = this.board[rookFrom];
      this.board[rookFrom] = null;
    } else if (move.isCastleQueen) {
      const rookFrom = move.color === "w" ? 0 : 56;
      const rookTo = move.color === "w" ? 3 : 59;
      this.board[rookTo] = this.board[rookFrom];
      this.board[rookFrom] = null;
    }
    if (move.from === 4 || move.to === 4) {
      this.castling.wK = false;
      this.castling.wQ = false;
    }
    if (move.from === 60 || move.to === 60) {
      this.castling.bK = false;
      this.castling.bQ = false;
    }
    if (move.from === 0 || move.to === 0) this.castling.wQ = false;
    if (move.from === 7 || move.to === 7) this.castling.wK = false;
    if (move.from === 56 || move.to === 56) this.castling.bQ = false;
    if (move.from === 63 || move.to === 63) this.castling.bK = false;
    if (move.piece === "p" && Math.abs(move.to - move.from) === 16) {
      this.enPassant = move.from + move.to >> 1;
    } else {
      this.enPassant = null;
    }
    this.halfMoveClock = move.piece === "p" || move.captured ? 0 : this.halfMoveClock + 1;
    if (this.turn === "b") this.fullMoveNumber++;
    this.turn = oppositeColor(this.turn);
  }
  undoMoveInternal() {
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
      const rookFrom = move.color === "w" ? 7 : 63;
      const rookTo = move.color === "w" ? 5 : 61;
      this.board[rookFrom] = this.board[rookTo];
      this.board[rookTo] = null;
    } else if (move.isCastleQueen) {
      const rookFrom = move.color === "w" ? 0 : 56;
      const rookTo = move.color === "w" ? 3 : 59;
      this.board[rookFrom] = this.board[rookTo];
      this.board[rookTo] = null;
    }
  }
  commitMove(move) {
    const san = this.formatSAN(move);
    const committed = { ...move, san };
    this.makeMoveInternal(committed);
    this.history.push(committed);
    this.recordPosition();
    return committed;
  }
  formatSAN(move) {
    let s = "";
    if (move.isCastleKing) {
      s = "O-O";
    } else if (move.isCastleQueen) {
      s = "O-O-O";
    } else {
      if (move.piece !== "p") {
        s += move.piece.toUpperCase();
      } else if (move.captured) {
        s += String.fromCharCode(97 + (move.from & 7));
      }
      if (move.captured) s += "x";
      s += sqToAlgebraic(move.to);
      if (move.promotion) s += "=" + move.promotion.toUpperCase();
    }
    this.makeMoveInternal(move);
    const inCheck = this.isInCheck(this.turn);
    const replies = this.generateLegalMoves(this.turn);
    this.undoMoveInternal();
    if (inCheck) {
      s += replies.length === 0 ? "#" : "+";
    }
    return s;
  }
  getGameStatus() {
    const legal = this.generateLegalMoves(this.turn);
    if (legal.length === 0) {
      if (this.isInCheck(this.turn)) {
        const winner = oppositeColor(this.turn);
        return { over: true, winner, reason: winner === "w" ? "Checkmate! You defeated the phantom." : "Checkmate." };
      }
      return { over: true, winner: "draw", reason: "Stalemate." };
    }
    if (this.halfMoveClock >= 100) {
      return { over: true, winner: "draw", reason: "Draw by 50-move rule." };
    }
    const key = this.getPositionKey();
    if ((this.positionCounts.get(key) ?? 0) >= 3) {
      return { over: true, winner: "draw", reason: "Draw by threefold repetition." };
    }
    if (this.isInsufficientMaterial()) {
      return { over: true, winner: "draw", reason: "Draw by insufficient material." };
    }
    return { over: false, winner: null, reason: "" };
  }
  isInsufficientMaterial() {
    const pieces = [];
    for (let i = 0; i < 64; i++) {
      const p = this.board[i];
      if (p && p.type !== "k") pieces.push(p);
    }
    if (pieces.length === 0) return true;
    if (pieces.length === 1 && (pieces[0].type === "n" || pieces[0].type === "b")) return true;
    return false;
  }
  // Evaluate from perspective of side to move (material + PST + phase-aware king safety + development + pawn structure)
  evaluate() {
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
      if (p.color === "w") {
        if (p.type === "k") {
          whiteKingSq = sq;
          whiteScore += val;
        } else {
          const idx = (7 - r) * 8 + f;
          whiteScore += val + PST_MAP[p.type][idx];
          if (p.type !== "p") whiteNonPawnMat += val;
          if (p.type === "b") whiteBishops++;
          else if (p.type === "q") whiteQueenSq = sq;
          else if (p.type === "p") {
            whitePawnsPerFile[f]++;
            if (r > whitePawnMaxRank[f]) whitePawnMaxRank[f] = r;
          }
          if (r === 0 && (p.type === "n" || p.type === "b")) {
            whiteUndevelopedMinors++;
          }
        }
      } else {
        if (p.type === "k") {
          blackKingSq = sq;
          blackScore += val;
        } else {
          const idx = r * 8 + f;
          blackScore += val + PST_MAP[p.type][idx];
          if (p.type !== "p") blackNonPawnMat += val;
          if (p.type === "b") blackBishops++;
          else if (p.type === "q") blackQueenSq = sq;
          else if (p.type === "p") {
            blackPawnsPerFile[f]++;
            if (r < blackPawnMinRank[f]) blackPawnMinRank[f] = r;
          }
          if (r === 7 && (p.type === "n" || p.type === "b")) {
            blackUndevelopedMinors++;
          }
        }
      }
    }
    const isEndgame = whiteQueenSq < 0 && blackQueenSq < 0 || whiteNonPawnMat <= 1400 && blackNonPawnMat <= 1400;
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
          if (p2 && p2.color === "w" && p2.type === "p") whiteScore += 10;
          else if (p3 && p3.color === "w" && p3.type === "p") whiteScore += 5;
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
          if (p7 && p7.color === "b" && p7.type === "p") blackScore += 10;
          else if (p6 && p6.color === "b" && p6.type === "p") blackScore += 5;
        }
      }
    }
    if (!isEndgame) {
      whiteScore -= whiteUndevelopedMinors * 8;
      blackScore -= blackUndevelopedMinors * 8;
      if (whiteQueenSq >= 0 && whiteQueenSq >> 3 >= 2 && whiteUndevelopedMinors >= 3) {
        whiteScore -= 24;
      }
      if (blackQueenSq >= 0 && blackQueenSq >> 3 <= 5 && blackUndevelopedMinors >= 3) {
        blackScore -= 24;
      }
    }
    if (whiteBishops >= 2) whiteScore += 36;
    if (blackBishops >= 2) blackScore += 36;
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
    for (let sq = 0; sq < 64; sq++) {
      const p = this.board[sq];
      if (!p) continue;
      const r = sq >> 3;
      const f = sq & 7;
      if (p.type === "r") {
        if (p.color === "w") {
          if (whitePawnsPerFile[f] === 0) whiteScore += blackPawnsPerFile[f] === 0 ? 22 : 11;
        } else {
          if (blackPawnsPerFile[f] === 0) blackScore += whitePawnsPerFile[f] === 0 ? 22 : 11;
        }
      } else if (p.type === "p") {
        if (p.color === "w") {
          const blocked = f > 0 && blackPawnMinRank[f - 1] > r && blackPawnMinRank[f - 1] < 8 || blackPawnMinRank[f] > r && blackPawnMinRank[f] < 8 || f < 7 && blackPawnMinRank[f + 1] > r && blackPawnMinRank[f + 1] < 8;
          if (!blocked && r >= 3) whiteScore += (r - 2) * (isEndgame ? 20 : 14);
        } else {
          const blocked = f > 0 && whitePawnMaxRank[f - 1] < r && whitePawnMaxRank[f - 1] >= 0 || whitePawnMaxRank[f] < r && whitePawnMaxRank[f] >= 0 || f < 7 && whitePawnMaxRank[f + 1] < r && whitePawnMaxRank[f + 1] >= 0;
          if (!blocked && r <= 4) blackScore += (5 - r) * (isEndgame ? 20 : 14);
        }
      }
    }
    const diff = whiteScore - blackScore;
    return this.turn === "w" ? diff : -diff;
  }
  tt = /* @__PURE__ */ new Map();
  killerMoves = Array.from({ length: 16 }, () => [-1, -1]);
  nodesSearched = 0;
  searchAborted = false;
  moveKey(m) {
    return m.from << 6 | m.to;
  }
  orderMoves(moves, ttBestKey = -1, ply = 0) {
    const killers = ply < this.killerMoves.length ? this.killerMoves[ply] : null;
    return moves.sort((a, b) => {
      const kA = this.moveKey(a);
      const kB = this.moveKey(b);
      if (kA === ttBestKey) return -1;
      if (kB === ttBestKey) return 1;
      const scoreA = (a.captured ? 10 * PIECE_VALUES[a.captured] - PIECE_VALUES[a.piece] + 1e4 : 0) + (a.promotion ? 8500 : 0) + (killers && (kA === killers[0] || kA === killers[1]) ? 5e3 : 0) + (a.isCastleKing || a.isCastleQueen ? 60 : 0);
      const scoreB = (b.captured ? 10 * PIECE_VALUES[b.captured] - PIECE_VALUES[b.piece] + 1e4 : 0) + (b.promotion ? 8500 : 0) + (killers && (kB === killers[0] || kB === killers[1]) ? 5e3 : 0) + (b.isCastleKing || b.isCastleQueen ? 60 : 0);
      return scoreB - scoreA;
    });
  }
  quiescence(alpha, beta, qDepth, deadline) {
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
  negamax(depth, alpha, beta, deadline, ply, maxQDepth, useTT, maxCheckExtPly = 10) {
    this.nodesSearched++;
    if ((this.nodesSearched & 1023) === 0 && performance.now() > deadline) {
      this.searchAborted = true;
      return this.evaluate();
    }
    const alphaOrig = alpha;
    let ttBestKey = -1;
    let posKey = "";
    if (useTT || ply > 0) {
      posKey = this.getPositionKey();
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
    const effDepth = inCheck && ply < maxCheckExtPly ? depth + 1 : depth;
    if (effDepth <= 0) {
      return this.quiescence(alpha, beta, maxQDepth, deadline);
    }
    const moves = this.orderMoves(this.generateLegalMoves(this.turn), ttBestKey, ply);
    if (moves.length === 0) {
      if (inCheck) {
        return -1e5 + ply;
      }
      return 0;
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
    if (useTT && !this.searchAborted && Math.abs(best) < 9e4) {
      if (this.tt.size > 65e3) this.tt.clear();
      const flag = best <= alphaOrig ? 2 : best >= beta ? 1 : 0;
      this.tt.set(posKey, { depth: effDepth, score: best, flag, bestKey });
    }
    return best;
  }
  pickBookMove(candidates, legalMoves) {
    if (!candidates || candidates.length === 0) return null;
    const legalMatches = [];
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
  lookupLevyBook(legalMoves) {
    if (this.turn !== "b") return null;
    const ply = this.history.length;
    if (ply === 1) {
      const w1 = `${sqToAlgebraic(this.history[0].from)}${sqToAlgebraic(this.history[0].to)}`;
      const book1 = {
        e2e4: ["e7e5", "e7e5", "c7c6", "e7e6"],
        d2d4: ["d7d5", "d7d5", "g8f6"],
        c2c4: ["e7e5", "g8f6"],
        g1f3: ["d7d5", "g8f6"],
        b2b3: ["e7e5", "d7d5"],
        f2f4: ["d7d5"],
        b1c3: ["d7d5", "e7e5"]
      };
      return this.pickBookMove(book1[w1], legalMoves);
    } else if (ply === 3) {
      const seq = this.history.map((h) => `${sqToAlgebraic(h.from)}${sqToAlgebraic(h.to)}`).join(" ");
      const book2 = {
        "e2e4 e7e5 g1f3": ["b8c6", "g8f6"],
        "e2e4 e7e5 f1c4": ["g8f6", "f8c5", "b8c6"],
        "e2e4 e7e5 b1c3": ["g8f6", "b8c6"],
        "e2e4 e7e5 d2d4": ["e5d4"],
        "e2e4 c7c6 d2d4": ["d7d5"],
        "e2e4 c7c6 g1f3": ["d7d5"],
        "e2e4 c7c6 b1c3": ["d7d5"],
        "e2e4 e7e6 d2d4": ["d7d5"],
        "e2e4 e7e6 g1f3": ["d7d5"],
        "d2d4 d7d5 c2c4": ["e7e6", "c7c6"],
        "d2d4 d7d5 g1f3": ["g8f6", "e7e6"],
        "d2d4 d7d5 c1f4": ["g8f6", "e7e6"],
        "d2d4 g8f6 c2c4": ["e7e6", "d7d5"],
        "d2d4 g8f6 g1f3": ["d7d5", "e7e6"]
      };
      return this.pickBookMove(book2[seq], legalMoves);
    }
    return null;
  }
  /** Sharp GM opening book responses for Mittens (Black) on early plies. */
  lookupMittensBook(legalMoves) {
    if (this.turn !== "b") return null;
    const ply = this.history.length;
    if (ply === 1) {
      const w1 = `${sqToAlgebraic(this.history[0].from)}${sqToAlgebraic(this.history[0].to)}`;
      const bookReply = {
        e2e4: "c7c5",
        // Sicilian Defense
        d2d4: "g8f6",
        // Indian Defense
        c2c4: "e7e5",
        // Reversed Sicilian
        g1f3: "d7d5",
        f2f4: "d7d5",
        b2b3: "e7e5"
      };
      const target = bookReply[w1];
      if (target) {
        const from = algebraicToSq(target.slice(0, 2));
        const to = algebraicToSq(target.slice(2, 4));
        const match = legalMoves.find((m) => m.from === from && m.to === to);
        if (match) return match;
      }
    } else if (ply === 3) {
      const seq = this.history.map((h) => `${sqToAlgebraic(h.from)}${sqToAlgebraic(h.to)}`).join(" ");
      const book2 = {
        "e2e4 c7c5 g1f3": "d7d6",
        "e2e4 c7c5 b1c3": "b8c6",
        "e2e4 c7c5 f1c4": "e7e6",
        "d2d4 g8f6 c2c4": "e7e6",
        "d2d4 g8f6 g1f3": "d7d5"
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
  findBestMove(difficulty = "standard") {
    const moves = this.orderMoves(this.generateLegalMoves(this.turn));
    if (moves.length === 0) return { move: null, score: 0 };
    if (moves.length === 1) return { move: moves[0], score: this.evaluate() };
    if (difficulty === "mittens") {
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
    const isMittens = difficulty === "mittens";
    const isStandard = difficulty === "standard";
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
    let lastCompletedScores = [];
    const rootWindow = isStandard ? 55 : difficulty === "ruthless" ? 18 : 0;
    for (let d = 1; d <= maxDepth; d++) {
      const ordered = this.orderMoves([...moves], this.moveKey(bestMove), 0);
      let iterBestMove = ordered[0];
      let iterBestScore = -Infinity;
      let alpha = -Infinity;
      const beta = Infinity;
      const iterScores = [];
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
      if (bestScore > 9e4) break;
    }
    if (isStandard && bestScore < 9e4 && bestScore > -9e4 && lastCompletedScores.length > 1) {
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
    } else if (difficulty === "ruthless" && bestScore < 9e4 && lastCompletedScores.length > 1) {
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
  classifyPlayerMove(prevEvalWhite, postEvalWhite, move) {
    const drop = prevEvalWhite - postEvalWhite;
    if (drop > 210) return "blunder";
    if ((move.piece === "q" || move.piece === "r" || move.piece === "b" || move.piece === "n") && this.isSquareAttacked(move.to, "b") && !move.captured) {
      return "sacrifice";
    }
    return "normal";
  }
};

// src/chess/dialogue.ts
var WICKED_RULES = [
  {
    id: "blood_tithe",
    title: "WICKED RULE: BLOOD TITHE",
    description: "He drinks 15 seconds from your clock."
  },
  {
    id: "suffocating_dark",
    title: "WICKED RULE: SUFFOCATING DARK",
    description: "The overhead bulbs choke in blood-red shadow."
  },
  {
    id: "trembling_hands",
    title: "WICKED RULE: TREMBLING HANDS",
    description: "Your vision shudders under his gaze."
  },
  {
    id: "shattered_nerve",
    title: "WICKED RULE: SHATTERED NERVE",
    description: "The whispers flood your mind."
  }
];
var MITTENS_WICKED_RULES = [
  {
    id: "blood_tithe",
    title: "MITTENS' LAW: STOLEN TIME",
    description: "Mittens claws 15 seconds off your mortal clock."
  },
  {
    id: "suffocating_dark",
    title: "MITTENS' LAW: ETERNAL JUNGLE",
    description: "The jungle swallows the bulbs in blood-dark mist."
  },
  {
    id: "trembling_hands",
    title: "MITTENS' LAW: PREDATOR'S STARE",
    description: "Your hands tremble beneath those unblinking eyes."
  },
  {
    id: "shattered_nerve",
    title: "MITTENS' LAW: MIND KILLER",
    description: "Unhinged laughter floods the room."
  }
];
var HOST_LINES = {
  opening: [
    "Sit down. Play your move. Do not look behind you.",
    "You accepted the invitation. Now keep your king breathing.",
    "Do not listen to things I tell you unless I tell you."
  ],
  castle: [
    "Coward.",
    "Hiding behind wood will not save you. Coward."
  ],
  blunder: [
    "INACCURATE! YOU ARE INACCURATE!",
    "A pathetic blunder. Do you even hear the pieces screaming?",
    "INACCURATE! YOU ARE INACCURATE! Give me that piece."
  ],
  sacrifice: [
    "He sacrifices... THEIR LIIFEEEEE!",
    "Oh, brave... or foolish. He sacrifices... THEIR LIIFEEEEE!"
  ],
  hostRook: [
    "the roooooooooookkkkkkkkkkkkkkkk...",
    "I have screamed thousands of times for the rook and it screams inside my head."
  ],
  hostPawn: [
    "I do not want to move the pawn. They make me move it.",
    "Another step closer. I whisper chess moves in the dark."
  ],
  hostCapture: [
    "Mine. Feel the bulbs burn red.",
    "A piece for a rule. You know the terms.",
    "Shatter it. Watch the lights bleed."
  ],
  playerCapture: [
    "NO\u2014STOP TAKING THEM!",
    "You dare touch my board?!",
    "Do not play moves. They will come for you if you play moves."
  ],
  ambientEerie: [
    "There were six bishops on the board once...",
    "I whisper things at night. Chess moves. I whisper chess moves.",
    "Do not sleep. I do not want you to sleep. Never sleep.",
    "I do not want to alarm you, but I am behind you.",
    "I do not like what the end has in store for you.",
    "Every move you make is another step closer I come."
  ],
  checkPlayer: [
    "Check. Hear the hammer click?",
    "Your king trembles. Run."
  ],
  checkmateLoss: [
    "Checkmate. The game is over... and so are you."
  ],
  checkmateWin: [
    "NO! IMPOSSIBLE! THE BOARD IS BREAKING\u2014!"
  ],
  draw: [
    "A draw? You only delayed the inevitable."
  ]
};
var MITTENS_LINES = {
  intro: "Meow. I am become Mittens, the destroyer of kings. Hehehe",
  opening: [
    "Meow. I am become Mittens, the destroyer of kings. Hehehe",
    "Meow, you must not fear. Fear is the mind killer. Hehehe",
    "The light that burns twice as bright burns half as long, hehehe"
  ],
  castle: [
    "Running behind your little castle walls? This board is an eternal jungle, and I see every branch. Hehehe",
    "Meow. Tuck your king away. It will only make the hunt sweeter. Hehehe"
  ],
  blunder: [
    "Oh dear... a fatal slip. All players eventually crumble under my paws. Hehehe",
    "Meow, you must not fear. Fear is the mind killer. Hehehe",
    "The light that burns twice as bright burns half as long, hehehe"
  ],
  sacrifice: [
    "A sacrifice? How quaint. In the eternal jungle, offering meat only makes me hungrier. Hehehe",
    "Meow. Throw your pieces into the abyss. I exist across all realities, and I eat them in every one. Hehehe"
  ],
  hostRook: [
    "The rook slides through the eternal jungle... hunting your fragile king. Hehehe",
    "Meow. Did you hear that? Another pillar of your little fortress crumbling under my paws. Hehehe"
  ],
  hostPawn: [
    "One tiny paw forward across all time and realities. Hehehe",
    "Meow. Even my smallest pawn is an apex predator in this jungle. Hehehe"
  ],
  hostCapture: [
    "Crunch. Another soul crumbles under my paws. Meow. Hehehe",
    "The light that burns twice as bright burns half as long, hehehe",
    "Mine now. The eternal jungle claims another stray. Hehehe"
  ],
  playerCapture: [
    "Ooh, sharp little claws! Do you really think that changes the outcome across all realities? Hehehe",
    "Meow. Take my piece if it comforts you. You will still crumble under my paws. Hehehe",
    "Hehehe... a bold bite in the eternal jungle. Let us see how long you survive."
  ],
  ambientEerie: [
    "I exist across all time and all realities. In every timeline, your king falls. Hehehe",
    "Meow. This board is an eternal jungle, and you wandered in without claws. Hehehe",
    "Grandmasters, mortals, phantoms... they all crumble under my paws in the end. Hehehe",
    "Meow, you must not fear. Fear is the mind killer. Hehehe",
    "The light that burns twice as bright burns half as long, hehehe",
    "Levy was merely the appetizer. I am the end of every line you calculate. Hehehe"
  ],
  checkPlayer: [
    "Check. Nowhere to hide in the eternal jungle, little mouse. Hehehe",
    "Meow. Feel my claws at your king's throat? Hehehe"
  ],
  checkmateLoss: [
    "MEOW! Hehehehehehehehehehehe"
  ],
  checkmateWin: [
    "Wait\u2014checkmate?! You're cheating! You MUST be cheating! ...Haha, hehehe... no, no, how delightful! Hehehehe!"
  ],
  draw: [
    "A draw? Hmph... then the prophecy must remain unfulfilled. For now. Hehehe"
  ]
};
var PANIC_FLOODS = [
  "ROOK ROOK ROOK ROOK ROOK ROOK",
  "BONE BONE BONE BONE BONE BONE",
  "GREEN GREEN GREEN GREEN GREEN",
  "OH NO NO NO NO NO NO NO",
  "INACCURATE INACCURATE INACCURATE",
  "DO NOT SLEEP DO NOT SLEEP"
];
var MITTENS_PANIC_FLOODS = [
  "MEOW MEOW MEOW MEOW MEOW MEOW",
  "HEHEHEHEHEHEHEHEHEHEHEHE",
  "CRUMBLE CRUMBLE CRUMBLE CRUMBLE",
  "GREEN GREEN GREEN GREEN GREEN",
  "OH NO NO NO NO NO NO NO"
];
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// src/scene/horrorScene.ts
import * as THREE3 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// src/scene/shaderWarmup.ts
import * as THREE from "three";
async function warmupShaders({
  renderer,
  scene,
  camera,
  deferredObjects = [],
  textures = []
}) {
  const savedState = [];
  const liveVisibleLights = /* @__PURE__ */ new Set();
  scene.traverseVisible((obj) => {
    if (obj instanceof THREE.Light) liveVisibleLights.add(obj);
  });
  const stagingGroup = new THREE.Group();
  stagingGroup.name = "_ShaderWarmupStaging";
  for (const obj of deferredObjects) {
    if (!obj.parent) stagingGroup.add(obj);
  }
  if (stagingGroup.children.length > 0) scene.add(stagingGroup);
  try {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Light) {
        if (obj.visible && !liveVisibleLights.has(obj)) {
          savedState.push({ obj, visible: obj.visible, frustumCulled: obj.frustumCulled });
          obj.visible = false;
        }
        return;
      }
      if (obj instanceof THREE.Camera) return;
      if (!obj.visible || obj.frustumCulled) {
        savedState.push({ obj, visible: obj.visible, frustumCulled: obj.frustumCulled });
        obj.visible = true;
        obj.frustumCulled = false;
      }
    });
    for (const tex of textures) renderer.initTexture(tex);
    await renderer.compileAsync(scene, camera);
    renderer.render(scene, camera);
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
  } finally {
    for (const entry of savedState) {
      entry.obj.visible = entry.visible;
      entry.obj.frustumCulled = entry.frustumCulled;
    }
    if (stagingGroup.parent) {
      for (const child of [...stagingGroup.children]) stagingGroup.remove(child);
      scene.remove(stagingGroup);
    }
  }
}

// src/scene/wearTextures.ts
import * as THREE2 from "three";
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function createWornSquareTexture(isLight) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = mulberry32(isLight ? 1337 : 7331);
  ctx.fillStyle = isLight ? "#9e9c96" : "#26272b";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 120; i++) {
    const y = rand() * size;
    const h = 1.5 + rand() * 5.5;
    const alpha = 0.04 + rand() * 0.08;
    const dark = rand() > 0.45;
    ctx.fillStyle = dark ? `rgba(10, 12, 16, ${alpha.toFixed(3)})` : isLight ? `rgba(210, 214, 218, ${(alpha * 0.7).toFixed(3)})` : `rgba(76, 82, 92, ${(alpha * 0.65).toFixed(3)})`;
    ctx.fillRect(0, y, size, h);
  }
  const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.22, size * 0.5, size * 0.5, size * 0.72);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, isLight ? "rgba(18, 16, 18, 0.34)" : "rgba(4, 5, 8, 0.52)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const scratchCount = isLight ? 42 : 34;
  for (let i = 0; i < scratchCount; i++) {
    const x0 = rand() * size;
    const y0 = rand() * size;
    const ang = (rand() - 0.5) * Math.PI * 1.4;
    const len = 24 + rand() * 140;
    const x1 = x0 + Math.cos(ang) * len;
    const y1 = y0 + Math.sin(ang) * len;
    const isDeep = rand() > 0.72;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(
      (x0 + x1) * 0.5 + (rand() - 0.5) * 14,
      (y0 + y1) * 0.5 + (rand() - 0.5) * 14,
      x1,
      y1
    );
    ctx.lineWidth = isDeep ? 1.8 + rand() * 1.6 : 0.7 + rand() * 0.9;
    ctx.strokeStyle = isDeep ? isLight ? "rgba(26, 22, 22, 0.42)" : "rgba(6, 7, 10, 0.62)" : isLight ? "rgba(225, 228, 232, 0.22)" : "rgba(110, 118, 130, 0.16)";
    ctx.stroke();
  }
  for (let i = 0; i < 65; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1 + rand() * 4.5;
    ctx.fillStyle = `rgba(12, 10, 12, ${(0.06 + rand() * 0.14).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE2.CanvasTexture(canvas);
  tex.colorSpace = THREE2.SRGBColorSpace;
  tex.wrapS = THREE2.RepeatWrapping;
  tex.wrapT = THREE2.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}
function createScarredTableTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = mulberry32(90210);
  ctx.fillStyle = "#2b2829";
  ctx.fillRect(0, 0, size, size);
  for (let p = 1; p < 4; p++) {
    const py = p * size / 4;
    ctx.fillStyle = "rgba(4, 5, 7, 0.62)";
    ctx.fillRect(0, py - 1.5, size, 3);
  }
  for (let i = 0; i < 180; i++) {
    const y = rand() * size;
    const h = 1 + rand() * 4;
    ctx.fillStyle = rand() > 0.5 ? `rgba(8, 10, 13, ${(0.08 + rand() * 0.14).toFixed(3)})` : `rgba(80, 86, 94, ${(0.04 + rand() * 0.08).toFixed(3)})`;
    ctx.fillRect(0, y, size, h);
  }
  for (let i = 0; i < 70; i++) {
    const x0 = rand() * size;
    const y0 = rand() * size;
    const ang = (rand() - 0.5) * 1.6;
    const len = 28 + rand() * 165;
    const x1 = x0 + Math.cos(ang) * len;
    const y1 = y0 + Math.sin(ang) * len;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineWidth = 1 + rand() * 2.2;
    ctx.strokeStyle = rand() > 0.4 ? "rgba(6, 7, 9, 0.58)" : "rgba(92, 96, 102, 0.22)";
    ctx.stroke();
  }
  for (let i = 0; i < 18; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 10 + rand() * 34;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, "rgba(18, 8, 9, 0.34)");
    g.addColorStop(1, "rgba(18, 8, 9, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE2.CanvasTexture(canvas);
  tex.colorSpace = THREE2.SRGBColorSpace;
  tex.wrapS = THREE2.RepeatWrapping;
  tex.wrapT = THREE2.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = 4;
  return tex;
}
function createBloodStainTexture(seed = 404) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = mulberry32(seed);
  ctx.clearRect(0, 0, size, size);
  const cx = size * 0.5;
  const cy = size * 0.5;
  const mainDrops = 3 + Math.floor(rand() * 4);
  for (let i = 0; i < mainDrops; i++) {
    const dx = (rand() - 0.5) * size * 0.34;
    const dy = (rand() - 0.5) * size * 0.34;
    const rx = 14 + rand() * 34;
    const ry = rx * (0.72 + rand() * 0.45);
    const rot = rand() * Math.PI;
    ctx.save();
    ctx.translate(cx + dx, cy + dy);
    ctx.rotate(rot);
    const g = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
    g.addColorStop(0, "rgba(68, 4, 7, 0.92)");
    g.addColorStop(0.68, "rgba(92, 6, 10, 0.86)");
    g.addColorStop(0.92, "rgba(46, 3, 5, 0.72)");
    g.addColorStop(1, "rgba(30, 2, 4, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  for (let i = 0; i < 18; i++) {
    const ang = rand() * Math.PI * 2;
    const dist = 28 + rand() * 82;
    const x = cx + Math.cos(ang) * dist;
    const y = cy + Math.sin(ang) * dist;
    const r = 1.8 + rand() * 6.5;
    ctx.fillStyle = `rgba(74, 5, 8, ${(0.55 + rand() * 0.38).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE2.CanvasTexture(canvas);
  tex.colorSpace = THREE2.SRGBColorSpace;
  return tex;
}
function createPieceWearTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = mulberry32(5512);
  ctx.fillStyle = "#e8e6e2";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 55; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 28;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, "rgba(42, 38, 36, 0.24)");
    g.addColorStop(1, "rgba(42, 38, 36, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let c = 0; c < 14; c++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const segs = 4 + Math.floor(rand() * 5);
    for (let s = 0; s < segs; s++) {
      x += (rand() - 0.5) * 44;
      y += 10 + rand() * 28;
      ctx.lineTo(x, y);
    }
    ctx.lineWidth = 1.1 + rand() * 1.4;
    ctx.strokeStyle = "rgba(20, 14, 16, 0.65)";
    ctx.stroke();
  }
  const stain = ctx.createLinearGradient(0, size * 0.72, 0, size);
  stain.addColorStop(0, "rgba(65, 8, 10, 0)");
  stain.addColorStop(1, "rgba(58, 8, 10, 0.34)");
  ctx.fillStyle = stain;
  ctx.fillRect(0, size * 0.72, size, size * 0.28);
  const tex = new THREE2.CanvasTexture(canvas);
  tex.colorSpace = THREE2.SRGBColorSpace;
  tex.wrapS = THREE2.RepeatWrapping;
  tex.wrapT = THREE2.RepeatWrapping;
  return tex;
}

// src/scene/horrorScene.ts
var SQ_SIZE = 0.62;
var BOARD_Y = 0.04;
var PIECE_NAME_MAP = {
  p: "Pawn",
  r: "Rook",
  n: "Knight",
  b: "Bishop",
  q: "Queen",
  k: "King"
};
var PIECE_SCALE_MAP = {
  p: 0.64,
  r: 0.66,
  n: 0.66,
  b: 0.66,
  q: 0.68,
  k: 0.7
};
var NOOP_RAYCAST = () => {
};
function hashId(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
var HorrorChessScene = class {
  renderer;
  scene;
  camera;
  canvas;
  raycaster = new THREE3.Raycaster();
  pointer = new THREE3.Vector2();
  tableGroup = new THREE3.Group();
  boardGroup = new THREE3.Group();
  squareMeshes = [];
  piecesById = /* @__PURE__ */ new Map();
  pieceGeometries = /* @__PURE__ */ new Map();
  damagedPieceGeometries = /* @__PURE__ */ new Map();
  whitePieceMat;
  blackPieceMat;
  wornWhitePieceMat;
  wornBlackPieceMat;
  // Selection & indicator overlays
  selectRing;
  checkRing;
  lastFromPlate;
  lastToPlate;
  legalDots = [];
  captureRings = [];
  // Cold Lighting & 4 Overhead Hanging Bulbs
  hemiLight;
  dirLight;
  hangingBulbs = [];
  bulbGlassShards = [];
  bulbSparks = [];
  bulbRattle = 0;
  bulbBloodTimer = 0;
  suffocatingDarkTurns = 0;
  pendingBulbShatters = 0;
  bulbShatterDelay = 0;
  onBulbShatterCallback = null;
  // Tension / Position Evaluation
  whiteEvalCp = 0;
  whiteInCheck = false;
  blackInCheck = false;
  // Ghost Host (Levy) + Mittens (Round 2 Boss) + Micro-Twitches
  activeHost = "levy";
  hostGroup = new THREE3.Group();
  hostHeadGroup = new THREE3.Group();
  hostPortraitMesh;
  hostPortraitMat;
  hostNormalTex;
  hostDistortedTex;
  hostDistorted = false;
  hostRevolverGroup = new THREE3.Group();
  hostGlareTimer = 0;
  hostShattered = false;
  // Mittens portrait bust (wide-eyed ginger cat, swaps to distorted screaming cat at < 60s)
  mittensGroup = new THREE3.Group();
  mittensHeadGroup = new THREE3.Group();
  mittensPortraitMesh;
  mittensPortraitMat;
  mittensNormalTex;
  mittensDistortedTex;
  mittensDistorted = false;
  mittensAuraMat = null;
  mittensEmergeProgress = 1;
  mittensManiacalTimer = 0;
  // Micro-twitch state (triggered when player is in a losing position)
  microTwitchCooldown = 3.8;
  microTwitchTimer = 0;
  microTwitchDuration = 0.25;
  microTwitchKind = "neck_snap";
  microTwitchSign = 1;
  // Combat VFX (pooled & pre-warmed)
  swordMesh;
  swordMat;
  magicRing;
  magicBeam;
  magicMat;
  shockwaveRing;
  shockwaveMat;
  splinters = [];
  ashParticles = [];
  darkAshParticles = [];
  // Camera, Confinement Look-Around & Juice
  cameraMode = "normal";
  baseCamPos = new THREE3.Vector3(0, 3.65, 4.78);
  baseCamLook = new THREE3.Vector3(0, 0.52, -1.15);
  currentCamPos = new THREE3.Vector3(0, 3.65, 4.78);
  currentCamLook = new THREE3.Vector3(0, 0.52, -1.15);
  shakeIntensity = 0;
  tremblingTimer = 0;
  // Look-around offsets (subtle parallax + right-drag / key peek within tight limits)
  parallaxTargetYaw = 0;
  parallaxTargetPitch = 0;
  dragLookYaw = 0;
  dragLookPitch = 0;
  keyLookYaw = 0;
  keyLookPitch = 0;
  isDragLooking = false;
  currentLookYaw = 0;
  currentLookPitch = 0;
  tempLookDir = new THREE3.Vector3();
  tempRightVec = new THREE3.Vector3();
  tempUpVec = new THREE3.Vector3(0, 1, 0);
  tempWorldPos = new THREE3.Vector3();
  // Finale animation states
  deathAnimActive = false;
  deathAnimTime = 0;
  deathShotFired = false;
  onDeathShotCallback = null;
  onDeathDoneCallback = null;
  victoryAnimActive = false;
  victoryAnimTime = 0;
  victoryShatterFired = false;
  onVictoryShatterCallback = null;
  onVictoryDoneCallback = null;
  activeAnim = null;
  time = 0;
  contextLost = false;
  loadedTextures = [];
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE3.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE3.SRGBColorSpace;
    this.renderer.toneMapping = THREE3.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE3.PCFShadowMap;
    this.scene = new THREE3.Scene();
    this.scene.background = new THREE3.Color(66051);
    this.scene.fog = new THREE3.FogExp2(66051, 0.088);
    this.camera = new THREE3.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 45);
    this.updateCameraTargets();
    this.currentCamPos.copy(this.baseCamPos);
    this.currentCamLook.copy(this.baseCamLook);
    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentCamLook);
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.contextLost = true;
    });
    canvas.addEventListener("webglcontextrestored", () => {
      this.contextLost = false;
    });
  }
  setOnBulbShatter(cb) {
    this.onBulbShatterCallback = cb;
  }
  async init() {
    const texLoader = new THREE3.TextureLoader();
    const gltfLoader = new GLTFLoader();
    const [woodTex, hostTex, hostDistortedTex, mittensTex, mittensDistortedTex, gltf] = await Promise.all([
      texLoader.loadAsync("assets/textures/dark_wood.jpg"),
      texLoader.loadAsync("assets/textures/host_bust.png"),
      texLoader.loadAsync("assets/textures/host_bust_distorted.png"),
      texLoader.loadAsync("assets/textures/mittens_bust.png"),
      texLoader.loadAsync("assets/textures/mittens_bust_distorted.png"),
      gltfLoader.loadAsync("assets/models/chess_pieces.glb")
    ]);
    woodTex.colorSpace = THREE3.SRGBColorSpace;
    woodTex.wrapS = THREE3.RepeatWrapping;
    woodTex.wrapT = THREE3.RepeatWrapping;
    woodTex.repeat.set(2, 2);
    hostTex.colorSpace = THREE3.SRGBColorSpace;
    hostDistortedTex.colorSpace = THREE3.SRGBColorSpace;
    this.hostNormalTex = hostTex;
    this.hostDistortedTex = hostDistortedTex;
    mittensTex.colorSpace = THREE3.SRGBColorSpace;
    mittensDistortedTex.colorSpace = THREE3.SRGBColorSpace;
    this.mittensNormalTex = mittensTex;
    this.mittensDistortedTex = mittensDistortedTex;
    const lightSqTex = createWornSquareTexture(true);
    const darkSqTex = createWornSquareTexture(false);
    const scarredTableTex = createScarredTableTexture();
    const pieceWearTex = createPieceWearTexture();
    const bloodTexA = createBloodStainTexture(404);
    const bloodTexB = createBloodStainTexture(809);
    this.loadedTextures = [
      woodTex,
      hostTex,
      hostDistortedTex,
      mittensTex,
      mittensDistortedTex,
      lightSqTex,
      darkSqTex,
      scarredTableTex,
      pieceWearTex,
      bloodTexA,
      bloodTexB
    ];
    gltf.scene.traverse((child) => {
      if (child instanceof THREE3.Mesh && child.geometry) {
        this.pieceGeometries.set(child.name, child.geometry);
        if (Object.values(PIECE_NAME_MAP).includes(child.name)) {
          this.damagedPieceGeometries.set(child.name, this.createDamagedGeometry(child.geometry, child.name));
        }
      }
    });
    this.whitePieceMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(14473938),
      roughness: 0.42,
      metalness: 0.05,
      vertexColors: true
    });
    this.blackPieceMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(4606806),
      roughness: 0.34,
      metalness: 0.24,
      vertexColors: true
    });
    this.wornWhitePieceMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(13354682),
      map: pieceWearTex,
      roughness: 0.56,
      metalness: 0.04,
      vertexColors: true
    });
    this.wornBlackPieceMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(3882826),
      map: pieceWearTex,
      roughness: 0.48,
      metalness: 0.2,
      vertexColors: true
    });
    this.setupLights();
    this.buildRoomAndTable(scarredTableTex, woodTex);
    this.buildBoardAndIndicators(lightSqTex, darkSqTex);
    this.buildBoardWearDetails(bloodTexA, bloodTexB);
    this.buildHangingBulbs();
    this.buildGhostHost(hostTex);
    this.buildMittensHost(mittensTex);
    this.buildCombatVfx();
    this.scene.add(this.tableGroup);
    await warmupShaders({
      renderer: this.renderer,
      scene: this.scene,
      camera: this.camera,
      textures: this.loadedTextures
    });
  }
  /**
   * Clones a piece geometry and carves a subtle chip/notch in its upper profile
   * plus darkens vertex colors along a hairline crack seam.
   */
  createDamagedGeometry(source, name) {
    const geo = source.clone();
    const pos = geo.attributes.position;
    if (!pos) return geo;
    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    const height = Math.max(0.01, maxY - minY);
    const chipAngle = hashId(name) % 360 * Math.PI / 180;
    const chipCos = Math.cos(chipAngle);
    const chipSin = Math.sin(chipAngle);
    const col = geo.attributes.color;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ny = (y - minY) / height;
      const radial = Math.hypot(x, z);
      if (radial > 0.04) {
        const dot = (x * chipCos + z * chipSin) / radial;
        if (ny > 0.62 && ny < 0.96 && dot > 0.66) {
          const factor = (dot - 0.66) / 0.34;
          const indent = 1 - 0.28 * factor;
          pos.setXYZ(i, x * indent, y - 0.045 * height * factor, z * indent);
          if (col) {
            col.setXYZ(i, col.getX(i) * 0.55, col.getY(i) * 0.52, col.getZ(i) * 0.52);
          }
        }
        if (ny > 0.18 && ny < 0.85 && Math.abs(dot - 0.72) < 0.08 && col) {
          col.setXYZ(i, col.getX(i) * 0.62, col.getY(i) * 0.56, col.getZ(i) * 0.56);
        }
      }
    }
    pos.needsUpdate = true;
    if (col) col.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }
  setupLights() {
    this.hemiLight = new THREE3.HemisphereLight(7771324, 659224, 0.92);
    this.scene.add(this.hemiLight);
    this.dirLight = new THREE3.DirectionalLight(13953279, 1.52);
    this.dirLight.position.set(1.2, 8.8, 2);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(1024, 1024);
    this.dirLight.shadow.camera.near = 1;
    this.dirLight.shadow.camera.far = 18;
    this.dirLight.shadow.camera.left = -5.5;
    this.dirLight.shadow.camera.right = 5.5;
    this.dirLight.shadow.camera.top = 5.5;
    this.dirLight.shadow.camera.bottom = -5.5;
    this.dirLight.shadow.bias = -8e-4;
    this.scene.add(this.dirLight);
  }
  buildRoomAndTable(scarredTableTex, woodTex) {
    const voidWallMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(131844),
      roughness: 0.99,
      metalness: 0
    });
    const backWall = new THREE3.Mesh(new THREE3.PlaneGeometry(28, 16), voidWallMat);
    backWall.position.set(0, 4.2, -8.5);
    this.scene.add(backWall);
    const leftWall = new THREE3.Mesh(new THREE3.PlaneGeometry(24, 16), voidWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-9.5, 4.2, 0);
    this.scene.add(leftWall);
    const rightWall = new THREE3.Mesh(new THREE3.PlaneGeometry(24, 16), voidWallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(9.5, 4.2, 0);
    this.scene.add(rightWall);
    const ceiling = new THREE3.Mesh(new THREE3.PlaneGeometry(26, 24), voidWallMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 6.05, 0);
    this.scene.add(ceiling);
    const floorMat = new THREE3.MeshStandardMaterial({
      map: woodTex,
      color: new THREE3.Color(855827),
      roughness: 0.92
    });
    const floor = new THREE3.Mesh(new THREE3.PlaneGeometry(24, 24), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.6;
    this.scene.add(floor);
    const tableMat = new THREE3.MeshStandardMaterial({
      map: scarredTableTex,
      color: new THREE3.Color(7236200),
      roughness: 0.72,
      metalness: 0.06
    });
    const tableTop = new THREE3.Mesh(new THREE3.BoxGeometry(8.2, 0.34, 6.2), tableMat);
    tableTop.position.set(0, -0.17, 0);
    tableTop.receiveShadow = true;
    tableTop.castShadow = true;
    this.tableGroup.add(tableTop);
    const gougeMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(789260),
      roughness: 0.92
    });
    const gougeSpecs = [
      { x: -2.1, z: 2.86, len: 0.58, rot: 0.32 },
      { x: -1.85, z: 2.91, len: 0.36, rot: 0.44 },
      { x: 1.92, z: 2.84, len: 0.64, rot: -0.28 },
      { x: 2.85, z: 0.95, len: 0.48, rot: 1.24 },
      { x: -3.05, z: -0.82, len: 0.52, rot: -1.12 }
    ];
    for (const g of gougeSpecs) {
      const gouge = new THREE3.Mesh(new THREE3.BoxGeometry(g.len, 8e-3, 0.018), gougeMat);
      gouge.position.set(g.x, 2e-3, g.z);
      gouge.rotation.y = g.rot;
      gouge.raycast = NOOP_RAYCAST;
      this.tableGroup.add(gouge);
    }
    const legGeo = new THREE3.BoxGeometry(0.32, 2.4, 0.32);
    const legOffsets = [[-3.6, -2.6], [3.6, -2.6], [-3.6, 2.6], [3.6, 2.6]];
    for (const [lx, lz] of legOffsets) {
      const leg = new THREE3.Mesh(legGeo, tableMat);
      leg.position.set(lx, -1.5, lz);
      this.tableGroup.add(leg);
    }
    const frameMat = new THREE3.MeshStandardMaterial({
      map: scarredTableTex,
      color: new THREE3.Color(3815226),
      roughness: 0.64,
      metalness: 0.1
    });
    const frame = new THREE3.Mesh(new THREE3.BoxGeometry(5.52, 0.06, 5.52), frameMat);
    frame.position.set(0, -0.01, 0);
    frame.receiveShadow = true;
    this.tableGroup.add(frame);
    const trimMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(4935768),
      roughness: 0.52,
      metalness: 0.58
    });
    const trim = new THREE3.Mesh(new THREE3.BoxGeometry(5.62, 0.035, 5.62), trimMat);
    trim.position.set(0, -0.025, 0);
    this.tableGroup.add(trim);
  }
  buildBoardAndIndicators(lightSqTex, darkSqTex) {
    const lightSqMat = new THREE3.MeshStandardMaterial({
      map: lightSqTex,
      color: new THREE3.Color(11975096),
      roughness: 0.62,
      metalness: 0.04
    });
    const darkSqMat = new THREE3.MeshStandardMaterial({
      map: darkSqTex,
      color: new THREE3.Color(5396320),
      roughness: 0.66,
      metalness: 0.06
    });
    const sqGeo = new THREE3.BoxGeometry(SQ_SIZE, 0.02, SQ_SIZE);
    this.squareMeshes = new Array(64);
    for (let rank = 0; rank < 8; rank++) {
      for (let file = 0; file < 8; file++) {
        const sq = rank * 8 + file;
        const isLight = (rank + file) % 2 === 1;
        const mesh = new THREE3.Mesh(sqGeo, isLight ? lightSqMat : darkSqMat);
        const pos = this.squareToWorld(sq);
        mesh.position.set(pos.x, BOARD_Y - 0.01, pos.z);
        mesh.rotation.y = (rank * 7 + file * 13) % 4 * Math.PI / 2;
        mesh.receiveShadow = true;
        mesh.userData = { square: sq };
        this.boardGroup.add(mesh);
        this.squareMeshes[sq] = mesh;
      }
    }
    const ringGeo = new THREE3.RingGeometry(SQ_SIZE * 0.34, SQ_SIZE * 0.45, 24);
    ringGeo.rotateX(-Math.PI / 2);
    this.selectRing = new THREE3.Mesh(
      ringGeo,
      new THREE3.MeshBasicMaterial({ color: 11196671, transparent: true, opacity: 0.92, side: THREE3.DoubleSide })
    );
    this.selectRing.position.y = BOARD_Y + 9e-3;
    this.selectRing.visible = false;
    this.boardGroup.add(this.selectRing);
    this.checkRing = new THREE3.Mesh(
      ringGeo,
      new THREE3.MeshBasicMaterial({ color: 16719396, transparent: true, opacity: 0.92, side: THREE3.DoubleSide })
    );
    this.checkRing.position.y = BOARD_Y + 0.01;
    this.checkRing.visible = false;
    this.boardGroup.add(this.checkRing);
    const plateGeo = new THREE3.PlaneGeometry(SQ_SIZE * 0.96, SQ_SIZE * 0.96);
    plateGeo.rotateX(-Math.PI / 2);
    const lastMat = new THREE3.MeshBasicMaterial({
      color: 7251672,
      transparent: true,
      opacity: 0.26,
      depthWrite: false
    });
    this.lastFromPlate = new THREE3.Mesh(plateGeo, lastMat);
    this.lastFromPlate.position.y = BOARD_Y + 5e-3;
    this.lastFromPlate.visible = false;
    this.boardGroup.add(this.lastFromPlate);
    this.lastToPlate = new THREE3.Mesh(plateGeo, lastMat);
    this.lastToPlate.position.y = BOARD_Y + 5e-3;
    this.lastToPlate.visible = false;
    this.boardGroup.add(this.lastToPlate);
    const dotGeo = new THREE3.CircleGeometry(SQ_SIZE * 0.14, 16);
    dotGeo.rotateX(-Math.PI / 2);
    const dotMat = new THREE3.MeshBasicMaterial({ color: 12378367, transparent: true, opacity: 0.82 });
    const capRingGeo = new THREE3.RingGeometry(SQ_SIZE * 0.3, SQ_SIZE * 0.44, 20);
    capRingGeo.rotateX(-Math.PI / 2);
    const capRingMat = new THREE3.MeshBasicMaterial({ color: 16724024, transparent: true, opacity: 0.88, side: THREE3.DoubleSide });
    for (let i = 0; i < 28; i++) {
      const dot = new THREE3.Mesh(dotGeo, dotMat);
      dot.position.y = BOARD_Y + 8e-3;
      dot.visible = false;
      this.boardGroup.add(dot);
      this.legalDots.push(dot);
      const cap = new THREE3.Mesh(capRingGeo, capRingMat);
      cap.position.y = BOARD_Y + 9e-3;
      cap.visible = false;
      this.boardGroup.add(cap);
      this.captureRings.push(cap);
    }
    this.tableGroup.add(this.boardGroup);
  }
  /**
   * Adds old solidified melted wax puddles onto several squares/frame edges
   * and small dark dried blood drops/stains across the board and table.
   */
  buildBoardWearDetails(bloodTexA, bloodTexB) {
    const waxMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(8946806),
      roughness: 0.28,
      metalness: 0.02,
      transparent: true,
      opacity: 0.86
    });
    const waxDiscGeo = new THREE3.CylinderGeometry(1, 1.15, 0.014, 12);
    const waxPools = [
      // On board squares (offset near edges so pieces still read clearly)
      { x: this.squareToWorld(8).x - 0.14, z: this.squareToWorld(8).z + 0.12, scale: 0.13, y: BOARD_Y + 2e-3 },
      // a2
      { x: this.squareToWorld(49).x + 0.12, z: this.squareToWorld(49).z - 0.11, scale: 0.14, y: BOARD_Y + 2e-3 },
      // b7
      { x: this.squareToWorld(22).x + 0.13, z: this.squareToWorld(22).z + 0.1, scale: 0.12, y: BOARD_Y + 2e-3 },
      // g3
      { x: this.squareToWorld(47).x - 0.1, z: this.squareToWorld(47).z - 0.14, scale: 0.13, y: BOARD_Y + 2e-3 },
      // h6
      { x: this.squareToWorld(5).x + 0.16, z: this.squareToWorld(5).z + 0.15, scale: 0.11, y: BOARD_Y + 2e-3 },
      // f1
      // Dripping onto outer board frame & table
      { x: -2.62, z: 1.25, scale: 0.18, y: 0.022 },
      { x: 2.66, z: -1.42, scale: 0.17, y: 0.022 },
      { x: -2.95, z: -0.45, scale: 0.2, y: 4e-3 }
    ];
    for (let i = 0; i < waxPools.length; i++) {
      const wp = waxPools[i];
      const poolGroup = new THREE3.Group();
      poolGroup.position.set(wp.x, wp.y, wp.z);
      const lobeCount = 3;
      for (let l = 0; l < lobeCount; l++) {
        const lobe = new THREE3.Mesh(waxDiscGeo, waxMat);
        const ang = l * 2.15 + i * 1.3;
        const dist = l === 0 ? 0 : wp.scale * 0.48;
        const r = wp.scale * (l === 0 ? 1 : 0.62 - l * 0.1);
        lobe.position.set(Math.cos(ang) * dist, l * 18e-4, Math.sin(ang) * dist);
        lobe.scale.set(r, 0.7 + l * 0.25, r * (0.82 + l % 2 * 0.28));
        lobe.rotation.y = ang;
        lobe.receiveShadow = true;
        lobe.raycast = NOOP_RAYCAST;
        poolGroup.add(lobe);
      }
      this.tableGroup.add(poolGroup);
    }
    const bloodMatA = new THREE3.MeshStandardMaterial({
      map: bloodTexA,
      color: new THREE3.Color(6030858),
      roughness: 0.22,
      metalness: 0.06,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1
    });
    const bloodMatB = new THREE3.MeshStandardMaterial({
      map: bloodTexB,
      color: new THREE3.Color(4982024),
      roughness: 0.26,
      metalness: 0.04,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1
    });
    const bloodDecalGeo = new THREE3.PlaneGeometry(1, 1);
    bloodDecalGeo.rotateX(-Math.PI / 2);
    const bloodSpots = [
      { x: this.squareToWorld(27).x + 0.08, z: this.squareToWorld(27).z - 0.06, size: 0.44, y: BOARD_Y + 28e-4, rot: 0.4, alt: false },
      // d4
      { x: this.squareToWorld(36).x - 0.09, z: this.squareToWorld(36).z + 0.08, size: 0.38, y: BOARD_Y + 28e-4, rot: 2.1, alt: true },
      // e5
      { x: this.squareToWorld(18).x + 0.11, z: this.squareToWorld(18).z + 0.07, size: 0.34, y: BOARD_Y + 28e-4, rot: 1.3, alt: true },
      // c3
      { x: this.squareToWorld(45).x - 0.06, z: this.squareToWorld(45).z - 0.09, size: 0.4, y: BOARD_Y + 28e-4, rot: 4.5, alt: false },
      // f6
      { x: this.squareToWorld(32).x + 0.04, z: this.squareToWorld(32).z + 0.05, size: 0.32, y: BOARD_Y + 28e-4, rot: 3, alt: true },
      // a5
      { x: this.squareToWorld(54).x - 0.08, z: this.squareToWorld(54).z + 0.06, size: 0.36, y: BOARD_Y + 28e-4, rot: 5.2, alt: false },
      // g7
      // Dark blood drips on table rim
      { x: 1.45, z: 2.88, size: 0.52, y: 3e-3, rot: 0.9, alt: false },
      { x: -2.88, z: 1.72, size: 0.46, y: 3e-3, rot: 2.7, alt: true }
    ];
    for (const bs of bloodSpots) {
      const decal = new THREE3.Mesh(bloodDecalGeo, bs.alt ? bloodMatB : bloodMatA);
      decal.position.set(bs.x, bs.y, bs.z);
      decal.scale.setScalar(bs.size);
      decal.rotation.y = bs.rot;
      decal.receiveShadow = true;
      decal.raycast = NOOP_RAYCAST;
      this.tableGroup.add(decal);
    }
  }
  /**
   * Builds 4 overhead hanging light bulbs on cords above the board, swaying subtly,
   * with dedicated PointLights (kept visible=true, toggled via intensity=0) and pooled
   * glass shards & electric sparks for dramatic shattering when Levy is losing.
   */
  buildHangingBulbs() {
    const cordMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(1316378),
      roughness: 0.9,
      metalness: 0.1
    });
    const socketMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(2961976),
      roughness: 0.55,
      metalness: 0.65
    });
    const brokenRimMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(8956100),
      roughness: 0.25,
      metalness: 0.15,
      transparent: true,
      opacity: 0.72
    });
    const bulbConfigs = [
      { x: -1.82, z: 0.68, cordLen: 3.36, phase: 0.2, speed: 0.92 },
      { x: 1.82, z: 0.62, cordLen: 3.3, phase: 1.9, speed: 1.04 },
      { x: -1.26, z: -1.62, cordLen: 3.42, phase: 3.5, speed: 0.86 },
      { x: 1.26, z: -1.68, cordLen: 3.37, phase: 5.1, speed: 0.98 }
    ];
    const socketGeo = new THREE3.CylinderGeometry(0.052, 0.068, 0.15, 10);
    const bulbGeo = new THREE3.SphereGeometry(0.115, 14, 12);
    bulbGeo.scale(0.88, 1.24, 0.88);
    const filamentGeo = new THREE3.TorusGeometry(0.032, 8e-3, 6, 10);
    const brokenRimGeo = new THREE3.CylinderGeometry(0.055, 0.032, 0.075, 7, 1, true);
    for (let i = 0; i < bulbConfigs.length; i++) {
      const cfg = bulbConfigs[i];
      const anchorPos = new THREE3.Vector3(cfg.x, 6, cfg.z);
      const pivot = new THREE3.Group();
      pivot.position.copy(anchorPos);
      const cordGeo = new THREE3.CylinderGeometry(0.012, 0.012, cfg.cordLen, 6);
      const cordMesh = new THREE3.Mesh(cordGeo, cordMat);
      cordMesh.position.y = -cfg.cordLen * 0.5;
      cordMesh.raycast = NOOP_RAYCAST;
      pivot.add(cordMesh);
      const socketMesh = new THREE3.Mesh(socketGeo, socketMat);
      socketMesh.position.y = -cfg.cordLen;
      socketMesh.raycast = NOOP_RAYCAST;
      pivot.add(socketMesh);
      const bulbMat = new THREE3.MeshStandardMaterial({
        color: new THREE3.Color(14479615),
        emissive: new THREE3.Color(10932991),
        emissiveIntensity: 2.1,
        roughness: 0.18,
        metalness: 0.05,
        transparent: true,
        opacity: 0.92
      });
      const bulbMesh = new THREE3.Mesh(bulbGeo, bulbMat);
      bulbMesh.position.y = -cfg.cordLen - 0.16;
      bulbMesh.raycast = NOOP_RAYCAST;
      pivot.add(bulbMesh);
      const filamentMat = new THREE3.MeshBasicMaterial({ color: new THREE3.Color(16055295) });
      const filamentMesh = new THREE3.Mesh(filamentGeo, filamentMat);
      filamentMesh.position.y = -cfg.cordLen - 0.14;
      filamentMesh.raycast = NOOP_RAYCAST;
      pivot.add(filamentMesh);
      const brokenRimMesh = new THREE3.Mesh(brokenRimGeo, brokenRimMat);
      brokenRimMesh.position.y = -cfg.cordLen - 0.095;
      brokenRimMesh.visible = false;
      brokenRimMesh.raycast = NOOP_RAYCAST;
      pivot.add(brokenRimMesh);
      this.scene.add(pivot);
      const light = new THREE3.PointLight(12378367, 5.2, 16, 1.48);
      light.position.set(cfg.x, anchorPos.y - cfg.cordLen - 0.22, cfg.z);
      this.scene.add(light);
      this.hangingBulbs.push({
        index: i,
        pivot,
        anchorPos,
        cordLen: cfg.cordLen,
        bulbMesh,
        bulbMat,
        filamentMesh,
        filamentMat,
        brokenRimMesh,
        light,
        intact: true,
        blastFlashTimer: 0,
        swayPhase: cfg.phase,
        swaySpeed: cfg.speed,
        swayAmp: 0.022 + i * 3e-3,
        flickerSeed: i * 17.3 + 4.1
      });
    }
    const glassGeo = new THREE3.TetrahedronGeometry(0.048, 0);
    const glassMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(13428991),
      emissive: new THREE3.Color(3826824),
      emissiveIntensity: 0.45,
      roughness: 0.12,
      metalness: 0.2,
      transparent: true,
      opacity: 0.85
    });
    for (let i = 0; i < 36; i++) {
      const m = new THREE3.Mesh(glassGeo, glassMat);
      m.visible = false;
      m.raycast = NOOP_RAYCAST;
      this.scene.add(m);
      this.bulbGlassShards.push({
        mesh: m,
        vel: new THREE3.Vector3(),
        rotVel: new THREE3.Vector3(),
        life: 0,
        maxLife: 1.15
      });
    }
    const sparkGeo = new THREE3.BoxGeometry(0.022, 0.085, 0.022);
    const sparkMat = new THREE3.MeshBasicMaterial({ color: new THREE3.Color(14218495) });
    for (let i = 0; i < 40; i++) {
      const m = new THREE3.Mesh(sparkGeo, sparkMat);
      m.visible = false;
      m.raycast = NOOP_RAYCAST;
      this.scene.add(m);
      this.bulbSparks.push({
        mesh: m,
        vel: new THREE3.Vector3(),
        rotVel: new THREE3.Vector3(),
        life: 0,
        maxLife: 0.58
      });
    }
  }
  buildGhostHost(hostTex) {
    this.hostGroup.position.set(0, -0.1, -3.55);
    this.hostHeadGroup.position.set(0, 0, 0.08);
    this.hostPortraitMat = new THREE3.MeshStandardMaterial({
      map: hostTex,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.74,
      metalness: 0.04,
      emissive: new THREE3.Color(594718),
      emissiveIntensity: 0.26,
      side: THREE3.DoubleSide
    });
    const bustW = 2.2;
    const bustH = 3.38;
    const bustGeo = new THREE3.PlaneGeometry(bustW, bustH, 16, 24);
    const posAttr = bustGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const nx = x / (bustW * 0.5);
      const ny = (y + bustH * 0.5) / bustH;
      const curveZ = -0.24 * nx * nx + 0.07 * Math.sin(ny * Math.PI);
      posAttr.setZ(i, curveZ);
    }
    bustGeo.computeVertexNormals();
    this.hostPortraitMesh = new THREE3.Mesh(bustGeo, this.hostPortraitMat);
    this.hostPortraitMesh.position.set(0, 1.09, 0);
    this.hostPortraitMesh.castShadow = true;
    this.hostPortraitMesh.raycast = NOOP_RAYCAST;
    this.hostHeadGroup.add(this.hostPortraitMesh);
    this.hostGroup.add(this.hostHeadGroup);
    this.hostRevolverGroup.position.set(0.85, 0.35, 0.75);
    this.hostRevolverGroup.visible = false;
    const revGeo = this.pieceGeometries.get("Revolver");
    if (revGeo) {
      const revMat = new THREE3.MeshStandardMaterial({
        color: new THREE3.Color(3816516),
        roughness: 0.35,
        metalness: 0.78,
        vertexColors: true
      });
      const revMesh = new THREE3.Mesh(revGeo, revMat);
      revMesh.scale.setScalar(1.65);
      revMesh.rotation.y = Math.PI;
      this.hostRevolverGroup.add(revMesh);
    }
    this.hostGroup.add(this.hostRevolverGroup);
    this.scene.add(this.hostGroup);
  }
  buildMittensHost(mittensTex) {
    this.mittensGroup.position.set(0, -0.18, -3.5);
    this.mittensHeadGroup.position.set(0, 0, 0.08);
    this.mittensPortraitMat = new THREE3.MeshStandardMaterial({
      map: mittensTex,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.72,
      metalness: 0.04,
      emissive: new THREE3.Color(1314328),
      emissiveIntensity: 0.28,
      side: THREE3.DoubleSide
    });
    const bustW = 2.46;
    const bustH = 3.2;
    const bustGeo = new THREE3.PlaneGeometry(bustW, bustH, 16, 24);
    const posAttr = bustGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const nx = x / (bustW * 0.5);
      const ny = (y + bustH * 0.5) / bustH;
      const curveZ = -0.22 * nx * nx + 0.07 * Math.sin(ny * Math.PI);
      posAttr.setZ(i, curveZ);
    }
    bustGeo.computeVertexNormals();
    this.mittensPortraitMesh = new THREE3.Mesh(bustGeo, this.mittensPortraitMat);
    this.mittensPortraitMesh.position.set(0, 1.38, 0);
    this.mittensPortraitMesh.castShadow = true;
    this.mittensPortraitMesh.raycast = NOOP_RAYCAST;
    this.mittensHeadGroup.add(this.mittensPortraitMesh);
    this.mittensGroup.add(this.mittensHeadGroup);
    this.mittensAuraMat = new THREE3.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE3.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0.45 },
        uColorInner: { value: new THREE3.Color(6035500) },
        uColorOuter: { value: new THREE3.Color(1707054) }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uIntensity;
        uniform vec3 uColorInner;
        uniform vec3 uColorOuter;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float angle = atan(p.y, p.x);
          float wisp = 0.84 + 0.16 * sin(angle * 5.0 + uTime * 2.2) * cos(r * 4.5 - uTime * 1.6);
          float radial = smoothstep(1.0, 0.18, r) * wisp;
          vec3 col = mix(uColorOuter, uColorInner, smoothstep(0.9, 0.15, r));
          float alpha = radial * radial * uIntensity;
          gl_FragColor = vec4(col, alpha);
        }
      `
    });
    const auraMesh = new THREE3.Mesh(new THREE3.PlaneGeometry(3.6, 3.8), this.mittensAuraMat);
    auraMesh.position.set(0, 1.55, -0.48);
    auraMesh.raycast = NOOP_RAYCAST;
    this.mittensGroup.add(auraMesh);
    this.mittensGroup.visible = false;
    this.scene.add(this.mittensGroup);
  }
  buildCombatVfx() {
    const swordGeo = this.pieceGeometries.get("Sword") ?? new THREE3.BoxGeometry(0.08, 1.1, 0.03);
    this.swordMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(14216447),
      emissive: new THREE3.Color(5409023),
      emissiveIntensity: 1.5,
      roughness: 0.2,
      metalness: 0.75
    });
    this.swordMesh = new THREE3.Mesh(swordGeo, this.swordMat);
    this.swordMesh.scale.setScalar(0.85);
    this.swordMesh.visible = false;
    this.tableGroup.add(this.swordMesh);
    this.magicMat = new THREE3.MeshBasicMaterial({
      color: new THREE3.Color(10119423),
      transparent: true,
      opacity: 0.9,
      side: THREE3.DoubleSide
    });
    const mRingGeo = new THREE3.RingGeometry(0.24, 0.34, 24);
    mRingGeo.rotateX(-Math.PI / 2);
    this.magicRing = new THREE3.Mesh(mRingGeo, this.magicMat);
    this.magicRing.visible = false;
    this.tableGroup.add(this.magicRing);
    const beamGeo = new THREE3.CylinderGeometry(0.055, 0.09, 1, 10);
    beamGeo.rotateX(Math.PI / 2);
    this.magicBeam = new THREE3.Mesh(beamGeo, this.magicMat);
    this.magicBeam.visible = false;
    this.tableGroup.add(this.magicBeam);
    this.shockwaveMat = new THREE3.MeshBasicMaterial({
      color: new THREE3.Color(16728632),
      transparent: true,
      opacity: 0.85,
      side: THREE3.DoubleSide
    });
    const shockGeo = new THREE3.RingGeometry(0.18, 0.32, 24);
    shockGeo.rotateX(-Math.PI / 2);
    this.shockwaveRing = new THREE3.Mesh(shockGeo, this.shockwaveMat);
    this.shockwaveRing.visible = false;
    this.tableGroup.add(this.shockwaveRing);
    const shardGeo = new THREE3.TetrahedronGeometry(0.075, 0);
    const shardMat = new THREE3.MeshStandardMaterial({ color: 13354682, roughness: 0.65 });
    for (let i = 0; i < 28; i++) {
      const m = new THREE3.Mesh(shardGeo, shardMat);
      m.visible = false;
      this.tableGroup.add(m);
      this.splinters.push({
        mesh: m,
        vel: new THREE3.Vector3(),
        rotVel: new THREE3.Vector3(),
        life: 0,
        maxLife: 0.75
      });
    }
    const ashGeo = new THREE3.OctahedronGeometry(0.065, 0);
    const ashMat = new THREE3.MeshBasicMaterial({ color: 10012927 });
    for (let i = 0; i < 65; i++) {
      const m = new THREE3.Mesh(ashGeo, ashMat);
      m.visible = false;
      m.raycast = NOOP_RAYCAST;
      this.scene.add(m);
      this.ashParticles.push({
        mesh: m,
        vel: new THREE3.Vector3(),
        rotVel: new THREE3.Vector3(),
        life: 0,
        maxLife: 2.3
      });
    }
    const darkAshGeo = new THREE3.PlaneGeometry(0.14, 0.14);
    const darkAshMat = new THREE3.MeshStandardMaterial({
      color: new THREE3.Color(2632499),
      emissive: new THREE3.Color(1444366),
      emissiveIntensity: 0.45,
      roughness: 0.92,
      side: THREE3.DoubleSide
    });
    for (let i = 0; i < 85; i++) {
      const m = new THREE3.Mesh(darkAshGeo, darkAshMat);
      m.visible = false;
      m.raycast = NOOP_RAYCAST;
      this.scene.add(m);
      this.darkAshParticles.push({
        mesh: m,
        vel: new THREE3.Vector3(),
        rotVel: new THREE3.Vector3(),
        life: 0,
        maxLife: 2.6
      });
    }
  }
  squareToWorld(sq) {
    const rank = sq >> 3;
    const file = sq & 7;
    const x = (file - 3.5) * SQ_SIZE;
    const z = (3.5 - rank) * SQ_SIZE;
    return new THREE3.Vector3(x, BOARD_Y, z);
  }
  syncBoard(board) {
    for (const entry of this.piecesById.values()) {
      this.boardGroup.remove(entry.group);
    }
    this.piecesById.clear();
    for (let sq = 0; sq < 64; sq++) {
      const p = board[sq];
      if (!p) continue;
      this.spawnPieceMesh(p, sq);
    }
    this.clearHighlights();
  }
  spawnPieceMesh(piece, sq) {
    const geoName = PIECE_NAME_MAP[piece.type];
    const h = hashId(piece.id);
    const isDamaged = h % 5 < 2;
    const geo = (isDamaged ? this.damagedPieceGeometries.get(geoName) : void 0) ?? this.pieceGeometries.get(geoName) ?? new THREE3.CylinderGeometry(0.18, 0.24, 0.6, 12);
    const mat = piece.color === "w" ? isDamaged ? this.wornWhitePieceMat : this.whitePieceMat : isDamaged ? this.wornBlackPieceMat : this.blackPieceMat;
    const group = new THREE3.Group();
    const mesh = new THREE3.Mesh(geo, mat);
    mesh.scale.setScalar(PIECE_SCALE_MAP[piece.type]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (piece.type === "n") {
      mesh.rotation.y = piece.color === "w" ? Math.PI : 0;
    } else if (isDamaged) {
      mesh.rotation.y = h % 12 / 12 * Math.PI * 2;
    }
    const baseTiltX = isDamaged && h % 3 === 0 ? ((h >> 4) % 7 - 3) * 0.012 : 0;
    const baseTiltZ = isDamaged && h % 2 === 0 ? ((h >> 8) % 7 - 3) * 0.014 : 0;
    mesh.rotation.x = baseTiltX;
    mesh.rotation.z = baseTiltZ;
    mesh.userData = { pieceId: piece.id };
    group.add(mesh);
    const pos = this.squareToWorld(sq);
    group.position.copy(pos);
    this.boardGroup.add(group);
    const entry = {
      id: piece.id,
      color: piece.color,
      type: piece.type,
      square: sq,
      group,
      mesh,
      baseTiltX,
      baseTiltZ
    };
    this.piecesById.set(piece.id, entry);
    return entry;
  }
  promotePieceMesh(sq, newType) {
    for (const entry of this.piecesById.values()) {
      if (entry.square === sq) {
        entry.type = newType;
        const geo = this.pieceGeometries.get(PIECE_NAME_MAP[newType]);
        if (geo) {
          entry.mesh.geometry = geo;
          entry.mesh.scale.setScalar(PIECE_SCALE_MAP[newType]);
        }
        break;
      }
    }
  }
  highlightSelection(selectedSq, legalMoves) {
    if (selectedSq === null) {
      this.selectRing.visible = false;
    } else {
      const p = this.squareToWorld(selectedSq);
      this.selectRing.position.set(p.x, BOARD_Y + 9e-3, p.z);
      this.selectRing.visible = true;
    }
    for (let i = 0; i < this.legalDots.length; i++) {
      this.legalDots[i].visible = false;
      this.captureRings[i].visible = false;
    }
    let dotIdx = 0;
    let capIdx = 0;
    const seen = /* @__PURE__ */ new Set();
    for (const m of legalMoves) {
      if (seen.has(m.to)) continue;
      seen.add(m.to);
      const p = this.squareToWorld(m.to);
      if (m.captured) {
        if (capIdx < this.captureRings.length) {
          this.captureRings[capIdx].position.set(p.x, BOARD_Y + 9e-3, p.z);
          this.captureRings[capIdx].visible = true;
          capIdx++;
        }
      } else {
        if (dotIdx < this.legalDots.length) {
          this.legalDots[dotIdx].position.set(p.x, BOARD_Y + 8e-3, p.z);
          this.legalDots[dotIdx].visible = true;
          dotIdx++;
        }
      }
    }
  }
  highlightLastMove(fromSq, toSq) {
    if (fromSq === null || toSq === null) {
      this.lastFromPlate.visible = false;
      this.lastToPlate.visible = false;
      return;
    }
    const p1 = this.squareToWorld(fromSq);
    const p2 = this.squareToWorld(toSq);
    this.lastFromPlate.position.set(p1.x, BOARD_Y + 5e-3, p1.z);
    this.lastToPlate.position.set(p2.x, BOARD_Y + 5e-3, p2.z);
    this.lastFromPlate.visible = true;
    this.lastToPlate.visible = true;
  }
  highlightCheck(kingSq) {
    if (kingSq === null) {
      this.checkRing.visible = false;
      return;
    }
    const p = this.squareToWorld(kingSq);
    this.checkRing.position.set(p.x, BOARD_Y + 0.01, p.z);
    this.checkRing.visible = true;
  }
  clearHighlights() {
    this.highlightSelection(null, []);
    this.highlightLastMove(null, null);
    this.highlightCheck(null);
  }
  /**
   * Updates subtle confinement mouse-parallax look offset.
   */
  setHoverClientPos(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (clientX - rect.left) / rect.width * 2 - 1;
    const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
    const deadzoneX = Math.abs(nx) > 0.22 ? (nx - Math.sign(nx) * 0.22) / 0.78 : 0;
    const deadzoneY = Math.abs(ny) > 0.25 ? (ny - Math.sign(ny) * 0.25) / 0.75 : 0;
    this.parallaxTargetYaw = -deadzoneX * 0.12;
    this.parallaxTargetPitch = deadzoneY * 0.055;
  }
  startDragLook() {
    this.isDragLooking = true;
  }
  dragLookDelta(dxPx, dyPx) {
    if (!this.isDragLooking) return;
    this.dragLookYaw = THREE3.MathUtils.clamp(this.dragLookYaw - dxPx * 32e-4, -0.62, 0.62);
    this.dragLookPitch = THREE3.MathUtils.clamp(this.dragLookPitch - dyPx * 26e-4, -0.1, 0.42);
  }
  endDragLook() {
    this.isDragLooking = false;
  }
  setKeyLook(yaw, pitch) {
    this.keyLookYaw = THREE3.MathUtils.clamp(yaw, -0.58, 0.58);
    this.keyLookPitch = THREE3.MathUtils.clamp(pitch, -0.08, 0.38);
  }
  setLookOffset(yaw, pitch) {
    this.dragLookYaw = THREE3.MathUtils.clamp(yaw, -0.62, 0.62);
    this.dragLookPitch = THREE3.MathUtils.clamp(pitch, -0.1, 0.42);
    this.currentLookYaw = this.dragLookYaw;
    this.currentLookPitch = this.dragLookPitch;
  }
  pickSquareAtClientPos(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    this.pointer.x = (clientX - rect.left) / rect.width * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const pieceMeshes = Array.from(this.piecesById.values()).map((e) => e.mesh);
    const pieceHits = this.raycaster.intersectObjects(pieceMeshes, false);
    if (pieceHits.length > 0) {
      const pid = pieceHits[0].object.userData?.pieceId;
      if (pid) {
        const entry = this.piecesById.get(pid);
        if (entry) return entry.square;
      }
    }
    const sqHits = this.raycaster.intersectObjects(this.squareMeshes, false);
    if (sqHits.length > 0) {
      const sq = sqHits[0].object.userData?.square;
      if (typeof sq === "number") return sq;
    }
    return null;
  }
  findPieceAtSquare(sq) {
    for (const entry of this.piecesById.values()) {
      if (entry.square === sq) return entry;
    }
    return null;
  }
  animateMove(move, onImpact, onComplete) {
    const attacker = this.findPieceAtSquare(move.from);
    if (!attacker) {
      onImpact();
      onComplete();
      return;
    }
    const capSq = move.capturedSquare ?? move.to;
    const victim = move.captured ? this.findPieceAtSquare(capSq) : null;
    let rookPartner = null;
    if (move.isCastleKing || move.isCastleQueen) {
      const rFrom = move.isCastleKing ? move.color === "w" ? 7 : 63 : move.color === "w" ? 0 : 56;
      const rTo = move.isCastleKing ? move.color === "w" ? 5 : 61 : move.color === "w" ? 3 : 59;
      const rook = this.findPieceAtSquare(rFrom);
      if (rook) {
        rookPartner = {
          piece: rook,
          fromPos: this.squareToWorld(rFrom),
          toPos: this.squareToWorld(rTo)
        };
        rook.square = rTo;
      }
    }
    const startPos = this.squareToWorld(move.from);
    const endPos = this.squareToWorld(move.to);
    attacker.square = move.to;
    const isCapture = victim !== null;
    let duration = 0.34;
    if (isCapture) {
      duration = move.piece === "r" ? 0.92 : move.piece === "q" || move.piece === "b" ? 0.88 : 0.72;
    }
    this.activeAnim = {
      move,
      attacker,
      victim,
      rookPartner,
      startPos,
      endPos,
      elapsed: 0,
      duration,
      impactTriggered: false,
      onImpact,
      onComplete
    };
  }
  spawnSplinters(pos) {
    for (const p of this.splinters) {
      p.mesh.visible = true;
      p.mesh.position.set(
        pos.x + (Math.random() - 0.5) * 0.2,
        pos.y + 0.15 + Math.random() * 0.35,
        pos.z + (Math.random() - 0.5) * 0.2
      );
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.2 + Math.random() * 2.4;
      p.vel.set(Math.cos(ang) * spd, 2 + Math.random() * 2.8, Math.sin(ang) * spd);
      p.rotVel.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
      p.life = p.maxLife;
    }
  }
  spawnBulbShatterParticles(worldPos) {
    for (const p of this.bulbGlassShards) {
      p.mesh.visible = true;
      p.mesh.position.set(
        worldPos.x + (Math.random() - 0.5) * 0.16,
        worldPos.y + (Math.random() - 0.5) * 0.14,
        worldPos.z + (Math.random() - 0.5) * 0.16
      );
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.8 + Math.random() * 2.2;
      p.vel.set(Math.cos(ang) * spd, -0.4 + Math.random() * 1.4, Math.sin(ang) * spd);
      p.rotVel.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18);
      p.life = p.maxLife * (0.7 + Math.random() * 0.35);
    }
    for (const p of this.bulbSparks) {
      p.mesh.visible = true;
      p.mesh.position.copy(worldPos);
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.8 + Math.random() * 3.8;
      p.vel.set(Math.cos(ang) * spd, 0.2 + Math.random() * 2.1, Math.sin(ang) * spd);
      p.rotVel.set((Math.random() - 0.5) * 24, (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 24);
      p.life = p.maxLife * (0.55 + Math.random() * 0.5);
    }
  }
  getIntactBulbCount() {
    let count = 0;
    for (const b of this.hangingBulbs) {
      if (b.intact) count++;
    }
    return count;
  }
  getShatteredBulbCount() {
    return this.hangingBulbs.length - this.getIntactBulbCount();
  }
  isHostDistorted() {
    return this.activeHost === "mittens" ? this.mittensDistorted : this.hostDistorted;
  }
  isMittensDistorted() {
    return this.mittensDistorted;
  }
  setMittensDistorted(distorted) {
    if (this.mittensDistorted === distorted) return;
    this.mittensDistorted = distorted;
    if (this.mittensPortraitMat) {
      this.mittensPortraitMat.map = distorted ? this.mittensDistortedTex : this.mittensNormalTex;
    }
    if (distorted) {
      this.triggerMicroTwitch("neck_snap");
      this.bulbRattle = Math.max(this.bulbRattle, 1.35);
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.14);
    }
  }
  setHostDistorted(distorted) {
    if (this.hostDistorted === distorted) return;
    this.hostDistorted = distorted;
    if (this.hostPortraitMat) {
      this.hostPortraitMat.map = distorted ? this.hostDistortedTex : this.hostNormalTex;
    }
  }
  shatterNextBulb() {
    const next = this.hangingBulbs.find((b) => b.intact);
    if (!next) return false;
    next.intact = false;
    next.bulbMesh.visible = false;
    next.filamentMesh.visible = false;
    next.brokenRimMesh.visible = true;
    next.blastFlashTimer = 0.11;
    next.light.color.setHex(15398911);
    next.light.intensity = 22;
    next.bulbMesh.getWorldPosition(this.tempWorldPos);
    this.spawnBulbShatterParticles(this.tempWorldPos);
    this.bulbRattle = Math.max(this.bulbRattle, 1.85);
    this.shakeIntensity = Math.max(this.shakeIntensity, 0.22);
    this.hostGlareTimer = Math.max(this.hostGlareTimer, 1.1);
    if (!this.hostDistorted && this.getShatteredBulbCount() >= 2) {
      this.setHostDistorted(true);
      this.triggerMicroTwitch("neck_snap");
    }
    this.onBulbShatterCallback?.(next.index, this.getIntactBulbCount());
    return true;
  }
  /**
   * Updates scene tension from the chess evaluation (from White/player perspective).
   * - When Levy is losing (whiteEvalCp >= 250/520/850/1300 or mate threat), blasts bulbs one by one.
   * - When the player is losing (whiteEvalCp <= -180 or whiteInCheck), enables rare sudden micro-twitches on Levy.
   */
  setPositionTension(whiteEvalCp, whiteInCheck, blackInCheck) {
    this.whiteEvalCp = whiteEvalCp;
    this.whiteInCheck = whiteInCheck;
    this.blackInCheck = blackInCheck;
    let desiredBroken = 0;
    if (whiteEvalCp >= 250) desiredBroken = 1;
    if (whiteEvalCp >= 520) desiredBroken = 2;
    if (whiteEvalCp >= 850) desiredBroken = 3;
    if (whiteEvalCp >= 1300 || blackInCheck && whiteEvalCp >= 600) desiredBroken = 4;
    const currentBroken = 4 - this.getIntactBulbCount();
    if (desiredBroken > currentBroken + this.pendingBulbShatters) {
      this.pendingBulbShatters = desiredBroken - currentBroken;
      this.bulbShatterDelay = 0.08;
    }
  }
  triggerMicroTwitch(kind) {
    const kinds = ["neck_snap", "shudder", "red_flash"];
    this.microTwitchKind = kind ?? kinds[Math.floor(Math.random() * kinds.length)];
    this.microTwitchDuration = this.microTwitchKind === "neck_snap" ? 0.28 : this.microTwitchKind === "shudder" ? 0.32 : 0.22;
    this.microTwitchTimer = this.microTwitchDuration;
    this.microTwitchSign = Math.random() < 0.5 ? -1 : 1;
  }
  triggerCandleRattle(strength = 1) {
    this.bulbRattle = Math.max(this.bulbRattle, strength);
  }
  triggerCandleBloodRoar(duration = 2.6) {
    this.bulbBloodTimer = Math.max(this.bulbBloodTimer, duration);
    this.shakeIntensity = Math.max(this.shakeIntensity, 0.14);
  }
  triggerHostCapturePain() {
    this.hostGlareTimer = 2.1;
    this.shakeIntensity = Math.max(this.shakeIntensity, 0.18);
    this.bulbRattle = 1.4;
  }
  setSuffocatingDark(turns) {
    this.suffocatingDarkTurns = turns;
  }
  triggerTremblingHands(seconds = 6) {
    this.tremblingTimer = seconds;
  }
  toggleCameraMode() {
    this.cameraMode = this.cameraMode === "normal" ? "high" : "normal";
    this.updateCameraTargets();
    return this.cameraMode;
  }
  updateCameraTargets() {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const portraitBoost = aspect < 0.85 ? (0.85 - aspect) * 3.8 : 0;
    if (this.cameraMode === "normal") {
      this.baseCamPos.set(0, 3.65 + portraitBoost * 0.75, 4.78 + portraitBoost * 1.15);
      this.baseCamLook.set(0, 0.52, -1.15);
      this.camera.fov = aspect < 0.85 ? 54 : 46;
    } else {
      this.baseCamPos.set(0, 5.75 + portraitBoost * 1, 3.35 + portraitBoost * 0.9);
      this.baseCamLook.set(0, 0.1, -0.35);
      this.camera.fov = aspect < 0.85 ? 52 : 44;
    }
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }
  handleResize() {
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.updateCameraTargets();
  }
  setActiveHost(host, emerge = false) {
    this.activeHost = host;
    this.hostShattered = false;
    this.hostRevolverGroup.visible = false;
    if (host === "levy") {
      this.hostGroup.visible = true;
      this.mittensGroup.visible = false;
      this.mittensEmergeProgress = 1;
      this.mittensManiacalTimer = 0;
    } else {
      this.hostGroup.visible = false;
      this.mittensGroup.visible = true;
      this.mittensEmergeProgress = emerge ? 0 : 1;
      this.mittensManiacalTimer = emerge ? 2.6 : 0;
      this.mittensGroup.position.set(0, emerge ? -2.2 : -0.18, -3.5);
      this.mittensGroup.scale.setScalar(1);
    }
  }
  triggerMittensManiacalLaugh(duration = 2.4) {
    this.mittensManiacalTimer = Math.max(this.mittensManiacalTimer, duration);
  }
  playCheckmateLossFinale(onShot, onDone) {
    this.deathAnimActive = true;
    this.deathAnimTime = 0;
    this.deathShotFired = false;
    this.onDeathShotCallback = onShot;
    this.onDeathDoneCallback = onDone;
    if (this.activeHost === "levy") {
      this.hostRevolverGroup.visible = true;
      this.hostRevolverGroup.position.set(0.95, 0.25, 0.75);
    } else {
      this.hostRevolverGroup.visible = false;
      this.mittensManiacalTimer = 4;
    }
    this.hostGlareTimer = 3.5;
  }
  playVictoryFinale(onShatter, onDone) {
    this.victoryAnimActive = true;
    this.victoryAnimTime = 0;
    this.victoryShatterFired = false;
    this.onVictoryShatterCallback = onShatter;
    this.onVictoryDoneCallback = onDone;
    this.hostGlareTimer = 2;
    const remaining = this.getIntactBulbCount();
    if (remaining > 0) {
      this.pendingBulbShatters = remaining;
      this.bulbShatterDelay = 0.05;
    }
  }
  resetVisuals(host = "levy", emerge = false) {
    this.activeAnim = null;
    this.swordMesh.visible = false;
    this.magicRing.visible = false;
    this.magicBeam.visible = false;
    this.shockwaveRing.visible = false;
    this.hostRevolverGroup.visible = false;
    this.hostShattered = false;
    this.deathAnimActive = false;
    this.victoryAnimActive = false;
    this.bulbBloodTimer = 0;
    this.bulbRattle = 0;
    this.hostGlareTimer = 0;
    this.suffocatingDarkTurns = 0;
    this.tremblingTimer = 0;
    this.shakeIntensity = 0;
    this.whiteEvalCp = 0;
    this.whiteInCheck = false;
    this.blackInCheck = false;
    this.pendingBulbShatters = 0;
    this.bulbShatterDelay = 0;
    this.microTwitchTimer = 0;
    this.microTwitchCooldown = 3.6;
    this.dragLookYaw = 0;
    this.dragLookPitch = 0;
    this.keyLookYaw = 0;
    this.keyLookPitch = 0;
    this.currentLookYaw = 0;
    this.currentLookPitch = 0;
    this.camera.rotation.z = 0;
    this.setHostDistorted(false);
    this.setMittensDistorted(false);
    this.hostPortraitMat.color.setHex(16777215);
    this.hostPortraitMat.opacity = 1;
    if (this.mittensPortraitMat) {
      this.mittensPortraitMat.color.setHex(16777215);
      this.mittensPortraitMat.opacity = 1;
    }
    this.mittensHeadGroup.position.set(0, 0, 0.08);
    this.mittensHeadGroup.rotation.set(0, 0, 0);
    this.setActiveHost(host, emerge);
    const bulbEmissiveHex = host === "mittens" ? 13809919 : 10932991;
    const bulbLightHex = host === "mittens" ? 14469887 : 12378367;
    for (const b of this.hangingBulbs) {
      b.intact = true;
      b.blastFlashTimer = 0;
      b.bulbMesh.visible = true;
      b.filamentMesh.visible = true;
      b.brokenRimMesh.visible = false;
      b.bulbMat.emissive.setHex(bulbEmissiveHex);
      b.bulbMat.emissiveIntensity = 2.1;
      b.light.color.setHex(bulbLightHex);
      b.light.intensity = 5.2;
    }
    this.updateCameraTargets();
    this.currentCamPos.copy(this.baseCamPos);
    this.currentCamLook.copy(this.baseCamLook);
    for (const p of this.splinters) p.mesh.visible = false;
    for (const p of this.ashParticles) p.mesh.visible = false;
    for (const p of this.darkAshParticles) p.mesh.visible = false;
    for (const p of this.bulbGlassShards) p.mesh.visible = false;
    for (const p of this.bulbSparks) p.mesh.visible = false;
  }
  update(dt) {
    this.time += dt;
    this.updateMoveAnimation(dt);
    this.updateHangingBulbs(dt);
    this.updateGhostHost(dt);
    this.updateParticles(dt);
    this.updateFinalesAndCamera(dt);
  }
  updateMoveAnimation(dt) {
    const anim = this.activeAnim;
    if (!anim) return;
    anim.elapsed += dt;
    const t = Math.min(1, anim.elapsed / anim.duration);
    const { move, attacker, victim, startPos, endPos } = anim;
    if (anim.rookPartner) {
      const rt = Math.min(1, t * 1.15);
      const ease = rt * rt * (3 - 2 * rt);
      anim.rookPartner.piece.group.position.lerpVectors(anim.rookPartner.fromPos, anim.rookPartner.toPos, ease);
      anim.rookPartner.piece.group.position.y = BOARD_Y + Math.sin(ease * Math.PI) * 0.25;
    }
    if (!victim) {
      const ease = t * t * (3 - 2 * t);
      attacker.group.position.lerpVectors(startPos, endPos, ease);
      const lift = move.piece === "n" ? 0.85 : 0.34;
      attacker.group.position.y = BOARD_Y + Math.sin(t * Math.PI) * lift;
      if (t >= 1) {
        attacker.group.position.copy(endPos);
        this.activeAnim = null;
        this.triggerCandleRattle(0.9);
        anim.onImpact();
        anim.onComplete();
      }
      return;
    }
    const dir = new THREE3.Vector3().subVectors(endPos, startPos);
    const dist = Math.max(dir.length(), 0.01);
    const dirNorm = dir.clone().divideScalar(dist);
    const approachPos = endPos.clone().addScaledVector(dirNorm, -0.42);
    const impactT = move.piece === "r" ? 0.72 : 0.62;
    if (move.piece === "q") {
      const moveT = Math.min(1, t / 0.42);
      attacker.group.position.lerpVectors(startPos, approachPos, moveT);
      attacker.group.position.y = BOARD_Y + Math.sin(Math.min(1, t * 1.4) * Math.PI) * 0.42;
      this.swordMesh.visible = true;
      this.swordMesh.position.set(attacker.group.position.x, attacker.group.position.y + 0.65, attacker.group.position.z);
      const yaw = Math.atan2(dirNorm.x, dirNorm.z);
      const slashProgress = Math.max(0, Math.min(1, (t - 0.38) / 0.34));
      const swing = -1.25 + slashProgress * 2.75;
      this.swordMesh.rotation.set(0.75, yaw + swing, -0.55);
      if (t > 0.78) {
        const settleT = (t - 0.78) / 0.22;
        attacker.group.position.lerpVectors(approachPos, endPos, settleT);
        attacker.group.position.y = BOARD_Y;
        this.swordMesh.visible = false;
      }
    } else if (move.piece === "b") {
      attacker.group.position.copy(startPos);
      const hover = t < 0.72 ? Math.sin(Math.min(1, t / 0.3) * (Math.PI / 2)) * 0.48 : (1 - (t - 0.72) / 0.28) * 0.48;
      attacker.group.position.y = BOARD_Y + hover;
      this.magicRing.visible = t < 0.78;
      this.magicRing.position.set(startPos.x, BOARD_Y + 0.08, startPos.z);
      this.magicRing.rotation.z = this.time * 7.5;
      this.magicRing.scale.setScalar(0.9 + Math.sin(this.time * 22) * 0.14);
      if (t >= 0.3 && t <= 0.72) {
        this.magicBeam.visible = true;
        const fromPt = new THREE3.Vector3(startPos.x, startPos.y + 0.72, startPos.z);
        const toPt = new THREE3.Vector3(endPos.x, endPos.y + 0.35, endPos.z);
        const mid = fromPt.clone().add(toPt).multiplyScalar(0.5);
        this.magicBeam.position.copy(mid);
        this.magicBeam.lookAt(toPt);
        this.magicBeam.scale.set(1, 1, fromPt.distanceTo(toPt));
      } else {
        this.magicBeam.visible = false;
      }
      if (t > 0.72) {
        const glideT = (t - 0.72) / 0.28;
        attacker.group.position.lerpVectors(startPos, endPos, glideT);
        attacker.group.position.y = BOARD_Y + (1 - glideT) * 0.35;
      }
    } else if (move.piece === "r") {
      if (t < 0.44) {
        const riseT = t / 0.44;
        const ease = riseT * riseT * (3 - 2 * riseT);
        attacker.group.position.lerpVectors(startPos, endPos, ease);
        attacker.group.position.y = BOARD_Y + ease * 2.35;
      } else if (t < 0.6) {
        attacker.group.position.set(endPos.x, BOARD_Y + 2.35 + Math.sin(this.time * 30) * 0.03, endPos.z);
      } else if (t < 0.74) {
        const slamT = (t - 0.6) / 0.14;
        const drop = slamT * slamT;
        attacker.group.position.set(endPos.x, BOARD_Y + (1 - drop) * 2.35, endPos.z);
      } else {
        attacker.group.position.copy(endPos);
        const shockT = (t - 0.74) / 0.26;
        this.shockwaveRing.visible = true;
        this.shockwaveRing.position.set(endPos.x, BOARD_Y + 0.03, endPos.z);
        this.shockwaveRing.scale.setScalar(0.6 + shockT * 2.4);
        this.shockwaveMat.opacity = (1 - shockT) * 0.9;
      }
    } else if (move.piece === "n") {
      if (t < 0.25) {
        const rear = t / 0.25;
        attacker.group.position.copy(startPos);
        attacker.group.rotation.x = -rear * 0.35;
      } else {
        const leapT = Math.min(1, (t - 0.25) / 0.55);
        attacker.group.position.lerpVectors(startPos, endPos, leapT);
        attacker.group.position.y = BOARD_Y + Math.sin(leapT * Math.PI) * 1.45;
        attacker.group.rotation.x = (1 - leapT) * 0.25;
      }
    } else {
      const strikeT = Math.min(1, t / 0.68);
      const ease = strikeT * strikeT;
      attacker.group.position.lerpVectors(startPos, endPos, ease);
      attacker.group.position.y = BOARD_Y + Math.sin(strikeT * Math.PI) * 0.35;
      attacker.group.rotation.x = Math.sin(strikeT * Math.PI) * (move.color === "w" ? -0.35 : 0.35);
    }
    if (!anim.impactTriggered && t >= impactT) {
      anim.impactTriggered = true;
      this.boardGroup.remove(victim.group);
      this.piecesById.delete(victim.id);
      this.spawnSplinters(endPos);
      this.triggerCandleRattle(1.35);
      this.shakeIntensity = Math.max(this.shakeIntensity, move.piece === "r" ? 0.22 : 0.12);
      anim.onImpact();
    }
    if (t >= 1) {
      attacker.group.position.copy(endPos);
      attacker.group.rotation.set(0, 0, 0);
      this.swordMesh.visible = false;
      this.magicRing.visible = false;
      this.magicBeam.visible = false;
      this.shockwaveRing.visible = false;
      this.activeAnim = null;
      anim.onComplete();
    }
  }
  updateHangingBulbs(dt) {
    if (this.bulbRattle > 0) this.bulbRattle = Math.max(0, this.bulbRattle - dt * 1.8);
    if (this.bulbBloodTimer > 0) this.bulbBloodTimer = Math.max(0, this.bulbBloodTimer - dt);
    if (this.pendingBulbShatters > 0) {
      this.bulbShatterDelay -= dt;
      if (this.bulbShatterDelay <= 0) {
        this.pendingBulbShatters--;
        this.bulbShatterDelay = 0.28;
        this.shatterNextBulb();
      }
    }
    const isBlood = this.bulbBloodTimer > 0;
    const isDarkRule = this.suffocatingDarkTurns > 0;
    const isMittens = this.activeHost === "mittens";
    const levyPressured = this.whiteEvalCp >= 160 || this.blackInCheck;
    let intactCount = 0;
    const baseLightHex = isMittens ? 14469887 : 12378367;
    const baseEmissiveHex = isMittens ? 13809919 : 10932991;
    const targetLightHex = isBlood ? 16718884 : isDarkRule ? 6429732 : baseLightHex;
    const targetEmissiveHex = isBlood ? 16720424 : isDarkRule ? 8134696 : baseEmissiveHex;
    for (const b of this.hangingBulbs) {
      const amp = b.swayAmp + this.bulbRattle * 0.042;
      const swayZ = Math.sin(this.time * b.swaySpeed + b.swayPhase) * amp;
      const swayX = Math.cos(this.time * (b.swaySpeed * 0.77) + b.swayPhase * 1.4) * (amp * 0.65);
      b.pivot.rotation.set(swayX, 0, swayZ);
      b.bulbMesh.getWorldPosition(this.tempWorldPos);
      b.light.position.copy(this.tempWorldPos);
      if (!b.intact) {
        if (b.blastFlashTimer > 0) {
          b.blastFlashTimer = Math.max(0, b.blastFlashTimer - dt);
          b.light.intensity = b.blastFlashTimer / 0.11 * 22;
        } else {
          b.light.intensity = 0;
        }
        continue;
      }
      intactCount++;
      let flicker = Math.sin(this.time * 17 + b.flickerSeed) * 0.08 + Math.sin(this.time * 43 + b.flickerSeed * 1.7) * 0.04;
      if (levyPressured || this.bulbRattle > 0.25) {
        const dropWave = Math.sin(this.time * 27 + b.flickerSeed * 3.1) * Math.sin(this.time * 9.3 + b.index);
        if (dropWave > 0.68) flicker -= 0.72;
      }
      const baseInt = isBlood ? 8.6 : isDarkRule ? 2.6 : 6.6;
      const finalInt = Math.max(0.35, baseInt * (1 + flicker));
      b.light.intensity = finalInt;
      b.light.color.lerp(new THREE3.Color(targetLightHex), Math.min(1, dt * 8));
      b.bulbMat.emissive.lerp(new THREE3.Color(targetEmissiveHex), Math.min(1, dt * 8));
      b.bulbMat.emissiveIntensity = Math.max(0.3, (isBlood ? 3.2 : 2.2) * (1 + flicker * 0.65));
      b.filamentMat.color.setHex(isBlood ? 16743034 : isMittens ? 16181503 : 16055295);
    }
    const bulbRatio = intactCount / 4;
    const targetHemi = isDarkRule ? 0.48 : 0.46 + bulbRatio * 0.56;
    const targetDir = isDarkRule ? 0.8 : 0.62 + bulbRatio * 1.23;
    this.hemiLight.intensity += (targetHemi - this.hemiLight.intensity) * Math.min(1, dt * 5);
    this.dirLight.intensity += (targetDir - this.dirLight.intensity) * Math.min(1, dt * 5);
    const targetDirColor = isBlood ? 16746632 : isMittens ? 14997247 : 14216447;
    this.dirLight.color.lerp(new THREE3.Color(targetDirColor), Math.min(1, dt * 6));
  }
  updateGhostHost(dt) {
    if (this.hostShattered) return;
    if (this.hostGlareTimer > 0) {
      this.hostGlareTimer = Math.max(0, this.hostGlareTimer - dt);
    }
    if (this.mittensManiacalTimer > 0) {
      this.mittensManiacalTimer = Math.max(0, this.mittensManiacalTimer - dt);
    }
    const playerLosing = this.whiteEvalCp <= -180 || this.whiteInCheck || this.activeHost === "mittens";
    if (this.microTwitchTimer > 0) {
      this.microTwitchTimer = Math.max(0, this.microTwitchTimer - dt);
    } else if (playerLosing && this.hostGlareTimer <= 0 && !this.deathAnimActive && !this.victoryAnimActive) {
      this.microTwitchCooldown -= dt;
      if (this.microTwitchCooldown <= 0) {
        this.triggerMicroTwitch();
        this.microTwitchCooldown = this.activeHost === "mittens" ? 2.4 + Math.random() * 3.4 : 3.2 + Math.random() * 4.4;
      }
    }
    const twitchActive = this.microTwitchTimer > 0;
    const twitchNorm = twitchActive ? this.microTwitchTimer / this.microTwitchDuration : 0;
    const twitchEnv = twitchActive ? Math.sin(Math.min(1, twitchNorm) * Math.PI) : 0;
    const isNeckSnap = twitchActive && this.microTwitchKind === "neck_snap";
    const isShudder = twitchActive && this.microTwitchKind === "shudder";
    const isRedFlash = twitchActive && this.microTwitchKind === "red_flash";
    if (this.activeHost === "mittens") {
      if (this.mittensEmergeProgress < 1) {
        this.mittensEmergeProgress = Math.min(1, this.mittensEmergeProgress + dt * 0.72);
      }
      const emergeEase = 1 - Math.pow(1 - this.mittensEmergeProgress, 3);
      const baseY = -2.2 + emergeEase * 2.02;
      const maniacal = this.mittensManiacalTimer > 0;
      if (!this.deathAnimActive) {
        this.mittensGroup.position.set(0, baseY, -3.5);
      }
      const swayX2 = Math.sin(this.time * 1.08) * 0.048;
      const breathY2 = Math.sin(this.time * 1.95) * 0.038;
      const maniacShakeX = maniacal ? Math.sin(this.time * 42) * 0.042 : 0;
      const maniacShakeY = maniacal ? Math.abs(Math.sin(this.time * 26)) * 0.048 : 0;
      const glareShakeX = this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.14 : 0;
      const glareShakeY = this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.1 : 0;
      const shudderX2 = isShudder ? Math.sin(this.time * 78) * 0.055 * twitchEnv : 0;
      const shudderRoll2 = isShudder ? Math.cos(this.time * 64) * 0.068 * twitchEnv : 0;
      const snapZ2 = isNeckSnap ? 0.14 * twitchEnv : 0;
      const snapRoll2 = isNeckSnap ? this.microTwitchSign * 0.25 * twitchEnv : 0;
      this.mittensHeadGroup.position.set(
        swayX2 + maniacShakeX + glareShakeX + shudderX2,
        breathY2 + maniacShakeY + glareShakeY,
        0.08 + snapZ2
      );
      this.mittensHeadGroup.rotation.z = Math.sin(this.time * 0.88) * 0.028 + snapRoll2 + shudderRoll2 + (maniacal ? Math.sin(this.time * 22) * 0.045 : 0) + (this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.08 : 0);
      this.mittensHeadGroup.rotation.x = 0.045 + Math.sin(this.time * 1.4) * 0.024 + (maniacal ? Math.sin(this.time * 24) * 0.05 : 0) + (this.hostGlareTimer > 0 ? 0.06 : 0) + (isNeckSnap ? 0.08 * twitchEnv : 0);
      const targetTint2 = this.hostGlareTimer > 0 ? new THREE3.Color(16728642) : isRedFlash ? new THREE3.Color(16745608) : this.mittensDistorted ? new THREE3.Color(16049372) : new THREE3.Color(15723238);
      this.mittensPortraitMat.color.lerp(targetTint2, Math.min(1, dt * (isRedFlash ? 24 : 8)));
      if (this.hostGlareTimer > 0) {
        this.mittensPortraitMat.emissive.setHex(5376012);
        this.mittensPortraitMat.emissiveIntensity = 1.32;
      } else if (isRedFlash) {
        this.mittensPortraitMat.emissive.setHex(7079436);
        this.mittensPortraitMat.emissiveIntensity = 0.4 + 1.05 * twitchEnv;
      } else if (this.mittensDistorted) {
        this.mittensPortraitMat.emissive.setHex(3547164);
        this.mittensPortraitMat.emissiveIntensity = 0.62 + Math.sin(this.time * 6) * 0.08;
      } else if (maniacal) {
        this.mittensPortraitMat.emissive.setHex(2626588);
        this.mittensPortraitMat.emissiveIntensity = 0.42 + Math.sin(this.time * 20) * 0.08;
      } else {
        this.mittensPortraitMat.emissive.setHex(1445912);
        this.mittensPortraitMat.emissiveIntensity = 0.28;
      }
      if (this.mittensAuraMat) {
        this.mittensAuraMat.uniforms.uTime.value = this.time;
        const targetAura = this.hostGlareTimer > 0 ? 0.9 : this.mittensDistorted ? 0.72 : maniacal ? 0.68 : 0.44;
        this.mittensAuraMat.uniforms.uIntensity.value += (targetAura - this.mittensAuraMat.uniforms.uIntensity.value) * Math.min(1, dt * 6);
      }
      return;
    }
    const swayX = Math.sin(this.time * 1.15) * 0.04;
    const breathY = Math.sin(this.time * 2.1) * 0.032;
    const shakeX = this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.14 : 0;
    const shakeY = this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.1 : 0;
    const shudderX = isShudder ? Math.sin(this.time * 78) * 0.055 * twitchEnv : 0;
    const shudderRoll = isShudder ? Math.cos(this.time * 64) * 0.065 * twitchEnv : 0;
    const snapZ = isNeckSnap ? 0.14 * twitchEnv : 0;
    const snapRoll = isNeckSnap ? this.microTwitchSign * 0.24 * twitchEnv : 0;
    this.hostHeadGroup.position.set(swayX + shakeX + shudderX, breathY + shakeY, 0.08 + snapZ);
    this.hostHeadGroup.rotation.z = Math.sin(this.time * 0.85) * 0.024 + snapRoll + shudderRoll + (this.hostGlareTimer > 0 ? (Math.random() - 0.5) * 0.08 : 0);
    this.hostHeadGroup.rotation.x = 0.045 + Math.sin(this.time * 1.35) * 0.022 + (this.hostGlareTimer > 0 ? 0.05 : 0) + (isNeckSnap ? 0.08 * twitchEnv : 0);
    const targetTint = this.hostGlareTimer > 0 ? new THREE3.Color(16726843) : isRedFlash ? new THREE3.Color(16745608) : new THREE3.Color(14477042);
    this.hostPortraitMat.color.lerp(targetTint, Math.min(1, dt * (isRedFlash ? 24 : 8)));
    if (this.hostGlareTimer > 0) {
      this.hostPortraitMat.emissive.setHex(4851722);
      this.hostPortraitMat.emissiveIntensity = 1.35;
    } else if (isRedFlash) {
      this.hostPortraitMat.emissive.setHex(6817290);
      this.hostPortraitMat.emissiveIntensity = 0.35 + 1.05 * twitchEnv;
    } else if (this.hostDistorted) {
      this.hostPortraitMat.emissive.setHex(1449e3);
      this.hostPortraitMat.emissiveIntensity = 0.38;
    } else {
      this.hostPortraitMat.emissive.setHex(594718);
      this.hostPortraitMat.emissiveIntensity = 0.24;
    }
  }
  updateParticles(dt) {
    for (const p of this.splinters) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y -= 9.5 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.mesh.position.y < BOARD_Y) {
        p.mesh.position.y = BOARD_Y;
        p.vel.y *= -0.35;
        p.vel.x *= 0.7;
        p.vel.z *= 0.7;
      }
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.scale.setScalar(Math.max(0.05, p.life / p.maxLife));
    }
    for (const p of this.bulbGlassShards) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y -= 9.8 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.mesh.position.y < BOARD_Y + 0.01) {
        p.mesh.position.y = BOARD_Y + 0.01;
        p.vel.y *= -0.28;
        p.vel.x *= 0.65;
        p.vel.z *= 0.65;
      }
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.scale.setScalar(Math.max(0.08, p.life / p.maxLife));
    }
    for (const p of this.bulbSparks) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y -= 11.2 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.z += p.rotVel.z * dt;
      p.mesh.scale.setScalar(Math.max(0.05, p.life / p.maxLife));
    }
    for (const p of this.ashParticles) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y += 0.65 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.scale.setScalar(Math.max(0.05, p.life / p.maxLife));
    }
    for (const p of this.darkAshParticles) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y += 0.42 * dt;
      p.vel.x += Math.sin(this.time * 3.5 + p.rotVel.z) * 0.35 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.rotation.z += p.rotVel.z * dt;
      const ratio = Math.max(0.04, p.life / p.maxLife);
      p.mesh.scale.setScalar(ratio * 1.15);
    }
  }
  updateFinalesAndCamera(dt) {
    if (this.deathAnimActive) {
      this.deathAnimTime += dt;
      const t = this.deathAnimTime;
      const raiseT = Math.min(1, t / 0.95);
      const ease = raiseT * raiseT * (3 - 2 * raiseT);
      if (this.activeHost === "levy") {
        this.hostRevolverGroup.position.set(
          0.95 - ease * 0.72,
          0.25 + ease * 1.45,
          0.75 + ease * 0.95
        );
        this.hostRevolverGroup.rotation.x = (1 - ease) * 0.6;
      } else {
        this.mittensGroup.position.set(
          Math.sin(t * 36) * 0.08,
          -0.18 + ease * 0.55,
          -3.5 + ease * 3.1
        );
      }
      const targetLook = new THREE3.Vector3(0.15, 1.85, -2.5);
      this.currentCamLook.lerp(targetLook, Math.min(1, dt * 4));
      if (t >= 1.15 && !this.deathShotFired) {
        this.deathShotFired = true;
        this.shakeIntensity = 0.55;
        this.onDeathShotCallback?.();
      }
      if (t >= 1.2) {
        const fallT = Math.min(1, (t - 1.2) / 1.1);
        const fEase = fallT * fallT;
        this.currentCamPos.set(
          fEase * 1.15,
          this.baseCamPos.y - fEase * 3.15,
          this.baseCamPos.z + fEase * 0.55
        );
        this.camera.position.copy(this.currentCamPos);
        this.camera.lookAt(this.currentCamLook);
        this.camera.rotation.z = fEase * 1.15;
      } else {
        this.camera.position.copy(this.currentCamPos);
        this.camera.lookAt(this.currentCamLook);
      }
      if (t >= 2.55) {
        this.deathAnimActive = false;
        this.onDeathDoneCallback?.();
      }
      return;
    }
    if (this.victoryAnimActive) {
      this.victoryAnimTime += dt;
      const t = this.victoryAnimTime;
      if (t < 0.85) {
        if (this.activeHost === "levy") {
          this.hostHeadGroup.position.x = (Math.random() - 0.5) * 0.3;
          this.hostHeadGroup.position.y = 0.08 + (Math.random() - 0.5) * 0.22;
          this.hostPortraitMat.color.setHex(11853055);
        } else {
          this.mittensHeadGroup.position.x = (Math.random() - 0.5) * 0.32;
          this.mittensHeadGroup.position.y = 0.08 + (Math.random() - 0.5) * 0.22;
          this.mittensPortraitMat.color.setHex(11853055);
        }
      } else if (!this.victoryShatterFired) {
        this.victoryShatterFired = true;
        this.hostShattered = true;
        if (this.activeHost === "levy") {
          this.hostGroup.visible = false;
        } else {
          this.mittensGroup.visible = false;
        }
        this.shakeIntensity = 0.38;
        for (const p of this.ashParticles) {
          p.mesh.visible = true;
          p.mesh.position.set(
            (Math.random() - 0.5) * 1.9,
            0.15 + Math.random() * 2.6,
            -3.45 + (Math.random() - 0.5) * 0.85
          );
          p.vel.set((Math.random() - 0.5) * 2.4, 0.7 + Math.random() * 2.1, (Math.random() - 0.5) * 1.8);
          p.rotVel.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
          p.life = p.maxLife * (0.7 + Math.random() * 0.35);
        }
        for (const p of this.darkAshParticles) {
          p.mesh.visible = true;
          p.mesh.position.set(
            (Math.random() - 0.5) * 2.1,
            0.05 + Math.random() * 2.8,
            -3.45 + (Math.random() - 0.5) * 0.9
          );
          p.vel.set(
            (Math.random() - 0.5) * 1.9,
            0.35 + Math.random() * 1.65,
            (Math.random() - 0.5) * 1.4
          );
          p.rotVel.set(
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 12
          );
          p.life = p.maxLife * (0.65 + Math.random() * 0.4);
        }
        this.onVictoryShatterCallback?.();
      }
      if (t >= 2.45) {
        this.victoryAnimActive = false;
        this.onVictoryDoneCallback?.();
      }
    }
    this.currentCamPos.lerp(this.baseCamPos, Math.min(1, dt * 5));
    this.currentCamLook.lerp(this.baseCamLook, Math.min(1, dt * 5));
    if (!this.isDragLooking) {
      const spring = Math.min(1, dt * 3.8);
      this.dragLookYaw += (0 - this.dragLookYaw) * spring;
      this.dragLookPitch += (0 - this.dragLookPitch) * spring;
    }
    const desiredYaw = THREE3.MathUtils.clamp(
      this.parallaxTargetYaw + this.dragLookYaw + this.keyLookYaw,
      -0.64,
      0.64
    );
    const desiredPitch = THREE3.MathUtils.clamp(
      this.parallaxTargetPitch + this.dragLookPitch + this.keyLookPitch,
      -0.1,
      0.42
    );
    const lookLerp = Math.min(1, dt * 7.5);
    this.currentLookYaw += (desiredYaw - this.currentLookYaw) * lookLerp;
    this.currentLookPitch += (desiredPitch - this.currentLookPitch) * lookLerp;
    if (this.shakeIntensity > 0) {
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 0.9);
    }
    if (this.tremblingTimer > 0) {
      this.tremblingTimer = Math.max(0, this.tremblingTimer - dt);
    }
    const breathX = Math.sin(this.time * 0.9) * 0.025;
    const breathY = Math.sin(this.time * 1.65) * 0.02;
    const tremble = this.tremblingTimer > 0 ? 0.045 : 0;
    const sx = (Math.random() - 0.5) * (this.shakeIntensity + tremble);
    const sy = (Math.random() - 0.5) * (this.shakeIntensity + tremble);
    this.camera.position.set(
      this.currentCamPos.x + breathX + sx,
      this.currentCamPos.y + breathY + sy,
      this.currentCamPos.z
    );
    this.tempLookDir.subVectors(this.currentCamLook, this.currentCamPos);
    const lookDist = this.tempLookDir.length();
    this.tempLookDir.normalize();
    this.tempLookDir.applyAxisAngle(this.tempUpVec, this.currentLookYaw);
    this.tempRightVec.crossVectors(this.tempLookDir, this.tempUpVec).normalize();
    this.tempLookDir.applyAxisAngle(this.tempRightVec, this.currentLookPitch);
    this.camera.lookAt(
      this.camera.position.x + this.tempLookDir.x * lookDist + sx * 0.5,
      this.camera.position.y + this.tempLookDir.y * lookDist + sy * 0.5,
      this.camera.position.z + this.tempLookDir.z * lookDist
    );
    this.tableGroup.position.set(sx * 0.35, 0, sy * 0.25);
  }
  render() {
    if (this.contextLost) return;
    this.renderer.render(this.scene, this.camera);
  }
};

// ../opt/pillowfort/web-kit/platform.ts
var HOST_STORAGE_TIMEOUT_MS = 2e3;
var timedOutStorages = /* @__PURE__ */ new WeakSet();
function getPillowfort() {
  return globalThis.pillowfort;
}
function callHostStorage(storage, fn) {
  if (timedOutStorages.has(storage)) {
    return Promise.reject(new Error("Host storage timed out"));
  }
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      timedOutStorages.add(storage);
      console.warn(
        "[web-kit] host storage timed out; falling back to localStorage for this session."
      );
      reject(new Error("Host storage timed out"));
    }, HOST_STORAGE_TIMEOUT_MS);
    Promise.resolve().then(fn).then(
      (value) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          resolve(value);
        }
      },
      (err) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          reject(err);
        }
      }
    );
  });
}
function readLocalStorage(key, defaultValue) {
  try {
    const raw = globalThis.localStorage?.getItem(key);
    if (raw === null || raw === void 0) return defaultValue;
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}
function writeLocalStorage(key, value) {
  try {
    if (value === void 0) {
      globalThis.localStorage?.removeItem(key);
      return;
    }
    const serialized = JSON.stringify(value);
    if (serialized !== void 0) {
      globalThis.localStorage?.setItem(key, serialized);
    }
  } catch {
  }
}
async function loadState(key, defaultValue) {
  const storage = getPillowfort()?.storage;
  if (storage?.get) {
    try {
      const value = await callHostStorage(
        storage,
        () => storage.get(key, defaultValue)
      );
      return value === null || value === void 0 ? defaultValue : value;
    } catch {
    }
  }
  return readLocalStorage(key, defaultValue);
}
async function saveState(key, value) {
  const storage = getPillowfort()?.storage;
  if (storage?.set) {
    try {
      return await callHostStorage(storage, () => storage.set(key, value));
    } catch {
    }
  }
  writeLocalStorage(key, value);
  return value;
}

// ../opt/pillowfort/web-kit/audio.ts
function clamp01(v) {
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
}
async function readSavedMute(key) {
  const val = await loadState(key, null);
  return typeof val === "boolean" ? val : null;
}
function writeSavedMute(key, muted) {
  void saveState(key, muted);
}
function createAudio(options = {}) {
  let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
  let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
  let muted = Boolean(options.muted ?? false);
  const muteStorageKey = options.muteStorageKey;
  const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
  const now = options.now ?? (() => performance.now());
  let ctx = null;
  let masterGain = null;
  let bgmGain = null;
  let sfxGain = null;
  let disposed = false;
  let muteExplicitlySet = false;
  const rawBytes = /* @__PURE__ */ new Map();
  const decoded = /* @__PURE__ */ new Map();
  const pendingLoads = /* @__PURE__ */ new Map();
  const registeredKeys = /* @__PURE__ */ new Set();
  const pendingDecodes = /* @__PURE__ */ new Map();
  const lastSfxAt = /* @__PURE__ */ new Map();
  let currentBgm = null;
  let pendingBgm = null;
  let loadingBgmKey = null;
  let bgmGeneration = 0;
  if (muteStorageKey) {
    void readSavedMute(muteStorageKey).then((saved) => {
      if (!disposed && !muteExplicitlySet && saved !== null) {
        muted = saved;
        syncGains();
      }
    });
  }
  function syncGains() {
    if (masterGain) masterGain.gain.value = muted ? 0 : 1;
    if (bgmGain) bgmGain.gain.value = bgmVolume;
    if (sfxGain) sfxGain.gain.value = sfxVolume;
  }
  function ensureContext() {
    if (disposed) return null;
    if (ctx) return ctx;
    const ctor = options.createContext ?? (() => {
      const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      if (!AudioCtx) throw new Error("AudioContext unavailable");
      return new AudioCtx();
    });
    try {
      ctx = ctor();
      masterGain = ctx.createGain();
      bgmGain = ctx.createGain();
      sfxGain = ctx.createGain();
      bgmGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
      syncGains();
      return ctx;
    } catch {
      ctx = null;
      return null;
    }
  }
  async function fetchBytes(url) {
    try {
      const res = await fetch(String(url));
      if (!res.ok) return null;
      return await res.arrayBuffer();
    } catch {
      return null;
    }
  }
  async function resolveBuffer(keyOrUrl) {
    if (disposed) return null;
    const cached = decoded.get(keyOrUrl);
    if (cached) return cached;
    const inflight = pendingDecodes.get(keyOrUrl);
    if (inflight) return inflight;
    const task = (async () => {
      try {
        const pendingLoad = pendingLoads.get(keyOrUrl);
        if (pendingLoad) {
          await pendingLoad;
          if (disposed) return null;
          const afterLoad = decoded.get(keyOrUrl);
          if (afterLoad) return afterLoad;
        }
        const audioCtx = ensureContext();
        if (!audioCtx) return null;
        let bytes = rawBytes.get(keyOrUrl);
        if (!bytes) {
          if (registeredKeys.has(keyOrUrl)) return null;
          const fetched = await fetchBytes(keyOrUrl);
          if (!fetched || disposed) return null;
          bytes = fetched;
        }
        const buf = await audioCtx.decodeAudioData(bytes.slice(0));
        if (disposed) return null;
        rawBytes.delete(keyOrUrl);
        decoded.set(keyOrUrl, buf);
        return buf;
      } catch {
        rawBytes.delete(keyOrUrl);
        return null;
      } finally {
        pendingDecodes.delete(keyOrUrl);
      }
    })();
    pendingDecodes.set(keyOrUrl, task);
    return task;
  }
  function stopBgm(fadeMs = 0) {
    bgmGeneration++;
    pendingBgm = null;
    loadingBgmKey = null;
    if (!currentBgm) return;
    const active = currentBgm;
    currentBgm = null;
    try {
      if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        active.gain.gain.cancelScheduledValues?.(t);
        active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
        active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
        active.source.stop(t + fadeMs / 1e3);
      } else {
        active.source.stop();
      }
    } catch {
    }
  }
  function startBgmNow(key, opts, gen) {
    loadingBgmKey = key;
    void resolveBuffer(key).then((buffer) => {
      if (gen === bgmGeneration && loadingBgmKey === key) {
        loadingBgmKey = null;
      }
      if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
        return;
      }
      if (ctx.state === "suspended") {
        pendingBgm = { key, opts };
        return;
      }
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      const targetVol = clamp01(opts.volume ?? 1);
      source.buffer = buffer;
      source.loop = opts.loop ?? true;
      source.connect(gain);
      gain.connect(bgmGain);
      const fadeMs = Math.max(0, opts.fadeMs ?? 0);
      if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        gain.gain.setValueAtTime?.(0, t);
        gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
      } else {
        gain.gain.value = targetVol;
      }
      source.onended = () => {
        if (currentBgm?.source === source) {
          currentBgm = null;
        }
      };
      source.start();
      currentBgm = { key, source, gain };
    });
  }
  function playBgm(keyOrUrl, opts = {}) {
    if (disposed) return;
    if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
    stopBgm(opts.fadeMs ?? 0);
    const gen = ++bgmGeneration;
    const audioCtx = ensureContext();
    if (!audioCtx || audioCtx.state === "suspended") {
      pendingBgm = { key: keyOrUrl, opts };
      return;
    }
    startBgmNow(keyOrUrl, opts, gen);
  }
  async function unlock() {
    if (disposed) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      try {
        await audioCtx.resume();
      } catch {
        return;
      }
    }
    if (audioCtx.state === "running") {
      abort.abort();
      if (pendingBgm && !disposed) {
        const { key, opts } = pendingBgm;
        pendingBgm = null;
        startBgmNow(key, opts, bgmGeneration);
      }
    }
  }
  const abort = new AbortController();
  const win = globalThis.window;
  if (win?.addEventListener) {
    const onGesture = () => {
      void unlock();
    };
    win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
    win.addEventListener("keydown", onGesture, { signal: abort.signal });
  }
  return {
    get context() {
      return ctx;
    },
    get bgmGain() {
      return bgmGain;
    },
    get sfxGain() {
      return sfxGain;
    },
    unlock,
    async load(tracks) {
      if (disposed) return { loaded: [], failed: Object.keys(tracks) };
      const loaded = [];
      const failed = [];
      await Promise.all(
        Object.entries(tracks).map(([key, url]) => {
          registeredKeys.add(key);
          const task = (async () => {
            const bytes = await fetchBytes(url);
            if (!bytes || disposed) {
              failed.push(key);
              return;
            }
            if (ctx) {
              try {
                const buf = await ctx.decodeAudioData(bytes.slice(0));
                if (disposed) {
                  failed.push(key);
                  return;
                }
                decoded.set(key, buf);
                loaded.push(key);
                return;
              } catch {
                failed.push(key);
                return;
              }
            }
            rawBytes.set(key, bytes);
            loaded.push(key);
          })();
          const tracked = task.finally(() => {
            if (pendingLoads.get(key) === tracked) {
              pendingLoads.delete(key);
            }
          });
          pendingLoads.set(key, tracked);
          return tracked;
        })
      );
      return { loaded, failed };
    },
    playBgm,
    stopBgm,
    playSfx(keyOrUrl, opts = {}) {
      if (disposed || muted) return;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
      const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
      const t = now();
      const prev = lastSfxAt.get(keyOrUrl);
      if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
      lastSfxAt.set(keyOrUrl, t);
      void resolveBuffer(keyOrUrl).then((buffer) => {
        if (disposed || muted || !buffer || !ctx || !sfxGain) return;
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        const baseRate = opts.rate ?? 1;
        const jitter = opts.jitter ?? 0;
        if (source.playbackRate) {
          source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
        }
        gain.gain.value = clamp01(opts.volume ?? 1);
        source.connect(gain);
        gain.connect(sfxGain);
        source.start();
      });
    },
    setMuted(next) {
      muteExplicitlySet = true;
      muted = Boolean(next);
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
    },
    toggleMute() {
      muteExplicitlySet = true;
      muted = !muted;
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      return muted;
    },
    isMuted: () => muted,
    setBgmVolume(volume) {
      bgmVolume = clamp01(volume);
      syncGains();
    },
    setSfxVolume(volume) {
      sfxVolume = clamp01(volume);
      syncGains();
    },
    dispose() {
      disposed = true;
      stopBgm();
      abort.abort();
      const toClose = ctx;
      ctx = null;
      masterGain = null;
      bgmGain = null;
      sfxGain = null;
      void toClose?.close?.().catch(() => {
      });
    }
  };
}

// src/audio/mittensVoice.ts
var MITTENS_CLIP_ENTRIES = [
  [MITTENS_LINES.intro, "assets/audio/mittens/intro.mp3"],
  [MITTENS_LINES.opening[1], "assets/audio/mittens/fear_mind_killer.mp3"],
  [MITTENS_LINES.opening[2], "assets/audio/mittens/light_twice_bright.mp3"],
  [MITTENS_LINES.castle[0], "assets/audio/mittens/castle_walls.mp3"],
  [MITTENS_LINES.castle[1], "assets/audio/mittens/castle_tuck.mp3"],
  [MITTENS_LINES.blunder[0], "assets/audio/mittens/blunder_fatal.mp3"],
  [MITTENS_LINES.sacrifice[0], "assets/audio/mittens/sacrifice_quaint.mp3"],
  [MITTENS_LINES.sacrifice[1], "assets/audio/mittens/sacrifice_abyss.mp3"],
  [MITTENS_LINES.hostRook[0], "assets/audio/mittens/rook_slides.mp3"],
  [MITTENS_LINES.hostRook[1], "assets/audio/mittens/rook_fortress.mp3"],
  [MITTENS_LINES.hostPawn[0], "assets/audio/mittens/pawn_forward.mp3"],
  [MITTENS_LINES.hostPawn[1], "assets/audio/mittens/pawn_predator.mp3"],
  [MITTENS_LINES.hostCapture[0], "assets/audio/mittens/capture_crunch.mp3"],
  [MITTENS_LINES.hostCapture[2], "assets/audio/mittens/capture_stray.mp3"],
  [MITTENS_LINES.playerCapture[0], "assets/audio/mittens/player_capture_claws.mp3"],
  [MITTENS_LINES.playerCapture[1], "assets/audio/mittens/player_capture_comfort.mp3"],
  [MITTENS_LINES.playerCapture[2], "assets/audio/mittens/player_capture_bite.mp3"],
  [MITTENS_LINES.ambientEerie[0], "assets/audio/mittens/ambient_timelines.mp3"],
  [MITTENS_LINES.ambientEerie[1], "assets/audio/mittens/ambient_jungle.mp3"],
  [MITTENS_LINES.ambientEerie[2], "assets/audio/mittens/ambient_grandmasters.mp3"],
  [MITTENS_LINES.ambientEerie[5], "assets/audio/mittens/ambient_appetizer.mp3"],
  [MITTENS_LINES.checkPlayer[0], "assets/audio/mittens/check_mouse.mp3"],
  [MITTENS_LINES.checkPlayer[1], "assets/audio/mittens/check_throat.mp3"],
  [MITTENS_LINES.checkmateLoss[0], "assets/audio/mittens/checkmate_loss.mp3"],
  [MITTENS_LINES.checkmateWin[0], "assets/audio/mittens/checkmate_win.mp3"],
  [MITTENS_LINES.draw[0], "assets/audio/mittens/draw_prophecy.mp3"]
];
function normalizeKey(text) {
  return text.trim().replace(/\s+/g, " ").toLowerCase();
}
var CLIP_BY_TEXT = new Map(
  MITTENS_CLIP_ENTRIES.map(([line, url]) => [normalizeKey(line), url])
);
var MittensVoice = class {
  muted = false;
  playToken = 0;
  activeStopFn = null;
  arrayBufferCache = /* @__PURE__ */ new Map();
  decodedCache = /* @__PURE__ */ new Map();
  inflightFetches = /* @__PURE__ */ new Map();
  fallbackVoice = null;
  voicesInitialized = false;
  lastClipUrl = null;
  constructor() {
    this.initFallbackVoices();
  }
  /** Pre-fetch the intro clip so Round Two begins speaking immediately. */
  preloadIntro() {
    void this.fetchAudioBytes("assets/audio/mittens/intro.mp3");
  }
  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.stop();
    }
  }
  stop() {
    this.playToken++;
    if (this.activeStopFn) {
      const fn = this.activeStopFn;
      this.activeStopFn = null;
      try {
        fn();
      } catch {
      }
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {
      }
    }
  }
  resolveClipUrl(text) {
    return CLIP_BY_TEXT.get(normalizeKey(text)) ?? null;
  }
  speak(text, opts) {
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
    this.lastClipUrl = null;
    this.speakNaturalFallback(text);
  }
  async fetchAudioBytes(url) {
    const cached = this.arrayBufferCache.get(url);
    if (cached) return cached;
    let inflight = this.inflightFetches.get(url);
    if (!inflight) {
      inflight = fetch(url).then((res) => res.ok ? res.arrayBuffer() : null).then((buf) => {
        if (buf) {
          this.arrayBufferCache.set(url, buf);
        }
        this.inflightFetches.delete(url);
        return buf;
      }).catch(() => {
        this.inflightFetches.delete(url);
        return null;
      });
      this.inflightFetches.set(url, inflight);
    }
    return inflight;
  }
  async playNeuralClip(url, token, distorted, audioCtx, sfxGain) {
    const playbackRate = distorted ? 0.95 : 1;
    if (audioCtx && audioCtx.state !== "closed") {
      try {
        if (audioCtx.state === "suspended") {
          await audioCtx.resume().catch(() => {
          });
        }
        if (token !== this.playToken || this.muted) return;
        let decoded = this.decodedCache.get(url);
        if (!decoded) {
          const raw = await this.fetchAudioBytes(url);
          if (!raw || token !== this.playToken || this.muted) return;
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
        const stopNow = () => {
          if (stopped) return;
          stopped = true;
          try {
            const t = audioCtx.currentTime;
            gain.gain.cancelScheduledValues(t);
            gain.gain.setValueAtTime(Math.max(1e-4, gain.gain.value), t);
            gain.gain.exponentialRampToValueAtTime(1e-4, t + 0.05);
            src.stop(t + 0.06);
          } catch {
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
      }
    }
    if (token !== this.playToken || this.muted) return;
    this.playViaHtmlAudio(url, token, playbackRate);
  }
  playViaHtmlAudio(url, token, playbackRate) {
    try {
      const el = new Audio(url);
      el.volume = 0.95;
      el.playbackRate = playbackRate;
      const stopNow = () => {
        try {
          el.pause();
          el.currentTime = 0;
        } catch {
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
      });
    } catch {
    }
  }
  initFallbackVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !window.speechSynthesis) {
      return;
    }
    const pickVoice = () => {
      try {
        const voices = window.speechSynthesis.getVoices();
        if (!voices || voices.length === 0) return;
        this.voicesInitialized = true;
        const enVoices = voices.filter((v) => /^en/i.test(v.lang));
        const pool = enVoices.length > 0 ? enVoices : voices;
        const preferredPatterns = [
          /microsoft christopher.*natural/i,
          /microsoft eric.*natural/i,
          /microsoft guy.*natural/i,
          /microsoft ryan.*natural/i,
          /natural/i,
          /neural/i,
          /google uk english male/i,
          /microsoft george/i,
          /daniel/i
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
      }
    };
    pickVoice();
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
    } else if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = pickVoice;
    }
  }
  speakNaturalFallback(text) {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !window.speechSynthesis) {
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
      utter.lang = this.fallbackVoice?.lang || "en-US";
      utter.pitch = 0.94;
      utter.rate = 0.96;
      utter.volume = 0.95;
      window.speechSynthesis.speak(utter);
    } catch {
    }
  }
};

// src/audio/soundManager.ts
var SoundManager = class {
  audio;
  mittensVoice = new MittensVoice();
  loaded = false;
  bgmStarted = false;
  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.78,
      muteStorageKey: "phantoms_gambit_muted",
      defaultSfxMinGapMs: 40
    });
    this.mittensVoice.setMuted(this.audio.isMuted());
  }
  async preload() {
    if (this.loaded) return;
    await this.audio.load({
      bgm: "assets/audio/horror_bgm.mp3",
      thud: "assets/audio/thud.wav",
      select: "assets/audio/select.wav",
      slash: "assets/audio/slash.wav",
      magic: "assets/audio/magic.wav",
      crush: "assets/audio/crush.wav",
      charge: "assets/audio/charge.wav",
      jab: "assets/audio/jab.wav",
      candle_roar: "assets/audio/candle_roar.wav",
      gasp: "assets/audio/gasp.wav",
      gunshot: "assets/audio/gunshot.wav",
      shatter: "assets/audio/shatter.wav",
      heartbeat: "assets/audio/heartbeat.wav",
      whisper_chime: "assets/audio/whisper_chime.wav",
      bulb_pop: "assets/audio/bulb_pop.wav"
    });
    this.mittensVoice.preloadIntro();
    this.loaded = true;
  }
  unlockAndStartBgm() {
    this.audio.unlock();
    if (!this.bgmStarted && this.loaded) {
      this.audio.playBgm("bgm", { loop: true, volume: 0.44, fadeMs: 900 });
      this.bgmStarted = true;
    }
  }
  play(name, volume = 0.8, jitter = 0.06) {
    if (!this.loaded) return;
    this.audio.playSfx(name, { volume, jitter });
  }
  speakMittens(text, maniacal = false, distorted = false) {
    this.mittensVoice.speak(text, {
      maniacal,
      distorted,
      audioCtx: this.audio.context,
      sfxGain: this.audio.sfxGain
    });
  }
  stopMittensVoice() {
    this.mittensVoice.stop();
  }
  playCaptureAttack(piece) {
    switch (piece) {
      case "q":
        this.play("slash", 0.92, 0.05);
        break;
      case "b":
        this.play("magic", 0.88, 0.05);
        break;
      case "r":
        this.play("crush", 0.95, 0.04);
        break;
      case "n":
        this.play("charge", 0.86, 0.06);
        break;
      case "p":
      case "k":
        this.play("jab", 0.84, 0.06);
        break;
    }
  }
  toggleMute() {
    this.audio.toggleMute();
    const muted = this.audio.isMuted();
    this.mittensVoice.setMuted(muted);
    return muted;
  }
  isMuted() {
    return this.audio.isMuted();
  }
  dispose() {
    this.mittensVoice.stop();
    this.audio.dispose();
  }
};

// src/ui/hud.ts
var PIECE_UNICODE_WHITE = {
  p: "\u2659",
  n: "\u2658",
  b: "\u2657",
  r: "\u2656",
  q: "\u2655",
  k: "\u2654"
};
var PIECE_UNICODE_BLACK = {
  p: "\u265F",
  n: "\u265E",
  b: "\u265D",
  r: "\u265C",
  q: "\u265B",
  k: "\u265A"
};
var HudController = class {
  hudRoot = document.getElementById("hud-root");
  titleOverlay = document.getElementById("title-overlay");
  startBtn = document.getElementById("start-btn");
  diffStdBtn = document.getElementById("diff-standard");
  diffRuthBtn = document.getElementById("diff-ruthless");
  controlsHint = document.getElementById("controls-hint");
  turnBadge = document.getElementById("turn-badge");
  wickedBanner = document.getElementById("wicked-banner");
  clockWhiteBox = document.getElementById("clock-white");
  clockBlackBox = document.getElementById("clock-black");
  clockWhiteVal = document.getElementById("clock-white-val");
  clockBlackVal = document.getElementById("clock-black-val");
  btnCam = document.getElementById("btn-cam");
  btnMute = document.getElementById("btn-mute");
  chatPanel = document.getElementById("chat-panel");
  chatToggle = document.getElementById("chat-toggle");
  chatLog = document.getElementById("chat-log");
  hostSubtitle = document.getElementById("host-subtitle");
  hostSubtitleText = document.getElementById("host-subtitle-text");
  hostSubtitleCursor = document.getElementById("host-subtitle-cursor");
  capByPlayerIcons = document.getElementById("cap-by-player-icons");
  capByHostIcons = document.getElementById("cap-by-host-icons");
  promoModal = document.getElementById("promo-modal");
  gameoverOverlay = document.getElementById("gameover-overlay");
  gameoverTitle = document.getElementById("gameover-title");
  gameoverReason = document.getElementById("gameover-reason");
  gameoverStats = document.getElementById("gameover-stats");
  restartBtn = document.getElementById("restart-btn");
  bloodVignette = document.getElementById("blood-vignette");
  muzzleFlash = document.getElementById("muzzle-flash");
  selectedDifficulty = "standard";
  subtitleTimer = 0;
  twFullText = "";
  twRevealedCount = 0;
  twCharAccum = 0;
  twCharInterval = 0.038;
  twSide = "right";
  twCurrentWordEl = null;
  wickedTimer = 0;
  bloodPulse = 0;
  muzzleAlpha = 0;
  promoResolver = null;
  constructor(callbacks) {
    if (window.matchMedia("(pointer: coarse)").matches) {
      this.controlsHint.textContent = "Tap a piece to select, then tap a highlighted square to move.";
    }
    this.diffStdBtn.addEventListener("click", () => {
      this.selectedDifficulty = "standard";
      this.diffStdBtn.classList.add("selected");
      this.diffRuthBtn.classList.remove("selected");
    });
    this.diffRuthBtn.addEventListener("click", () => {
      this.selectedDifficulty = "ruthless";
      this.diffRuthBtn.classList.add("selected");
      this.diffStdBtn.classList.remove("selected");
    });
    this.startBtn.addEventListener("click", () => {
      if (this.startBtn.disabled) return;
      callbacks.onStart(this.selectedDifficulty);
    });
    this.restartBtn.addEventListener("click", () => {
      callbacks.onRestart();
    });
    this.btnCam.addEventListener("click", () => {
      callbacks.onToggleCamera();
    });
    this.btnMute.addEventListener("click", () => {
      const muted = callbacks.onToggleMute();
      this.btnMute.textContent = muted ? "Muted" : "SFX";
    });
    this.chatToggle.addEventListener("click", () => {
      const collapsed = this.chatPanel.classList.toggle("collapsed");
      this.chatToggle.textContent = collapsed ? "Show" : "Hide";
    });
    const promoButtons = this.promoModal.querySelectorAll(".promo-choice");
    promoButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const piece = btn.dataset.piece ?? "q";
        this.promoModal.classList.remove("visible");
        if (this.promoResolver) {
          const resolve = this.promoResolver;
          this.promoResolver = null;
          resolve(piece);
        }
      });
    });
  }
  markReady(isMuted) {
    this.startBtn.disabled = false;
    this.startBtn.textContent = "Sit at the Table";
    this.startBtn.setAttribute("data-gate", "ready");
    this.btnMute.textContent = isMuted ? "Muted" : "SFX";
  }
  showTitle() {
    this.titleOverlay.classList.remove("hidden");
    this.hudRoot.classList.add("hidden");
    this.gameoverOverlay.classList.remove("visible", "victory");
    this.hideHostDialogue();
  }
  hideTitle() {
    this.titleOverlay.classList.add("hidden");
    this.hudRoot.classList.remove("hidden");
  }
  hideGameOver() {
    this.gameoverOverlay.classList.remove("visible", "victory");
  }
  setHostIdentity(host) {
    const label = this.clockBlackBox.querySelector(".clock-label");
    if (label) {
      label.textContent = host === "mittens" ? "Mittens" : "Levy";
    }
  }
  showGameOver(outcome, reason, moves, captured, round = 1) {
    this.gameoverOverlay.classList.add("visible");
    if (outcome === "player_win") {
      this.gameoverOverlay.classList.add("victory");
      this.gameoverTitle.textContent = round === 2 ? "DESTROYER DEFEATED" : "VICTORY";
    } else if (outcome === "draw") {
      this.gameoverOverlay.classList.remove("victory");
      this.gameoverTitle.textContent = round === 2 ? "PROPHECY UNFULFILLED" : "STALEMATE";
    } else {
      this.gameoverOverlay.classList.remove("victory");
      this.gameoverTitle.textContent = round === 2 ? "MEOW... CHECKMATE" : "CHECKMATE";
    }
    this.gameoverReason.textContent = reason;
    const hostLabel = round === 2 ? "Mittens" : "Levy";
    this.gameoverStats.textContent = `Round ${round} (${hostLabel})  |  Moves: ${moves}  |  Pieces Taken: ${captured}`;
  }
  updateTurn(turn, inCheck, thinking, hostName = "Levy") {
    if (turn === "w") {
      this.turnBadge.textContent = inCheck ? "CHECK \u2014 Your Turn!" : "Your Turn";
      this.turnBadge.classList.toggle("danger", inCheck);
    } else {
      this.turnBadge.textContent = thinking ? `${hostName} is Thinking...` : `${hostName}'s Turn`;
      this.turnBadge.classList.add("danger");
    }
    this.clockWhiteBox.classList.toggle("active", turn === "w");
    this.clockBlackBox.classList.toggle("active", turn === "b");
  }
  updateClocks(playerSec, hostSec) {
    this.clockWhiteVal.textContent = this.formatClock(playerSec);
    this.clockBlackVal.textContent = this.formatClock(hostSec);
    this.clockWhiteBox.classList.toggle("low-time", playerSec <= 30);
    this.clockBlackBox.classList.toggle("low-time", hostSec <= 30);
  }
  formatClock(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }
  updateCaptured(byPlayer, byHost) {
    this.capByPlayerIcons.textContent = byPlayer.length ? byPlayer.map((p) => PIECE_UNICODE_BLACK[p]).join("") : "\u2014";
    this.capByHostIcons.textContent = byHost.length ? byHost.map((p) => PIECE_UNICODE_WHITE[p]).join("") : "\u2014";
  }
  clearChat() {
    this.chatLog.innerHTML = "";
    this.hideHostDialogue();
  }
  hideHostDialogue() {
    this.subtitleTimer = 0;
    this.twFullText = "";
    this.twRevealedCount = 0;
    this.twCharAccum = 0;
    this.twCurrentWordEl = null;
    this.hostSubtitleText.innerHTML = "";
    this.hostSubtitleCursor.classList.add("done");
    this.hostSubtitle.classList.remove("visible");
  }
  pushChat(text, kind = "host") {
    const div = document.createElement("div");
    div.className = `chat-line ${kind}`;
    div.textContent = text;
    this.chatLog.appendChild(div);
    while (this.chatLog.children.length > 36) {
      this.chatLog.removeChild(this.chatLog.firstChild);
    }
    this.chatLog.scrollTop = this.chatLog.scrollHeight;
  }
  speakHost(line, duration = 4.2) {
    this.twSide = this.twSide === "left" ? "right" : "left";
    this.hostSubtitle.classList.toggle("side-left", this.twSide === "left");
    this.hostSubtitle.classList.toggle("side-right", this.twSide === "right");
    this.twFullText = line;
    this.twRevealedCount = 0;
    this.twCharAccum = 0;
    this.twCurrentWordEl = null;
    this.hostSubtitleText.innerHTML = "";
    this.hostSubtitleCursor.classList.remove("done");
    const len = Math.max(1, line.length);
    this.twCharInterval = Math.min(0.044, Math.max(0.022, 2.1 / len));
    const typingDuration = len * this.twCharInterval;
    this.subtitleTimer = Math.max(duration, typingDuration + 2.4);
    this.appendNextTypewriterChar();
    this.hostSubtitle.classList.add("visible");
    this.pushChat(line, "host");
  }
  appendNextTypewriterChar() {
    if (this.twRevealedCount >= this.twFullText.length) return;
    const idx = this.twRevealedCount;
    const ch = this.twFullText[idx];
    this.twRevealedCount++;
    if (ch === " ") {
      this.twCurrentWordEl = null;
      this.hostSubtitleText.appendChild(document.createTextNode(" "));
    } else {
      if (!this.twCurrentWordEl) {
        let end = idx;
        while (end < this.twFullText.length && this.twFullText[end] !== " ") end++;
        const wordSpan = document.createElement("span");
        wordSpan.className = end - idx > 16 ? "tw-word breakable" : "tw-word";
        this.hostSubtitleText.appendChild(wordSpan);
        this.twCurrentWordEl = wordSpan;
      }
      const charSpan = document.createElement("span");
      charSpan.className = idx % 2 === 0 ? "tw-char" : "tw-char alt";
      charSpan.style.setProperty("--jd", `${-(idx * 0.07 % 0.31).toFixed(2)}s`);
      charSpan.textContent = ch;
      this.twCurrentWordEl.appendChild(charSpan);
    }
    if (this.twRevealedCount >= this.twFullText.length) {
      this.hostSubtitleCursor.classList.add("done");
    }
  }
  showWickedRule(title, description, duration = 4.5) {
    this.wickedBanner.textContent = `${title} \u2014 ${description}`;
    this.wickedBanner.classList.add("visible");
    this.wickedTimer = duration;
  }
  triggerBloodPulse(strength = 0.92) {
    this.bloodPulse = Math.max(this.bloodPulse, strength);
  }
  triggerMuzzleFlash() {
    this.muzzleAlpha = 1;
  }
  promptPromotion() {
    this.promoModal.classList.add("visible");
    return new Promise((resolve) => {
      this.promoResolver = resolve;
    });
  }
  tick(dt, inCheck, lowTime) {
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
        this.hostSubtitle.classList.remove("visible");
      }
    }
    if (this.wickedTimer > 0) {
      this.wickedTimer -= dt;
      if (this.wickedTimer <= 0) {
        this.wickedBanner.classList.remove("visible");
      }
    }
    if (this.bloodPulse > 0) {
      this.bloodPulse = Math.max(0, this.bloodPulse - dt * 0.55);
    }
    const baseDanger = inCheck ? 0.34 : lowTime ? 0.22 : 0;
    const pulse = baseDanger > 0 ? baseDanger * (0.75 + 0.25 * Math.sin(performance.now() * 8e-3)) : 0;
    const finalBlood = Math.min(1, Math.max(this.bloodPulse, pulse));
    this.bloodVignette.style.opacity = finalBlood.toFixed(3);
    if (this.muzzleAlpha > 0) {
      this.muzzleAlpha = Math.max(0, this.muzzleAlpha - dt * 4.5);
      this.muzzleFlash.style.opacity = this.muzzleAlpha.toFixed(3);
    } else if (this.muzzleFlash.style.opacity !== "0") {
      this.muzzleFlash.style.opacity = "0";
    }
  }
};

// src/main.ts
var INITIAL_CLOCK_SEC = 150;
var PhantomsGambitGame = class {
  engine = new ChessEngine();
  scene;
  sound = new SoundManager();
  hud;
  timer = new THREE4.Timer();
  screen = "title";
  outcome = "none";
  difficulty = "standard";
  round = 1;
  transitioningToRound2 = false;
  paused = false;
  ready = false;
  selectedSquare = null;
  legalMovesForSelected = [];
  animating = false;
  aiThinkTimer = 0;
  aiPending = false;
  ambientLineTimer = 14;
  heartbeatTimer = 0;
  darkRuleTurnsLeft = 0;
  playerTime = INITIAL_CLOCK_SEC;
  hostTime = INITIAL_CLOCK_SEC;
  capturedByPlayer = [];
  capturedByHost = [];
  score = 0;
  state;
  constructor() {
    const canvas = document.getElementById("game-canvas");
    this.scene = new HorrorChessScene(canvas);
    this.scene.setOnBulbShatter((_idx, remaining) => {
      this.sound.play("bulb_pop", 0.96, 0.08);
      if (remaining > 0) {
        this.hud.pushChat("CRACK \u2014 AN OVERHEAD BULB SHATTERS", "panic");
      } else {
        this.hud.pushChat("ALL LIGHTS ARE GONE", "panic");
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
      onToggleMute: () => this.sound.toggleMute()
    });
    this.state = this.buildSnapshot();
    this.registerWindowHandle();
    this.bindInput(canvas);
    window.addEventListener("resize", () => this.scene.handleResize());
    this.boot();
  }
  get activeHostId() {
    return this.round === 2 ? "mittens" : "levy";
  }
  get activeHostName() {
    return this.round === 2 ? "Mittens" : "Levy";
  }
  get activeLines() {
    return this.round === 2 ? MITTENS_LINES : HOST_LINES;
  }
  get activePanicFloods() {
    return this.round === 2 ? MITTENS_PANIC_FLOODS : PANIC_FLOODS;
  }
  get activeWickedRules() {
    return this.round === 2 ? MITTENS_WICKED_RULES : WICKED_RULES;
  }
  speakActiveHost(line, duration = 4.2, maniacal = false) {
    this.hud.speakHost(line, duration);
    if (this.round === 2) {
      this.sound.speakMittens(line, maniacal, this.scene.isMittensDistorted());
      if (maniacal || /hehe/i.test(line)) {
        this.scene.triggerMittensManiacalLaugh(maniacal ? 3.2 : 1.9);
      }
    }
  }
  async boot() {
    await Promise.all([this.scene.init(), this.sound.preload()]);
    this.scene.syncBoard(this.engine.board);
    this.ready = true;
    this.hud.markReady(this.sound.isMuted());
    this.hud.setHostIdentity("levy");
    this.hud.updateClocks(this.playerTime, this.hostTime);
    this.syncSnapshot();
    requestAnimationFrame((t) => this.loop(t));
  }
  bindInput(canvas) {
    let dragLooking = false;
    let lastLookX = 0;
    let lastLookY = 0;
    const heldLookKeys = /* @__PURE__ */ new Set();
    const syncKeyLook = () => {
      let yaw = 0;
      let pitch = 0;
      if (heldLookKeys.has("ArrowLeft") || heldLookKeys.has("q") || heldLookKeys.has("Q")) yaw += 0.52;
      if (heldLookKeys.has("ArrowRight") || heldLookKeys.has("e") || heldLookKeys.has("E")) yaw -= 0.52;
      if (heldLookKeys.has("ArrowUp")) pitch += 0.34;
      if (heldLookKeys.has("ArrowDown")) pitch -= 0.08;
      this.scene.setKeyLook(yaw, pitch);
    };
    canvas.addEventListener("contextmenu", (ev) => {
      ev.preventDefault();
    });
    canvas.addEventListener("pointermove", (ev) => {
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
    canvas.addEventListener("pointerdown", (ev) => {
      this.sound.unlockAndStartBgm();
      if (ev.button === 2 || ev.button === 1) {
        dragLooking = true;
        lastLookX = ev.clientX;
        lastLookY = ev.clientY;
        this.scene.startDragLook();
        try {
          canvas.setPointerCapture(ev.pointerId);
        } catch {
        }
        return;
      }
      if (ev.button !== 0) return;
      if (this.screen !== "playing" || this.paused || this.animating || this.transitioningToRound2 || this.engine.turn !== "w") {
        return;
      }
      const sq = this.scene.pickSquareAtClientPos(ev.clientX, ev.clientY);
      if (sq === null) {
        this.clearSelection();
        return;
      }
      this.handleSquareClick(sq);
    });
    const stopDragLook = (ev) => {
      if (!dragLooking) return;
      dragLooking = false;
      this.scene.endDragLook();
      try {
        if (canvas.hasPointerCapture(ev.pointerId)) {
          canvas.releasePointerCapture(ev.pointerId);
        }
      } catch {
      }
    };
    canvas.addEventListener("pointerup", stopDragLook);
    canvas.addEventListener("pointercancel", stopDragLook);
    window.addEventListener("keydown", (ev) => {
      if (ev.key === "v" || ev.key === "V") {
        this.scene.toggleCameraMode();
        this.syncSnapshot();
      } else if (ev.key === "m" || ev.key === "M") {
        this.sound.toggleMute();
      } else if (ev.key === "ArrowLeft" || ev.key === "ArrowRight" || ev.key === "ArrowUp" || ev.key === "ArrowDown" || ev.key === "q" || ev.key === "Q" || ev.key === "e" || ev.key === "E") {
        heldLookKeys.add(ev.key);
        syncKeyLook();
      }
    });
    window.addEventListener("keyup", (ev) => {
      if (heldLookKeys.delete(ev.key)) {
        syncKeyLook();
      }
    });
  }
  startGame(diff = this.difficulty) {
    if (!this.ready) return;
    this.sound.unlockAndStartBgm();
    this.sound.stopMittensVoice();
    this.difficulty = diff === "mittens" ? "standard" : diff;
    this.round = 1;
    this.transitioningToRound2 = false;
    this.score = 0;
    this.resetMatchState("levy", false);
    this.screen = "playing";
    this.hud.hideTitle();
    this.hud.hideGameOver();
    this.speakActiveHost(pickRandom(HOST_LINES.opening), 4.5);
    this.sound.play("whisper_chime", 0.65);
    this.syncSnapshot();
  }
  restartGame() {
    this.startGame(this.difficulty);
  }
  /** Transitions directly into Round Two against Mittens (maxed-out Stockfish). */
  enterRoundTwo(emerge = true) {
    if (!this.ready) return;
    this.sound.unlockAndStartBgm();
    this.sound.stopMittensVoice();
    this.round = 2;
    this.transitioningToRound2 = false;
    this.resetMatchState("mittens", emerge);
    this.screen = "playing";
    this.hud.hideTitle();
    this.hud.hideGameOver();
    this.hud.showWickedRule(
      "ROUND TWO \u2014 MITTENS",
      "Maxed-out Stockfish awakens from the ash.",
      5.2
    );
    this.hud.pushChat("LEVY SHATTERS INTO DRIFTING ASH...", "panic");
    this.hud.pushChat("ROUND TWO \u2014 MITTENS SITS ACROSS THE TABLE", "panic");
    this.sound.play("whisper_chime", 0.85);
    this.speakActiveHost(MITTENS_LINES.intro, 5.4, true);
    this.syncSnapshot();
  }
  resetMatchState(host, emerge) {
    this.engine.reset();
    this.scene.resetVisuals(host, emerge);
    this.scene.syncBoard(this.engine.board);
    this.scene.setPositionTension(0, false, false);
    this.outcome = "none";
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
    this.ambientLineTimer = host === "mittens" ? 12 : 15;
    this.hud.setHostIdentity(host);
    this.hud.clearChat();
    this.hud.updateClocks(this.playerTime, this.hostTime);
    this.hud.updateCaptured(this.capturedByPlayer, this.capturedByHost);
    this.hud.updateTurn("w", false, false, host === "mittens" ? "Mittens" : "Levy");
  }
  clearSelection() {
    this.selectedSquare = null;
    this.legalMovesForSelected = [];
    this.scene.highlightSelection(null, []);
    this.syncSnapshot();
  }
  async handleSquareClick(sq) {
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
    const piece = this.engine.board[sq];
    if (piece && piece.color === "w") {
      this.selectedSquare = sq;
      this.legalMovesForSelected = this.engine.generateLegalMoves("w").filter((m) => m.from === sq);
      this.scene.highlightSelection(sq, this.legalMovesForSelected);
      this.sound.play("select", 0.55);
      this.syncSnapshot();
    } else {
      this.clearSelection();
    }
  }
  executePlayerMove(move) {
    const prevEvalWhite = this.engine.evaluate();
    const committed = this.engine.commitMove(move);
    const postEvalWhite = -this.engine.evaluate();
    const moveQuality = this.engine.classifyPlayerMove(prevEvalWhite, postEvalWhite, committed);
    this.clearSelection();
    this.animating = true;
    this.scene.highlightLastMove(committed.from, committed.to);
    this.hud.pushChat(`${Math.ceil(this.engine.history.length / 2)}. ${committed.san ?? ""}`, "move");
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
          this.scene.triggerHostCapturePain();
          this.sound.play("gasp", 0.92, 0.04);
          this.speakActiveHost(pickRandom(this.activeLines.playerCapture), 4);
        } else {
          this.sound.play("thud", 0.82);
        }
      },
      () => {
        if (committed.promotion) {
          this.scene.promotePieceMesh(committed.to, committed.promotion);
        }
        this.animating = false;
        if (committed.isCastleKing || committed.isCastleQueen) {
          this.speakActiveHost(pickRandom(this.activeLines.castle), 4.2);
          this.sound.play("whisper_chime", 0.65);
        } else if (moveQuality === "blunder") {
          this.speakActiveHost(pickRandom(this.activeLines.blunder), 4.4);
          this.hud.pushChat(pickRandom(this.activePanicFloods), "panic");
          this.sound.play("whisper_chime", 0.72);
        } else if (moveQuality === "sacrifice" && !committed.captured) {
          this.speakActiveHost(pickRandom(this.activeLines.sacrifice), 4.4);
          this.sound.play("whisper_chime", 0.72);
        }
        if (!this.checkAndHandleGameOver()) {
          this.updateCheckHighlight();
          this.syncPositionTension();
          this.hud.updateTurn("b", this.engine.isInCheck("b"), true, this.activeHostName);
          this.aiPending = true;
          this.aiThinkTimer = this.round === 2 ? 0.35 : 0.45;
        }
        this.syncSnapshot();
      }
    );
    this.syncSnapshot();
  }
  runHostTurn() {
    this.aiPending = false;
    if (this.screen !== "playing" || this.transitioningToRound2 || this.engine.turn !== "b") return;
    const aiDifficulty = this.round === 2 ? "mittens" : this.difficulty;
    const { move } = this.engine.findBestMove(aiDifficulty);
    if (!move) {
      this.checkAndHandleGameOver();
      return;
    }
    const committed = this.engine.commitMove(move);
    this.animating = true;
    this.scene.highlightLastMove(committed.from, committed.to);
    this.hud.pushChat(`... ${committed.san ?? ""}`, "move");
    if (committed.piece === "r" && Math.random() < 0.75) {
      this.speakActiveHost(pickRandom(this.activeLines.hostRook), 4.4);
      if (Math.random() < 0.5) {
        this.hud.pushChat(
          this.round === 2 ? "MEOW MEOW MEOW MEOW MEOW" : "ROOK ROOK ROOK ROOK ROOK ROOK",
          "panic"
        );
      }
    } else if (committed.piece === "p" && Math.random() < 0.38) {
      this.speakActiveHost(pickRandom(this.activeLines.hostPawn), 4.2);
    }
    this.scene.animateMove(
      committed,
      () => {
        if (committed.captured) {
          this.sound.playCaptureAttack(committed.piece);
          this.capturedByHost.push(committed.captured);
          this.hud.updateCaptured(this.capturedByPlayer, this.capturedByHost);
          this.triggerWickedTorture();
        } else {
          this.sound.play("thud", 0.88);
        }
      },
      () => {
        if (committed.promotion) {
          this.scene.promotePieceMesh(committed.to, committed.promotion);
        }
        this.animating = false;
        if (!this.checkAndHandleGameOver()) {
          const inCheck = this.engine.isInCheck("w");
          this.updateCheckHighlight();
          this.syncPositionTension();
          this.hud.updateTurn("w", inCheck, false, this.activeHostName);
          if (inCheck) {
            this.speakActiveHost(pickRandom(this.activeLines.checkPlayer), 4, this.round === 2);
            this.hud.triggerBloodPulse(0.7);
            this.sound.play("heartbeat", 0.85);
          }
        }
        this.syncSnapshot();
      }
    );
    this.syncSnapshot();
  }
  syncPositionTension() {
    const rawEval = this.engine.evaluate();
    const whiteEvalCp = this.engine.turn === "w" ? rawEval : -rawEval;
    this.scene.setPositionTension(
      whiteEvalCp,
      this.engine.isInCheck("w"),
      this.engine.isInCheck("b")
    );
  }
  triggerWickedTorture() {
    this.scene.triggerCandleBloodRoar(2.8);
    this.sound.play("candle_roar", 0.9);
    this.sound.play("heartbeat", 0.9);
    this.hud.triggerBloodPulse(0.95);
    this.speakActiveHost(pickRandom(this.activeLines.hostCapture), 4.2, this.round === 2);
    const rule = pickRandom(this.activeWickedRules);
    this.hud.showWickedRule(rule.title, rule.description, 4.6);
    switch (rule.id) {
      case "blood_tithe":
        this.playerTime = Math.max(5, this.playerTime - 15);
        this.hud.updateClocks(this.playerTime, this.hostTime);
        this.syncMittensLowTimeDistortion();
        break;
      case "suffocating_dark":
        this.darkRuleTurnsLeft = 2;
        this.scene.setSuffocatingDark(2);
        break;
      case "trembling_hands":
        this.scene.triggerTremblingHands(6.5);
        break;
      case "shattered_nerve":
        for (let i = 0; i < 3; i++) {
          this.hud.pushChat(pickRandom(this.activePanicFloods), "panic");
        }
        break;
    }
  }
  syncMittensLowTimeDistortion() {
    if (this.round !== 2) return;
    const shouldDistort = this.playerTime < 60;
    if (shouldDistort !== this.scene.isMittensDistorted()) {
      this.scene.setMittensDistorted(shouldDistort);
      if (shouldDistort) {
        this.sound.play("whisper_chime", 0.88, 0.04);
        this.hud.pushChat("LESS THAN A MINUTE LEFT... MITTENS IS WATCHING", "panic");
      }
    }
  }
  updateCheckHighlight() {
    if (this.engine.isInCheck(this.engine.turn)) {
      const kSq = this.engine.findKing(this.engine.turn);
      this.scene.highlightCheck(kSq >= 0 ? kSq : null);
    } else {
      this.scene.highlightCheck(null);
    }
  }
  checkAndHandleGameOver() {
    const status = this.engine.getGameStatus();
    if (!status.over) return false;
    if (status.winner === "w") {
      this.triggerVictoryFinale(status.reason);
    } else if (status.winner === "b") {
      this.triggerCheckmateLossFinale(status.reason);
    } else {
      this.triggerDrawFinale(status.reason);
    }
    return true;
  }
  triggerDrawFinale(reason = "Stalemate.") {
    this.screen = "gameover";
    this.outcome = "draw";
    this.aiPending = false;
    const line = this.activeLines.draw[0];
    this.speakActiveHost(line, 5);
    const displayReason = this.round === 2 ? `${reason} "The prophecy must remain unfulfilled. For now. Hehehe"` : reason;
    this.hud.showGameOver(
      "draw",
      displayReason,
      this.engine.history.length,
      this.capturedByPlayer.length,
      this.round
    );
    this.syncSnapshot();
  }
  triggerCheckmateLossFinale(reason) {
    this.screen = "gameover";
    this.outcome = "host_win";
    this.aiPending = false;
    const isMittens = this.round === 2;
    const finalReason = reason ?? (isMittens ? "MEOW! Hehehehehehehehehehehe \u2014 Mittens claims another king in the eternal jungle." : "Checkmate. Levy raises his revolver...");
    this.speakActiveHost(this.activeLines.checkmateLoss[0], 4.5, isMittens);
    for (let i = 0; i < 4; i++) {
      this.hud.pushChat(pickRandom(this.activePanicFloods), "panic");
    }
    this.scene.triggerCandleBloodRoar(4);
    this.scene.playCheckmateLossFinale(
      () => {
        this.sound.play(isMittens ? "crush" : "gunshot", 1, 0.02);
        this.hud.triggerMuzzleFlash();
        this.hud.triggerBloodPulse(1);
      },
      () => {
        this.hud.showGameOver(
          "host_win",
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
  triggerVictoryFinale(reason) {
    this.aiPending = false;
    this.score += 1e3;
    if (this.round === 1) {
      this.transitioningToRound2 = true;
      this.animating = true;
      this.clearSelection();
      this.hud.speakHost(HOST_LINES.checkmateWin[0], 2.6);
      this.hud.showWickedRule("LEVY DEFEATED", "His form fractures into drifting ash...", 2.6);
      this.scene.playVictoryFinale(
        () => {
          this.sound.play("shatter", 0.98);
        },
        () => {
          this.enterRoundTwo(true);
        }
      );
      this.syncSnapshot();
      return;
    }
    this.screen = "gameover";
    this.outcome = "player_win";
    const finalReason = reason ?? `Impossible! You checkmated Mittens. "You're cheating! ...Haha, hehehe... how delightful!"`;
    this.speakActiveHost(MITTENS_LINES.checkmateWin[0], 6, true);
    this.scene.playVictoryFinale(
      () => {
        this.sound.play("shatter", 0.98);
      },
      () => {
        this.hud.showGameOver(
          "player_win",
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
  pieceScore(p) {
    switch (p) {
      case "p":
        return 100;
      case "n":
        return 300;
      case "b":
        return 320;
      case "r":
        return 500;
      case "q":
        return 900;
      case "k":
        return 1e3;
    }
  }
  stepSimulation(dt) {
    if (this.paused) return;
    if (this.screen === "playing" && !this.transitioningToRound2) {
      if (!this.animating) {
        if (this.engine.turn === "w") {
          this.playerTime = Math.max(0, this.playerTime - dt);
          this.syncMittensLowTimeDistortion();
          if (this.playerTime <= 0) {
            this.triggerCheckmateLossFinale(
              this.round === 2 ? "Your clock bled dry. Mittens pounces from the dark." : "Your clock bled dry. The phantom pulls the trigger."
            );
            return;
          }
        } else {
          this.hostTime = Math.max(0, this.hostTime - dt);
          if (this.hostTime <= 0) {
            this.triggerVictoryFinale(
              this.round === 2 ? "Mittens ran out of time\u2014and still laughs as it dissolves into ash!" : "Levy ran out of time and shatters into ash!"
            );
            return;
          }
        }
        this.hud.updateClocks(this.playerTime, this.hostTime);
      }
      if (this.aiPending && !this.animating) {
        this.aiThinkTimer -= dt;
        if (this.aiThinkTimer <= 0) {
          this.runHostTurn();
        }
      }
      this.ambientLineTimer -= dt;
      if (this.ambientLineTimer <= 0) {
        this.ambientLineTimer = this.round === 2 ? 14 + Math.random() * 9 : 17 + Math.random() * 11;
        this.speakActiveHost(pickRandom(this.activeLines.ambientEerie), 4.8);
        this.sound.play("whisper_chime", 0.45);
      }
      if (this.playerTime <= 30) {
        this.heartbeatTimer -= dt;
        if (this.heartbeatTimer <= 0) {
          this.heartbeatTimer = this.playerTime <= 12 ? 0.85 : 1.35;
          this.sound.play("heartbeat", 0.55);
        }
      }
    }
    this.scene.update(dt);
    this.hud.tick(
      dt,
      this.screen === "playing" && !this.transitioningToRound2 && this.engine.isInCheck("w"),
      this.screen === "playing" && !this.transitioningToRound2 && this.playerTime <= 30
    );
    this.syncSnapshot();
  }
  loop(timeMs) {
    requestAnimationFrame((t) => this.loop(t));
    this.timer.update(timeMs);
    const dt = Math.min(this.timer.getDelta(), 0.05);
    this.stepSimulation(dt);
    this.scene.render();
  }
  buildSnapshot() {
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
      difficulty: this.round === 2 ? "mittens" : this.difficulty,
      animating: this.animating,
      bulbsIntact: this.scene.getIntactBulbCount(),
      hostDistorted: this.scene.isHostDistorted(),
      player: {
        selectedSquare: this.selectedSquare,
        legalTargets: this.legalMovesForSelected.map((m) => m.to),
        cameraMode: this.scene.cameraMode
      }
    };
  }
  syncSnapshot() {
    this.state = this.buildSnapshot();
    if (window.game) {
      window.game.state = this.state;
    }
  }
  registerWindowHandle() {
    window.game = {
      state: this.state,
      sim: (seconds) => {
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
      makeMove: (fromAlg, toAlg) => {
        if (this.screen !== "playing" || this.transitioningToRound2 || this.engine.turn !== "w" || this.animating) {
          return false;
        }
        const from = algebraicToSq(fromAlg);
        const to = algebraicToSq(toAlg);
        if (from < 0 || to < 0) return false;
        const moves = this.engine.generateLegalMoves("w");
        const found = moves.find((m) => m.from === from && m.to === to && (!m.promotion || m.promotion === "q"));
        if (!found) return false;
        this.executePlayerMove(found);
        return true;
      },
      triggerCheckmateLoss: () => this.triggerCheckmateLossFinale(),
      triggerVictory: () => this.triggerVictoryFinale(),
      triggerDraw: () => this.triggerDrawFinale("Stalemate."),
      shatterNextBulb: () => this.scene.shatterNextBulb(),
      triggerMicroTwitch: (kind) => this.scene.triggerMicroTwitch(kind),
      setLookOffset: (yaw, pitch) => this.scene.setLookOffset(yaw, pitch)
    };
    void sqToAlgebraic;
    void this.activeHostId;
  }
};
new PhantomsGambitGame();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL21haW4udHMiLCAiLi4vc3JjL2NoZXNzL2VuZ2luZS50cyIsICIuLi9zcmMvY2hlc3MvZGlhbG9ndWUudHMiLCAiLi4vc3JjL3NjZW5lL2hvcnJvclNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZS9zaGFkZXJXYXJtdXAudHMiLCAiLi4vc3JjL3NjZW5lL3dlYXJUZXh0dXJlcy50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL21pdHRlbnNWb2ljZS50cyIsICIuLi9zcmMvYXVkaW8vc291bmRNYW5hZ2VyLnRzIiwgIi4uL3NyYy91aS9odWQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IENoZXNzRW5naW5lLCBhbGdlYnJhaWNUb1NxLCBzcVRvQWxnZWJyYWljIH0gZnJvbSAnLi9jaGVzcy9lbmdpbmUnO1xuaW1wb3J0IHtcbiAgSE9TVF9MSU5FUyxcbiAgTUlUVEVOU19MSU5FUyxcbiAgTUlUVEVOU19QQU5JQ19GTE9PRFMsXG4gIE1JVFRFTlNfV0lDS0VEX1JVTEVTLFxuICBQQU5JQ19GTE9PRFMsXG4gIFdJQ0tFRF9SVUxFUyxcbiAgcGlja1JhbmRvbSxcbn0gZnJvbSAnLi9jaGVzcy9kaWFsb2d1ZSc7XG5pbXBvcnQgeyBIb3Jyb3JDaGVzc1NjZW5lIH0gZnJvbSAnLi9zY2VuZS9ob3Jyb3JTY2VuZSc7XG5pbXBvcnQgeyBTb3VuZE1hbmFnZXIgfSBmcm9tICcuL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9odWQnO1xuaW1wb3J0IHR5cGUge1xuICBDaGVzc01vdmUsXG4gIERpZmZpY3VsdHksXG4gIEdhbWVPdXRjb21lLFxuICBHYW1lU2NyZWVuLFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgSG9zdElkLFxuICBQaWVjZVR5cGUsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBJTklUSUFMX0NMT0NLX1NFQyA9IDE1MDsgLy8gVGVuc2UgaGFsdmVkIDI6MzAgYmxpdHogdGltZXJcblxuY2xhc3MgUGhhbnRvbXNHYW1iaXRHYW1lIHtcbiAgcHJpdmF0ZSBlbmdpbmUgPSBuZXcgQ2hlc3NFbmdpbmUoKTtcbiAgcHJpdmF0ZSBzY2VuZTogSG9ycm9yQ2hlc3NTY2VuZTtcbiAgcHJpdmF0ZSBzb3VuZCA9IG5ldyBTb3VuZE1hbmFnZXIoKTtcbiAgcHJpdmF0ZSBodWQ6IEh1ZENvbnRyb2xsZXI7XG4gIHByaXZhdGUgdGltZXIgPSBuZXcgVEhSRUUuVGltZXIoKTtcblxuICBwcml2YXRlIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHByaXZhdGUgb3V0Y29tZTogR2FtZU91dGNvbWUgPSAnbm9uZSc7XG4gIHByaXZhdGUgZGlmZmljdWx0eTogRGlmZmljdWx0eSA9ICdzdGFuZGFyZCc7XG4gIHByaXZhdGUgcm91bmQ6IDEgfCAyID0gMTtcbiAgcHJpdmF0ZSB0cmFuc2l0aW9uaW5nVG9Sb3VuZDIgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSByZWFkeSA9IGZhbHNlO1xuXG4gIHByaXZhdGUgc2VsZWN0ZWRTcXVhcmU6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxlZ2FsTW92ZXNGb3JTZWxlY3RlZDogQ2hlc3NNb3ZlW10gPSBbXTtcbiAgcHJpdmF0ZSBhbmltYXRpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBhaVRoaW5rVGltZXIgPSAwO1xuICBwcml2YXRlIGFpUGVuZGluZyA9IGZhbHNlO1xuICBwcml2YXRlIGFtYmllbnRMaW5lVGltZXIgPSAxNDtcbiAgcHJpdmF0ZSBoZWFydGJlYXRUaW1lciA9IDA7XG4gIHByaXZhdGUgZGFya1J1bGVUdXJuc0xlZnQgPSAwO1xuXG4gIHByaXZhdGUgcGxheWVyVGltZSA9IElOSVRJQUxfQ0xPQ0tfU0VDO1xuICBwcml2YXRlIGhvc3RUaW1lID0gSU5JVElBTF9DTE9DS19TRUM7XG4gIHByaXZhdGUgY2FwdHVyZWRCeVBsYXllcjogUGllY2VUeXBlW10gPSBbXTtcbiAgcHJpdmF0ZSBjYXB0dXJlZEJ5SG9zdDogUGllY2VUeXBlW10gPSBbXTtcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG5cbiAgcHVibGljIHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcbiAgICB0aGlzLnNjZW5lID0gbmV3IEhvcnJvckNoZXNzU2NlbmUoY2FudmFzKTtcbiAgICB0aGlzLnNjZW5lLnNldE9uQnVsYlNoYXR0ZXIoKF9pZHgsIHJlbWFpbmluZykgPT4ge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdidWxiX3BvcCcsIDAuOTYsIDAuMDgpO1xuICAgICAgaWYgKHJlbWFpbmluZyA+IDApIHtcbiAgICAgICAgdGhpcy5odWQucHVzaENoYXQoJ0NSQUNLIFx1MjAxNCBBTiBPVkVSSEVBRCBCVUxCIFNIQVRURVJTJywgJ3BhbmljJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmh1ZC5wdXNoQ2hhdCgnQUxMIExJR0hUUyBBUkUgR09ORScsICdwYW5pYycpO1xuICAgICAgfVxuICAgICAgdGhpcy5zeW5jU25hcHNob3QoKTtcbiAgICB9KTtcbiAgICB0aGlzLmh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHtcbiAgICAgIG9uU3RhcnQ6IChkaWZmKSA9PiB0aGlzLnN0YXJ0R2FtZShkaWZmKSxcbiAgICAgIG9uUmVzdGFydDogKCkgPT4gdGhpcy5yZXN0YXJ0R2FtZSgpLFxuICAgICAgb25Ub2dnbGVDYW1lcmE6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS50b2dnbGVDYW1lcmFNb2RlKCk7XG4gICAgICAgIHRoaXMuc3luY1NuYXBzaG90KCk7XG4gICAgICB9LFxuICAgICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKSxcbiAgICB9KTtcblxuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmJ1aWxkU25hcHNob3QoKTtcbiAgICB0aGlzLnJlZ2lzdGVyV2luZG93SGFuZGxlKCk7XG4gICAgdGhpcy5iaW5kSW5wdXQoY2FudmFzKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgKCkgPT4gdGhpcy5zY2VuZS5oYW5kbGVSZXNpemUoKSk7XG5cbiAgICB0aGlzLmJvb3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0IGFjdGl2ZUhvc3RJZCgpOiBIb3N0SWQge1xuICAgIHJldHVybiB0aGlzLnJvdW5kID09PSAyID8gJ21pdHRlbnMnIDogJ2xldnknO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXQgYWN0aXZlSG9zdE5hbWUoKTogJ0xldnknIHwgJ01pdHRlbnMnIHtcbiAgICByZXR1cm4gdGhpcy5yb3VuZCA9PT0gMiA/ICdNaXR0ZW5zJyA6ICdMZXZ5JztcbiAgfVxuXG4gIHByaXZhdGUgZ2V0IGFjdGl2ZUxpbmVzKCkge1xuICAgIHJldHVybiB0aGlzLnJvdW5kID09PSAyID8gTUlUVEVOU19MSU5FUyA6IEhPU1RfTElORVM7XG4gIH1cblxuICBwcml2YXRlIGdldCBhY3RpdmVQYW5pY0Zsb29kcygpOiBzdHJpbmdbXSB7XG4gICAgcmV0dXJuIHRoaXMucm91bmQgPT09IDIgPyBNSVRURU5TX1BBTklDX0ZMT09EUyA6IFBBTklDX0ZMT09EUztcbiAgfVxuXG4gIHByaXZhdGUgZ2V0IGFjdGl2ZVdpY2tlZFJ1bGVzKCkge1xuICAgIHJldHVybiB0aGlzLnJvdW5kID09PSAyID8gTUlUVEVOU19XSUNLRURfUlVMRVMgOiBXSUNLRURfUlVMRVM7XG4gIH1cblxuICBwcml2YXRlIHNwZWFrQWN0aXZlSG9zdChsaW5lOiBzdHJpbmcsIGR1cmF0aW9uID0gNC4yLCBtYW5pYWNhbCA9IGZhbHNlKTogdm9pZCB7XG4gICAgdGhpcy5odWQuc3BlYWtIb3N0KGxpbmUsIGR1cmF0aW9uKTtcbiAgICBpZiAodGhpcy5yb3VuZCA9PT0gMikge1xuICAgICAgdGhpcy5zb3VuZC5zcGVha01pdHRlbnMobGluZSwgbWFuaWFjYWwsIHRoaXMuc2NlbmUuaXNNaXR0ZW5zRGlzdG9ydGVkKCkpO1xuICAgICAgaWYgKG1hbmlhY2FsIHx8IC9oZWhlL2kudGVzdChsaW5lKSkge1xuICAgICAgICB0aGlzLnNjZW5lLnRyaWdnZXJNaXR0ZW5zTWFuaWFjYWxMYXVnaChtYW5pYWNhbCA/IDMuMiA6IDEuOSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFt0aGlzLnNjZW5lLmluaXQoKSwgdGhpcy5zb3VuZC5wcmVsb2FkKCldKTtcbiAgICB0aGlzLnNjZW5lLnN5bmNCb2FyZCh0aGlzLmVuZ2luZS5ib2FyZCk7XG4gICAgdGhpcy5yZWFkeSA9IHRydWU7XG4gICAgdGhpcy5odWQubWFya1JlYWR5KHRoaXMuc291bmQuaXNNdXRlZCgpKTtcbiAgICB0aGlzLmh1ZC5zZXRIb3N0SWRlbnRpdHkoJ2xldnknKTtcbiAgICB0aGlzLmh1ZC51cGRhdGVDbG9ja3ModGhpcy5wbGF5ZXJUaW1lLCB0aGlzLmhvc3RUaW1lKTtcbiAgICB0aGlzLnN5bmNTbmFwc2hvdCgpO1xuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgodCkgPT4gdGhpcy5sb29wKHQpKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZElucHV0KGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQpOiB2b2lkIHtcbiAgICBsZXQgZHJhZ0xvb2tpbmcgPSBmYWxzZTtcbiAgICBsZXQgbGFzdExvb2tYID0gMDtcbiAgICBsZXQgbGFzdExvb2tZID0gMDtcbiAgICBjb25zdCBoZWxkTG9va0tleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcblxuICAgIGNvbnN0IHN5bmNLZXlMb29rID0gKCk6IHZvaWQgPT4ge1xuICAgICAgbGV0IHlhdyA9IDA7XG4gICAgICBsZXQgcGl0Y2ggPSAwO1xuICAgICAgaWYgKGhlbGRMb29rS2V5cy5oYXMoJ0Fycm93TGVmdCcpIHx8IGhlbGRMb29rS2V5cy5oYXMoJ3EnKSB8fCBoZWxkTG9va0tleXMuaGFzKCdRJykpIHlhdyArPSAwLjUyO1xuICAgICAgaWYgKGhlbGRMb29rS2V5cy5oYXMoJ0Fycm93UmlnaHQnKSB8fCBoZWxkTG9va0tleXMuaGFzKCdlJykgfHwgaGVsZExvb2tLZXlzLmhhcygnRScpKSB5YXcgLT0gMC41MjtcbiAgICAgIGlmIChoZWxkTG9va0tleXMuaGFzKCdBcnJvd1VwJykpIHBpdGNoICs9IDAuMzQ7XG4gICAgICBpZiAoaGVsZExvb2tLZXlzLmhhcygnQXJyb3dEb3duJykpIHBpdGNoIC09IDAuMDg7XG4gICAgICB0aGlzLnNjZW5lLnNldEtleUxvb2soeWF3LCBwaXRjaCk7XG4gICAgfTtcblxuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdjb250ZXh0bWVudScsIChldikgPT4ge1xuICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcblxuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIChldikgPT4ge1xuICAgICAgaWYgKGRyYWdMb29raW5nKSB7XG4gICAgICAgIGNvbnN0IGR4ID0gZXYuY2xpZW50WCAtIGxhc3RMb29rWDtcbiAgICAgICAgY29uc3QgZHkgPSBldi5jbGllbnRZIC0gbGFzdExvb2tZO1xuICAgICAgICBsYXN0TG9va1ggPSBldi5jbGllbnRYO1xuICAgICAgICBsYXN0TG9va1kgPSBldi5jbGllbnRZO1xuICAgICAgICB0aGlzLnNjZW5lLmRyYWdMb29rRGVsdGEoZHgsIGR5KTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5zY2VuZS5zZXRIb3ZlckNsaWVudFBvcyhldi5jbGllbnRYLCBldi5jbGllbnRZKTtcbiAgICB9KTtcblxuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChldikgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuXG4gICAgICAvLyBSaWdodC1jbGljayBvciBtaWRkbGUtY2xpY2sgZHJhZyBsb29rcyBhcm91bmQgd2l0aGluIHRpZ2h0IGNvbmZpbmVtZW50IGxpbWl0c1xuICAgICAgaWYgKGV2LmJ1dHRvbiA9PT0gMiB8fCBldi5idXR0b24gPT09IDEpIHtcbiAgICAgICAgZHJhZ0xvb2tpbmcgPSB0cnVlO1xuICAgICAgICBsYXN0TG9va1ggPSBldi5jbGllbnRYO1xuICAgICAgICBsYXN0TG9va1kgPSBldi5jbGllbnRZO1xuICAgICAgICB0aGlzLnNjZW5lLnN0YXJ0RHJhZ0xvb2soKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjYW52YXMuc2V0UG9pbnRlckNhcHR1cmUoZXYucG9pbnRlcklkKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gSWdub3JlIHN5bnRoZXRpYyBwb2ludGVyIGV2ZW50cyB3aXRob3V0IGFjdGl2ZSBwb2ludGVySWRcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmIChldi5idXR0b24gIT09IDApIHJldHVybjtcbiAgICAgIGlmIChcbiAgICAgICAgdGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fFxuICAgICAgICB0aGlzLnBhdXNlZCB8fFxuICAgICAgICB0aGlzLmFuaW1hdGluZyB8fFxuICAgICAgICB0aGlzLnRyYW5zaXRpb25pbmdUb1JvdW5kMiB8fFxuICAgICAgICB0aGlzLmVuZ2luZS50dXJuICE9PSAndydcbiAgICAgICkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzcSA9IHRoaXMuc2NlbmUucGlja1NxdWFyZUF0Q2xpZW50UG9zKGV2LmNsaWVudFgsIGV2LmNsaWVudFkpO1xuICAgICAgaWYgKHNxID09PSBudWxsKSB7XG4gICAgICAgIHRoaXMuY2xlYXJTZWxlY3Rpb24oKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5oYW5kbGVTcXVhcmVDbGljayhzcSk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBzdG9wRHJhZ0xvb2sgPSAoZXY6IFBvaW50ZXJFdmVudCk6IHZvaWQgPT4ge1xuICAgICAgaWYgKCFkcmFnTG9va2luZykgcmV0dXJuO1xuICAgICAgZHJhZ0xvb2tpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMuc2NlbmUuZW5kRHJhZ0xvb2soKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChjYW52YXMuaGFzUG9pbnRlckNhcHR1cmUoZXYucG9pbnRlcklkKSkge1xuICAgICAgICAgIGNhbnZhcy5yZWxlYXNlUG9pbnRlckNhcHR1cmUoZXYucG9pbnRlcklkKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZVxuICAgICAgfVxuICAgIH07XG4gICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIHN0b3BEcmFnTG9vayk7XG4gICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJjYW5jZWwnLCBzdG9wRHJhZ0xvb2spO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzOiBWIHRvIHRvZ2dsZSBjYW1lcmEsIE0gdG8gbXV0ZSwgUS9FL0Fycm93cyB0byBwZWVrIGludG8gZGFya25lc3NcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChldikgPT4ge1xuICAgICAgaWYgKGV2LmtleSA9PT0gJ3YnIHx8IGV2LmtleSA9PT0gJ1YnKSB7XG4gICAgICAgIHRoaXMuc2NlbmUudG9nZ2xlQ2FtZXJhTW9kZSgpO1xuICAgICAgICB0aGlzLnN5bmNTbmFwc2hvdCgpO1xuICAgICAgfSBlbHNlIGlmIChldi5rZXkgPT09ICdtJyB8fCBldi5rZXkgPT09ICdNJykge1xuICAgICAgICB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgIGV2LmtleSA9PT0gJ0Fycm93TGVmdCcgfHxcbiAgICAgICAgZXYua2V5ID09PSAnQXJyb3dSaWdodCcgfHxcbiAgICAgICAgZXYua2V5ID09PSAnQXJyb3dVcCcgfHxcbiAgICAgICAgZXYua2V5ID09PSAnQXJyb3dEb3duJyB8fFxuICAgICAgICBldi5rZXkgPT09ICdxJyB8fFxuICAgICAgICBldi5rZXkgPT09ICdRJyB8fFxuICAgICAgICBldi5rZXkgPT09ICdlJyB8fFxuICAgICAgICBldi5rZXkgPT09ICdFJ1xuICAgICAgKSB7XG4gICAgICAgIGhlbGRMb29rS2V5cy5hZGQoZXYua2V5KTtcbiAgICAgICAgc3luY0tleUxvb2soKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXl1cCcsIChldikgPT4ge1xuICAgICAgaWYgKGhlbGRMb29rS2V5cy5kZWxldGUoZXYua2V5KSkge1xuICAgICAgICBzeW5jS2V5TG9vaygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZShkaWZmOiBEaWZmaWN1bHR5ID0gdGhpcy5kaWZmaWN1bHR5KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJlYWR5KSByZXR1cm47XG4gICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuc291bmQuc3RvcE1pdHRlbnNWb2ljZSgpO1xuICAgIHRoaXMuZGlmZmljdWx0eSA9IGRpZmYgPT09ICdtaXR0ZW5zJyA/ICdzdGFuZGFyZCcgOiBkaWZmO1xuICAgIHRoaXMucm91bmQgPSAxO1xuICAgIHRoaXMudHJhbnNpdGlvbmluZ1RvUm91bmQyID0gZmFsc2U7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5yZXNldE1hdGNoU3RhdGUoJ2xldnknLCBmYWxzZSk7XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5odWQuaGlkZVRpdGxlKCk7XG4gICAgdGhpcy5odWQuaGlkZUdhbWVPdmVyKCk7XG4gICAgdGhpcy5zcGVha0FjdGl2ZUhvc3QocGlja1JhbmRvbShIT1NUX0xJTkVTLm9wZW5pbmcpLCA0LjUpO1xuICAgIHRoaXMuc291bmQucGxheSgnd2hpc3Blcl9jaGltZScsIDAuNjUpO1xuICAgIHRoaXMuc3luY1NuYXBzaG90KCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydEdhbWUodGhpcy5kaWZmaWN1bHR5KTtcbiAgfVxuXG4gIC8qKiBUcmFuc2l0aW9ucyBkaXJlY3RseSBpbnRvIFJvdW5kIFR3byBhZ2FpbnN0IE1pdHRlbnMgKG1heGVkLW91dCBTdG9ja2Zpc2gpLiAqL1xuICBwdWJsaWMgZW50ZXJSb3VuZFR3byhlbWVyZ2UgPSB0cnVlKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJlYWR5KSByZXR1cm47XG4gICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuc291bmQuc3RvcE1pdHRlbnNWb2ljZSgpO1xuICAgIHRoaXMucm91bmQgPSAyO1xuICAgIHRoaXMudHJhbnNpdGlvbmluZ1RvUm91bmQyID0gZmFsc2U7XG4gICAgdGhpcy5yZXNldE1hdGNoU3RhdGUoJ21pdHRlbnMnLCBlbWVyZ2UpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuaHVkLmhpZGVUaXRsZSgpO1xuICAgIHRoaXMuaHVkLmhpZGVHYW1lT3ZlcigpO1xuICAgIHRoaXMuaHVkLnNob3dXaWNrZWRSdWxlKFxuICAgICAgJ1JPVU5EIFRXTyBcdTIwMTQgTUlUVEVOUycsXG4gICAgICAnTWF4ZWQtb3V0IFN0b2NrZmlzaCBhd2FrZW5zIGZyb20gdGhlIGFzaC4nLFxuICAgICAgNS4yXG4gICAgKTtcbiAgICB0aGlzLmh1ZC5wdXNoQ2hhdCgnTEVWWSBTSEFUVEVSUyBJTlRPIERSSUZUSU5HIEFTSC4uLicsICdwYW5pYycpO1xuICAgIHRoaXMuaHVkLnB1c2hDaGF0KCdST1VORCBUV08gXHUyMDE0IE1JVFRFTlMgU0lUUyBBQ1JPU1MgVEhFIFRBQkxFJywgJ3BhbmljJyk7XG4gICAgdGhpcy5zb3VuZC5wbGF5KCd3aGlzcGVyX2NoaW1lJywgMC44NSk7XG4gICAgdGhpcy5zcGVha0FjdGl2ZUhvc3QoTUlUVEVOU19MSU5FUy5pbnRybywgNS40LCB0cnVlKTtcbiAgICB0aGlzLnN5bmNTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNldE1hdGNoU3RhdGUoaG9zdDogSG9zdElkLCBlbWVyZ2U6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmVuZ2luZS5yZXNldCgpO1xuICAgIHRoaXMuc2NlbmUucmVzZXRWaXN1YWxzKGhvc3QsIGVtZXJnZSk7XG4gICAgdGhpcy5zY2VuZS5zeW5jQm9hcmQodGhpcy5lbmdpbmUuYm9hcmQpO1xuICAgIHRoaXMuc2NlbmUuc2V0UG9zaXRpb25UZW5zaW9uKDAsIGZhbHNlLCBmYWxzZSk7XG4gICAgdGhpcy5vdXRjb21lID0gJ25vbmUnO1xuICAgIHRoaXMuc2VsZWN0ZWRTcXVhcmUgPSBudWxsO1xuICAgIHRoaXMubGVnYWxNb3Zlc0ZvclNlbGVjdGVkID0gW107XG4gICAgdGhpcy5hbmltYXRpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmFpUGVuZGluZyA9IGZhbHNlO1xuICAgIHRoaXMuYWlUaGlua1RpbWVyID0gMDtcbiAgICB0aGlzLnBsYXllclRpbWUgPSBJTklUSUFMX0NMT0NLX1NFQztcbiAgICB0aGlzLmhvc3RUaW1lID0gSU5JVElBTF9DTE9DS19TRUM7XG4gICAgdGhpcy5jYXB0dXJlZEJ5UGxheWVyID0gW107XG4gICAgdGhpcy5jYXB0dXJlZEJ5SG9zdCA9IFtdO1xuICAgIHRoaXMuZGFya1J1bGVUdXJuc0xlZnQgPSAwO1xuICAgIHRoaXMuYW1iaWVudExpbmVUaW1lciA9IGhvc3QgPT09ICdtaXR0ZW5zJyA/IDEyIDogMTU7XG5cbiAgICB0aGlzLmh1ZC5zZXRIb3N0SWRlbnRpdHkoaG9zdCk7XG4gICAgdGhpcy5odWQuY2xlYXJDaGF0KCk7XG4gICAgdGhpcy5odWQudXBkYXRlQ2xvY2tzKHRoaXMucGxheWVyVGltZSwgdGhpcy5ob3N0VGltZSk7XG4gICAgdGhpcy5odWQudXBkYXRlQ2FwdHVyZWQodGhpcy5jYXB0dXJlZEJ5UGxheWVyLCB0aGlzLmNhcHR1cmVkQnlIb3N0KTtcbiAgICB0aGlzLmh1ZC51cGRhdGVUdXJuKCd3JywgZmFsc2UsIGZhbHNlLCBob3N0ID09PSAnbWl0dGVucycgPyAnTWl0dGVucycgOiAnTGV2eScpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhclNlbGVjdGlvbigpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkU3F1YXJlID0gbnVsbDtcbiAgICB0aGlzLmxlZ2FsTW92ZXNGb3JTZWxlY3RlZCA9IFtdO1xuICAgIHRoaXMuc2NlbmUuaGlnaGxpZ2h0U2VsZWN0aW9uKG51bGwsIFtdKTtcbiAgICB0aGlzLnN5bmNTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBoYW5kbGVTcXVhcmVDbGljayhzcTogbnVtYmVyKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgLy8gQ2hlY2sgaWYgY2xpY2tpbmcgYSBsZWdhbCBkZXN0aW5hdGlvbiBmb3IgdGhlIGN1cnJlbnRseSBzZWxlY3RlZCBwaWVjZVxuICAgIGlmICh0aGlzLnNlbGVjdGVkU3F1YXJlICE9PSBudWxsKSB7XG4gICAgICBjb25zdCBtYXRjaGluZyA9IHRoaXMubGVnYWxNb3Zlc0ZvclNlbGVjdGVkLmZpbHRlcigobSkgPT4gbS50byA9PT0gc3EpO1xuICAgICAgaWYgKG1hdGNoaW5nLmxlbmd0aCA+IDApIHtcbiAgICAgICAgbGV0IGNob3NlbiA9IG1hdGNoaW5nWzBdO1xuICAgICAgICBpZiAobWF0Y2hpbmcubGVuZ3RoID4gMSAmJiBtYXRjaGluZy5zb21lKChtKSA9PiBtLnByb21vdGlvbikpIHtcbiAgICAgICAgICBjb25zdCBwcm9tb1BpZWNlID0gYXdhaXQgdGhpcy5odWQucHJvbXB0UHJvbW90aW9uKCk7XG4gICAgICAgICAgY2hvc2VuID0gbWF0Y2hpbmcuZmluZCgobSkgPT4gbS5wcm9tb3Rpb24gPT09IHByb21vUGllY2UpID8/IG1hdGNoaW5nWzBdO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZXhlY3V0ZVBsYXllck1vdmUoY2hvc2VuKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE90aGVyd2lzZSB0cnkgc2VsZWN0aW5nIGEgd2hpdGUgcGllY2Ugb24gdGhpcyBzcXVhcmVcbiAgICBjb25zdCBwaWVjZSA9IHRoaXMuZW5naW5lLmJvYXJkW3NxXTtcbiAgICBpZiAocGllY2UgJiYgcGllY2UuY29sb3IgPT09ICd3Jykge1xuICAgICAgdGhpcy5zZWxlY3RlZFNxdWFyZSA9IHNxO1xuICAgICAgdGhpcy5sZWdhbE1vdmVzRm9yU2VsZWN0ZWQgPSB0aGlzLmVuZ2luZS5nZW5lcmF0ZUxlZ2FsTW92ZXMoJ3cnKS5maWx0ZXIoKG0pID0+IG0uZnJvbSA9PT0gc3EpO1xuICAgICAgdGhpcy5zY2VuZS5oaWdobGlnaHRTZWxlY3Rpb24oc3EsIHRoaXMubGVnYWxNb3Zlc0ZvclNlbGVjdGVkKTtcbiAgICAgIHRoaXMuc291bmQucGxheSgnc2VsZWN0JywgMC41NSk7XG4gICAgICB0aGlzLnN5bmNTbmFwc2hvdCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNsZWFyU2VsZWN0aW9uKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBleGVjdXRlUGxheWVyTW92ZShtb3ZlOiBDaGVzc01vdmUpOiB2b2lkIHtcbiAgICBjb25zdCBwcmV2RXZhbFdoaXRlID0gdGhpcy5lbmdpbmUuZXZhbHVhdGUoKTsgLy8gc2lkZSB0byBtb3ZlIGlzICd3J1xuICAgIGNvbnN0IGNvbW1pdHRlZCA9IHRoaXMuZW5naW5lLmNvbW1pdE1vdmUobW92ZSk7XG4gICAgLy8gQWZ0ZXIgY29tbWl0TW92ZSwgdHVybiBpcyAnYicsIHNvIHdoaXRlJ3MgZXZhbCBpcyAtZW5naW5lLmV2YWx1YXRlKClcbiAgICBjb25zdCBwb3N0RXZhbFdoaXRlID0gLXRoaXMuZW5naW5lLmV2YWx1YXRlKCk7XG4gICAgY29uc3QgbW92ZVF1YWxpdHkgPSB0aGlzLmVuZ2luZS5jbGFzc2lmeVBsYXllck1vdmUocHJldkV2YWxXaGl0ZSwgcG9zdEV2YWxXaGl0ZSwgY29tbWl0dGVkKTtcblxuICAgIHRoaXMuY2xlYXJTZWxlY3Rpb24oKTtcbiAgICB0aGlzLmFuaW1hdGluZyA9IHRydWU7XG4gICAgdGhpcy5zY2VuZS5oaWdobGlnaHRMYXN0TW92ZShjb21taXR0ZWQuZnJvbSwgY29tbWl0dGVkLnRvKTtcbiAgICB0aGlzLmh1ZC5wdXNoQ2hhdChgJHtNYXRoLmNlaWwodGhpcy5lbmdpbmUuaGlzdG9yeS5sZW5ndGggLyAyKX0uICR7Y29tbWl0dGVkLnNhbiA/PyAnJ31gLCAnbW92ZScpO1xuXG4gICAgaWYgKHRoaXMuZGFya1J1bGVUdXJuc0xlZnQgPiAwKSB7XG4gICAgICB0aGlzLmRhcmtSdWxlVHVybnNMZWZ0LS07XG4gICAgICBpZiAodGhpcy5kYXJrUnVsZVR1cm5zTGVmdCA9PT0gMCkgdGhpcy5zY2VuZS5zZXRTdWZmb2NhdGluZ0RhcmsoMCk7XG4gICAgfVxuXG4gICAgdGhpcy5zY2VuZS5hbmltYXRlTW92ZShcbiAgICAgIGNvbW1pdHRlZCxcbiAgICAgICgpID0+IHtcbiAgICAgICAgaWYgKGNvbW1pdHRlZC5jYXB0dXJlZCkge1xuICAgICAgICAgIHRoaXMuc291bmQucGxheUNhcHR1cmVBdHRhY2soY29tbWl0dGVkLnBpZWNlKTtcbiAgICAgICAgICB0aGlzLmNhcHR1cmVkQnlQbGF5ZXIucHVzaChjb21taXR0ZWQuY2FwdHVyZWQpO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gdGhpcy5waWVjZVNjb3JlKGNvbW1pdHRlZC5jYXB0dXJlZCk7XG4gICAgICAgICAgdGhpcy5odWQudXBkYXRlQ2FwdHVyZWQodGhpcy5jYXB0dXJlZEJ5UGxheWVyLCB0aGlzLmNhcHR1cmVkQnlIb3N0KTtcblxuICAgICAgICAgIC8vIEhvc3QgcGFuaWNrZWQgYmxvb2QtcmVkIGdsYXJlICYgcmFnZ2VkIGdhc3AhXG4gICAgICAgICAgdGhpcy5zY2VuZS50cmlnZ2VySG9zdENhcHR1cmVQYWluKCk7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdnYXNwJywgMC45MiwgMC4wNCk7XG4gICAgICAgICAgdGhpcy5zcGVha0FjdGl2ZUhvc3QocGlja1JhbmRvbSh0aGlzLmFjdGl2ZUxpbmVzLnBsYXllckNhcHR1cmUpLCA0LjApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgndGh1ZCcsIDAuODIpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAoY29tbWl0dGVkLnByb21vdGlvbikge1xuICAgICAgICAgIHRoaXMuc2NlbmUucHJvbW90ZVBpZWNlTWVzaChjb21taXR0ZWQudG8sIGNvbW1pdHRlZC5wcm9tb3Rpb24pO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuYW5pbWF0aW5nID0gZmFsc2U7XG5cbiAgICAgICAgLy8gUmVhY3RpdmUgaG9zdCBkaWFsb2d1ZSBvbiBjYXN0bGluZywgYmx1bmRlciwgb3Igc2FjcmlmaWNlXG4gICAgICAgIGlmIChjb21taXR0ZWQuaXNDYXN0bGVLaW5nIHx8IGNvbW1pdHRlZC5pc0Nhc3RsZVF1ZWVuKSB7XG4gICAgICAgICAgdGhpcy5zcGVha0FjdGl2ZUhvc3QocGlja1JhbmRvbSh0aGlzLmFjdGl2ZUxpbmVzLmNhc3RsZSksIDQuMik7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCd3aGlzcGVyX2NoaW1lJywgMC42NSk7XG4gICAgICAgIH0gZWxzZSBpZiAobW92ZVF1YWxpdHkgPT09ICdibHVuZGVyJykge1xuICAgICAgICAgIHRoaXMuc3BlYWtBY3RpdmVIb3N0KHBpY2tSYW5kb20odGhpcy5hY3RpdmVMaW5lcy5ibHVuZGVyKSwgNC40KTtcbiAgICAgICAgICB0aGlzLmh1ZC5wdXNoQ2hhdChwaWNrUmFuZG9tKHRoaXMuYWN0aXZlUGFuaWNGbG9vZHMpLCAncGFuaWMnKTtcbiAgICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3doaXNwZXJfY2hpbWUnLCAwLjcyKTtcbiAgICAgICAgfSBlbHNlIGlmIChtb3ZlUXVhbGl0eSA9PT0gJ3NhY3JpZmljZScgJiYgIWNvbW1pdHRlZC5jYXB0dXJlZCkge1xuICAgICAgICAgIHRoaXMuc3BlYWtBY3RpdmVIb3N0KHBpY2tSYW5kb20odGhpcy5hY3RpdmVMaW5lcy5zYWNyaWZpY2UpLCA0LjQpO1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgnd2hpc3Blcl9jaGltZScsIDAuNzIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCF0aGlzLmNoZWNrQW5kSGFuZGxlR2FtZU92ZXIoKSkge1xuICAgICAgICAgIHRoaXMudXBkYXRlQ2hlY2tIaWdobGlnaHQoKTtcbiAgICAgICAgICB0aGlzLnN5bmNQb3NpdGlvblRlbnNpb24oKTtcbiAgICAgICAgICB0aGlzLmh1ZC51cGRhdGVUdXJuKCdiJywgdGhpcy5lbmdpbmUuaXNJbkNoZWNrKCdiJyksIHRydWUsIHRoaXMuYWN0aXZlSG9zdE5hbWUpO1xuICAgICAgICAgIHRoaXMuYWlQZW5kaW5nID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLmFpVGhpbmtUaW1lciA9IHRoaXMucm91bmQgPT09IDIgPyAwLjM1IDogMC40NTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnN5bmNTbmFwc2hvdCgpO1xuICAgICAgfVxuICAgICk7XG4gICAgdGhpcy5zeW5jU25hcHNob3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgcnVuSG9zdFR1cm4oKTogdm9pZCB7XG4gICAgdGhpcy5haVBlbmRpbmcgPSBmYWxzZTtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnRyYW5zaXRpb25pbmdUb1JvdW5kMiB8fCB0aGlzLmVuZ2luZS50dXJuICE9PSAnYicpIHJldHVybjtcblxuICAgIGNvbnN0IGFpRGlmZmljdWx0eTogRGlmZmljdWx0eSA9IHRoaXMucm91bmQgPT09IDIgPyAnbWl0dGVucycgOiB0aGlzLmRpZmZpY3VsdHk7XG4gICAgY29uc3QgeyBtb3ZlIH0gPSB0aGlzLmVuZ2luZS5maW5kQmVzdE1vdmUoYWlEaWZmaWN1bHR5KTtcbiAgICBpZiAoIW1vdmUpIHtcbiAgICAgIHRoaXMuY2hlY2tBbmRIYW5kbGVHYW1lT3ZlcigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGNvbW1pdHRlZCA9IHRoaXMuZW5naW5lLmNvbW1pdE1vdmUobW92ZSk7XG4gICAgdGhpcy5hbmltYXRpbmcgPSB0cnVlO1xuICAgIHRoaXMuc2NlbmUuaGlnaGxpZ2h0TGFzdE1vdmUoY29tbWl0dGVkLmZyb20sIGNvbW1pdHRlZC50byk7XG4gICAgdGhpcy5odWQucHVzaENoYXQoYC4uLiAke2NvbW1pdHRlZC5zYW4gPz8gJyd9YCwgJ21vdmUnKTtcblxuICAgIC8vIEhvc3QgcGllY2Utc3BlY2lmaWMgZWVyaWUgbXV0dGVyaW5nXG4gICAgaWYgKGNvbW1pdHRlZC5waWVjZSA9PT0gJ3InICYmIE1hdGgucmFuZG9tKCkgPCAwLjc1KSB7XG4gICAgICB0aGlzLnNwZWFrQWN0aXZlSG9zdChwaWNrUmFuZG9tKHRoaXMuYWN0aXZlTGluZXMuaG9zdFJvb2spLCA0LjQpO1xuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjUpIHtcbiAgICAgICAgdGhpcy5odWQucHVzaENoYXQoXG4gICAgICAgICAgdGhpcy5yb3VuZCA9PT0gMiA/ICdNRU9XIE1FT1cgTUVPVyBNRU9XIE1FT1cnIDogJ1JPT0sgUk9PSyBST09LIFJPT0sgUk9PSyBST09LJyxcbiAgICAgICAgICAncGFuaWMnXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChjb21taXR0ZWQucGllY2UgPT09ICdwJyAmJiBNYXRoLnJhbmRvbSgpIDwgMC4zOCkge1xuICAgICAgdGhpcy5zcGVha0FjdGl2ZUhvc3QocGlja1JhbmRvbSh0aGlzLmFjdGl2ZUxpbmVzLmhvc3RQYXduKSwgNC4yKTtcbiAgICB9XG5cbiAgICB0aGlzLnNjZW5lLmFuaW1hdGVNb3ZlKFxuICAgICAgY29tbWl0dGVkLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAoY29tbWl0dGVkLmNhcHR1cmVkKSB7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5Q2FwdHVyZUF0dGFjayhjb21taXR0ZWQucGllY2UpO1xuICAgICAgICAgIHRoaXMuY2FwdHVyZWRCeUhvc3QucHVzaChjb21taXR0ZWQuY2FwdHVyZWQpO1xuICAgICAgICAgIHRoaXMuaHVkLnVwZGF0ZUNhcHR1cmVkKHRoaXMuY2FwdHVyZWRCeVBsYXllciwgdGhpcy5jYXB0dXJlZEJ5SG9zdCk7XG5cbiAgICAgICAgICAvLyBXSUNLRUQgUlVMRSAmIFRPUlRVUkUgd2hlbiBwbGF5ZXIgbG9zZXMgYSBwaWVjZSFcbiAgICAgICAgICB0aGlzLnRyaWdnZXJXaWNrZWRUb3J0dXJlKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCd0aHVkJywgMC44OCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGlmIChjb21taXR0ZWQucHJvbW90aW9uKSB7XG4gICAgICAgICAgdGhpcy5zY2VuZS5wcm9tb3RlUGllY2VNZXNoKGNvbW1pdHRlZC50bywgY29tbWl0dGVkLnByb21vdGlvbik7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5hbmltYXRpbmcgPSBmYWxzZTtcblxuICAgICAgICBpZiAoIXRoaXMuY2hlY2tBbmRIYW5kbGVHYW1lT3ZlcigpKSB7XG4gICAgICAgICAgY29uc3QgaW5DaGVjayA9IHRoaXMuZW5naW5lLmlzSW5DaGVjaygndycpO1xuICAgICAgICAgIHRoaXMudXBkYXRlQ2hlY2tIaWdobGlnaHQoKTtcbiAgICAgICAgICB0aGlzLnN5bmNQb3NpdGlvblRlbnNpb24oKTtcbiAgICAgICAgICB0aGlzLmh1ZC51cGRhdGVUdXJuKCd3JywgaW5DaGVjaywgZmFsc2UsIHRoaXMuYWN0aXZlSG9zdE5hbWUpO1xuICAgICAgICAgIGlmIChpbkNoZWNrKSB7XG4gICAgICAgICAgICB0aGlzLnNwZWFrQWN0aXZlSG9zdChwaWNrUmFuZG9tKHRoaXMuYWN0aXZlTGluZXMuY2hlY2tQbGF5ZXIpLCA0LjAsIHRoaXMucm91bmQgPT09IDIpO1xuICAgICAgICAgICAgdGhpcy5odWQudHJpZ2dlckJsb29kUHVsc2UoMC43KTtcbiAgICAgICAgICAgIHRoaXMuc291bmQucGxheSgnaGVhcnRiZWF0JywgMC44NSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3luY1NuYXBzaG90KCk7XG4gICAgICB9XG4gICAgKTtcbiAgICB0aGlzLnN5bmNTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jUG9zaXRpb25UZW5zaW9uKCk6IHZvaWQge1xuICAgIGNvbnN0IHJhd0V2YWwgPSB0aGlzLmVuZ2luZS5ldmFsdWF0ZSgpO1xuICAgIGNvbnN0IHdoaXRlRXZhbENwID0gdGhpcy5lbmdpbmUudHVybiA9PT0gJ3cnID8gcmF3RXZhbCA6IC1yYXdFdmFsO1xuICAgIHRoaXMuc2NlbmUuc2V0UG9zaXRpb25UZW5zaW9uKFxuICAgICAgd2hpdGVFdmFsQ3AsXG4gICAgICB0aGlzLmVuZ2luZS5pc0luQ2hlY2soJ3cnKSxcbiAgICAgIHRoaXMuZW5naW5lLmlzSW5DaGVjaygnYicpXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlcldpY2tlZFRvcnR1cmUoKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZS50cmlnZ2VyQ2FuZGxlQmxvb2RSb2FyKDIuOCk7XG4gICAgdGhpcy5zb3VuZC5wbGF5KCdjYW5kbGVfcm9hcicsIDAuOSk7XG4gICAgdGhpcy5zb3VuZC5wbGF5KCdoZWFydGJlYXQnLCAwLjkpO1xuICAgIHRoaXMuaHVkLnRyaWdnZXJCbG9vZFB1bHNlKDAuOTUpO1xuICAgIHRoaXMuc3BlYWtBY3RpdmVIb3N0KHBpY2tSYW5kb20odGhpcy5hY3RpdmVMaW5lcy5ob3N0Q2FwdHVyZSksIDQuMiwgdGhpcy5yb3VuZCA9PT0gMik7XG5cbiAgICBjb25zdCBydWxlID0gcGlja1JhbmRvbSh0aGlzLmFjdGl2ZVdpY2tlZFJ1bGVzKTtcbiAgICB0aGlzLmh1ZC5zaG93V2lja2VkUnVsZShydWxlLnRpdGxlLCBydWxlLmRlc2NyaXB0aW9uLCA0LjYpO1xuXG4gICAgc3dpdGNoIChydWxlLmlkKSB7XG4gICAgICBjYXNlICdibG9vZF90aXRoZSc6XG4gICAgICAgIHRoaXMucGxheWVyVGltZSA9IE1hdGgubWF4KDUsIHRoaXMucGxheWVyVGltZSAtIDE1KTtcbiAgICAgICAgdGhpcy5odWQudXBkYXRlQ2xvY2tzKHRoaXMucGxheWVyVGltZSwgdGhpcy5ob3N0VGltZSk7XG4gICAgICAgIHRoaXMuc3luY01pdHRlbnNMb3dUaW1lRGlzdG9ydGlvbigpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3N1ZmZvY2F0aW5nX2RhcmsnOlxuICAgICAgICB0aGlzLmRhcmtSdWxlVHVybnNMZWZ0ID0gMjtcbiAgICAgICAgdGhpcy5zY2VuZS5zZXRTdWZmb2NhdGluZ0RhcmsoMik7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAndHJlbWJsaW5nX2hhbmRzJzpcbiAgICAgICAgdGhpcy5zY2VuZS50cmlnZ2VyVHJlbWJsaW5nSGFuZHMoNi41KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdzaGF0dGVyZWRfbmVydmUnOlxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgICAgIHRoaXMuaHVkLnB1c2hDaGF0KHBpY2tSYW5kb20odGhpcy5hY3RpdmVQYW5pY0Zsb29kcyksICdwYW5pYycpO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY01pdHRlbnNMb3dUaW1lRGlzdG9ydGlvbigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5yb3VuZCAhPT0gMikgcmV0dXJuO1xuICAgIGNvbnN0IHNob3VsZERpc3RvcnQgPSB0aGlzLnBsYXllclRpbWUgPCA2MDtcbiAgICBpZiAoc2hvdWxkRGlzdG9ydCAhPT0gdGhpcy5zY2VuZS5pc01pdHRlbnNEaXN0b3J0ZWQoKSkge1xuICAgICAgdGhpcy5zY2VuZS5zZXRNaXR0ZW5zRGlzdG9ydGVkKHNob3VsZERpc3RvcnQpO1xuICAgICAgaWYgKHNob3VsZERpc3RvcnQpIHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCd3aGlzcGVyX2NoaW1lJywgMC44OCwgMC4wNCk7XG4gICAgICAgIHRoaXMuaHVkLnB1c2hDaGF0KCdMRVNTIFRIQU4gQSBNSU5VVEUgTEVGVC4uLiBNSVRURU5TIElTIFdBVENISU5HJywgJ3BhbmljJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDaGVja0hpZ2hsaWdodCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5lbmdpbmUuaXNJbkNoZWNrKHRoaXMuZW5naW5lLnR1cm4pKSB7XG4gICAgICBjb25zdCBrU3EgPSB0aGlzLmVuZ2luZS5maW5kS2luZyh0aGlzLmVuZ2luZS50dXJuKTtcbiAgICAgIHRoaXMuc2NlbmUuaGlnaGxpZ2h0Q2hlY2soa1NxID49IDAgPyBrU3EgOiBudWxsKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zY2VuZS5oaWdobGlnaHRDaGVjayhudWxsKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNoZWNrQW5kSGFuZGxlR2FtZU92ZXIoKTogYm9vbGVhbiB7XG4gICAgY29uc3Qgc3RhdHVzID0gdGhpcy5lbmdpbmUuZ2V0R2FtZVN0YXR1cygpO1xuICAgIGlmICghc3RhdHVzLm92ZXIpIHJldHVybiBmYWxzZTtcblxuICAgIGlmIChzdGF0dXMud2lubmVyID09PSAndycpIHtcbiAgICAgIHRoaXMudHJpZ2dlclZpY3RvcnlGaW5hbGUoc3RhdHVzLnJlYXNvbik7XG4gICAgfSBlbHNlIGlmIChzdGF0dXMud2lubmVyID09PSAnYicpIHtcbiAgICAgIHRoaXMudHJpZ2dlckNoZWNrbWF0ZUxvc3NGaW5hbGUoc3RhdHVzLnJlYXNvbik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHJpZ2dlckRyYXdGaW5hbGUoc3RhdHVzLnJlYXNvbik7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyRHJhd0ZpbmFsZShyZWFzb24gPSAnU3RhbGVtYXRlLicpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5vdXRjb21lID0gJ2RyYXcnO1xuICAgIHRoaXMuYWlQZW5kaW5nID0gZmFsc2U7XG4gICAgY29uc3QgbGluZSA9IHRoaXMuYWN0aXZlTGluZXMuZHJhd1swXTtcbiAgICB0aGlzLnNwZWFrQWN0aXZlSG9zdChsaW5lLCA1LjApO1xuICAgIGNvbnN0IGRpc3BsYXlSZWFzb24gPVxuICAgICAgdGhpcy5yb3VuZCA9PT0gMlxuICAgICAgICA/IGAke3JlYXNvbn0gXCJUaGUgcHJvcGhlY3kgbXVzdCByZW1haW4gdW5mdWxmaWxsZWQuIEZvciBub3cuIEhlaGVoZVwiYFxuICAgICAgICA6IHJlYXNvbjtcbiAgICB0aGlzLmh1ZC5zaG93R2FtZU92ZXIoXG4gICAgICAnZHJhdycsXG4gICAgICBkaXNwbGF5UmVhc29uLFxuICAgICAgdGhpcy5lbmdpbmUuaGlzdG9yeS5sZW5ndGgsXG4gICAgICB0aGlzLmNhcHR1cmVkQnlQbGF5ZXIubGVuZ3RoLFxuICAgICAgdGhpcy5yb3VuZFxuICAgICk7XG4gICAgdGhpcy5zeW5jU25hcHNob3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckNoZWNrbWF0ZUxvc3NGaW5hbGUocmVhc29uPzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMub3V0Y29tZSA9ICdob3N0X3dpbic7XG4gICAgdGhpcy5haVBlbmRpbmcgPSBmYWxzZTtcbiAgICBjb25zdCBpc01pdHRlbnMgPSB0aGlzLnJvdW5kID09PSAyO1xuICAgIGNvbnN0IGZpbmFsUmVhc29uID1cbiAgICAgIHJlYXNvbiA/P1xuICAgICAgKGlzTWl0dGVuc1xuICAgICAgICA/ICdNRU9XISBIZWhlaGVoZWhlaGVoZWhlaGVoZWhlIFx1MjAxNCBNaXR0ZW5zIGNsYWltcyBhbm90aGVyIGtpbmcgaW4gdGhlIGV0ZXJuYWwganVuZ2xlLidcbiAgICAgICAgOiAnQ2hlY2ttYXRlLiBMZXZ5IHJhaXNlcyBoaXMgcmV2b2x2ZXIuLi4nKTtcblxuICAgIHRoaXMuc3BlYWtBY3RpdmVIb3N0KHRoaXMuYWN0aXZlTGluZXMuY2hlY2ttYXRlTG9zc1swXSwgNC41LCBpc01pdHRlbnMpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICB0aGlzLmh1ZC5wdXNoQ2hhdChwaWNrUmFuZG9tKHRoaXMuYWN0aXZlUGFuaWNGbG9vZHMpLCAncGFuaWMnKTtcbiAgICB9XG4gICAgdGhpcy5zY2VuZS50cmlnZ2VyQ2FuZGxlQmxvb2RSb2FyKDQuMCk7XG4gICAgdGhpcy5zY2VuZS5wbGF5Q2hlY2ttYXRlTG9zc0ZpbmFsZShcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KGlzTWl0dGVucyA/ICdjcnVzaCcgOiAnZ3Vuc2hvdCcsIDEuMCwgMC4wMik7XG4gICAgICAgIHRoaXMuaHVkLnRyaWdnZXJNdXp6bGVGbGFzaCgpO1xuICAgICAgICB0aGlzLmh1ZC50cmlnZ2VyQmxvb2RQdWxzZSgxLjApO1xuICAgICAgfSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy5odWQuc2hvd0dhbWVPdmVyKFxuICAgICAgICAgICdob3N0X3dpbicsXG4gICAgICAgICAgZmluYWxSZWFzb24sXG4gICAgICAgICAgdGhpcy5lbmdpbmUuaGlzdG9yeS5sZW5ndGgsXG4gICAgICAgICAgdGhpcy5jYXB0dXJlZEJ5UGxheWVyLmxlbmd0aCxcbiAgICAgICAgICB0aGlzLnJvdW5kXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuc3luY1NuYXBzaG90KCk7XG4gICAgICB9XG4gICAgKTtcbiAgICB0aGlzLnN5bmNTbmFwc2hvdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyVmljdG9yeUZpbmFsZShyZWFzb24/OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmFpUGVuZGluZyA9IGZhbHNlO1xuICAgIHRoaXMuc2NvcmUgKz0gMTAwMDtcblxuICAgIC8vIFJPVU5EIE9ORSBWSUNUT1JZOiBMZXZ5IHNoYXR0ZXJzIGludG8gZHJpZnRpbmcgYXNoIC0+IGF1dG9tYXRpYyB0cmFuc2l0aW9uIGludG8gUm91bmQgVHdvIChNaXR0ZW5zKSFcbiAgICBpZiAodGhpcy5yb3VuZCA9PT0gMSkge1xuICAgICAgdGhpcy50cmFuc2l0aW9uaW5nVG9Sb3VuZDIgPSB0cnVlO1xuICAgICAgdGhpcy5hbmltYXRpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5jbGVhclNlbGVjdGlvbigpO1xuICAgICAgdGhpcy5odWQuc3BlYWtIb3N0KEhPU1RfTElORVMuY2hlY2ttYXRlV2luWzBdLCAyLjYpO1xuICAgICAgdGhpcy5odWQuc2hvd1dpY2tlZFJ1bGUoJ0xFVlkgREVGRUFURUQnLCAnSGlzIGZvcm0gZnJhY3R1cmVzIGludG8gZHJpZnRpbmcgYXNoLi4uJywgMi42KTtcbiAgICAgIHRoaXMuc2NlbmUucGxheVZpY3RvcnlGaW5hbGUoXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3NoYXR0ZXInLCAwLjk4KTtcbiAgICAgICAgfSxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuZW50ZXJSb3VuZFR3byh0cnVlKTtcbiAgICAgICAgfVxuICAgICAgKTtcbiAgICAgIHRoaXMuc3luY1NuYXBzaG90KCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gUk9VTkQgVFdPIFZJQ1RPUlkgKHJhcmUhKTogTWl0dGVucyBhY2N1c2VzIHlvdSBvZiBjaGVhdGluZyBiZWZvcmUgY2F0Y2hpbmcgaXRzZWxmICYgbGF1Z2hpbmchXG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMub3V0Y29tZSA9ICdwbGF5ZXJfd2luJztcbiAgICBjb25zdCBmaW5hbFJlYXNvbiA9XG4gICAgICByZWFzb24gPz9cbiAgICAgICdJbXBvc3NpYmxlISBZb3UgY2hlY2ttYXRlZCBNaXR0ZW5zLiBcIllvdVxcJ3JlIGNoZWF0aW5nISAuLi5IYWhhLCBoZWhlaGUuLi4gaG93IGRlbGlnaHRmdWwhXCInO1xuICAgIHRoaXMuc3BlYWtBY3RpdmVIb3N0KE1JVFRFTlNfTElORVMuY2hlY2ttYXRlV2luWzBdLCA2LjAsIHRydWUpO1xuICAgIHRoaXMuc2NlbmUucGxheVZpY3RvcnlGaW5hbGUoXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnc2hhdHRlcicsIDAuOTgpO1xuICAgICAgfSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy5odWQuc2hvd0dhbWVPdmVyKFxuICAgICAgICAgICdwbGF5ZXJfd2luJyxcbiAgICAgICAgICBmaW5hbFJlYXNvbixcbiAgICAgICAgICB0aGlzLmVuZ2luZS5oaXN0b3J5Lmxlbmd0aCxcbiAgICAgICAgICB0aGlzLmNhcHR1cmVkQnlQbGF5ZXIubGVuZ3RoLFxuICAgICAgICAgIDJcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5zeW5jU25hcHNob3QoKTtcbiAgICAgIH1cbiAgICApO1xuICAgIHRoaXMuc3luY1NuYXBzaG90KCk7XG4gIH1cblxuICBwcml2YXRlIHBpZWNlU2NvcmUocDogUGllY2VUeXBlKTogbnVtYmVyIHtcbiAgICBzd2l0Y2ggKHApIHtcbiAgICAgIGNhc2UgJ3AnOiByZXR1cm4gMTAwO1xuICAgICAgY2FzZSAnbic6IHJldHVybiAzMDA7XG4gICAgICBjYXNlICdiJzogcmV0dXJuIDMyMDtcbiAgICAgIGNhc2UgJ3InOiByZXR1cm4gNTAwO1xuICAgICAgY2FzZSAncSc6IHJldHVybiA5MDA7XG4gICAgICBjYXNlICdrJzogcmV0dXJuIDEwMDA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGF1c2VkKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy50cmFuc2l0aW9uaW5nVG9Sb3VuZDIpIHtcbiAgICAgIC8vIFRpY2sgY2hlc3MgY2xvY2tzIHdoZW4gbm90IG1pZC1hbmltYXRpb25cbiAgICAgIGlmICghdGhpcy5hbmltYXRpbmcpIHtcbiAgICAgICAgaWYgKHRoaXMuZW5naW5lLnR1cm4gPT09ICd3Jykge1xuICAgICAgICAgIHRoaXMucGxheWVyVGltZSA9IE1hdGgubWF4KDAsIHRoaXMucGxheWVyVGltZSAtIGR0KTtcbiAgICAgICAgICB0aGlzLnN5bmNNaXR0ZW5zTG93VGltZURpc3RvcnRpb24oKTtcbiAgICAgICAgICBpZiAodGhpcy5wbGF5ZXJUaW1lIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMudHJpZ2dlckNoZWNrbWF0ZUxvc3NGaW5hbGUoXG4gICAgICAgICAgICAgIHRoaXMucm91bmQgPT09IDJcbiAgICAgICAgICAgICAgICA/ICdZb3VyIGNsb2NrIGJsZWQgZHJ5LiBNaXR0ZW5zIHBvdW5jZXMgZnJvbSB0aGUgZGFyay4nXG4gICAgICAgICAgICAgICAgOiAnWW91ciBjbG9jayBibGVkIGRyeS4gVGhlIHBoYW50b20gcHVsbHMgdGhlIHRyaWdnZXIuJ1xuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5ob3N0VGltZSA9IE1hdGgubWF4KDAsIHRoaXMuaG9zdFRpbWUgLSBkdCk7XG4gICAgICAgICAgaWYgKHRoaXMuaG9zdFRpbWUgPD0gMCkge1xuICAgICAgICAgICAgdGhpcy50cmlnZ2VyVmljdG9yeUZpbmFsZShcbiAgICAgICAgICAgICAgdGhpcy5yb3VuZCA9PT0gMlxuICAgICAgICAgICAgICAgID8gJ01pdHRlbnMgcmFuIG91dCBvZiB0aW1lXHUyMDE0YW5kIHN0aWxsIGxhdWdocyBhcyBpdCBkaXNzb2x2ZXMgaW50byBhc2ghJ1xuICAgICAgICAgICAgICAgIDogJ0xldnkgcmFuIG91dCBvZiB0aW1lIGFuZCBzaGF0dGVycyBpbnRvIGFzaCEnXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLmh1ZC51cGRhdGVDbG9ja3ModGhpcy5wbGF5ZXJUaW1lLCB0aGlzLmhvc3RUaW1lKTtcbiAgICAgIH1cblxuICAgICAgLy8gVHJpZ2dlciBBSSBtb3ZlIGFmdGVyIHNob3J0IGF0bW9zcGhlcmljIHBhdXNlXG4gICAgICBpZiAodGhpcy5haVBlbmRpbmcgJiYgIXRoaXMuYW5pbWF0aW5nKSB7XG4gICAgICAgIHRoaXMuYWlUaGlua1RpbWVyIC09IGR0O1xuICAgICAgICBpZiAodGhpcy5haVRoaW5rVGltZXIgPD0gMCkge1xuICAgICAgICAgIHRoaXMucnVuSG9zdFR1cm4oKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBQZXJpb2RpYyBlZXJpZSBob3N0IG11dHRlcmluZyAoTGV2eSB3aGlzcGVycyBvciBNaXR0ZW5zIGV4aXN0ZW50aWFsIG1vbm9sb2d1ZXMpXG4gICAgICB0aGlzLmFtYmllbnRMaW5lVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5hbWJpZW50TGluZVRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5hbWJpZW50TGluZVRpbWVyID0gdGhpcy5yb3VuZCA9PT0gMiA/IDE0ICsgTWF0aC5yYW5kb20oKSAqIDkgOiAxNyArIE1hdGgucmFuZG9tKCkgKiAxMTtcbiAgICAgICAgdGhpcy5zcGVha0FjdGl2ZUhvc3QocGlja1JhbmRvbSh0aGlzLmFjdGl2ZUxpbmVzLmFtYmllbnRFZXJpZSksIDQuOCk7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnd2hpc3Blcl9jaGltZScsIDAuNDUpO1xuICAgICAgfVxuXG4gICAgICAvLyBIZWFydGJlYXQgcHVsc2Ugd2hlbiBsb3cgb24gdGltZVxuICAgICAgaWYgKHRoaXMucGxheWVyVGltZSA8PSAzMCkge1xuICAgICAgICB0aGlzLmhlYXJ0YmVhdFRpbWVyIC09IGR0O1xuICAgICAgICBpZiAodGhpcy5oZWFydGJlYXRUaW1lciA8PSAwKSB7XG4gICAgICAgICAgdGhpcy5oZWFydGJlYXRUaW1lciA9IHRoaXMucGxheWVyVGltZSA8PSAxMiA/IDAuODUgOiAxLjM1O1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgnaGVhcnRiZWF0JywgMC41NSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnNjZW5lLnVwZGF0ZShkdCk7XG4gICAgdGhpcy5odWQudGljayhcbiAgICAgIGR0LFxuICAgICAgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy50cmFuc2l0aW9uaW5nVG9Sb3VuZDIgJiYgdGhpcy5lbmdpbmUuaXNJbkNoZWNrKCd3JyksXG4gICAgICB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLnRyYW5zaXRpb25pbmdUb1JvdW5kMiAmJiB0aGlzLnBsYXllclRpbWUgPD0gMzBcbiAgICApO1xuICAgIHRoaXMuc3luY1NuYXBzaG90KCk7XG4gIH1cblxuICBwcml2YXRlIGxvb3AodGltZU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKHQpID0+IHRoaXMubG9vcCh0KSk7XG4gICAgdGhpcy50aW1lci51cGRhdGUodGltZU1zKTtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKHRoaXMudGltZXIuZ2V0RGVsdGEoKSwgMC4wNSk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgdGhpcy5zY2VuZS5yZW5kZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBvdXRjb21lOiB0aGlzLm91dGNvbWUsXG4gICAgICByb3VuZDogdGhpcy5yb3VuZCxcbiAgICAgIGhvc3ROYW1lOiB0aGlzLmFjdGl2ZUhvc3ROYW1lLFxuICAgICAgdHJhbnNpdGlvbmluZ1RvUm91bmQyOiB0aGlzLnRyYW5zaXRpb25pbmdUb1JvdW5kMixcbiAgICAgIHR1cm46IHRoaXMuZW5naW5lLnR1cm4sXG4gICAgICBpbkNoZWNrOiB0aGlzLmVuZ2luZS5pc0luQ2hlY2sodGhpcy5lbmdpbmUudHVybiksXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCAxNiAtIHRoaXMuY2FwdHVyZWRCeUhvc3QubGVuZ3RoKSxcbiAgICAgIG1vdmVzUGxheWVkOiB0aGlzLmVuZ2luZS5oaXN0b3J5Lmxlbmd0aCxcbiAgICAgIHBsYXllclRpbWU6IE1hdGgucm91bmQodGhpcy5wbGF5ZXJUaW1lICogMTApIC8gMTAsXG4gICAgICBob3N0VGltZTogTWF0aC5yb3VuZCh0aGlzLmhvc3RUaW1lICogMTApIC8gMTAsXG4gICAgICBjYXB0dXJlZEJ5UGxheWVyOiBbLi4udGhpcy5jYXB0dXJlZEJ5UGxheWVyXSxcbiAgICAgIGNhcHR1cmVkQnlIb3N0OiBbLi4udGhpcy5jYXB0dXJlZEJ5SG9zdF0sXG4gICAgICBkaWZmaWN1bHR5OiB0aGlzLnJvdW5kID09PSAyID8gJ21pdHRlbnMnIDogdGhpcy5kaWZmaWN1bHR5LFxuICAgICAgYW5pbWF0aW5nOiB0aGlzLmFuaW1hdGluZyxcbiAgICAgIGJ1bGJzSW50YWN0OiB0aGlzLnNjZW5lLmdldEludGFjdEJ1bGJDb3VudCgpLFxuICAgICAgaG9zdERpc3RvcnRlZDogdGhpcy5zY2VuZS5pc0hvc3REaXN0b3J0ZWQoKSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBzZWxlY3RlZFNxdWFyZTogdGhpcy5zZWxlY3RlZFNxdWFyZSxcbiAgICAgICAgbGVnYWxUYXJnZXRzOiB0aGlzLmxlZ2FsTW92ZXNGb3JTZWxlY3RlZC5tYXAoKG0pID0+IG0udG8pLFxuICAgICAgICBjYW1lcmFNb2RlOiB0aGlzLnNjZW5lLmNhbWVyYU1vZGUsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHN5bmNTbmFwc2hvdCgpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5idWlsZFNuYXBzaG90KCk7XG4gICAgaWYgKHdpbmRvdy5nYW1lKSB7XG4gICAgICB3aW5kb3cuZ2FtZS5zdGF0ZSA9IHRoaXMuc3RhdGU7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWdpc3RlcldpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB0aGlzLnN0YXRlLFxuICAgICAgc2ltOiAoc2Vjb25kczogbnVtYmVyKSA9PiB7XG4gICAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgdGhpcy5zdGVwU2ltdWxhdGlvbigxIC8gNjApO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgcGF1c2U6ICgpID0+IHtcbiAgICAgICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgfSxcbiAgICAgIHN0YXJ0R2FtZTogKCkgPT4gdGhpcy5zdGFydEdhbWUodGhpcy5kaWZmaWN1bHR5KSxcbiAgICAgIHJlc3RhcnRHYW1lOiAoKSA9PiB0aGlzLnJlc3RhcnRHYW1lKCksXG4gICAgICBzdGFydFJvdW5kVHdvOiAoKSA9PiB0aGlzLmVudGVyUm91bmRUd28oZmFsc2UpLFxuICAgICAgbWFrZU1vdmU6IChmcm9tQWxnOiBzdHJpbmcsIHRvQWxnOiBzdHJpbmcpID0+IHtcbiAgICAgICAgaWYgKFxuICAgICAgICAgIHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHxcbiAgICAgICAgICB0aGlzLnRyYW5zaXRpb25pbmdUb1JvdW5kMiB8fFxuICAgICAgICAgIHRoaXMuZW5naW5lLnR1cm4gIT09ICd3JyB8fFxuICAgICAgICAgIHRoaXMuYW5pbWF0aW5nXG4gICAgICAgICkge1xuICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBmcm9tID0gYWxnZWJyYWljVG9TcShmcm9tQWxnKTtcbiAgICAgICAgY29uc3QgdG8gPSBhbGdlYnJhaWNUb1NxKHRvQWxnKTtcbiAgICAgICAgaWYgKGZyb20gPCAwIHx8IHRvIDwgMCkgcmV0dXJuIGZhbHNlO1xuICAgICAgICBjb25zdCBtb3ZlcyA9IHRoaXMuZW5naW5lLmdlbmVyYXRlTGVnYWxNb3ZlcygndycpO1xuICAgICAgICBjb25zdCBmb3VuZCA9IG1vdmVzLmZpbmQoKG0pID0+IG0uZnJvbSA9PT0gZnJvbSAmJiBtLnRvID09PSB0byAmJiAoIW0ucHJvbW90aW9uIHx8IG0ucHJvbW90aW9uID09PSAncScpKTtcbiAgICAgICAgaWYgKCFmb3VuZCkgcmV0dXJuIGZhbHNlO1xuICAgICAgICB0aGlzLmV4ZWN1dGVQbGF5ZXJNb3ZlKGZvdW5kKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9LFxuICAgICAgdHJpZ2dlckNoZWNrbWF0ZUxvc3M6ICgpID0+IHRoaXMudHJpZ2dlckNoZWNrbWF0ZUxvc3NGaW5hbGUoKSxcbiAgICAgIHRyaWdnZXJWaWN0b3J5OiAoKSA9PiB0aGlzLnRyaWdnZXJWaWN0b3J5RmluYWxlKCksXG4gICAgICB0cmlnZ2VyRHJhdzogKCkgPT4gdGhpcy50cmlnZ2VyRHJhd0ZpbmFsZSgnU3RhbGVtYXRlLicpLFxuICAgICAgc2hhdHRlck5leHRCdWxiOiAoKSA9PiB0aGlzLnNjZW5lLnNoYXR0ZXJOZXh0QnVsYigpLFxuICAgICAgdHJpZ2dlck1pY3JvVHdpdGNoOiAoa2luZCkgPT4gdGhpcy5zY2VuZS50cmlnZ2VyTWljcm9Ud2l0Y2goa2luZCksXG4gICAgICBzZXRMb29rT2Zmc2V0OiAoeWF3LCBwaXRjaCkgPT4gdGhpcy5zY2VuZS5zZXRMb29rT2Zmc2V0KHlhdywgcGl0Y2gpLFxuICAgIH07XG4gICAgdm9pZCBzcVRvQWxnZWJyYWljO1xuICAgIHZvaWQgdGhpcy5hY3RpdmVIb3N0SWQ7XG4gIH1cbn1cblxubmV3IFBoYW50b21zR2FtYml0R2FtZSgpO1xuIiwgImltcG9ydCB0eXBlIHsgQ2hlc3NNb3ZlLCBDb2xvciwgRGlmZmljdWx0eSwgUGllY2UsIFBpZWNlVHlwZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBDYXN0bGluZ1JpZ2h0cyB7XG4gIHdLOiBib29sZWFuO1xuICB3UTogYm9vbGVhbjtcbiAgYks6IGJvb2xlYW47XG4gIGJROiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgVW5kb1N0YXRlIHtcbiAgbW92ZTogQ2hlc3NNb3ZlO1xuICBtb3ZlZFBpZWNlOiBQaWVjZTtcbiAgY2FwdHVyZWRQaWVjZTogUGllY2UgfCBudWxsO1xuICBjYXB0dXJlZFNxOiBudW1iZXI7XG4gIGNhc3RsaW5nOiBDYXN0bGluZ1JpZ2h0cztcbiAgZW5QYXNzYW50OiBudW1iZXIgfCBudWxsO1xuICBoYWxmTW92ZUNsb2NrOiBudW1iZXI7XG4gIGZ1bGxNb3ZlTnVtYmVyOiBudW1iZXI7XG4gIHByZXZUeXBlOiBQaWVjZVR5cGU7XG59XG5cbmNvbnN0IFBJRUNFX1ZBTFVFUzogUmVjb3JkPFBpZWNlVHlwZSwgbnVtYmVyPiA9IHtcbiAgcDogMTAwLFxuICBuOiAzMjAsXG4gIGI6IDMzMCxcbiAgcjogNTAwLFxuICBxOiA5MDAsXG4gIGs6IDIwMDAwLFxufTtcblxuLy8gUGllY2UtU3F1YXJlIFRhYmxlcyAocmFuayAwID0gd2hpdGUncyAxc3QgcmFuaywgcmFuayA3ID0gd2hpdGUncyA4dGggcmFuaylcbi8vIERlZmluZWQgZnJvbSByYW5rIDcgZG93biB0byByYW5rIDAgZm9yIHJlYWRhYmlsaXR5LCBpbmRleGVkIGJ5ICg3IC0gcmFuaykgKiA4ICsgZmlsZSBmb3IgV2hpdGVcbmNvbnN0IFBTVF9QQVdOID0gW1xuICAwLCAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCxcbiAgNTAsIDUwLCA1MCwgNTAsIDUwLCA1MCwgNTAsIDUwLFxuICAxMCwgMTAsIDIwLCAzMCwgMzAsIDIwLCAxMCwgMTAsXG4gIDUsICA1LCAxMCwgMjcsIDI3LCAxMCwgIDUsICA1LFxuICAwLCAgMCwgIDAsIDI0LCAyNCwgIDAsICAwLCAgMCxcbiAgNSwgLTUsLTEwLCAgMCwgIDAsLTEwLCAtNSwgIDUsXG4gIDUsIDEwLCAxMCwtMjIsLTIyLCAxMCwgMTAsICA1LFxuICAwLCAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCxcbl07XG5cbmNvbnN0IFBTVF9LTklHSFQgPSBbXG4gLTUwLC00MCwtMzAsLTMwLC0zMCwtMzAsLTQwLC01MCxcbiAtNDAsLTIwLCAgMCwgIDAsICAwLCAgMCwtMjAsLTQwLFxuIC0zMCwgIDAsIDEwLCAxNSwgMTUsIDEwLCAgMCwtMzAsXG4gLTMwLCAgNSwgMTUsIDIwLCAyMCwgMTUsICA1LC0zMCxcbiAtMzAsICAwLCAxNSwgMjAsIDIwLCAxNSwgIDAsLTMwLFxuIC0zMCwgIDUsIDEwLCAxNSwgMTUsIDEwLCAgNSwtMzAsXG4gLTQwLC0yMCwgIDAsICA1LCAgNSwgIDAsLTIwLC00MCxcbiAtNTAsLTQwLC0zMCwtMzAsLTMwLC0zMCwtNDAsLTUwLFxuXTtcblxuY29uc3QgUFNUX0JJU0hPUCA9IFtcbiAtMjAsLTEwLC0xMCwtMTAsLTEwLC0xMCwtMTAsLTIwLFxuIC0xMCwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCwtMTAsXG4gLTEwLCAgMCwgIDUsIDEwLCAxMCwgIDUsICAwLC0xMCxcbiAtMTAsICA1LCAgNSwgMTAsIDEwLCAgNSwgIDUsLTEwLFxuIC0xMCwgIDAsIDEwLCAxMCwgMTAsIDEwLCAgMCwtMTAsXG4gLTEwLCAxMCwgMTAsIDEwLCAxMCwgMTAsIDEwLC0xMCxcbiAtMTAsICA1LCAgMCwgIDAsICAwLCAgMCwgIDUsLTEwLFxuIC0yMCwtMTAsLTEwLC0xMCwtMTAsLTEwLC0xMCwtMjAsXG5dO1xuXG5jb25zdCBQU1RfUk9PSyA9IFtcbiAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCwgIDAsXG4gIDUsIDEwLCAxMCwgMTAsIDEwLCAxMCwgMTAsICA1LFxuIC01LCAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAtNSxcbiAtNSwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCwgLTUsXG4gLTUsICAwLCAgMCwgIDAsICAwLCAgMCwgIDAsIC01LFxuIC01LCAgMCwgIDAsICAwLCAgMCwgIDAsICAwLCAtNSxcbiAtNSwgIDAsICAwLCAgMCwgIDAsICAwLCAgMCwgLTUsXG4gIDAsICAwLCAgMCwgIDUsICA1LCAgMCwgIDAsICAwLFxuXTtcblxuY29uc3QgUFNUX1FVRUVOID0gW1xuIC0yMCwtMTAsLTEwLCAtNSwgLTUsLTEwLC0xMCwtMjAsXG4gLTEwLCAgMCwgIDAsICAwLCAgMCwgIDAsICAwLC0xMCxcbiAtMTAsICAwLCAgNSwgIDUsICA1LCAgNSwgIDAsLTEwLFxuICAtNSwgIDAsICA1LCAgNSwgIDUsICA1LCAgMCwgLTUsXG4gICAwLCAgMCwgIDUsICA1LCAgNSwgIDUsICAwLCAtNSxcbiAtMTAsICA1LCAgNSwgIDUsICA1LCAgNSwgIDAsLTEwLFxuIC0xMCwgIDAsICA1LCAgMCwgIDAsICAwLCAgMCwtMTAsXG4gLTIwLC0xMCwtMTAsIC01LCAtNSwtMTAsLTEwLC0yMCxcbl07XG5cbmNvbnN0IFBTVF9LSU5HID0gW1xuIC0zMCwtNDAsLTQwLC01MCwtNTAsLTQwLC00MCwtMzAsXG4gLTMwLC00MCwtNDAsLTUwLC01MCwtNDAsLTQwLC0zMCxcbiAtMzAsLTQwLC00MCwtNTAsLTUwLC00MCwtNDAsLTMwLFxuIC0zMCwtNDAsLTQwLC01MCwtNTAsLTQwLC00MCwtMzAsXG4gLTIwLC0zMCwtMzAsLTQwLC00MCwtMzAsLTMwLC0yMCxcbiAtMTAsLTIwLC0yMCwtMjAsLTIwLC0yMCwtMjAsLTEwLFxuICAyMCwgMjAsICAwLCAgMCwgIDAsICAwLCAyMCwgMjAsXG4gIDIwLCAzMCwgMTAsICAwLCAgMCwgMTAsIDMwLCAyMCxcbl07XG5cbmNvbnN0IFBTVF9LSU5HX0VOREdBTUUgPSBbXG4gLTUwLC00MCwtMzAsLTIwLC0yMCwtMzAsLTQwLC01MCxcbiAtMzAsLTIwLC0xMCwgIDAsICAwLC0xMCwtMjAsLTMwLFxuIC0zMCwtMTAsIDIwLCAzMCwgMzAsIDIwLC0xMCwtMzAsXG4gLTMwLC0xMCwgMzAsIDQwLCA0MCwgMzAsLTEwLC0zMCxcbiAtMzAsLTEwLCAzMCwgNDAsIDQwLCAzMCwtMTAsLTMwLFxuIC0zMCwtMTAsIDIwLCAzMCwgMzAsIDIwLC0xMCwtMzAsXG4gLTMwLC0zMCwgIDAsICAwLCAgMCwgIDAsLTMwLC0zMCxcbiAtNTAsLTMwLC0zMCwtMzAsLTMwLC0zMCwtMzAsLTUwLFxuXTtcblxuY29uc3QgUFNUX01BUDogUmVjb3JkPFBpZWNlVHlwZSwgbnVtYmVyW10+ID0ge1xuICBwOiBQU1RfUEFXTixcbiAgbjogUFNUX0tOSUdIVCxcbiAgYjogUFNUX0JJU0hPUCxcbiAgcjogUFNUX1JPT0ssXG4gIHE6IFBTVF9RVUVFTixcbiAgazogUFNUX0tJTkcsXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gc3FUb0FsZ2VicmFpYyhzcTogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgZmlsZSA9IHNxICYgNztcbiAgY29uc3QgcmFuayA9IHNxID4+IDM7XG4gIHJldHVybiBTdHJpbmcuZnJvbUNoYXJDb2RlKDk3ICsgZmlsZSkgKyBTdHJpbmcocmFuayArIDEpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWxnZWJyYWljVG9TcShzdHI6IHN0cmluZyk6IG51bWJlciB7XG4gIGlmIChzdHIubGVuZ3RoIDwgMikgcmV0dXJuIC0xO1xuICBjb25zdCBmaWxlID0gc3RyLmNoYXJDb2RlQXQoMCkgLSA5NztcbiAgY29uc3QgcmFuayA9IHBhcnNlSW50KHN0clsxXSwgMTApIC0gMTtcbiAgaWYgKGZpbGUgPCAwIHx8IGZpbGUgPiA3IHx8IHJhbmsgPCAwIHx8IHJhbmsgPiA3KSByZXR1cm4gLTE7XG4gIHJldHVybiByYW5rICogOCArIGZpbGU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvcHBvc2l0ZUNvbG9yKGM6IENvbG9yKTogQ29sb3Ige1xuICByZXR1cm4gYyA9PT0gJ3cnID8gJ2InIDogJ3cnO1xufVxuXG5leHBvcnQgY2xhc3MgQ2hlc3NFbmdpbmUge1xuICBwdWJsaWMgYm9hcmQ6IChQaWVjZSB8IG51bGwpW10gPSBuZXcgQXJyYXkoNjQpLmZpbGwobnVsbCk7XG4gIHB1YmxpYyB0dXJuOiBDb2xvciA9ICd3JztcbiAgcHVibGljIGNhc3RsaW5nOiBDYXN0bGluZ1JpZ2h0cyA9IHsgd0s6IHRydWUsIHdROiB0cnVlLCBiSzogdHJ1ZSwgYlE6IHRydWUgfTtcbiAgcHVibGljIGVuUGFzc2FudDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBoYWxmTW92ZUNsb2NrID0gMDtcbiAgcHVibGljIGZ1bGxNb3ZlTnVtYmVyID0gMTtcbiAgcHVibGljIGhpc3Rvcnk6IENoZXNzTW92ZVtdID0gW107XG4gIHByaXZhdGUgdW5kb1N0YWNrOiBVbmRvU3RhdGVbXSA9IFtdO1xuICBwcml2YXRlIHBvc2l0aW9uQ291bnRzID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLnJlc2V0KCk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQoKTogdm9pZCB7XG4gICAgdGhpcy5ib2FyZCA9IG5ldyBBcnJheSg2NCkuZmlsbChudWxsKTtcbiAgICB0aGlzLnR1cm4gPSAndyc7XG4gICAgdGhpcy5jYXN0bGluZyA9IHsgd0s6IHRydWUsIHdROiB0cnVlLCBiSzogdHJ1ZSwgYlE6IHRydWUgfTtcbiAgICB0aGlzLmVuUGFzc2FudCA9IG51bGw7XG4gICAgdGhpcy5oYWxmTW92ZUNsb2NrID0gMDtcbiAgICB0aGlzLmZ1bGxNb3ZlTnVtYmVyID0gMTtcbiAgICB0aGlzLmhpc3RvcnkgPSBbXTtcbiAgICB0aGlzLnVuZG9TdGFjayA9IFtdO1xuICAgIHRoaXMucG9zaXRpb25Db3VudHMuY2xlYXIoKTtcbiAgICB0aGlzLnR0LmNsZWFyKCk7XG5cbiAgICBjb25zdCBiYWNrUmFuazogUGllY2VUeXBlW10gPSBbJ3InLCAnbicsICdiJywgJ3EnLCAnaycsICdiJywgJ24nLCAnciddO1xuICAgIGZvciAobGV0IGYgPSAwOyBmIDwgODsgZisrKSB7XG4gICAgICB0aGlzLmJvYXJkW2ZdID0geyBpZDogYHdfJHtiYWNrUmFua1tmXX1fJHtmfWAsIHR5cGU6IGJhY2tSYW5rW2ZdLCBjb2xvcjogJ3cnIH07XG4gICAgICB0aGlzLmJvYXJkWzggKyBmXSA9IHsgaWQ6IGB3X3BfJHtmfWAsIHR5cGU6ICdwJywgY29sb3I6ICd3JyB9O1xuICAgICAgdGhpcy5ib2FyZFs0OCArIGZdID0geyBpZDogYGJfcF8ke2Z9YCwgdHlwZTogJ3AnLCBjb2xvcjogJ2InIH07XG4gICAgICB0aGlzLmJvYXJkWzU2ICsgZl0gPSB7IGlkOiBgYl8ke2JhY2tSYW5rW2ZdfV8ke2Z9YCwgdHlwZTogYmFja1JhbmtbZl0sIGNvbG9yOiAnYicgfTtcbiAgICB9XG4gICAgdGhpcy5yZWNvcmRQb3NpdGlvbigpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRQb3NpdGlvbktleSgpOiBzdHJpbmcge1xuICAgIGxldCBzID0gJyc7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2NDsgaSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5ib2FyZFtpXTtcbiAgICAgIHMgKz0gcCA/IChwLmNvbG9yID09PSAndycgPyBwLnR5cGUudG9VcHBlckNhc2UoKSA6IHAudHlwZSkgOiAnLic7XG4gICAgfVxuICAgIHMgKz0gYHwke3RoaXMudHVybn18JHt0aGlzLmNhc3RsaW5nLndLID8gJ0snIDogJyd9JHt0aGlzLmNhc3RsaW5nLndRID8gJ1EnIDogJyd9JHt0aGlzLmNhc3RsaW5nLmJLID8gJ2snIDogJyd9JHt0aGlzLmNhc3RsaW5nLmJRID8gJ3EnIDogJyd9fCR7dGhpcy5lblBhc3NhbnQgPz8gJy0nfWA7XG4gICAgcmV0dXJuIHM7XG4gIH1cblxuICBwcml2YXRlIHJlY29yZFBvc2l0aW9uKCk6IHZvaWQge1xuICAgIGNvbnN0IGtleSA9IHRoaXMuZ2V0UG9zaXRpb25LZXkoKTtcbiAgICB0aGlzLnBvc2l0aW9uQ291bnRzLnNldChrZXksICh0aGlzLnBvc2l0aW9uQ291bnRzLmdldChrZXkpID8/IDApICsgMSk7XG4gIH1cblxuICBwdWJsaWMgZmluZEtpbmcoY29sb3I6IENvbG9yKTogbnVtYmVyIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY0OyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW2ldO1xuICAgICAgaWYgKHAgJiYgcC5jb2xvciA9PT0gY29sb3IgJiYgcC50eXBlID09PSAnaycpIHJldHVybiBpO1xuICAgIH1cbiAgICByZXR1cm4gLTE7XG4gIH1cblxuICBwdWJsaWMgaXNTcXVhcmVBdHRhY2tlZChzcTogbnVtYmVyLCBieUNvbG9yOiBDb2xvcik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHIgPSBzcSA+PiAzO1xuICAgIGNvbnN0IGYgPSBzcSAmIDc7XG5cbiAgICAvLyBQYXduIGF0dGFja3NcbiAgICBjb25zdCBwYXduUmFuayA9IGJ5Q29sb3IgPT09ICd3JyA/IHIgLSAxIDogciArIDE7XG4gICAgaWYgKHBhd25SYW5rID49IDAgJiYgcGF3blJhbmsgPCA4KSB7XG4gICAgICBpZiAoZiA+IDApIHtcbiAgICAgICAgY29uc3QgcCA9IHRoaXMuYm9hcmRbcGF3blJhbmsgKiA4ICsgKGYgLSAxKV07XG4gICAgICAgIGlmIChwICYmIHAuY29sb3IgPT09IGJ5Q29sb3IgJiYgcC50eXBlID09PSAncCcpIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKGYgPCA3KSB7XG4gICAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW3Bhd25SYW5rICogOCArIChmICsgMSldO1xuICAgICAgICBpZiAocCAmJiBwLmNvbG9yID09PSBieUNvbG9yICYmIHAudHlwZSA9PT0gJ3AnKSByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBLbmlnaHQgYXR0YWNrc1xuICAgIGNvbnN0IGtuaWdodERlbHRhcyA9IFtcbiAgICAgIFstMiwgLTFdLCBbLTIsIDFdLCBbLTEsIC0yXSwgWy0xLCAyXSxcbiAgICAgIFsxLCAtMl0sIFsxLCAyXSwgWzIsIC0xXSwgWzIsIDFdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbZHIsIGRmXSBvZiBrbmlnaHREZWx0YXMpIHtcbiAgICAgIGNvbnN0IG5yID0gciArIGRyO1xuICAgICAgY29uc3QgbmYgPSBmICsgZGY7XG4gICAgICBpZiAobnIgPj0gMCAmJiBuciA8IDggJiYgbmYgPj0gMCAmJiBuZiA8IDgpIHtcbiAgICAgICAgY29uc3QgcCA9IHRoaXMuYm9hcmRbbnIgKiA4ICsgbmZdO1xuICAgICAgICBpZiAocCAmJiBwLmNvbG9yID09PSBieUNvbG9yICYmIHAudHlwZSA9PT0gJ24nKSByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBLaW5nIGF0dGFja3NcbiAgICBmb3IgKGxldCBkciA9IC0xOyBkciA8PSAxOyBkcisrKSB7XG4gICAgICBmb3IgKGxldCBkZiA9IC0xOyBkZiA8PSAxOyBkZisrKSB7XG4gICAgICAgIGlmIChkciA9PT0gMCAmJiBkZiA9PT0gMCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IG5yID0gciArIGRyO1xuICAgICAgICBjb25zdCBuZiA9IGYgKyBkZjtcbiAgICAgICAgaWYgKG5yID49IDAgJiYgbnIgPCA4ICYmIG5mID49IDAgJiYgbmYgPCA4KSB7XG4gICAgICAgICAgY29uc3QgcCA9IHRoaXMuYm9hcmRbbnIgKiA4ICsgbmZdO1xuICAgICAgICAgIGlmIChwICYmIHAuY29sb3IgPT09IGJ5Q29sb3IgJiYgcC50eXBlID09PSAnaycpIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUm9vayAvIFF1ZWVuIG9ydGhvZ29uYWwgcmF5c1xuICAgIGNvbnN0IG9ydGhvID0gW1sxLCAwXSwgWy0xLCAwXSwgWzAsIDFdLCBbMCwgLTFdXTtcbiAgICBmb3IgKGNvbnN0IFtkciwgZGZdIG9mIG9ydGhvKSB7XG4gICAgICBsZXQgbnIgPSByICsgZHI7XG4gICAgICBsZXQgbmYgPSBmICsgZGY7XG4gICAgICB3aGlsZSAobnIgPj0gMCAmJiBuciA8IDggJiYgbmYgPj0gMCAmJiBuZiA8IDgpIHtcbiAgICAgICAgY29uc3QgcCA9IHRoaXMuYm9hcmRbbnIgKiA4ICsgbmZdO1xuICAgICAgICBpZiAocCkge1xuICAgICAgICAgIGlmIChwLmNvbG9yID09PSBieUNvbG9yICYmIChwLnR5cGUgPT09ICdyJyB8fCBwLnR5cGUgPT09ICdxJykpIHJldHVybiB0cnVlO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIG5yICs9IGRyO1xuICAgICAgICBuZiArPSBkZjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBCaXNob3AgLyBRdWVlbiBkaWFnb25hbCByYXlzXG4gICAgY29uc3QgZGlhZyA9IFtbMSwgMV0sIFsxLCAtMV0sIFstMSwgMV0sIFstMSwgLTFdXTtcbiAgICBmb3IgKGNvbnN0IFtkciwgZGZdIG9mIGRpYWcpIHtcbiAgICAgIGxldCBuciA9IHIgKyBkcjtcbiAgICAgIGxldCBuZiA9IGYgKyBkZjtcbiAgICAgIHdoaWxlIChuciA+PSAwICYmIG5yIDwgOCAmJiBuZiA+PSAwICYmIG5mIDwgOCkge1xuICAgICAgICBjb25zdCBwID0gdGhpcy5ib2FyZFtuciAqIDggKyBuZl07XG4gICAgICAgIGlmIChwKSB7XG4gICAgICAgICAgaWYgKHAuY29sb3IgPT09IGJ5Q29sb3IgJiYgKHAudHlwZSA9PT0gJ2InIHx8IHAudHlwZSA9PT0gJ3EnKSkgcmV0dXJuIHRydWU7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgbnIgKz0gZHI7XG4gICAgICAgIG5mICs9IGRmO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBpc0luQ2hlY2soY29sb3I6IENvbG9yID0gdGhpcy50dXJuKTogYm9vbGVhbiB7XG4gICAgY29uc3Qga1NxID0gdGhpcy5maW5kS2luZyhjb2xvcik7XG4gICAgaWYgKGtTcSA8IDApIHJldHVybiBmYWxzZTtcbiAgICByZXR1cm4gdGhpcy5pc1NxdWFyZUF0dGFja2VkKGtTcSwgb3Bwb3NpdGVDb2xvcihjb2xvcikpO1xuICB9XG5cbiAgcHVibGljIGdlbmVyYXRlTGVnYWxNb3Zlcyhjb2xvcjogQ29sb3IgPSB0aGlzLnR1cm4sIGNhcHR1cmVzT25seSA9IGZhbHNlKTogQ2hlc3NNb3ZlW10ge1xuICAgIGNvbnN0IHBzZXVkbzogQ2hlc3NNb3ZlW10gPSBbXTtcbiAgICBjb25zdCBlbmVteSA9IG9wcG9zaXRlQ29sb3IoY29sb3IpO1xuXG4gICAgZm9yIChsZXQgc3EgPSAwOyBzcSA8IDY0OyBzcSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5ib2FyZFtzcV07XG4gICAgICBpZiAoIXAgfHwgcC5jb2xvciAhPT0gY29sb3IpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgciA9IHNxID4+IDM7XG4gICAgICBjb25zdCBmID0gc3EgJiA3O1xuXG4gICAgICBpZiAocC50eXBlID09PSAncCcpIHtcbiAgICAgICAgY29uc3QgZGlyID0gY29sb3IgPT09ICd3JyA/IDEgOiAtMTtcbiAgICAgICAgY29uc3Qgc3RhcnRSYW5rID0gY29sb3IgPT09ICd3JyA/IDEgOiA2O1xuICAgICAgICBjb25zdCBwcm9tb1JhbmsgPSBjb2xvciA9PT0gJ3cnID8gNyA6IDA7XG4gICAgICAgIGNvbnN0IG5leHRSID0gciArIGRpcjtcblxuICAgICAgICAvLyBGb3J3YXJkIG1vdmVzXG4gICAgICAgIGlmICghY2FwdHVyZXNPbmx5ICYmIG5leHRSID49IDAgJiYgbmV4dFIgPCA4KSB7XG4gICAgICAgICAgY29uc3QgZndkID0gbmV4dFIgKiA4ICsgZjtcbiAgICAgICAgICBpZiAoIXRoaXMuYm9hcmRbZndkXSkge1xuICAgICAgICAgICAgaWYgKG5leHRSID09PSBwcm9tb1JhbmspIHtcbiAgICAgICAgICAgICAgZm9yIChjb25zdCBwciBvZiBbJ3EnLCAncicsICdiJywgJ24nXSBhcyBQaWVjZVR5cGVbXSkge1xuICAgICAgICAgICAgICAgIHBzZXVkby5wdXNoKHsgZnJvbTogc3EsIHRvOiBmd2QsIHBpZWNlOiAncCcsIGNvbG9yLCBwcm9tb3Rpb246IHByIH0pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBwc2V1ZG8ucHVzaCh7IGZyb206IHNxLCB0bzogZndkLCBwaWVjZTogJ3AnLCBjb2xvciB9KTtcbiAgICAgICAgICAgICAgaWYgKHIgPT09IHN0YXJ0UmFuaykge1xuICAgICAgICAgICAgICAgIGNvbnN0IGZ3ZDIgPSAociArIGRpciAqIDIpICogOCArIGY7XG4gICAgICAgICAgICAgICAgaWYgKCF0aGlzLmJvYXJkW2Z3ZDJdKSB7XG4gICAgICAgICAgICAgICAgICBwc2V1ZG8ucHVzaCh7IGZyb206IHNxLCB0bzogZndkMiwgcGllY2U6ICdwJywgY29sb3IgfSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gQ2FwdHVyZXMgKyBFbiBQYXNzYW50XG4gICAgICAgIGlmIChuZXh0UiA+PSAwICYmIG5leHRSIDwgOCkge1xuICAgICAgICAgIGZvciAoY29uc3QgZGYgb2YgWy0xLCAxXSkge1xuICAgICAgICAgICAgY29uc3QgbmYgPSBmICsgZGY7XG4gICAgICAgICAgICBpZiAobmYgPCAwIHx8IG5mID4gNykgY29udGludWU7XG4gICAgICAgICAgICBjb25zdCB0YXJnZXRTcSA9IG5leHRSICogOCArIG5mO1xuICAgICAgICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5ib2FyZFt0YXJnZXRTcV07XG4gICAgICAgICAgICBpZiAodGFyZ2V0ICYmIHRhcmdldC5jb2xvciA9PT0gZW5lbXkpIHtcbiAgICAgICAgICAgICAgaWYgKG5leHRSID09PSBwcm9tb1JhbmspIHtcbiAgICAgICAgICAgICAgICBmb3IgKGNvbnN0IHByIG9mIFsncScsICdyJywgJ2InLCAnbiddIGFzIFBpZWNlVHlwZVtdKSB7XG4gICAgICAgICAgICAgICAgICBwc2V1ZG8ucHVzaCh7XG4gICAgICAgICAgICAgICAgICAgIGZyb206IHNxLCB0bzogdGFyZ2V0U3EsIHBpZWNlOiAncCcsIGNvbG9yLFxuICAgICAgICAgICAgICAgICAgICBjYXB0dXJlZDogdGFyZ2V0LnR5cGUsIGNhcHR1cmVkU3F1YXJlOiB0YXJnZXRTcSwgcHJvbW90aW9uOiBwcixcbiAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBwc2V1ZG8ucHVzaCh7XG4gICAgICAgICAgICAgICAgICBmcm9tOiBzcSwgdG86IHRhcmdldFNxLCBwaWVjZTogJ3AnLCBjb2xvcixcbiAgICAgICAgICAgICAgICAgIGNhcHR1cmVkOiB0YXJnZXQudHlwZSwgY2FwdHVyZWRTcXVhcmU6IHRhcmdldFNxLFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHRoaXMuZW5QYXNzYW50ID09PSB0YXJnZXRTcSkge1xuICAgICAgICAgICAgICBjb25zdCBlcENhcFNxID0gciAqIDggKyBuZjtcbiAgICAgICAgICAgICAgY29uc3QgZXBQYXduID0gdGhpcy5ib2FyZFtlcENhcFNxXTtcbiAgICAgICAgICAgICAgaWYgKGVwUGF3biAmJiBlcFBhd24uY29sb3IgPT09IGVuZW15ICYmIGVwUGF3bi50eXBlID09PSAncCcpIHtcbiAgICAgICAgICAgICAgICBwc2V1ZG8ucHVzaCh7XG4gICAgICAgICAgICAgICAgICBmcm9tOiBzcSwgdG86IHRhcmdldFNxLCBwaWVjZTogJ3AnLCBjb2xvcixcbiAgICAgICAgICAgICAgICAgIGNhcHR1cmVkOiAncCcsIGNhcHR1cmVkU3F1YXJlOiBlcENhcFNxLCBpc0VuUGFzc2FudDogdHJ1ZSxcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChwLnR5cGUgPT09ICduJykge1xuICAgICAgICBjb25zdCBkZWx0YXMgPSBbWy0yLCAtMV0sIFstMiwgMV0sIFstMSwgLTJdLCBbLTEsIDJdLCBbMSwgLTJdLCBbMSwgMl0sIFsyLCAtMV0sIFsyLCAxXV07XG4gICAgICAgIGZvciAoY29uc3QgW2RyLCBkZl0gb2YgZGVsdGFzKSB7XG4gICAgICAgICAgY29uc3QgbnIgPSByICsgZHI7XG4gICAgICAgICAgY29uc3QgbmYgPSBmICsgZGY7XG4gICAgICAgICAgaWYgKG5yIDwgMCB8fCBuciA+IDcgfHwgbmYgPCAwIHx8IG5mID4gNykgY29udGludWU7XG4gICAgICAgICAgY29uc3QgdFNxID0gbnIgKiA4ICsgbmY7XG4gICAgICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5ib2FyZFt0U3FdO1xuICAgICAgICAgIGlmICghdGFyZ2V0KSB7XG4gICAgICAgICAgICBpZiAoIWNhcHR1cmVzT25seSkgcHNldWRvLnB1c2goeyBmcm9tOiBzcSwgdG86IHRTcSwgcGllY2U6ICduJywgY29sb3IgfSk7XG4gICAgICAgICAgfSBlbHNlIGlmICh0YXJnZXQuY29sb3IgPT09IGVuZW15KSB7XG4gICAgICAgICAgICBwc2V1ZG8ucHVzaCh7IGZyb206IHNxLCB0bzogdFNxLCBwaWVjZTogJ24nLCBjb2xvciwgY2FwdHVyZWQ6IHRhcmdldC50eXBlLCBjYXB0dXJlZFNxdWFyZTogdFNxIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChwLnR5cGUgPT09ICdiJyB8fCBwLnR5cGUgPT09ICdyJyB8fCBwLnR5cGUgPT09ICdxJykge1xuICAgICAgICBjb25zdCBkaXJzOiBudW1iZXJbXVtdID0gW107XG4gICAgICAgIGlmIChwLnR5cGUgPT09ICdiJyB8fCBwLnR5cGUgPT09ICdxJykgZGlycy5wdXNoKFsxLCAxXSwgWzEsIC0xXSwgWy0xLCAxXSwgWy0xLCAtMV0pO1xuICAgICAgICBpZiAocC50eXBlID09PSAncicgfHwgcC50eXBlID09PSAncScpIGRpcnMucHVzaChbMSwgMF0sIFstMSwgMF0sIFswLCAxXSwgWzAsIC0xXSk7XG4gICAgICAgIGZvciAoY29uc3QgW2RyLCBkZl0gb2YgZGlycykge1xuICAgICAgICAgIGxldCBuciA9IHIgKyBkcjtcbiAgICAgICAgICBsZXQgbmYgPSBmICsgZGY7XG4gICAgICAgICAgd2hpbGUgKG5yID49IDAgJiYgbnIgPCA4ICYmIG5mID49IDAgJiYgbmYgPCA4KSB7XG4gICAgICAgICAgICBjb25zdCB0U3EgPSBuciAqIDggKyBuZjtcbiAgICAgICAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuYm9hcmRbdFNxXTtcbiAgICAgICAgICAgIGlmICghdGFyZ2V0KSB7XG4gICAgICAgICAgICAgIGlmICghY2FwdHVyZXNPbmx5KSBwc2V1ZG8ucHVzaCh7IGZyb206IHNxLCB0bzogdFNxLCBwaWVjZTogcC50eXBlLCBjb2xvciB9KTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGlmICh0YXJnZXQuY29sb3IgPT09IGVuZW15KSB7XG4gICAgICAgICAgICAgICAgcHNldWRvLnB1c2goeyBmcm9tOiBzcSwgdG86IHRTcSwgcGllY2U6IHAudHlwZSwgY29sb3IsIGNhcHR1cmVkOiB0YXJnZXQudHlwZSwgY2FwdHVyZWRTcXVhcmU6IHRTcSB9KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG5yICs9IGRyO1xuICAgICAgICAgICAgbmYgKz0gZGY7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHAudHlwZSA9PT0gJ2snKSB7XG4gICAgICAgIGZvciAobGV0IGRyID0gLTE7IGRyIDw9IDE7IGRyKyspIHtcbiAgICAgICAgICBmb3IgKGxldCBkZiA9IC0xOyBkZiA8PSAxOyBkZisrKSB7XG4gICAgICAgICAgICBpZiAoZHIgPT09IDAgJiYgZGYgPT09IDApIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgbnIgPSByICsgZHI7XG4gICAgICAgICAgICBjb25zdCBuZiA9IGYgKyBkZjtcbiAgICAgICAgICAgIGlmIChuciA8IDAgfHwgbnIgPiA3IHx8IG5mIDwgMCB8fCBuZiA+IDcpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgdFNxID0gbnIgKiA4ICsgbmY7XG4gICAgICAgICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmJvYXJkW3RTcV07XG4gICAgICAgICAgICBpZiAoIXRhcmdldCkge1xuICAgICAgICAgICAgICBpZiAoIWNhcHR1cmVzT25seSkgcHNldWRvLnB1c2goeyBmcm9tOiBzcSwgdG86IHRTcSwgcGllY2U6ICdrJywgY29sb3IgfSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHRhcmdldC5jb2xvciA9PT0gZW5lbXkpIHtcbiAgICAgICAgICAgICAgcHNldWRvLnB1c2goeyBmcm9tOiBzcSwgdG86IHRTcSwgcGllY2U6ICdrJywgY29sb3IsIGNhcHR1cmVkOiB0YXJnZXQudHlwZSwgY2FwdHVyZWRTcXVhcmU6IHRTcSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBDYXN0bGluZ1xuICAgICAgICBpZiAoIWNhcHR1cmVzT25seSAmJiAhdGhpcy5pc1NxdWFyZUF0dGFja2VkKHNxLCBlbmVteSkpIHtcbiAgICAgICAgICBpZiAoY29sb3IgPT09ICd3JyAmJiBzcSA9PT0gNCkge1xuICAgICAgICAgICAgaWYgKHRoaXMuY2FzdGxpbmcud0sgJiYgIXRoaXMuYm9hcmRbNV0gJiYgIXRoaXMuYm9hcmRbNl0gJiZcbiAgICAgICAgICAgICAgICB0aGlzLmJvYXJkWzddPy50eXBlID09PSAncicgJiYgdGhpcy5ib2FyZFs3XT8uY29sb3IgPT09ICd3JyAmJlxuICAgICAgICAgICAgICAgICF0aGlzLmlzU3F1YXJlQXR0YWNrZWQoNSwgJ2InKSAmJiAhdGhpcy5pc1NxdWFyZUF0dGFja2VkKDYsICdiJykpIHtcbiAgICAgICAgICAgICAgcHNldWRvLnB1c2goeyBmcm9tOiA0LCB0bzogNiwgcGllY2U6ICdrJywgY29sb3I6ICd3JywgaXNDYXN0bGVLaW5nOiB0cnVlIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRoaXMuY2FzdGxpbmcud1EgJiYgIXRoaXMuYm9hcmRbM10gJiYgIXRoaXMuYm9hcmRbMl0gJiYgIXRoaXMuYm9hcmRbMV0gJiZcbiAgICAgICAgICAgICAgICB0aGlzLmJvYXJkWzBdPy50eXBlID09PSAncicgJiYgdGhpcy5ib2FyZFswXT8uY29sb3IgPT09ICd3JyAmJlxuICAgICAgICAgICAgICAgICF0aGlzLmlzU3F1YXJlQXR0YWNrZWQoMywgJ2InKSAmJiAhdGhpcy5pc1NxdWFyZUF0dGFja2VkKDIsICdiJykpIHtcbiAgICAgICAgICAgICAgcHNldWRvLnB1c2goeyBmcm9tOiA0LCB0bzogMiwgcGllY2U6ICdrJywgY29sb3I6ICd3JywgaXNDYXN0bGVRdWVlbjogdHJ1ZSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2UgaWYgKGNvbG9yID09PSAnYicgJiYgc3EgPT09IDYwKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5jYXN0bGluZy5iSyAmJiAhdGhpcy5ib2FyZFs2MV0gJiYgIXRoaXMuYm9hcmRbNjJdICYmXG4gICAgICAgICAgICAgICAgdGhpcy5ib2FyZFs2M10/LnR5cGUgPT09ICdyJyAmJiB0aGlzLmJvYXJkWzYzXT8uY29sb3IgPT09ICdiJyAmJlxuICAgICAgICAgICAgICAgICF0aGlzLmlzU3F1YXJlQXR0YWNrZWQoNjEsICd3JykgJiYgIXRoaXMuaXNTcXVhcmVBdHRhY2tlZCg2MiwgJ3cnKSkge1xuICAgICAgICAgICAgICBwc2V1ZG8ucHVzaCh7IGZyb206IDYwLCB0bzogNjIsIHBpZWNlOiAnaycsIGNvbG9yOiAnYicsIGlzQ2FzdGxlS2luZzogdHJ1ZSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0aGlzLmNhc3RsaW5nLmJRICYmICF0aGlzLmJvYXJkWzU5XSAmJiAhdGhpcy5ib2FyZFs1OF0gJiYgIXRoaXMuYm9hcmRbNTddICYmXG4gICAgICAgICAgICAgICAgdGhpcy5ib2FyZFs1Nl0/LnR5cGUgPT09ICdyJyAmJiB0aGlzLmJvYXJkWzU2XT8uY29sb3IgPT09ICdiJyAmJlxuICAgICAgICAgICAgICAgICF0aGlzLmlzU3F1YXJlQXR0YWNrZWQoNTksICd3JykgJiYgIXRoaXMuaXNTcXVhcmVBdHRhY2tlZCg1OCwgJ3cnKSkge1xuICAgICAgICAgICAgICBwc2V1ZG8ucHVzaCh7IGZyb206IDYwLCB0bzogNTgsIHBpZWNlOiAnaycsIGNvbG9yOiAnYicsIGlzQ2FzdGxlUXVlZW46IHRydWUgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRmlsdGVyIG1vdmVzIHRoYXQgbGVhdmUgb3duIGtpbmcgaW4gY2hlY2tcbiAgICBjb25zdCBsZWdhbDogQ2hlc3NNb3ZlW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IG0gb2YgcHNldWRvKSB7XG4gICAgICB0aGlzLm1ha2VNb3ZlSW50ZXJuYWwobSk7XG4gICAgICBpZiAoIXRoaXMuaXNJbkNoZWNrKGNvbG9yKSkge1xuICAgICAgICBsZWdhbC5wdXNoKG0pO1xuICAgICAgfVxuICAgICAgdGhpcy51bmRvTW92ZUludGVybmFsKCk7XG4gICAgfVxuICAgIHJldHVybiBsZWdhbDtcbiAgfVxuXG4gIHB1YmxpYyBtYWtlTW92ZUludGVybmFsKG1vdmU6IENoZXNzTW92ZSk6IHZvaWQge1xuICAgIGNvbnN0IG1vdmVkUGllY2UgPSB0aGlzLmJvYXJkW21vdmUuZnJvbV0hO1xuICAgIGNvbnN0IGNhcFNxID0gbW92ZS5jYXB0dXJlZFNxdWFyZSA/PyBtb3ZlLnRvO1xuICAgIGNvbnN0IGNhcHR1cmVkUGllY2UgPSBtb3ZlLmNhcHR1cmVkID8gdGhpcy5ib2FyZFtjYXBTcV0gOiBudWxsO1xuXG4gICAgdGhpcy51bmRvU3RhY2sucHVzaCh7XG4gICAgICBtb3ZlLFxuICAgICAgbW92ZWRQaWVjZSxcbiAgICAgIGNhcHR1cmVkUGllY2UsXG4gICAgICBjYXB0dXJlZFNxOiBjYXBTcSxcbiAgICAgIGNhc3RsaW5nOiB7IC4uLnRoaXMuY2FzdGxpbmcgfSxcbiAgICAgIGVuUGFzc2FudDogdGhpcy5lblBhc3NhbnQsXG4gICAgICBoYWxmTW92ZUNsb2NrOiB0aGlzLmhhbGZNb3ZlQ2xvY2ssXG4gICAgICBmdWxsTW92ZU51bWJlcjogdGhpcy5mdWxsTW92ZU51bWJlcixcbiAgICAgIHByZXZUeXBlOiBtb3ZlZFBpZWNlLnR5cGUsXG4gICAgfSk7XG5cbiAgICB0aGlzLmJvYXJkW21vdmUuZnJvbV0gPSBudWxsO1xuICAgIGlmIChtb3ZlLmlzRW5QYXNzYW50KSB7XG4gICAgICB0aGlzLmJvYXJkW2NhcFNxXSA9IG51bGw7XG4gICAgfVxuICAgIGlmIChtb3ZlLnByb21vdGlvbikge1xuICAgICAgbW92ZWRQaWVjZS50eXBlID0gbW92ZS5wcm9tb3Rpb247XG4gICAgfVxuICAgIHRoaXMuYm9hcmRbbW92ZS50b10gPSBtb3ZlZFBpZWNlO1xuXG4gICAgLy8gQ2FzdGxpbmcgcm9vayBzaGlmdFxuICAgIGlmIChtb3ZlLmlzQ2FzdGxlS2luZykge1xuICAgICAgY29uc3Qgcm9va0Zyb20gPSBtb3ZlLmNvbG9yID09PSAndycgPyA3IDogNjM7XG4gICAgICBjb25zdCByb29rVG8gPSBtb3ZlLmNvbG9yID09PSAndycgPyA1IDogNjE7XG4gICAgICB0aGlzLmJvYXJkW3Jvb2tUb10gPSB0aGlzLmJvYXJkW3Jvb2tGcm9tXTtcbiAgICAgIHRoaXMuYm9hcmRbcm9va0Zyb21dID0gbnVsbDtcbiAgICB9IGVsc2UgaWYgKG1vdmUuaXNDYXN0bGVRdWVlbikge1xuICAgICAgY29uc3Qgcm9va0Zyb20gPSBtb3ZlLmNvbG9yID09PSAndycgPyAwIDogNTY7XG4gICAgICBjb25zdCByb29rVG8gPSBtb3ZlLmNvbG9yID09PSAndycgPyAzIDogNTk7XG4gICAgICB0aGlzLmJvYXJkW3Jvb2tUb10gPSB0aGlzLmJvYXJkW3Jvb2tGcm9tXTtcbiAgICAgIHRoaXMuYm9hcmRbcm9va0Zyb21dID0gbnVsbDtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgY2FzdGxpbmcgcmlnaHRzXG4gICAgaWYgKG1vdmUuZnJvbSA9PT0gNCB8fCBtb3ZlLnRvID09PSA0KSB7IHRoaXMuY2FzdGxpbmcud0sgPSBmYWxzZTsgdGhpcy5jYXN0bGluZy53USA9IGZhbHNlOyB9XG4gICAgaWYgKG1vdmUuZnJvbSA9PT0gNjAgfHwgbW92ZS50byA9PT0gNjApIHsgdGhpcy5jYXN0bGluZy5iSyA9IGZhbHNlOyB0aGlzLmNhc3RsaW5nLmJRID0gZmFsc2U7IH1cbiAgICBpZiAobW92ZS5mcm9tID09PSAwIHx8IG1vdmUudG8gPT09IDApIHRoaXMuY2FzdGxpbmcud1EgPSBmYWxzZTtcbiAgICBpZiAobW92ZS5mcm9tID09PSA3IHx8IG1vdmUudG8gPT09IDcpIHRoaXMuY2FzdGxpbmcud0sgPSBmYWxzZTtcbiAgICBpZiAobW92ZS5mcm9tID09PSA1NiB8fCBtb3ZlLnRvID09PSA1NikgdGhpcy5jYXN0bGluZy5iUSA9IGZhbHNlO1xuICAgIGlmIChtb3ZlLmZyb20gPT09IDYzIHx8IG1vdmUudG8gPT09IDYzKSB0aGlzLmNhc3RsaW5nLmJLID0gZmFsc2U7XG5cbiAgICAvLyBFbiBwYXNzYW50IHNxdWFyZVxuICAgIGlmIChtb3ZlLnBpZWNlID09PSAncCcgJiYgTWF0aC5hYnMobW92ZS50byAtIG1vdmUuZnJvbSkgPT09IDE2KSB7XG4gICAgICB0aGlzLmVuUGFzc2FudCA9IChtb3ZlLmZyb20gKyBtb3ZlLnRvKSA+PiAxO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuUGFzc2FudCA9IG51bGw7XG4gICAgfVxuXG4gICAgdGhpcy5oYWxmTW92ZUNsb2NrID0gKG1vdmUucGllY2UgPT09ICdwJyB8fCBtb3ZlLmNhcHR1cmVkKSA/IDAgOiB0aGlzLmhhbGZNb3ZlQ2xvY2sgKyAxO1xuICAgIGlmICh0aGlzLnR1cm4gPT09ICdiJykgdGhpcy5mdWxsTW92ZU51bWJlcisrO1xuICAgIHRoaXMudHVybiA9IG9wcG9zaXRlQ29sb3IodGhpcy50dXJuKTtcbiAgfVxuXG4gIHB1YmxpYyB1bmRvTW92ZUludGVybmFsKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0ID0gdGhpcy51bmRvU3RhY2sucG9wKCk7XG4gICAgaWYgKCFzdCkgcmV0dXJuO1xuICAgIGNvbnN0IHsgbW92ZSwgbW92ZWRQaWVjZSwgY2FwdHVyZWRQaWVjZSwgY2FwdHVyZWRTcSB9ID0gc3Q7XG5cbiAgICB0aGlzLnR1cm4gPSBtb3ZlLmNvbG9yO1xuICAgIHRoaXMuY2FzdGxpbmcgPSBzdC5jYXN0bGluZztcbiAgICB0aGlzLmVuUGFzc2FudCA9IHN0LmVuUGFzc2FudDtcbiAgICB0aGlzLmhhbGZNb3ZlQ2xvY2sgPSBzdC5oYWxmTW92ZUNsb2NrO1xuICAgIHRoaXMuZnVsbE1vdmVOdW1iZXIgPSBzdC5mdWxsTW92ZU51bWJlcjtcblxuICAgIG1vdmVkUGllY2UudHlwZSA9IHN0LnByZXZUeXBlO1xuICAgIHRoaXMuYm9hcmRbbW92ZS5mcm9tXSA9IG1vdmVkUGllY2U7XG4gICAgdGhpcy5ib2FyZFttb3ZlLnRvXSA9IG51bGw7XG4gICAgaWYgKGNhcHR1cmVkUGllY2UpIHtcbiAgICAgIHRoaXMuYm9hcmRbY2FwdHVyZWRTcV0gPSBjYXB0dXJlZFBpZWNlO1xuICAgIH1cblxuICAgIGlmIChtb3ZlLmlzQ2FzdGxlS2luZykge1xuICAgICAgY29uc3Qgcm9va0Zyb20gPSBtb3ZlLmNvbG9yID09PSAndycgPyA3IDogNjM7XG4gICAgICBjb25zdCByb29rVG8gPSBtb3ZlLmNvbG9yID09PSAndycgPyA1IDogNjE7XG4gICAgICB0aGlzLmJvYXJkW3Jvb2tGcm9tXSA9IHRoaXMuYm9hcmRbcm9va1RvXTtcbiAgICAgIHRoaXMuYm9hcmRbcm9va1RvXSA9IG51bGw7XG4gICAgfSBlbHNlIGlmIChtb3ZlLmlzQ2FzdGxlUXVlZW4pIHtcbiAgICAgIGNvbnN0IHJvb2tGcm9tID0gbW92ZS5jb2xvciA9PT0gJ3cnID8gMCA6IDU2O1xuICAgICAgY29uc3Qgcm9va1RvID0gbW92ZS5jb2xvciA9PT0gJ3cnID8gMyA6IDU5O1xuICAgICAgdGhpcy5ib2FyZFtyb29rRnJvbV0gPSB0aGlzLmJvYXJkW3Jvb2tUb107XG4gICAgICB0aGlzLmJvYXJkW3Jvb2tUb10gPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjb21taXRNb3ZlKG1vdmU6IENoZXNzTW92ZSk6IENoZXNzTW92ZSB7XG4gICAgY29uc3Qgc2FuID0gdGhpcy5mb3JtYXRTQU4obW92ZSk7XG4gICAgY29uc3QgY29tbWl0dGVkOiBDaGVzc01vdmUgPSB7IC4uLm1vdmUsIHNhbiB9O1xuICAgIHRoaXMubWFrZU1vdmVJbnRlcm5hbChjb21taXR0ZWQpO1xuICAgIHRoaXMuaGlzdG9yeS5wdXNoKGNvbW1pdHRlZCk7XG4gICAgdGhpcy5yZWNvcmRQb3NpdGlvbigpO1xuICAgIHJldHVybiBjb21taXR0ZWQ7XG4gIH1cblxuICBwcml2YXRlIGZvcm1hdFNBTihtb3ZlOiBDaGVzc01vdmUpOiBzdHJpbmcge1xuICAgIGxldCBzID0gJyc7XG4gICAgaWYgKG1vdmUuaXNDYXN0bGVLaW5nKSB7XG4gICAgICBzID0gJ08tTyc7XG4gICAgfSBlbHNlIGlmIChtb3ZlLmlzQ2FzdGxlUXVlZW4pIHtcbiAgICAgIHMgPSAnTy1PLU8nO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAobW92ZS5waWVjZSAhPT0gJ3AnKSB7XG4gICAgICAgIHMgKz0gbW92ZS5waWVjZS50b1VwcGVyQ2FzZSgpO1xuICAgICAgfSBlbHNlIGlmIChtb3ZlLmNhcHR1cmVkKSB7XG4gICAgICAgIHMgKz0gU3RyaW5nLmZyb21DaGFyQ29kZSg5NyArIChtb3ZlLmZyb20gJiA3KSk7XG4gICAgICB9XG4gICAgICBpZiAobW92ZS5jYXB0dXJlZCkgcyArPSAneCc7XG4gICAgICBzICs9IHNxVG9BbGdlYnJhaWMobW92ZS50byk7XG4gICAgICBpZiAobW92ZS5wcm9tb3Rpb24pIHMgKz0gJz0nICsgbW92ZS5wcm9tb3Rpb24udG9VcHBlckNhc2UoKTtcbiAgICB9XG5cbiAgICB0aGlzLm1ha2VNb3ZlSW50ZXJuYWwobW92ZSk7XG4gICAgY29uc3QgaW5DaGVjayA9IHRoaXMuaXNJbkNoZWNrKHRoaXMudHVybik7XG4gICAgY29uc3QgcmVwbGllcyA9IHRoaXMuZ2VuZXJhdGVMZWdhbE1vdmVzKHRoaXMudHVybik7XG4gICAgdGhpcy51bmRvTW92ZUludGVybmFsKCk7XG5cbiAgICBpZiAoaW5DaGVjaykge1xuICAgICAgcyArPSByZXBsaWVzLmxlbmd0aCA9PT0gMCA/ICcjJyA6ICcrJztcbiAgICB9XG4gICAgcmV0dXJuIHM7XG4gIH1cblxuICBwdWJsaWMgZ2V0R2FtZVN0YXR1cygpOiB7IG92ZXI6IGJvb2xlYW47IHdpbm5lcjogQ29sb3IgfCAnZHJhdycgfCBudWxsOyByZWFzb246IHN0cmluZyB9IHtcbiAgICBjb25zdCBsZWdhbCA9IHRoaXMuZ2VuZXJhdGVMZWdhbE1vdmVzKHRoaXMudHVybik7XG4gICAgaWYgKGxlZ2FsLmxlbmd0aCA9PT0gMCkge1xuICAgICAgaWYgKHRoaXMuaXNJbkNoZWNrKHRoaXMudHVybikpIHtcbiAgICAgICAgY29uc3Qgd2lubmVyID0gb3Bwb3NpdGVDb2xvcih0aGlzLnR1cm4pO1xuICAgICAgICByZXR1cm4geyBvdmVyOiB0cnVlLCB3aW5uZXIsIHJlYXNvbjogd2lubmVyID09PSAndycgPyAnQ2hlY2ttYXRlISBZb3UgZGVmZWF0ZWQgdGhlIHBoYW50b20uJyA6ICdDaGVja21hdGUuJyB9O1xuICAgICAgfVxuICAgICAgcmV0dXJuIHsgb3ZlcjogdHJ1ZSwgd2lubmVyOiAnZHJhdycsIHJlYXNvbjogJ1N0YWxlbWF0ZS4nIH07XG4gICAgfVxuICAgIGlmICh0aGlzLmhhbGZNb3ZlQ2xvY2sgPj0gMTAwKSB7XG4gICAgICByZXR1cm4geyBvdmVyOiB0cnVlLCB3aW5uZXI6ICdkcmF3JywgcmVhc29uOiAnRHJhdyBieSA1MC1tb3ZlIHJ1bGUuJyB9O1xuICAgIH1cbiAgICBjb25zdCBrZXkgPSB0aGlzLmdldFBvc2l0aW9uS2V5KCk7XG4gICAgaWYgKCh0aGlzLnBvc2l0aW9uQ291bnRzLmdldChrZXkpID8/IDApID49IDMpIHtcbiAgICAgIHJldHVybiB7IG92ZXI6IHRydWUsIHdpbm5lcjogJ2RyYXcnLCByZWFzb246ICdEcmF3IGJ5IHRocmVlZm9sZCByZXBldGl0aW9uLicgfTtcbiAgICB9XG4gICAgaWYgKHRoaXMuaXNJbnN1ZmZpY2llbnRNYXRlcmlhbCgpKSB7XG4gICAgICByZXR1cm4geyBvdmVyOiB0cnVlLCB3aW5uZXI6ICdkcmF3JywgcmVhc29uOiAnRHJhdyBieSBpbnN1ZmZpY2llbnQgbWF0ZXJpYWwuJyB9O1xuICAgIH1cbiAgICByZXR1cm4geyBvdmVyOiBmYWxzZSwgd2lubmVyOiBudWxsLCByZWFzb246ICcnIH07XG4gIH1cblxuICBwcml2YXRlIGlzSW5zdWZmaWNpZW50TWF0ZXJpYWwoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcGllY2VzOiBQaWVjZVtdID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2NDsgaSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5ib2FyZFtpXTtcbiAgICAgIGlmIChwICYmIHAudHlwZSAhPT0gJ2snKSBwaWVjZXMucHVzaChwKTtcbiAgICB9XG4gICAgaWYgKHBpZWNlcy5sZW5ndGggPT09IDApIHJldHVybiB0cnVlO1xuICAgIGlmIChwaWVjZXMubGVuZ3RoID09PSAxICYmIChwaWVjZXNbMF0udHlwZSA9PT0gJ24nIHx8IHBpZWNlc1swXS50eXBlID09PSAnYicpKSByZXR1cm4gdHJ1ZTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICAvLyBFdmFsdWF0ZSBmcm9tIHBlcnNwZWN0aXZlIG9mIHNpZGUgdG8gbW92ZSAobWF0ZXJpYWwgKyBQU1QgKyBwaGFzZS1hd2FyZSBraW5nIHNhZmV0eSArIGRldmVsb3BtZW50ICsgcGF3biBzdHJ1Y3R1cmUpXG4gIHB1YmxpYyBldmFsdWF0ZSgpOiBudW1iZXIge1xuICAgIGxldCB3aGl0ZVNjb3JlID0gMDtcbiAgICBsZXQgYmxhY2tTY29yZSA9IDA7XG4gICAgbGV0IHdoaXRlTm9uUGF3bk1hdCA9IDA7XG4gICAgbGV0IGJsYWNrTm9uUGF3bk1hdCA9IDA7XG4gICAgbGV0IHdoaXRlQmlzaG9wcyA9IDA7XG4gICAgbGV0IGJsYWNrQmlzaG9wcyA9IDA7XG4gICAgbGV0IHdoaXRlS2luZ1NxID0gLTE7XG4gICAgbGV0IGJsYWNrS2luZ1NxID0gLTE7XG4gICAgbGV0IHdoaXRlVW5kZXZlbG9wZWRNaW5vcnMgPSAwO1xuICAgIGxldCBibGFja1VuZGV2ZWxvcGVkTWlub3JzID0gMDtcbiAgICBsZXQgd2hpdGVRdWVlblNxID0gLTE7XG4gICAgbGV0IGJsYWNrUXVlZW5TcSA9IC0xO1xuXG4gICAgY29uc3Qgd2hpdGVQYXduc1BlckZpbGUgPSBbMCwgMCwgMCwgMCwgMCwgMCwgMCwgMF07XG4gICAgY29uc3QgYmxhY2tQYXduc1BlckZpbGUgPSBbMCwgMCwgMCwgMCwgMCwgMCwgMCwgMF07XG4gICAgY29uc3Qgd2hpdGVQYXduTWF4UmFuayA9IFstMSwgLTEsIC0xLCAtMSwgLTEsIC0xLCAtMSwgLTFdO1xuICAgIGNvbnN0IGJsYWNrUGF3bk1pblJhbmsgPSBbOCwgOCwgOCwgOCwgOCwgOCwgOCwgOF07XG5cbiAgICBmb3IgKGxldCBzcSA9IDA7IHNxIDwgNjQ7IHNxKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW3NxXTtcbiAgICAgIGlmICghcCkgY29udGludWU7XG4gICAgICBjb25zdCByID0gc3EgPj4gMztcbiAgICAgIGNvbnN0IGYgPSBzcSAmIDc7XG4gICAgICBjb25zdCB2YWwgPSBQSUVDRV9WQUxVRVNbcC50eXBlXTtcbiAgICAgIGlmIChwLmNvbG9yID09PSAndycpIHtcbiAgICAgICAgaWYgKHAudHlwZSA9PT0gJ2snKSB7XG4gICAgICAgICAgd2hpdGVLaW5nU3EgPSBzcTtcbiAgICAgICAgICB3aGl0ZVNjb3JlICs9IHZhbDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBpZHggPSAoNyAtIHIpICogOCArIGY7XG4gICAgICAgICAgd2hpdGVTY29yZSArPSB2YWwgKyBQU1RfTUFQW3AudHlwZV1baWR4XTtcbiAgICAgICAgICBpZiAocC50eXBlICE9PSAncCcpIHdoaXRlTm9uUGF3bk1hdCArPSB2YWw7XG4gICAgICAgICAgaWYgKHAudHlwZSA9PT0gJ2InKSB3aGl0ZUJpc2hvcHMrKztcbiAgICAgICAgICBlbHNlIGlmIChwLnR5cGUgPT09ICdxJykgd2hpdGVRdWVlblNxID0gc3E7XG4gICAgICAgICAgZWxzZSBpZiAocC50eXBlID09PSAncCcpIHtcbiAgICAgICAgICAgIHdoaXRlUGF3bnNQZXJGaWxlW2ZdKys7XG4gICAgICAgICAgICBpZiAociA+IHdoaXRlUGF3bk1heFJhbmtbZl0pIHdoaXRlUGF3bk1heFJhbmtbZl0gPSByO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAociA9PT0gMCAmJiAocC50eXBlID09PSAnbicgfHwgcC50eXBlID09PSAnYicpKSB7XG4gICAgICAgICAgICB3aGl0ZVVuZGV2ZWxvcGVkTWlub3JzKys7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpZiAocC50eXBlID09PSAnaycpIHtcbiAgICAgICAgICBibGFja0tpbmdTcSA9IHNxO1xuICAgICAgICAgIGJsYWNrU2NvcmUgKz0gdmFsO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IGlkeCA9IHIgKiA4ICsgZjtcbiAgICAgICAgICBibGFja1Njb3JlICs9IHZhbCArIFBTVF9NQVBbcC50eXBlXVtpZHhdO1xuICAgICAgICAgIGlmIChwLnR5cGUgIT09ICdwJykgYmxhY2tOb25QYXduTWF0ICs9IHZhbDtcbiAgICAgICAgICBpZiAocC50eXBlID09PSAnYicpIGJsYWNrQmlzaG9wcysrO1xuICAgICAgICAgIGVsc2UgaWYgKHAudHlwZSA9PT0gJ3EnKSBibGFja1F1ZWVuU3EgPSBzcTtcbiAgICAgICAgICBlbHNlIGlmIChwLnR5cGUgPT09ICdwJykge1xuICAgICAgICAgICAgYmxhY2tQYXduc1BlckZpbGVbZl0rKztcbiAgICAgICAgICAgIGlmIChyIDwgYmxhY2tQYXduTWluUmFua1tmXSkgYmxhY2tQYXduTWluUmFua1tmXSA9IHI7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChyID09PSA3ICYmIChwLnR5cGUgPT09ICduJyB8fCBwLnR5cGUgPT09ICdiJykpIHtcbiAgICAgICAgICAgIGJsYWNrVW5kZXZlbG9wZWRNaW5vcnMrKztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBpc0VuZGdhbWUgPVxuICAgICAgKHdoaXRlUXVlZW5TcSA8IDAgJiYgYmxhY2tRdWVlblNxIDwgMCkgfHxcbiAgICAgICh3aGl0ZU5vblBhd25NYXQgPD0gMTQwMCAmJiBibGFja05vblBhd25NYXQgPD0gMTQwMCk7XG5cbiAgICAvLyBQaGFzZS1hd2FyZSBLaW5nIFBTVCArIGNhc3RsZWQgcGF3biBzaGllbGQgaW4gbWlkZGxlZ2FtZVxuICAgIGlmICh3aGl0ZUtpbmdTcSA+PSAwKSB7XG4gICAgICBjb25zdCByID0gd2hpdGVLaW5nU3EgPj4gMztcbiAgICAgIGNvbnN0IGYgPSB3aGl0ZUtpbmdTcSAmIDc7XG4gICAgICBjb25zdCBpZHggPSAoNyAtIHIpICogOCArIGY7XG4gICAgICB3aGl0ZVNjb3JlICs9IGlzRW5kZ2FtZSA/IFBTVF9LSU5HX0VOREdBTUVbaWR4XSA6IFBTVF9LSU5HW2lkeF07XG4gICAgICBpZiAoIWlzRW5kZ2FtZSAmJiByID09PSAwICYmIChmID49IDUgfHwgZiA8PSAyKSkge1xuICAgICAgICBjb25zdCBzaGllbGRGaWxlcyA9IGYgPj0gNSA/IFs1LCA2LCA3XSA6IFswLCAxLCAyXTtcbiAgICAgICAgZm9yIChjb25zdCBzZiBvZiBzaGllbGRGaWxlcykge1xuICAgICAgICAgIGNvbnN0IHAyID0gdGhpcy5ib2FyZFs4ICsgc2ZdO1xuICAgICAgICAgIGNvbnN0IHAzID0gdGhpcy5ib2FyZFsxNiArIHNmXTtcbiAgICAgICAgICBpZiAocDIgJiYgcDIuY29sb3IgPT09ICd3JyAmJiBwMi50eXBlID09PSAncCcpIHdoaXRlU2NvcmUgKz0gMTA7XG4gICAgICAgICAgZWxzZSBpZiAocDMgJiYgcDMuY29sb3IgPT09ICd3JyAmJiBwMy50eXBlID09PSAncCcpIHdoaXRlU2NvcmUgKz0gNTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYmxhY2tLaW5nU3EgPj0gMCkge1xuICAgICAgY29uc3QgciA9IGJsYWNrS2luZ1NxID4+IDM7XG4gICAgICBjb25zdCBmID0gYmxhY2tLaW5nU3EgJiA3O1xuICAgICAgY29uc3QgaWR4ID0gciAqIDggKyBmO1xuICAgICAgYmxhY2tTY29yZSArPSBpc0VuZGdhbWUgPyBQU1RfS0lOR19FTkRHQU1FW2lkeF0gOiBQU1RfS0lOR1tpZHhdO1xuICAgICAgaWYgKCFpc0VuZGdhbWUgJiYgciA9PT0gNyAmJiAoZiA+PSA1IHx8IGYgPD0gMikpIHtcbiAgICAgICAgY29uc3Qgc2hpZWxkRmlsZXMgPSBmID49IDUgPyBbNSwgNiwgN10gOiBbMCwgMSwgMl07XG4gICAgICAgIGZvciAoY29uc3Qgc2Ygb2Ygc2hpZWxkRmlsZXMpIHtcbiAgICAgICAgICBjb25zdCBwNyA9IHRoaXMuYm9hcmRbNDggKyBzZl07XG4gICAgICAgICAgY29uc3QgcDYgPSB0aGlzLmJvYXJkWzQwICsgc2ZdO1xuICAgICAgICAgIGlmIChwNyAmJiBwNy5jb2xvciA9PT0gJ2InICYmIHA3LnR5cGUgPT09ICdwJykgYmxhY2tTY29yZSArPSAxMDtcbiAgICAgICAgICBlbHNlIGlmIChwNiAmJiBwNi5jb2xvciA9PT0gJ2InICYmIHA2LnR5cGUgPT09ICdwJykgYmxhY2tTY29yZSArPSA1O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gT3BlbmluZyBkZXZlbG9wbWVudCAmIGVhcmx5IHF1ZWVuIGRpc2NpcGxpbmUgKHByZXZlbnRzIGFpbWxlc3Mgd2FuZGVyaW5nKVxuICAgIGlmICghaXNFbmRnYW1lKSB7XG4gICAgICB3aGl0ZVNjb3JlIC09IHdoaXRlVW5kZXZlbG9wZWRNaW5vcnMgKiA4O1xuICAgICAgYmxhY2tTY29yZSAtPSBibGFja1VuZGV2ZWxvcGVkTWlub3JzICogODtcbiAgICAgIGlmICh3aGl0ZVF1ZWVuU3EgPj0gMCAmJiAod2hpdGVRdWVlblNxID4+IDMpID49IDIgJiYgd2hpdGVVbmRldmVsb3BlZE1pbm9ycyA+PSAzKSB7XG4gICAgICAgIHdoaXRlU2NvcmUgLT0gMjQ7XG4gICAgICB9XG4gICAgICBpZiAoYmxhY2tRdWVlblNxID49IDAgJiYgKGJsYWNrUXVlZW5TcSA+PiAzKSA8PSA1ICYmIGJsYWNrVW5kZXZlbG9wZWRNaW5vcnMgPj0gMykge1xuICAgICAgICBibGFja1Njb3JlIC09IDI0O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEJpc2hvcCBwYWlyIGJvbnVzXG4gICAgaWYgKHdoaXRlQmlzaG9wcyA+PSAyKSB3aGl0ZVNjb3JlICs9IDM2O1xuICAgIGlmIChibGFja0Jpc2hvcHMgPj0gMikgYmxhY2tTY29yZSArPSAzNjtcblxuICAgIC8vIERvdWJsZWQgJiBpc29sYXRlZCBwYXduIHN0cnVjdHVyZVxuICAgIGZvciAobGV0IGYgPSAwOyBmIDwgODsgZisrKSB7XG4gICAgICBpZiAod2hpdGVQYXduc1BlckZpbGVbZl0gPiAxKSB3aGl0ZVNjb3JlIC09ICh3aGl0ZVBhd25zUGVyRmlsZVtmXSAtIDEpICogMTI7XG4gICAgICBpZiAoYmxhY2tQYXduc1BlckZpbGVbZl0gPiAxKSBibGFja1Njb3JlIC09IChibGFja1Bhd25zUGVyRmlsZVtmXSAtIDEpICogMTI7XG5cbiAgICAgIGlmICh3aGl0ZVBhd25zUGVyRmlsZVtmXSA+IDApIHtcbiAgICAgICAgY29uc3QgbGVmdCA9IGYgPiAwID8gd2hpdGVQYXduc1BlckZpbGVbZiAtIDFdIDogMDtcbiAgICAgICAgY29uc3QgcmlnaHQgPSBmIDwgNyA/IHdoaXRlUGF3bnNQZXJGaWxlW2YgKyAxXSA6IDA7XG4gICAgICAgIGlmIChsZWZ0ID09PSAwICYmIHJpZ2h0ID09PSAwKSB3aGl0ZVNjb3JlIC09IDEwO1xuICAgICAgfVxuICAgICAgaWYgKGJsYWNrUGF3bnNQZXJGaWxlW2ZdID4gMCkge1xuICAgICAgICBjb25zdCBsZWZ0ID0gZiA+IDAgPyBibGFja1Bhd25zUGVyRmlsZVtmIC0gMV0gOiAwO1xuICAgICAgICBjb25zdCByaWdodCA9IGYgPCA3ID8gYmxhY2tQYXduc1BlckZpbGVbZiArIDFdIDogMDtcbiAgICAgICAgaWYgKGxlZnQgPT09IDAgJiYgcmlnaHQgPT09IDApIGJsYWNrU2NvcmUgLT0gMTA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUm9vayBvcGVuL3NlbWktb3BlbiBmaWxlcyAmIHBhc3NlZCBwYXduIGJvbnVzZXNcbiAgICBmb3IgKGxldCBzcSA9IDA7IHNxIDwgNjQ7IHNxKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmJvYXJkW3NxXTtcbiAgICAgIGlmICghcCkgY29udGludWU7XG4gICAgICBjb25zdCByID0gc3EgPj4gMztcbiAgICAgIGNvbnN0IGYgPSBzcSAmIDc7XG4gICAgICBpZiAocC50eXBlID09PSAncicpIHtcbiAgICAgICAgaWYgKHAuY29sb3IgPT09ICd3Jykge1xuICAgICAgICAgIGlmICh3aGl0ZVBhd25zUGVyRmlsZVtmXSA9PT0gMCkgd2hpdGVTY29yZSArPSBibGFja1Bhd25zUGVyRmlsZVtmXSA9PT0gMCA/IDIyIDogMTE7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaWYgKGJsYWNrUGF3bnNQZXJGaWxlW2ZdID09PSAwKSBibGFja1Njb3JlICs9IHdoaXRlUGF3bnNQZXJGaWxlW2ZdID09PSAwID8gMjIgOiAxMTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChwLnR5cGUgPT09ICdwJykge1xuICAgICAgICBpZiAocC5jb2xvciA9PT0gJ3cnKSB7XG4gICAgICAgICAgY29uc3QgYmxvY2tlZCA9XG4gICAgICAgICAgICAoZiA+IDAgJiYgYmxhY2tQYXduTWluUmFua1tmIC0gMV0gPiByICYmIGJsYWNrUGF3bk1pblJhbmtbZiAtIDFdIDwgOCkgfHxcbiAgICAgICAgICAgIChibGFja1Bhd25NaW5SYW5rW2ZdID4gciAmJiBibGFja1Bhd25NaW5SYW5rW2ZdIDwgOCkgfHxcbiAgICAgICAgICAgIChmIDwgNyAmJiBibGFja1Bhd25NaW5SYW5rW2YgKyAxXSA+IHIgJiYgYmxhY2tQYXduTWluUmFua1tmICsgMV0gPCA4KTtcbiAgICAgICAgICBpZiAoIWJsb2NrZWQgJiYgciA+PSAzKSB3aGl0ZVNjb3JlICs9IChyIC0gMikgKiAoaXNFbmRnYW1lID8gMjAgOiAxNCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgYmxvY2tlZCA9XG4gICAgICAgICAgICAoZiA+IDAgJiYgd2hpdGVQYXduTWF4UmFua1tmIC0gMV0gPCByICYmIHdoaXRlUGF3bk1heFJhbmtbZiAtIDFdID49IDApIHx8XG4gICAgICAgICAgICAod2hpdGVQYXduTWF4UmFua1tmXSA8IHIgJiYgd2hpdGVQYXduTWF4UmFua1tmXSA+PSAwKSB8fFxuICAgICAgICAgICAgKGYgPCA3ICYmIHdoaXRlUGF3bk1heFJhbmtbZiArIDFdIDwgciAmJiB3aGl0ZVBhd25NYXhSYW5rW2YgKyAxXSA+PSAwKTtcbiAgICAgICAgICBpZiAoIWJsb2NrZWQgJiYgciA8PSA0KSBibGFja1Njb3JlICs9ICg1IC0gcikgKiAoaXNFbmRnYW1lID8gMjAgOiAxNCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBkaWZmID0gd2hpdGVTY29yZSAtIGJsYWNrU2NvcmU7XG4gICAgcmV0dXJuIHRoaXMudHVybiA9PT0gJ3cnID8gZGlmZiA6IC1kaWZmO1xuICB9XG5cbiAgcHJpdmF0ZSB0dCA9IG5ldyBNYXA8c3RyaW5nLCB7IGRlcHRoOiBudW1iZXI7IHNjb3JlOiBudW1iZXI7IGZsYWc6IDAgfCAxIHwgMjsgYmVzdEtleTogbnVtYmVyIH0+KCk7XG4gIHByaXZhdGUga2lsbGVyTW92ZXM6IG51bWJlcltdW10gPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiAxNiB9LCAoKSA9PiBbLTEsIC0xXSk7XG4gIHByaXZhdGUgbm9kZXNTZWFyY2hlZCA9IDA7XG4gIHByaXZhdGUgc2VhcmNoQWJvcnRlZCA9IGZhbHNlO1xuXG4gIHByaXZhdGUgbW92ZUtleShtOiBDaGVzc01vdmUpOiBudW1iZXIge1xuICAgIHJldHVybiAobS5mcm9tIDw8IDYpIHwgbS50bztcbiAgfVxuXG4gIHByaXZhdGUgb3JkZXJNb3Zlcyhtb3ZlczogQ2hlc3NNb3ZlW10sIHR0QmVzdEtleSA9IC0xLCBwbHkgPSAwKTogQ2hlc3NNb3ZlW10ge1xuICAgIGNvbnN0IGtpbGxlcnMgPSBwbHkgPCB0aGlzLmtpbGxlck1vdmVzLmxlbmd0aCA/IHRoaXMua2lsbGVyTW92ZXNbcGx5XSA6IG51bGw7XG4gICAgcmV0dXJuIG1vdmVzLnNvcnQoKGEsIGIpID0+IHtcbiAgICAgIGNvbnN0IGtBID0gdGhpcy5tb3ZlS2V5KGEpO1xuICAgICAgY29uc3Qga0IgPSB0aGlzLm1vdmVLZXkoYik7XG4gICAgICBpZiAoa0EgPT09IHR0QmVzdEtleSkgcmV0dXJuIC0xO1xuICAgICAgaWYgKGtCID09PSB0dEJlc3RLZXkpIHJldHVybiAxO1xuXG4gICAgICBjb25zdCBzY29yZUEgPVxuICAgICAgICAoYS5jYXB0dXJlZCA/IDEwICogUElFQ0VfVkFMVUVTW2EuY2FwdHVyZWRdIC0gUElFQ0VfVkFMVUVTW2EucGllY2VdICsgMTAwMDAgOiAwKSArXG4gICAgICAgIChhLnByb21vdGlvbiA/IDg1MDAgOiAwKSArXG4gICAgICAgIChraWxsZXJzICYmIChrQSA9PT0ga2lsbGVyc1swXSB8fCBrQSA9PT0ga2lsbGVyc1sxXSkgPyA1MDAwIDogMCkgK1xuICAgICAgICAoYS5pc0Nhc3RsZUtpbmcgfHwgYS5pc0Nhc3RsZVF1ZWVuID8gNjAgOiAwKTtcbiAgICAgIGNvbnN0IHNjb3JlQiA9XG4gICAgICAgIChiLmNhcHR1cmVkID8gMTAgKiBQSUVDRV9WQUxVRVNbYi5jYXB0dXJlZF0gLSBQSUVDRV9WQUxVRVNbYi5waWVjZV0gKyAxMDAwMCA6IDApICtcbiAgICAgICAgKGIucHJvbW90aW9uID8gODUwMCA6IDApICtcbiAgICAgICAgKGtpbGxlcnMgJiYgKGtCID09PSBraWxsZXJzWzBdIHx8IGtCID09PSBraWxsZXJzWzFdKSA/IDUwMDAgOiAwKSArXG4gICAgICAgIChiLmlzQ2FzdGxlS2luZyB8fCBiLmlzQ2FzdGxlUXVlZW4gPyA2MCA6IDApO1xuICAgICAgcmV0dXJuIHNjb3JlQiAtIHNjb3JlQTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcXVpZXNjZW5jZShhbHBoYTogbnVtYmVyLCBiZXRhOiBudW1iZXIsIHFEZXB0aDogbnVtYmVyLCBkZWFkbGluZTogbnVtYmVyKTogbnVtYmVyIHtcbiAgICB0aGlzLm5vZGVzU2VhcmNoZWQrKztcbiAgICBpZiAoKHRoaXMubm9kZXNTZWFyY2hlZCAmIDEwMjMpID09PSAwICYmIHBlcmZvcm1hbmNlLm5vdygpID4gZGVhZGxpbmUpIHtcbiAgICAgIHRoaXMuc2VhcmNoQWJvcnRlZCA9IHRydWU7XG4gICAgICByZXR1cm4gYWxwaGE7XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhbmRQYXQgPSB0aGlzLmV2YWx1YXRlKCk7XG4gICAgaWYgKHN0YW5kUGF0ID49IGJldGEpIHJldHVybiBiZXRhO1xuICAgIGlmIChhbHBoYSA8IHN0YW5kUGF0KSBhbHBoYSA9IHN0YW5kUGF0O1xuICAgIGlmIChxRGVwdGggPD0gMCkgcmV0dXJuIGFscGhhO1xuXG4gICAgY29uc3QgY2FwdHVyZXMgPSB0aGlzLm9yZGVyTW92ZXModGhpcy5nZW5lcmF0ZUxlZ2FsTW92ZXModGhpcy50dXJuLCB0cnVlKSk7XG4gICAgZm9yIChjb25zdCBtb3ZlIG9mIGNhcHR1cmVzKSB7XG4gICAgICB0aGlzLm1ha2VNb3ZlSW50ZXJuYWwobW92ZSk7XG4gICAgICBjb25zdCBzY29yZSA9IC10aGlzLnF1aWVzY2VuY2UoLWJldGEsIC1hbHBoYSwgcURlcHRoIC0gMSwgZGVhZGxpbmUpO1xuICAgICAgdGhpcy51bmRvTW92ZUludGVybmFsKCk7XG4gICAgICBpZiAodGhpcy5zZWFyY2hBYm9ydGVkKSByZXR1cm4gYWxwaGE7XG4gICAgICBpZiAoc2NvcmUgPj0gYmV0YSkgcmV0dXJuIGJldGE7XG4gICAgICBpZiAoc2NvcmUgPiBhbHBoYSkgYWxwaGEgPSBzY29yZTtcbiAgICB9XG4gICAgcmV0dXJuIGFscGhhO1xuICB9XG5cbiAgcHJpdmF0ZSBuZWdhbWF4KFxuICAgIGRlcHRoOiBudW1iZXIsXG4gICAgYWxwaGE6IG51bWJlcixcbiAgICBiZXRhOiBudW1iZXIsXG4gICAgZGVhZGxpbmU6IG51bWJlcixcbiAgICBwbHk6IG51bWJlcixcbiAgICBtYXhRRGVwdGg6IG51bWJlcixcbiAgICB1c2VUVDogYm9vbGVhbixcbiAgICBtYXhDaGVja0V4dFBseSA9IDEwXG4gICk6IG51bWJlciB7XG4gICAgdGhpcy5ub2Rlc1NlYXJjaGVkKys7XG4gICAgaWYgKCh0aGlzLm5vZGVzU2VhcmNoZWQgJiAxMDIzKSA9PT0gMCAmJiBwZXJmb3JtYW5jZS5ub3coKSA+IGRlYWRsaW5lKSB7XG4gICAgICB0aGlzLnNlYXJjaEFib3J0ZWQgPSB0cnVlO1xuICAgICAgcmV0dXJuIHRoaXMuZXZhbHVhdGUoKTtcbiAgICB9XG5cbiAgICBjb25zdCBhbHBoYU9yaWcgPSBhbHBoYTtcbiAgICBsZXQgdHRCZXN0S2V5ID0gLTE7XG4gICAgbGV0IHBvc0tleSA9ICcnO1xuXG4gICAgaWYgKHVzZVRUIHx8IHBseSA+IDApIHtcbiAgICAgIHBvc0tleSA9IHRoaXMuZ2V0UG9zaXRpb25LZXkoKTtcbiAgICAgIC8vIEF2b2lkIGFjY2lkZW50YWwgdGhyZWVmb2xkIHJlcGV0aXRpb24gd2hlbiBhaGVhZCAob3IgdGFrZSBpdCB3aGVuIGxvc2luZylcbiAgICAgIGlmIChwbHkgPiAwICYmICh0aGlzLnBvc2l0aW9uQ291bnRzLmdldChwb3NLZXkpID8/IDApID49IDIpIHtcbiAgICAgICAgcmV0dXJuIDA7XG4gICAgICB9XG4gICAgICBpZiAodXNlVFQpIHtcbiAgICAgICAgY29uc3QgZW50cnkgPSB0aGlzLnR0LmdldChwb3NLZXkpO1xuICAgICAgICBpZiAoZW50cnkpIHtcbiAgICAgICAgICB0dEJlc3RLZXkgPSBlbnRyeS5iZXN0S2V5O1xuICAgICAgICAgIGlmIChlbnRyeS5kZXB0aCA+PSBkZXB0aCkge1xuICAgICAgICAgICAgaWYgKGVudHJ5LmZsYWcgPT09IDApIHJldHVybiBlbnRyeS5zY29yZTtcbiAgICAgICAgICAgIGlmIChlbnRyeS5mbGFnID09PSAxICYmIGVudHJ5LnNjb3JlID4gYWxwaGEpIGFscGhhID0gZW50cnkuc2NvcmU7XG4gICAgICAgICAgICBlbHNlIGlmIChlbnRyeS5mbGFnID09PSAyICYmIGVudHJ5LnNjb3JlIDwgYmV0YSkgYmV0YSA9IGVudHJ5LnNjb3JlO1xuICAgICAgICAgICAgaWYgKGFscGhhID49IGJldGEpIHJldHVybiBlbnRyeS5zY29yZTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBpbkNoZWNrID0gdGhpcy5pc0luQ2hlY2sodGhpcy50dXJuKTtcbiAgICAvLyBDaGVjayBleHRlbnNpb24gc28gZm9yY2VkIG1hdGUgc2VxdWVuY2VzIGFuZCB0YWN0aWNhbCBjaGVja3MgYXJlIG5vdCBtaXNzZWRcbiAgICBjb25zdCBlZmZEZXB0aCA9IGluQ2hlY2sgJiYgcGx5IDwgbWF4Q2hlY2tFeHRQbHkgPyBkZXB0aCArIDEgOiBkZXB0aDtcblxuICAgIGlmIChlZmZEZXB0aCA8PSAwKSB7XG4gICAgICByZXR1cm4gdGhpcy5xdWllc2NlbmNlKGFscGhhLCBiZXRhLCBtYXhRRGVwdGgsIGRlYWRsaW5lKTtcbiAgICB9XG5cbiAgICBjb25zdCBtb3ZlcyA9IHRoaXMub3JkZXJNb3Zlcyh0aGlzLmdlbmVyYXRlTGVnYWxNb3Zlcyh0aGlzLnR1cm4pLCB0dEJlc3RLZXksIHBseSk7XG4gICAgaWYgKG1vdmVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgaWYgKGluQ2hlY2spIHtcbiAgICAgICAgcmV0dXJuIC0xMDAwMDAgKyBwbHk7IC8vIHByZWZlciBmYXN0ZXIgbWF0ZXNcbiAgICAgIH1cbiAgICAgIHJldHVybiAwOyAvLyBzdGFsZW1hdGVcbiAgICB9XG5cbiAgICBsZXQgYmVzdCA9IC1JbmZpbml0eTtcbiAgICBsZXQgYmVzdEtleSA9IHRoaXMubW92ZUtleShtb3Zlc1swXSk7XG5cbiAgICBmb3IgKGNvbnN0IG0gb2YgbW92ZXMpIHtcbiAgICAgIHRoaXMubWFrZU1vdmVJbnRlcm5hbChtKTtcbiAgICAgIGNvbnN0IHNjb3JlID0gLXRoaXMubmVnYW1heChcbiAgICAgICAgZWZmRGVwdGggLSAxLFxuICAgICAgICAtYmV0YSxcbiAgICAgICAgLWFscGhhLFxuICAgICAgICBkZWFkbGluZSxcbiAgICAgICAgcGx5ICsgMSxcbiAgICAgICAgbWF4UURlcHRoLFxuICAgICAgICB1c2VUVCxcbiAgICAgICAgbWF4Q2hlY2tFeHRQbHlcbiAgICAgICk7XG4gICAgICB0aGlzLnVuZG9Nb3ZlSW50ZXJuYWwoKTtcblxuICAgICAgaWYgKHRoaXMuc2VhcmNoQWJvcnRlZCkgcmV0dXJuIGJlc3QgPT09IC1JbmZpbml0eSA/IHRoaXMuZXZhbHVhdGUoKSA6IGJlc3Q7XG5cbiAgICAgIGlmIChzY29yZSA+IGJlc3QpIHtcbiAgICAgICAgYmVzdCA9IHNjb3JlO1xuICAgICAgICBiZXN0S2V5ID0gdGhpcy5tb3ZlS2V5KG0pO1xuICAgICAgfVxuICAgICAgaWYgKHNjb3JlID4gYWxwaGEpIGFscGhhID0gc2NvcmU7XG4gICAgICBpZiAoYWxwaGEgPj0gYmV0YSkge1xuICAgICAgICAvLyBSZWNvcmQgcXVpZXQga2lsbGVyIG1vdmUgZm9yIHN0cm9uZ2VyIHBydW5pbmdcbiAgICAgICAgaWYgKCFtLmNhcHR1cmVkICYmIHBseSA8IHRoaXMua2lsbGVyTW92ZXMubGVuZ3RoKSB7XG4gICAgICAgICAgY29uc3QgbWsgPSB0aGlzLm1vdmVLZXkobSk7XG4gICAgICAgICAgaWYgKHRoaXMua2lsbGVyTW92ZXNbcGx5XVswXSAhPT0gbWspIHtcbiAgICAgICAgICAgIHRoaXMua2lsbGVyTW92ZXNbcGx5XVsxXSA9IHRoaXMua2lsbGVyTW92ZXNbcGx5XVswXTtcbiAgICAgICAgICAgIHRoaXMua2lsbGVyTW92ZXNbcGx5XVswXSA9IG1rO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodXNlVFQgJiYgIXRoaXMuc2VhcmNoQWJvcnRlZCAmJiBNYXRoLmFicyhiZXN0KSA8IDkwMDAwKSB7XG4gICAgICBpZiAodGhpcy50dC5zaXplID4gNjUwMDApIHRoaXMudHQuY2xlYXIoKTtcbiAgICAgIGNvbnN0IGZsYWc6IDAgfCAxIHwgMiA9IGJlc3QgPD0gYWxwaGFPcmlnID8gMiA6IGJlc3QgPj0gYmV0YSA/IDEgOiAwO1xuICAgICAgdGhpcy50dC5zZXQocG9zS2V5LCB7IGRlcHRoOiBlZmZEZXB0aCwgc2NvcmU6IGJlc3QsIGZsYWcsIGJlc3RLZXkgfSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwcml2YXRlIHBpY2tCb29rTW92ZShjYW5kaWRhdGVzOiBzdHJpbmdbXSB8IHVuZGVmaW5lZCwgbGVnYWxNb3ZlczogQ2hlc3NNb3ZlW10pOiBDaGVzc01vdmUgfCBudWxsIHtcbiAgICBpZiAoIWNhbmRpZGF0ZXMgfHwgY2FuZGlkYXRlcy5sZW5ndGggPT09IDApIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGxlZ2FsTWF0Y2hlczogQ2hlc3NNb3ZlW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHVjaSBvZiBjYW5kaWRhdGVzKSB7XG4gICAgICBjb25zdCBmcm9tID0gYWxnZWJyYWljVG9TcSh1Y2kuc2xpY2UoMCwgMikpO1xuICAgICAgY29uc3QgdG8gPSBhbGdlYnJhaWNUb1NxKHVjaS5zbGljZSgyLCA0KSk7XG4gICAgICBjb25zdCBtYXRjaCA9IGxlZ2FsTW92ZXMuZmluZCgobSkgPT4gbS5mcm9tID09PSBmcm9tICYmIG0udG8gPT09IHRvKTtcbiAgICAgIGlmIChtYXRjaCkgbGVnYWxNYXRjaGVzLnB1c2gobWF0Y2gpO1xuICAgIH1cbiAgICBpZiAobGVnYWxNYXRjaGVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIGxlZ2FsTWF0Y2hlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBsZWdhbE1hdGNoZXMubGVuZ3RoKV07XG4gIH1cblxuICAvKiogU29saWQgY2x1Yi1sZXZlbCAofjEyMDAgRWxvKSBvcGVuaW5nIHJlcGVydG9pcmUgZm9yIFJvdW5kIE9uZSBMZXZ5IChCbGFjaykuICovXG4gIHByaXZhdGUgbG9va3VwTGV2eUJvb2sobGVnYWxNb3ZlczogQ2hlc3NNb3ZlW10pOiBDaGVzc01vdmUgfCBudWxsIHtcbiAgICBpZiAodGhpcy50dXJuICE9PSAnYicpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IHBseSA9IHRoaXMuaGlzdG9yeS5sZW5ndGg7XG4gICAgaWYgKHBseSA9PT0gMSkge1xuICAgICAgY29uc3QgdzEgPSBgJHtzcVRvQWxnZWJyYWljKHRoaXMuaGlzdG9yeVswXS5mcm9tKX0ke3NxVG9BbGdlYnJhaWModGhpcy5oaXN0b3J5WzBdLnRvKX1gO1xuICAgICAgY29uc3QgYm9vazE6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPiA9IHtcbiAgICAgICAgZTJlNDogWydlN2U1JywgJ2U3ZTUnLCAnYzdjNicsICdlN2U2J10sXG4gICAgICAgIGQyZDQ6IFsnZDdkNScsICdkN2Q1JywgJ2c4ZjYnXSxcbiAgICAgICAgYzJjNDogWydlN2U1JywgJ2c4ZjYnXSxcbiAgICAgICAgZzFmMzogWydkN2Q1JywgJ2c4ZjYnXSxcbiAgICAgICAgYjJiMzogWydlN2U1JywgJ2Q3ZDUnXSxcbiAgICAgICAgZjJmNDogWydkN2Q1J10sXG4gICAgICAgIGIxYzM6IFsnZDdkNScsICdlN2U1J10sXG4gICAgICB9O1xuICAgICAgcmV0dXJuIHRoaXMucGlja0Jvb2tNb3ZlKGJvb2sxW3cxXSwgbGVnYWxNb3Zlcyk7XG4gICAgfSBlbHNlIGlmIChwbHkgPT09IDMpIHtcbiAgICAgIGNvbnN0IHNlcSA9IHRoaXMuaGlzdG9yeS5tYXAoKGgpID0+IGAke3NxVG9BbGdlYnJhaWMoaC5mcm9tKX0ke3NxVG9BbGdlYnJhaWMoaC50byl9YCkuam9pbignICcpO1xuICAgICAgY29uc3QgYm9vazI6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPiA9IHtcbiAgICAgICAgJ2UyZTQgZTdlNSBnMWYzJzogWydiOGM2JywgJ2c4ZjYnXSxcbiAgICAgICAgJ2UyZTQgZTdlNSBmMWM0JzogWydnOGY2JywgJ2Y4YzUnLCAnYjhjNiddLFxuICAgICAgICAnZTJlNCBlN2U1IGIxYzMnOiBbJ2c4ZjYnLCAnYjhjNiddLFxuICAgICAgICAnZTJlNCBlN2U1IGQyZDQnOiBbJ2U1ZDQnXSxcbiAgICAgICAgJ2UyZTQgYzdjNiBkMmQ0JzogWydkN2Q1J10sXG4gICAgICAgICdlMmU0IGM3YzYgZzFmMyc6IFsnZDdkNSddLFxuICAgICAgICAnZTJlNCBjN2M2IGIxYzMnOiBbJ2Q3ZDUnXSxcbiAgICAgICAgJ2UyZTQgZTdlNiBkMmQ0JzogWydkN2Q1J10sXG4gICAgICAgICdlMmU0IGU3ZTYgZzFmMyc6IFsnZDdkNSddLFxuICAgICAgICAnZDJkNCBkN2Q1IGMyYzQnOiBbJ2U3ZTYnLCAnYzdjNiddLFxuICAgICAgICAnZDJkNCBkN2Q1IGcxZjMnOiBbJ2c4ZjYnLCAnZTdlNiddLFxuICAgICAgICAnZDJkNCBkN2Q1IGMxZjQnOiBbJ2c4ZjYnLCAnZTdlNiddLFxuICAgICAgICAnZDJkNCBnOGY2IGMyYzQnOiBbJ2U3ZTYnLCAnZDdkNSddLFxuICAgICAgICAnZDJkNCBnOGY2IGcxZjMnOiBbJ2Q3ZDUnLCAnZTdlNiddLFxuICAgICAgfTtcbiAgICAgIHJldHVybiB0aGlzLnBpY2tCb29rTW92ZShib29rMltzZXFdLCBsZWdhbE1vdmVzKTtcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICAvKiogU2hhcnAgR00gb3BlbmluZyBib29rIHJlc3BvbnNlcyBmb3IgTWl0dGVucyAoQmxhY2spIG9uIGVhcmx5IHBsaWVzLiAqL1xuICBwcml2YXRlIGxvb2t1cE1pdHRlbnNCb29rKGxlZ2FsTW92ZXM6IENoZXNzTW92ZVtdKTogQ2hlc3NNb3ZlIHwgbnVsbCB7XG4gICAgaWYgKHRoaXMudHVybiAhPT0gJ2InKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBwbHkgPSB0aGlzLmhpc3RvcnkubGVuZ3RoO1xuICAgIGlmIChwbHkgPT09IDEpIHtcbiAgICAgIGNvbnN0IHcxID0gYCR7c3FUb0FsZ2VicmFpYyh0aGlzLmhpc3RvcnlbMF0uZnJvbSl9JHtzcVRvQWxnZWJyYWljKHRoaXMuaGlzdG9yeVswXS50byl9YDtcbiAgICAgIGNvbnN0IGJvb2tSZXBseTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgICAgICAgZTJlNDogJ2M3YzUnLCAvLyBTaWNpbGlhbiBEZWZlbnNlXG4gICAgICAgIGQyZDQ6ICdnOGY2JywgLy8gSW5kaWFuIERlZmVuc2VcbiAgICAgICAgYzJjNDogJ2U3ZTUnLCAvLyBSZXZlcnNlZCBTaWNpbGlhblxuICAgICAgICBnMWYzOiAnZDdkNScsXG4gICAgICAgIGYyZjQ6ICdkN2Q1JyxcbiAgICAgICAgYjJiMzogJ2U3ZTUnLFxuICAgICAgfTtcbiAgICAgIGNvbnN0IHRhcmdldCA9IGJvb2tSZXBseVt3MV07XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIGNvbnN0IGZyb20gPSBhbGdlYnJhaWNUb1NxKHRhcmdldC5zbGljZSgwLCAyKSk7XG4gICAgICAgIGNvbnN0IHRvID0gYWxnZWJyYWljVG9TcSh0YXJnZXQuc2xpY2UoMiwgNCkpO1xuICAgICAgICBjb25zdCBtYXRjaCA9IGxlZ2FsTW92ZXMuZmluZCgobSkgPT4gbS5mcm9tID09PSBmcm9tICYmIG0udG8gPT09IHRvKTtcbiAgICAgICAgaWYgKG1hdGNoKSByZXR1cm4gbWF0Y2g7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChwbHkgPT09IDMpIHtcbiAgICAgIGNvbnN0IHNlcSA9IHRoaXMuaGlzdG9yeS5tYXAoKGgpID0+IGAke3NxVG9BbGdlYnJhaWMoaC5mcm9tKX0ke3NxVG9BbGdlYnJhaWMoaC50byl9YCkuam9pbignICcpO1xuICAgICAgY29uc3QgYm9vazI6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gICAgICAgICdlMmU0IGM3YzUgZzFmMyc6ICdkN2Q2JyxcbiAgICAgICAgJ2UyZTQgYzdjNSBiMWMzJzogJ2I4YzYnLFxuICAgICAgICAnZTJlNCBjN2M1IGYxYzQnOiAnZTdlNicsXG4gICAgICAgICdkMmQ0IGc4ZjYgYzJjNCc6ICdlN2U2JyxcbiAgICAgICAgJ2QyZDQgZzhmNiBnMWYzJzogJ2Q3ZDUnLFxuICAgICAgfTtcbiAgICAgIGNvbnN0IHRhcmdldCA9IGJvb2syW3NlcV07XG4gICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgIGNvbnN0IGZyb20gPSBhbGdlYnJhaWNUb1NxKHRhcmdldC5zbGljZSgwLCAyKSk7XG4gICAgICAgIGNvbnN0IHRvID0gYWxnZWJyYWljVG9TcSh0YXJnZXQuc2xpY2UoMiwgNCkpO1xuICAgICAgICBjb25zdCBtYXRjaCA9IGxlZ2FsTW92ZXMuZmluZCgobSkgPT4gbS5mcm9tID09PSBmcm9tICYmIG0udG8gPT09IHRvKTtcbiAgICAgICAgaWYgKG1hdGNoKSByZXR1cm4gbWF0Y2g7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHVibGljIGZpbmRCZXN0TW92ZShkaWZmaWN1bHR5OiBEaWZmaWN1bHR5ID0gJ3N0YW5kYXJkJyk6IHsgbW92ZTogQ2hlc3NNb3ZlIHwgbnVsbDsgc2NvcmU6IG51bWJlciB9IHtcbiAgICBjb25zdCBtb3ZlcyA9IHRoaXMub3JkZXJNb3Zlcyh0aGlzLmdlbmVyYXRlTGVnYWxNb3Zlcyh0aGlzLnR1cm4pKTtcbiAgICBpZiAobW92ZXMubGVuZ3RoID09PSAwKSByZXR1cm4geyBtb3ZlOiBudWxsLCBzY29yZTogMCB9O1xuICAgIGlmIChtb3Zlcy5sZW5ndGggPT09IDEpIHJldHVybiB7IG1vdmU6IG1vdmVzWzBdLCBzY29yZTogdGhpcy5ldmFsdWF0ZSgpIH07XG5cbiAgICBpZiAoZGlmZmljdWx0eSA9PT0gJ21pdHRlbnMnKSB7XG4gICAgICBjb25zdCBib29rTW92ZSA9IHRoaXMubG9va3VwTWl0dGVuc0Jvb2sobW92ZXMpO1xuICAgICAgaWYgKGJvb2tNb3ZlKSB7XG4gICAgICAgIHJldHVybiB7IG1vdmU6IGJvb2tNb3ZlLCBzY29yZTogdGhpcy5ldmFsdWF0ZSgpIH07XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGJvb2tNb3ZlID0gdGhpcy5sb29rdXBMZXZ5Qm9vayhtb3Zlcyk7XG4gICAgICBpZiAoYm9va01vdmUpIHtcbiAgICAgICAgcmV0dXJuIHsgbW92ZTogYm9va01vdmUsIHNjb3JlOiB0aGlzLmV2YWx1YXRlKCkgfTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEaWZmaWN1bHR5IGNhbGlicmF0aW9uOlxuICAgIC8vIC0gc3RhbmRhcmQgKExldnkgUm91bmQgT25lLCB+MTIwMCBFbG8pOiBkZXB0aCA0ICsgcXVpZXNjZW5jZSArIFRUIHNvIGhlIHNwb3RzIGJhc2ljIHRhY3RpY3MsXG4gICAgLy8gICBhdm9pZHMgaGFuZ2luZyBwaWVjZXMsIGFuZCBkZXZlbG9wcyBjbGVhbmx5LCB3aXRoIG1vZGVzdCByb290IGltcHJlY2lzaW9uIG9uIHF1aWV0IG5lYXItZXF1YWxcbiAgICAvLyAgIG1vdmVzIHNvIGludGVybWVkaWF0ZSBwbGF5ZXJzIGNhbiBvdXRwbGF5IGhpbSBhbmQgcmVhY2ggUm91bmQgVHdvLlxuICAgIC8vIC0gcnV0aGxlc3MgKExldnkgaGFyZGVyIG9wdGlvbiwgfjE1MDAgRWxvKTogZGVwdGggNSArIFRULCBuZWFyLWV4YWN0IG1vdmUgY2hvaWNlLlxuICAgIC8vIC0gbWl0dGVucyAoUm91bmQgVHdvLCBtYXhlZC1vdXQpOiBkZXB0aCA3ICsgVFQgKyBkZWVwIGNoZWNrIGV4dGVuc2lvbnMgKyB6ZXJvIG5vaXNlLlxuICAgIGNvbnN0IGlzTWl0dGVucyA9IGRpZmZpY3VsdHkgPT09ICdtaXR0ZW5zJztcbiAgICBjb25zdCBpc1N0YW5kYXJkID0gZGlmZmljdWx0eSA9PT0gJ3N0YW5kYXJkJztcbiAgICBjb25zdCBtYXhEZXB0aCA9IGlzTWl0dGVucyA/IDcgOiBpc1N0YW5kYXJkID8gNCA6IDU7XG4gICAgY29uc3QgYnVkZ2V0TXMgPSBpc01pdHRlbnMgPyA2NTAgOiBpc1N0YW5kYXJkID8gMzYwIDogNDUwO1xuICAgIGNvbnN0IG1heFFEZXB0aCA9IGlzTWl0dGVucyA/IDYgOiBpc1N0YW5kYXJkID8gNSA6IDY7XG4gICAgY29uc3QgbWF4Q2hlY2tFeHRQbHkgPSBpc01pdHRlbnMgPyAxMCA6IGlzU3RhbmRhcmQgPyA2IDogODtcbiAgICBjb25zdCBkZWFkbGluZSA9IHBlcmZvcm1hbmNlLm5vdygpICsgYnVkZ2V0TXM7XG5cbiAgICB0aGlzLm5vZGVzU2VhcmNoZWQgPSAwO1xuICAgIHRoaXMuc2VhcmNoQWJvcnRlZCA9IGZhbHNlO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5raWxsZXJNb3Zlcy5sZW5ndGg7IGkrKykge1xuICAgICAgdGhpcy5raWxsZXJNb3Zlc1tpXVswXSA9IC0xO1xuICAgICAgdGhpcy5raWxsZXJNb3Zlc1tpXVsxXSA9IC0xO1xuICAgIH1cblxuICAgIGxldCBiZXN0TW92ZSA9IG1vdmVzWzBdO1xuICAgIGxldCBiZXN0U2NvcmUgPSAtSW5maW5pdHk7XG4gICAgbGV0IGxhc3RDb21wbGV0ZWRTY29yZXM6IHsgbW92ZTogQ2hlc3NNb3ZlOyBzY29yZTogbnVtYmVyIH1bXSA9IFtdO1xuICAgIGNvbnN0IHJvb3RXaW5kb3cgPSBpc1N0YW5kYXJkID8gNTUgOiBkaWZmaWN1bHR5ID09PSAncnV0aGxlc3MnID8gMTggOiAwO1xuXG4gICAgLy8gSXRlcmF0aXZlIGRlZXBlbmluZyBmcm9tIGRlcHRoIDEuLm1heERlcHRoXG4gICAgZm9yIChsZXQgZCA9IDE7IGQgPD0gbWF4RGVwdGg7IGQrKykge1xuICAgICAgLy8gU2VhcmNoIHByZXZpb3VzIGl0ZXJhdGlvbidzIGJlc3QgbW92ZSBmaXJzdCBmb3IgbWF4aW1hbCBhbHBoYS1iZXRhIGN1dG9mZnNcbiAgICAgIGNvbnN0IG9yZGVyZWQgPSB0aGlzLm9yZGVyTW92ZXMoWy4uLm1vdmVzXSwgdGhpcy5tb3ZlS2V5KGJlc3RNb3ZlKSwgMCk7XG4gICAgICBsZXQgaXRlckJlc3RNb3ZlID0gb3JkZXJlZFswXTtcbiAgICAgIGxldCBpdGVyQmVzdFNjb3JlID0gLUluZmluaXR5O1xuICAgICAgbGV0IGFscGhhID0gLUluZmluaXR5O1xuICAgICAgY29uc3QgYmV0YSA9IEluZmluaXR5O1xuICAgICAgY29uc3QgaXRlclNjb3JlczogeyBtb3ZlOiBDaGVzc01vdmU7IHNjb3JlOiBudW1iZXIgfVtdID0gW107XG5cbiAgICAgIGZvciAoY29uc3QgbSBvZiBvcmRlcmVkKSB7XG4gICAgICAgIHRoaXMubWFrZU1vdmVJbnRlcm5hbChtKTtcbiAgICAgICAgY29uc3Qgc2VhcmNoQWxwaGEgPSBhbHBoYSA9PT0gLUluZmluaXR5ID8gLUluZmluaXR5IDogYWxwaGEgLSByb290V2luZG93O1xuICAgICAgICBjb25zdCBzY29yZSA9IC10aGlzLm5lZ2FtYXgoXG4gICAgICAgICAgZCAtIDEsXG4gICAgICAgICAgLWJldGEsXG4gICAgICAgICAgLXNlYXJjaEFscGhhLFxuICAgICAgICAgIGRlYWRsaW5lLFxuICAgICAgICAgIDEsXG4gICAgICAgICAgbWF4UURlcHRoLFxuICAgICAgICAgIHRydWUsXG4gICAgICAgICAgbWF4Q2hlY2tFeHRQbHlcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy51bmRvTW92ZUludGVybmFsKCk7XG5cbiAgICAgICAgaWYgKHRoaXMuc2VhcmNoQWJvcnRlZCAmJiBkID4gMSkgYnJlYWs7XG5cbiAgICAgICAgaXRlclNjb3Jlcy5wdXNoKHsgbW92ZTogbSwgc2NvcmUgfSk7XG4gICAgICAgIGlmIChzY29yZSA+IGl0ZXJCZXN0U2NvcmUpIHtcbiAgICAgICAgICBpdGVyQmVzdFNjb3JlID0gc2NvcmU7XG4gICAgICAgICAgaXRlckJlc3RNb3ZlID0gbTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoc2NvcmUgPiBhbHBoYSkgYWxwaGEgPSBzY29yZTtcbiAgICAgICAgaWYgKHBlcmZvcm1hbmNlLm5vdygpID4gZGVhZGxpbmUgJiYgZCA+IDEpIHtcbiAgICAgICAgICB0aGlzLnNlYXJjaEFib3J0ZWQgPSB0cnVlO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICghdGhpcy5zZWFyY2hBYm9ydGVkIHx8IGQgPT09IDEpIHtcbiAgICAgICAgYmVzdE1vdmUgPSBpdGVyQmVzdE1vdmU7XG4gICAgICAgIGJlc3RTY29yZSA9IGl0ZXJCZXN0U2NvcmU7XG4gICAgICAgIGxhc3RDb21wbGV0ZWRTY29yZXMgPSBpdGVyU2NvcmVzO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc2VhcmNoQWJvcnRlZCB8fCBwZXJmb3JtYW5jZS5ub3coKSA+IGRlYWRsaW5lKSBicmVhaztcbiAgICAgIC8vIEVhcmx5IHN0b3AgaWYgZm9yY2VkIG1hdGUgZm91bmRcbiAgICAgIGlmIChiZXN0U2NvcmUgPiA5MDAwMCkgYnJlYWs7XG4gICAgfVxuXG4gICAgLy8gQ2FsaWJyYXRlZCB+MTIwMCBFbG8gaHVtYW4tbGlrZSBwb3NpdGlvbmFsIGltcHJlY2lzaW9uIGZvciBMZXZ5IChzdGFuZGFyZCk6XG4gICAgLy8gTmV2ZXIgbWlzcyBhIGZvcmNlZCBtYXRlIG9yIGJsdW5kZXIgbWF0ZXJpYWwgKD40NSBjcCksIGJ1dCBvY2Nhc2lvbmFsbHkgcGljayBhIHNvdW5kXG4gICAgLy8gbmVhci1lcXVhbCBhbHRlcm5hdGl2ZSBzbyBMZXZ5IHBsYXlzIGxpa2UgYSBzb2xpZCAxMjAwIGNsdWIgcGxheWVyIHJhdGhlciB0aGFuIGEgc3RlcmlsZSBlbmdpbmUuXG4gICAgaWYgKGlzU3RhbmRhcmQgJiYgYmVzdFNjb3JlIDwgOTAwMDAgJiYgYmVzdFNjb3JlID4gLTkwMDAwICYmIGxhc3RDb21wbGV0ZWRTY29yZXMubGVuZ3RoID4gMSkge1xuICAgICAgY29uc3QgdmlhYmxlID0gbGFzdENvbXBsZXRlZFNjb3Jlcy5maWx0ZXIoKGVudHJ5KSA9PiBlbnRyeS5zY29yZSA+PSBiZXN0U2NvcmUgLSA0NSk7XG4gICAgICBpZiAodmlhYmxlLmxlbmd0aCA+IDEpIHtcbiAgICAgICAgbGV0IHBpY2tlZCA9IHZpYWJsZVswXTtcbiAgICAgICAgbGV0IHBpY2tlZE5vaXN5ID0gLUluZmluaXR5O1xuICAgICAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIHZpYWJsZSkge1xuICAgICAgICAgIGNvbnN0IG5vaXN5ID0gZW50cnkuc2NvcmUgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA0MjtcbiAgICAgICAgICBpZiAobm9pc3kgPiBwaWNrZWROb2lzeSkge1xuICAgICAgICAgICAgcGlja2VkTm9pc3kgPSBub2lzeTtcbiAgICAgICAgICAgIHBpY2tlZCA9IGVudHJ5O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBiZXN0TW92ZSA9IHBpY2tlZC5tb3ZlO1xuICAgICAgICBiZXN0U2NvcmUgPSBwaWNrZWQuc2NvcmU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChkaWZmaWN1bHR5ID09PSAncnV0aGxlc3MnICYmIGJlc3RTY29yZSA8IDkwMDAwICYmIGxhc3RDb21wbGV0ZWRTY29yZXMubGVuZ3RoID4gMSkge1xuICAgICAgY29uc3QgdmlhYmxlID0gbGFzdENvbXBsZXRlZFNjb3Jlcy5maWx0ZXIoKGVudHJ5KSA9PiBlbnRyeS5zY29yZSA+PSBiZXN0U2NvcmUgLSAxMik7XG4gICAgICBpZiAodmlhYmxlLmxlbmd0aCA+IDEpIHtcbiAgICAgICAgY29uc3QgcGlja2VkID0gdmlhYmxlW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHZpYWJsZS5sZW5ndGgpXTtcbiAgICAgICAgYmVzdE1vdmUgPSBwaWNrZWQubW92ZTtcbiAgICAgICAgYmVzdFNjb3JlID0gcGlja2VkLnNjb3JlO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiB7IG1vdmU6IGJlc3RNb3ZlLCBzY29yZTogYmVzdFNjb3JlIH07XG4gIH1cblxuICAvKiogRXZhbHVhdGVzIGhvdyBnb29kIHRoZSBwbGF5ZXIncyBsYXN0IG1vdmUgd2FzIChkZXRlY3RzIGJsdW5kZXJzIG9yIGRhcmluZyBzYWNyaWZpY2VzKS4gKi9cbiAgcHVibGljIGNsYXNzaWZ5UGxheWVyTW92ZShwcmV2RXZhbFdoaXRlOiBudW1iZXIsIHBvc3RFdmFsV2hpdGU6IG51bWJlciwgbW92ZTogQ2hlc3NNb3ZlKTogJ2JsdW5kZXInIHwgJ3NhY3JpZmljZScgfCAnbm9ybWFsJyB7XG4gICAgY29uc3QgZHJvcCA9IHByZXZFdmFsV2hpdGUgLSBwb3N0RXZhbFdoaXRlO1xuICAgIGlmIChkcm9wID4gMjEwKSByZXR1cm4gJ2JsdW5kZXInO1xuICAgIC8vIERhcmluZyBzYWNyaWZpY2U6IG1vdmluZyBhIGhlYXZ5L21pbm9yIHBpZWNlIG9udG8gYW4gYXR0YWNrZWQgc3F1YXJlXG4gICAgaWYgKChtb3ZlLnBpZWNlID09PSAncScgfHwgbW92ZS5waWVjZSA9PT0gJ3InIHx8IG1vdmUucGllY2UgPT09ICdiJyB8fCBtb3ZlLnBpZWNlID09PSAnbicpICYmXG4gICAgICAgIHRoaXMuaXNTcXVhcmVBdHRhY2tlZChtb3ZlLnRvLCAnYicpICYmXG4gICAgICAgICFtb3ZlLmNhcHR1cmVkKSB7XG4gICAgICByZXR1cm4gJ3NhY3JpZmljZSc7XG4gICAgfVxuICAgIHJldHVybiAnbm9ybWFsJztcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgV2lja2VkUnVsZUVmZmVjdCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFdJQ0tFRF9SVUxFUzogV2lja2VkUnVsZUVmZmVjdFtdID0gW1xuICB7XG4gICAgaWQ6ICdibG9vZF90aXRoZScsXG4gICAgdGl0bGU6ICdXSUNLRUQgUlVMRTogQkxPT0QgVElUSEUnLFxuICAgIGRlc2NyaXB0aW9uOiAnSGUgZHJpbmtzIDE1IHNlY29uZHMgZnJvbSB5b3VyIGNsb2NrLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N1ZmZvY2F0aW5nX2RhcmsnLFxuICAgIHRpdGxlOiAnV0lDS0VEIFJVTEU6IFNVRkZPQ0FUSU5HIERBUksnLFxuICAgIGRlc2NyaXB0aW9uOiAnVGhlIG92ZXJoZWFkIGJ1bGJzIGNob2tlIGluIGJsb29kLXJlZCBzaGFkb3cuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndHJlbWJsaW5nX2hhbmRzJyxcbiAgICB0aXRsZTogJ1dJQ0tFRCBSVUxFOiBUUkVNQkxJTkcgSEFORFMnLFxuICAgIGRlc2NyaXB0aW9uOiAnWW91ciB2aXNpb24gc2h1ZGRlcnMgdW5kZXIgaGlzIGdhemUuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2hhdHRlcmVkX25lcnZlJyxcbiAgICB0aXRsZTogJ1dJQ0tFRCBSVUxFOiBTSEFUVEVSRUQgTkVSVkUnLFxuICAgIGRlc2NyaXB0aW9uOiAnVGhlIHdoaXNwZXJzIGZsb29kIHlvdXIgbWluZC4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IE1JVFRFTlNfV0lDS0VEX1JVTEVTOiBXaWNrZWRSdWxlRWZmZWN0W10gPSBbXG4gIHtcbiAgICBpZDogJ2Jsb29kX3RpdGhlJyxcbiAgICB0aXRsZTogJ01JVFRFTlNcXCcgTEFXOiBTVE9MRU4gVElNRScsXG4gICAgZGVzY3JpcHRpb246ICdNaXR0ZW5zIGNsYXdzIDE1IHNlY29uZHMgb2ZmIHlvdXIgbW9ydGFsIGNsb2NrLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N1ZmZvY2F0aW5nX2RhcmsnLFxuICAgIHRpdGxlOiAnTUlUVEVOU1xcJyBMQVc6IEVURVJOQUwgSlVOR0xFJyxcbiAgICBkZXNjcmlwdGlvbjogJ1RoZSBqdW5nbGUgc3dhbGxvd3MgdGhlIGJ1bGJzIGluIGJsb29kLWRhcmsgbWlzdC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0cmVtYmxpbmdfaGFuZHMnLFxuICAgIHRpdGxlOiAnTUlUVEVOU1xcJyBMQVc6IFBSRURBVE9SXFwnUyBTVEFSRScsXG4gICAgZGVzY3JpcHRpb246ICdZb3VyIGhhbmRzIHRyZW1ibGUgYmVuZWF0aCB0aG9zZSB1bmJsaW5raW5nIGV5ZXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2hhdHRlcmVkX25lcnZlJyxcbiAgICB0aXRsZTogJ01JVFRFTlNcXCcgTEFXOiBNSU5EIEtJTExFUicsXG4gICAgZGVzY3JpcHRpb246ICdVbmhpbmdlZCBsYXVnaHRlciBmbG9vZHMgdGhlIHJvb20uJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBIT1NUX0xJTkVTID0ge1xuICBvcGVuaW5nOiBbXG4gICAgJ1NpdCBkb3duLiBQbGF5IHlvdXIgbW92ZS4gRG8gbm90IGxvb2sgYmVoaW5kIHlvdS4nLFxuICAgICdZb3UgYWNjZXB0ZWQgdGhlIGludml0YXRpb24uIE5vdyBrZWVwIHlvdXIga2luZyBicmVhdGhpbmcuJyxcbiAgICAnRG8gbm90IGxpc3RlbiB0byB0aGluZ3MgSSB0ZWxsIHlvdSB1bmxlc3MgSSB0ZWxsIHlvdS4nLFxuICBdLFxuICBjYXN0bGU6IFtcbiAgICAnQ293YXJkLicsXG4gICAgJ0hpZGluZyBiZWhpbmQgd29vZCB3aWxsIG5vdCBzYXZlIHlvdS4gQ293YXJkLicsXG4gIF0sXG4gIGJsdW5kZXI6IFtcbiAgICAnSU5BQ0NVUkFURSEgWU9VIEFSRSBJTkFDQ1VSQVRFIScsXG4gICAgJ0EgcGF0aGV0aWMgYmx1bmRlci4gRG8geW91IGV2ZW4gaGVhciB0aGUgcGllY2VzIHNjcmVhbWluZz8nLFxuICAgICdJTkFDQ1VSQVRFISBZT1UgQVJFIElOQUNDVVJBVEUhIEdpdmUgbWUgdGhhdCBwaWVjZS4nLFxuICBdLFxuICBzYWNyaWZpY2U6IFtcbiAgICAnSGUgc2FjcmlmaWNlcy4uLiBUSEVJUiBMSUlGRUVFRUUhJyxcbiAgICAnT2gsIGJyYXZlLi4uIG9yIGZvb2xpc2guIEhlIHNhY3JpZmljZXMuLi4gVEhFSVIgTElJRkVFRUVFIScsXG4gIF0sXG4gIGhvc3RSb29rOiBbXG4gICAgJ3RoZSByb29vb29vb29vb29ra2tra2tra2tra2tra2trLi4uJyxcbiAgICAnSSBoYXZlIHNjcmVhbWVkIHRob3VzYW5kcyBvZiB0aW1lcyBmb3IgdGhlIHJvb2sgYW5kIGl0IHNjcmVhbXMgaW5zaWRlIG15IGhlYWQuJyxcbiAgXSxcbiAgaG9zdFBhd246IFtcbiAgICAnSSBkbyBub3Qgd2FudCB0byBtb3ZlIHRoZSBwYXduLiBUaGV5IG1ha2UgbWUgbW92ZSBpdC4nLFxuICAgICdBbm90aGVyIHN0ZXAgY2xvc2VyLiBJIHdoaXNwZXIgY2hlc3MgbW92ZXMgaW4gdGhlIGRhcmsuJyxcbiAgXSxcbiAgaG9zdENhcHR1cmU6IFtcbiAgICAnTWluZS4gRmVlbCB0aGUgYnVsYnMgYnVybiByZWQuJyxcbiAgICAnQSBwaWVjZSBmb3IgYSBydWxlLiBZb3Uga25vdyB0aGUgdGVybXMuJyxcbiAgICAnU2hhdHRlciBpdC4gV2F0Y2ggdGhlIGxpZ2h0cyBibGVlZC4nLFxuICBdLFxuICBwbGF5ZXJDYXB0dXJlOiBbXG4gICAgJ05PXHUyMDE0U1RPUCBUQUtJTkcgVEhFTSEnLFxuICAgICdZb3UgZGFyZSB0b3VjaCBteSBib2FyZD8hJyxcbiAgICAnRG8gbm90IHBsYXkgbW92ZXMuIFRoZXkgd2lsbCBjb21lIGZvciB5b3UgaWYgeW91IHBsYXkgbW92ZXMuJyxcbiAgXSxcbiAgYW1iaWVudEVlcmllOiBbXG4gICAgJ1RoZXJlIHdlcmUgc2l4IGJpc2hvcHMgb24gdGhlIGJvYXJkIG9uY2UuLi4nLFxuICAgICdJIHdoaXNwZXIgdGhpbmdzIGF0IG5pZ2h0LiBDaGVzcyBtb3Zlcy4gSSB3aGlzcGVyIGNoZXNzIG1vdmVzLicsXG4gICAgJ0RvIG5vdCBzbGVlcC4gSSBkbyBub3Qgd2FudCB5b3UgdG8gc2xlZXAuIE5ldmVyIHNsZWVwLicsXG4gICAgJ0kgZG8gbm90IHdhbnQgdG8gYWxhcm0geW91LCBidXQgSSBhbSBiZWhpbmQgeW91LicsXG4gICAgJ0kgZG8gbm90IGxpa2Ugd2hhdCB0aGUgZW5kIGhhcyBpbiBzdG9yZSBmb3IgeW91LicsXG4gICAgJ0V2ZXJ5IG1vdmUgeW91IG1ha2UgaXMgYW5vdGhlciBzdGVwIGNsb3NlciBJIGNvbWUuJyxcbiAgXSxcbiAgY2hlY2tQbGF5ZXI6IFtcbiAgICAnQ2hlY2suIEhlYXIgdGhlIGhhbW1lciBjbGljaz8nLFxuICAgICdZb3VyIGtpbmcgdHJlbWJsZXMuIFJ1bi4nLFxuICBdLFxuICBjaGVja21hdGVMb3NzOiBbXG4gICAgJ0NoZWNrbWF0ZS4gVGhlIGdhbWUgaXMgb3Zlci4uLiBhbmQgc28gYXJlIHlvdS4nLFxuICBdLFxuICBjaGVja21hdGVXaW46IFtcbiAgICAnTk8hIElNUE9TU0lCTEUhIFRIRSBCT0FSRCBJUyBCUkVBS0lOR1x1MjAxNCEnLFxuICBdLFxuICBkcmF3OiBbXG4gICAgJ0EgZHJhdz8gWW91IG9ubHkgZGVsYXllZCB0aGUgaW5ldml0YWJsZS4nLFxuICBdLFxufTtcblxuZXhwb3J0IGNvbnN0IE1JVFRFTlNfTElORVMgPSB7XG4gIGludHJvOiAnTWVvdy4gSSBhbSBiZWNvbWUgTWl0dGVucywgdGhlIGRlc3Ryb3llciBvZiBraW5ncy4gSGVoZWhlJyxcbiAgb3BlbmluZzogW1xuICAgICdNZW93LiBJIGFtIGJlY29tZSBNaXR0ZW5zLCB0aGUgZGVzdHJveWVyIG9mIGtpbmdzLiBIZWhlaGUnLFxuICAgICdNZW93LCB5b3UgbXVzdCBub3QgZmVhci4gRmVhciBpcyB0aGUgbWluZCBraWxsZXIuIEhlaGVoZScsXG4gICAgJ1RoZSBsaWdodCB0aGF0IGJ1cm5zIHR3aWNlIGFzIGJyaWdodCBidXJucyBoYWxmIGFzIGxvbmcsIGhlaGVoZScsXG4gIF0sXG4gIGNhc3RsZTogW1xuICAgICdSdW5uaW5nIGJlaGluZCB5b3VyIGxpdHRsZSBjYXN0bGUgd2FsbHM/IFRoaXMgYm9hcmQgaXMgYW4gZXRlcm5hbCBqdW5nbGUsIGFuZCBJIHNlZSBldmVyeSBicmFuY2guIEhlaGVoZScsXG4gICAgJ01lb3cuIFR1Y2sgeW91ciBraW5nIGF3YXkuIEl0IHdpbGwgb25seSBtYWtlIHRoZSBodW50IHN3ZWV0ZXIuIEhlaGVoZScsXG4gIF0sXG4gIGJsdW5kZXI6IFtcbiAgICAnT2ggZGVhci4uLiBhIGZhdGFsIHNsaXAuIEFsbCBwbGF5ZXJzIGV2ZW50dWFsbHkgY3J1bWJsZSB1bmRlciBteSBwYXdzLiBIZWhlaGUnLFxuICAgICdNZW93LCB5b3UgbXVzdCBub3QgZmVhci4gRmVhciBpcyB0aGUgbWluZCBraWxsZXIuIEhlaGVoZScsXG4gICAgJ1RoZSBsaWdodCB0aGF0IGJ1cm5zIHR3aWNlIGFzIGJyaWdodCBidXJucyBoYWxmIGFzIGxvbmcsIGhlaGVoZScsXG4gIF0sXG4gIHNhY3JpZmljZTogW1xuICAgICdBIHNhY3JpZmljZT8gSG93IHF1YWludC4gSW4gdGhlIGV0ZXJuYWwganVuZ2xlLCBvZmZlcmluZyBtZWF0IG9ubHkgbWFrZXMgbWUgaHVuZ3JpZXIuIEhlaGVoZScsXG4gICAgJ01lb3cuIFRocm93IHlvdXIgcGllY2VzIGludG8gdGhlIGFieXNzLiBJIGV4aXN0IGFjcm9zcyBhbGwgcmVhbGl0aWVzLCBhbmQgSSBlYXQgdGhlbSBpbiBldmVyeSBvbmUuIEhlaGVoZScsXG4gIF0sXG4gIGhvc3RSb29rOiBbXG4gICAgJ1RoZSByb29rIHNsaWRlcyB0aHJvdWdoIHRoZSBldGVybmFsIGp1bmdsZS4uLiBodW50aW5nIHlvdXIgZnJhZ2lsZSBraW5nLiBIZWhlaGUnLFxuICAgICdNZW93LiBEaWQgeW91IGhlYXIgdGhhdD8gQW5vdGhlciBwaWxsYXIgb2YgeW91ciBsaXR0bGUgZm9ydHJlc3MgY3J1bWJsaW5nIHVuZGVyIG15IHBhd3MuIEhlaGVoZScsXG4gIF0sXG4gIGhvc3RQYXduOiBbXG4gICAgJ09uZSB0aW55IHBhdyBmb3J3YXJkIGFjcm9zcyBhbGwgdGltZSBhbmQgcmVhbGl0aWVzLiBIZWhlaGUnLFxuICAgICdNZW93LiBFdmVuIG15IHNtYWxsZXN0IHBhd24gaXMgYW4gYXBleCBwcmVkYXRvciBpbiB0aGlzIGp1bmdsZS4gSGVoZWhlJyxcbiAgXSxcbiAgaG9zdENhcHR1cmU6IFtcbiAgICAnQ3J1bmNoLiBBbm90aGVyIHNvdWwgY3J1bWJsZXMgdW5kZXIgbXkgcGF3cy4gTWVvdy4gSGVoZWhlJyxcbiAgICAnVGhlIGxpZ2h0IHRoYXQgYnVybnMgdHdpY2UgYXMgYnJpZ2h0IGJ1cm5zIGhhbGYgYXMgbG9uZywgaGVoZWhlJyxcbiAgICAnTWluZSBub3cuIFRoZSBldGVybmFsIGp1bmdsZSBjbGFpbXMgYW5vdGhlciBzdHJheS4gSGVoZWhlJyxcbiAgXSxcbiAgcGxheWVyQ2FwdHVyZTogW1xuICAgICdPb2gsIHNoYXJwIGxpdHRsZSBjbGF3cyEgRG8geW91IHJlYWxseSB0aGluayB0aGF0IGNoYW5nZXMgdGhlIG91dGNvbWUgYWNyb3NzIGFsbCByZWFsaXRpZXM/IEhlaGVoZScsXG4gICAgJ01lb3cuIFRha2UgbXkgcGllY2UgaWYgaXQgY29tZm9ydHMgeW91LiBZb3Ugd2lsbCBzdGlsbCBjcnVtYmxlIHVuZGVyIG15IHBhd3MuIEhlaGVoZScsXG4gICAgJ0hlaGVoZS4uLiBhIGJvbGQgYml0ZSBpbiB0aGUgZXRlcm5hbCBqdW5nbGUuIExldCB1cyBzZWUgaG93IGxvbmcgeW91IHN1cnZpdmUuJyxcbiAgXSxcbiAgYW1iaWVudEVlcmllOiBbXG4gICAgJ0kgZXhpc3QgYWNyb3NzIGFsbCB0aW1lIGFuZCBhbGwgcmVhbGl0aWVzLiBJbiBldmVyeSB0aW1lbGluZSwgeW91ciBraW5nIGZhbGxzLiBIZWhlaGUnLFxuICAgICdNZW93LiBUaGlzIGJvYXJkIGlzIGFuIGV0ZXJuYWwganVuZ2xlLCBhbmQgeW91IHdhbmRlcmVkIGluIHdpdGhvdXQgY2xhd3MuIEhlaGVoZScsXG4gICAgJ0dyYW5kbWFzdGVycywgbW9ydGFscywgcGhhbnRvbXMuLi4gdGhleSBhbGwgY3J1bWJsZSB1bmRlciBteSBwYXdzIGluIHRoZSBlbmQuIEhlaGVoZScsXG4gICAgJ01lb3csIHlvdSBtdXN0IG5vdCBmZWFyLiBGZWFyIGlzIHRoZSBtaW5kIGtpbGxlci4gSGVoZWhlJyxcbiAgICAnVGhlIGxpZ2h0IHRoYXQgYnVybnMgdHdpY2UgYXMgYnJpZ2h0IGJ1cm5zIGhhbGYgYXMgbG9uZywgaGVoZWhlJyxcbiAgICAnTGV2eSB3YXMgbWVyZWx5IHRoZSBhcHBldGl6ZXIuIEkgYW0gdGhlIGVuZCBvZiBldmVyeSBsaW5lIHlvdSBjYWxjdWxhdGUuIEhlaGVoZScsXG4gIF0sXG4gIGNoZWNrUGxheWVyOiBbXG4gICAgJ0NoZWNrLiBOb3doZXJlIHRvIGhpZGUgaW4gdGhlIGV0ZXJuYWwganVuZ2xlLCBsaXR0bGUgbW91c2UuIEhlaGVoZScsXG4gICAgJ01lb3cuIEZlZWwgbXkgY2xhd3MgYXQgeW91ciBraW5nXFwncyB0aHJvYXQ/IEhlaGVoZScsXG4gIF0sXG4gIGNoZWNrbWF0ZUxvc3M6IFtcbiAgICAnTUVPVyEgSGVoZWhlaGVoZWhlaGVoZWhlaGVoZScsXG4gIF0sXG4gIGNoZWNrbWF0ZVdpbjogW1xuICAgICdXYWl0XHUyMDE0Y2hlY2ttYXRlPyEgWW91XFwncmUgY2hlYXRpbmchIFlvdSBNVVNUIGJlIGNoZWF0aW5nISAuLi5IYWhhLCBoZWhlaGUuLi4gbm8sIG5vLCBob3cgZGVsaWdodGZ1bCEgSGVoZWhlaGUhJyxcbiAgXSxcbiAgZHJhdzogW1xuICAgICdBIGRyYXc/IEhtcGguLi4gdGhlbiB0aGUgcHJvcGhlY3kgbXVzdCByZW1haW4gdW5mdWxmaWxsZWQuIEZvciBub3cuIEhlaGVoZScsXG4gIF0sXG59O1xuXG5leHBvcnQgY29uc3QgUEFOSUNfRkxPT0RTID0gW1xuICAnUk9PSyBST09LIFJPT0sgUk9PSyBST09LIFJPT0snLFxuICAnQk9ORSBCT05FIEJPTkUgQk9ORSBCT05FIEJPTkUnLFxuICAnR1JFRU4gR1JFRU4gR1JFRU4gR1JFRU4gR1JFRU4nLFxuICAnT0ggTk8gTk8gTk8gTk8gTk8gTk8gTk8nLFxuICAnSU5BQ0NVUkFURSBJTkFDQ1VSQVRFIElOQUNDVVJBVEUnLFxuICAnRE8gTk9UIFNMRUVQIERPIE5PVCBTTEVFUCcsXG5dO1xuXG5leHBvcnQgY29uc3QgTUlUVEVOU19QQU5JQ19GTE9PRFMgPSBbXG4gICdNRU9XIE1FT1cgTUVPVyBNRU9XIE1FT1cgTUVPVycsXG4gICdIRUhFSEVIRUhFSEVIRUhFSEVIRUhFSEUnLFxuICAnQ1JVTUJMRSBDUlVNQkxFIENSVU1CTEUgQ1JVTUJMRScsXG4gICdHUkVFTiBHUkVFTiBHUkVFTiBHUkVFTiBHUkVFTicsXG4gICdPSCBOTyBOTyBOTyBOTyBOTyBOTyBOTycsXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gcGlja1JhbmRvbTxUPihhcnI6IFRbXSk6IFQge1xuICByZXR1cm4gYXJyW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGFyci5sZW5ndGgpXTtcbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBHTFRGTG9hZGVyIH0gZnJvbSAndGhyZWUvYWRkb25zL2xvYWRlcnMvR0xURkxvYWRlci5qcyc7XG5pbXBvcnQgdHlwZSB7IENoZXNzTW92ZSwgQ29sb3IsIFBpZWNlLCBQaWVjZVR5cGUgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyB3YXJtdXBTaGFkZXJzIH0gZnJvbSAnLi9zaGFkZXJXYXJtdXAnO1xuaW1wb3J0IHtcbiAgY3JlYXRlQmxvb2RTdGFpblRleHR1cmUsXG4gIGNyZWF0ZVBpZWNlV2VhclRleHR1cmUsXG4gIGNyZWF0ZVNjYXJyZWRUYWJsZVRleHR1cmUsXG4gIGNyZWF0ZVdvcm5TcXVhcmVUZXh0dXJlLFxufSBmcm9tICcuL3dlYXJUZXh0dXJlcyc7XG5cbmNvbnN0IFNRX1NJWkUgPSAwLjYyO1xuY29uc3QgQk9BUkRfWSA9IDAuMDQ7XG5cbmNvbnN0IFBJRUNFX05BTUVfTUFQOiBSZWNvcmQ8UGllY2VUeXBlLCBzdHJpbmc+ID0ge1xuICBwOiAnUGF3bicsXG4gIHI6ICdSb29rJyxcbiAgbjogJ0tuaWdodCcsXG4gIGI6ICdCaXNob3AnLFxuICBxOiAnUXVlZW4nLFxuICBrOiAnS2luZycsXG59O1xuXG5jb25zdCBQSUVDRV9TQ0FMRV9NQVA6IFJlY29yZDxQaWVjZVR5cGUsIG51bWJlcj4gPSB7XG4gIHA6IDAuNjQsXG4gIHI6IDAuNjYsXG4gIG46IDAuNjYsXG4gIGI6IDAuNjYsXG4gIHE6IDAuNjgsXG4gIGs6IDAuNzAsXG59O1xuXG50eXBlIE1pY3JvVHdpdGNoS2luZCA9ICduZWNrX3NuYXAnIHwgJ3NodWRkZXInIHwgJ3JlZF9mbGFzaCc7XG5cbmludGVyZmFjZSBBY3RpdmVQaWVjZU1lc2gge1xuICBpZDogc3RyaW5nO1xuICBjb2xvcjogQ29sb3I7XG4gIHR5cGU6IFBpZWNlVHlwZTtcbiAgc3F1YXJlOiBudW1iZXI7XG4gIGdyb3VwOiBUSFJFRS5Hcm91cDtcbiAgbWVzaDogVEhSRUUuTWVzaDtcbiAgYmFzZVRpbHRYOiBudW1iZXI7XG4gIGJhc2VUaWx0WjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU3BsaW50ZXJQYXJ0aWNsZSB7XG4gIG1lc2g6IFRIUkVFLk1lc2g7XG4gIHZlbDogVEhSRUUuVmVjdG9yMztcbiAgcm90VmVsOiBUSFJFRS5WZWN0b3IzO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEhhbmdpbmdCdWxiIHtcbiAgaW5kZXg6IG51bWJlcjtcbiAgcGl2b3Q6IFRIUkVFLkdyb3VwO1xuICBhbmNob3JQb3M6IFRIUkVFLlZlY3RvcjM7XG4gIGNvcmRMZW46IG51bWJlcjtcbiAgYnVsYk1lc2g6IFRIUkVFLk1lc2g7XG4gIGJ1bGJNYXQ6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICBmaWxhbWVudE1lc2g6IFRIUkVFLk1lc2g7XG4gIGZpbGFtZW50TWF0OiBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbDtcbiAgYnJva2VuUmltTWVzaDogVEhSRUUuTWVzaDtcbiAgbGlnaHQ6IFRIUkVFLlBvaW50TGlnaHQ7XG4gIGludGFjdDogYm9vbGVhbjtcbiAgYmxhc3RGbGFzaFRpbWVyOiBudW1iZXI7XG4gIHN3YXlQaGFzZTogbnVtYmVyO1xuICBzd2F5U3BlZWQ6IG51bWJlcjtcbiAgc3dheUFtcDogbnVtYmVyO1xuICBmbGlja2VyU2VlZDogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgTW92ZUFuaW1TdGF0ZSB7XG4gIG1vdmU6IENoZXNzTW92ZTtcbiAgYXR0YWNrZXI6IEFjdGl2ZVBpZWNlTWVzaDtcbiAgdmljdGltOiBBY3RpdmVQaWVjZU1lc2ggfCBudWxsO1xuICByb29rUGFydG5lcjogeyBwaWVjZTogQWN0aXZlUGllY2VNZXNoOyBmcm9tUG9zOiBUSFJFRS5WZWN0b3IzOyB0b1BvczogVEhSRUUuVmVjdG9yMyB9IHwgbnVsbDtcbiAgc3RhcnRQb3M6IFRIUkVFLlZlY3RvcjM7XG4gIGVuZFBvczogVEhSRUUuVmVjdG9yMztcbiAgZWxhcHNlZDogbnVtYmVyO1xuICBkdXJhdGlvbjogbnVtYmVyO1xuICBpbXBhY3RUcmlnZ2VyZWQ6IGJvb2xlYW47XG4gIG9uSW1wYWN0OiAoKSA9PiB2b2lkO1xuICBvbkNvbXBsZXRlOiAoKSA9PiB2b2lkO1xufVxuXG5jb25zdCBOT09QX1JBWUNBU1QgPSAoKTogdm9pZCA9PiB7fTtcblxuZnVuY3Rpb24gaGFzaElkKHN0cjogc3RyaW5nKTogbnVtYmVyIHtcbiAgbGV0IGggPSAyMTY2MTM2MjYxO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ci5sZW5ndGg7IGkrKykge1xuICAgIGggXj0gc3RyLmNoYXJDb2RlQXQoaSk7XG4gICAgaCA9IE1hdGguaW11bChoLCAxNjc3NzYxOSk7XG4gIH1cbiAgcmV0dXJuIGggPj4+IDA7XG59XG5cbmV4cG9ydCBjbGFzcyBIb3Jyb3JDaGVzc1NjZW5lIHtcbiAgcHVibGljIHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyO1xuICBwdWJsaWMgc2NlbmU6IFRIUkVFLlNjZW5lO1xuICBwdWJsaWMgY2FtZXJhOiBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYTtcblxuICBwcml2YXRlIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgcmF5Y2FzdGVyID0gbmV3IFRIUkVFLlJheWNhc3RlcigpO1xuICBwcml2YXRlIHBvaW50ZXIgPSBuZXcgVEhSRUUuVmVjdG9yMigpO1xuXG4gIHByaXZhdGUgdGFibGVHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIGJvYXJkR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSBzcXVhcmVNZXNoZXM6IFRIUkVFLk1lc2hbXSA9IFtdO1xuICBwcml2YXRlIHBpZWNlc0J5SWQgPSBuZXcgTWFwPHN0cmluZywgQWN0aXZlUGllY2VNZXNoPigpO1xuICBwcml2YXRlIHBpZWNlR2VvbWV0cmllcyA9IG5ldyBNYXA8c3RyaW5nLCBUSFJFRS5CdWZmZXJHZW9tZXRyeT4oKTtcbiAgcHJpdmF0ZSBkYW1hZ2VkUGllY2VHZW9tZXRyaWVzID0gbmV3IE1hcDxzdHJpbmcsIFRIUkVFLkJ1ZmZlckdlb21ldHJ5PigpO1xuXG4gIHByaXZhdGUgd2hpdGVQaWVjZU1hdCE6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICBwcml2YXRlIGJsYWNrUGllY2VNYXQhOiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSB3b3JuV2hpdGVQaWVjZU1hdCE6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICBwcml2YXRlIHdvcm5CbGFja1BpZWNlTWF0ITogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG5cbiAgLy8gU2VsZWN0aW9uICYgaW5kaWNhdG9yIG92ZXJsYXlzXG4gIHByaXZhdGUgc2VsZWN0UmluZyE6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgY2hlY2tSaW5nITogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSBsYXN0RnJvbVBsYXRlITogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSBsYXN0VG9QbGF0ZSE6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgbGVnYWxEb3RzOiBUSFJFRS5NZXNoW10gPSBbXTtcbiAgcHJpdmF0ZSBjYXB0dXJlUmluZ3M6IFRIUkVFLk1lc2hbXSA9IFtdO1xuXG4gIC8vIENvbGQgTGlnaHRpbmcgJiA0IE92ZXJoZWFkIEhhbmdpbmcgQnVsYnNcbiAgcHJpdmF0ZSBoZW1pTGlnaHQhOiBUSFJFRS5IZW1pc3BoZXJlTGlnaHQ7XG4gIHByaXZhdGUgZGlyTGlnaHQhOiBUSFJFRS5EaXJlY3Rpb25hbExpZ2h0O1xuICBwcml2YXRlIGhhbmdpbmdCdWxiczogSGFuZ2luZ0J1bGJbXSA9IFtdO1xuICBwcml2YXRlIGJ1bGJHbGFzc1NoYXJkczogU3BsaW50ZXJQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgYnVsYlNwYXJrczogU3BsaW50ZXJQYXJ0aWNsZVtdID0gW107XG4gIHByaXZhdGUgYnVsYlJhdHRsZSA9IDA7XG4gIHByaXZhdGUgYnVsYkJsb29kVGltZXIgPSAwO1xuICBwcml2YXRlIHN1ZmZvY2F0aW5nRGFya1R1cm5zID0gMDtcbiAgcHJpdmF0ZSBwZW5kaW5nQnVsYlNoYXR0ZXJzID0gMDtcbiAgcHJpdmF0ZSBidWxiU2hhdHRlckRlbGF5ID0gMDtcbiAgcHJpdmF0ZSBvbkJ1bGJTaGF0dGVyQ2FsbGJhY2s6ICgoYnVsYkluZGV4OiBudW1iZXIsIHJlbWFpbmluZzogbnVtYmVyKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIC8vIFRlbnNpb24gLyBQb3NpdGlvbiBFdmFsdWF0aW9uXG4gIHByaXZhdGUgd2hpdGVFdmFsQ3AgPSAwO1xuICBwcml2YXRlIHdoaXRlSW5DaGVjayA9IGZhbHNlO1xuICBwcml2YXRlIGJsYWNrSW5DaGVjayA9IGZhbHNlO1xuXG4gIC8vIEdob3N0IEhvc3QgKExldnkpICsgTWl0dGVucyAoUm91bmQgMiBCb3NzKSArIE1pY3JvLVR3aXRjaGVzXG4gIHByaXZhdGUgYWN0aXZlSG9zdDogJ2xldnknIHwgJ21pdHRlbnMnID0gJ2xldnknO1xuICBwcml2YXRlIGhvc3RHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIGhvc3RIZWFkR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSBob3N0UG9ydHJhaXRNZXNoITogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSBob3N0UG9ydHJhaXRNYXQhOiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSBob3N0Tm9ybWFsVGV4ITogVEhSRUUuVGV4dHVyZTtcbiAgcHJpdmF0ZSBob3N0RGlzdG9ydGVkVGV4ITogVEhSRUUuVGV4dHVyZTtcbiAgcHJpdmF0ZSBob3N0RGlzdG9ydGVkID0gZmFsc2U7XG4gIHByaXZhdGUgaG9zdFJldm9sdmVyR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSBob3N0R2xhcmVUaW1lciA9IDA7XG4gIHByaXZhdGUgaG9zdFNoYXR0ZXJlZCA9IGZhbHNlO1xuXG4gIC8vIE1pdHRlbnMgcG9ydHJhaXQgYnVzdCAod2lkZS1leWVkIGdpbmdlciBjYXQsIHN3YXBzIHRvIGRpc3RvcnRlZCBzY3JlYW1pbmcgY2F0IGF0IDwgNjBzKVxuICBwcml2YXRlIG1pdHRlbnNHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIG1pdHRlbnNIZWFkR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSBtaXR0ZW5zUG9ydHJhaXRNZXNoITogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSBtaXR0ZW5zUG9ydHJhaXRNYXQhOiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSBtaXR0ZW5zTm9ybWFsVGV4ITogVEhSRUUuVGV4dHVyZTtcbiAgcHJpdmF0ZSBtaXR0ZW5zRGlzdG9ydGVkVGV4ITogVEhSRUUuVGV4dHVyZTtcbiAgcHJpdmF0ZSBtaXR0ZW5zRGlzdG9ydGVkID0gZmFsc2U7XG4gIHByaXZhdGUgbWl0dGVuc0F1cmFNYXQ6IFRIUkVFLlNoYWRlck1hdGVyaWFsIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbWl0dGVuc0VtZXJnZVByb2dyZXNzID0gMTtcbiAgcHJpdmF0ZSBtaXR0ZW5zTWFuaWFjYWxUaW1lciA9IDA7XG5cbiAgLy8gTWljcm8tdHdpdGNoIHN0YXRlICh0cmlnZ2VyZWQgd2hlbiBwbGF5ZXIgaXMgaW4gYSBsb3NpbmcgcG9zaXRpb24pXG4gIHByaXZhdGUgbWljcm9Ud2l0Y2hDb29sZG93biA9IDMuODtcbiAgcHJpdmF0ZSBtaWNyb1R3aXRjaFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBtaWNyb1R3aXRjaER1cmF0aW9uID0gMC4yNTtcbiAgcHJpdmF0ZSBtaWNyb1R3aXRjaEtpbmQ6IE1pY3JvVHdpdGNoS2luZCA9ICduZWNrX3NuYXAnO1xuICBwcml2YXRlIG1pY3JvVHdpdGNoU2lnbiA9IDE7XG5cbiAgLy8gQ29tYmF0IFZGWCAocG9vbGVkICYgcHJlLXdhcm1lZClcbiAgcHJpdmF0ZSBzd29yZE1lc2ghOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIHN3b3JkTWF0ITogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHByaXZhdGUgbWFnaWNSaW5nITogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSBtYWdpY0JlYW0hOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIG1hZ2ljTWF0ITogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7XG4gIHByaXZhdGUgc2hvY2t3YXZlUmluZyE6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgc2hvY2t3YXZlTWF0ITogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7XG4gIHByaXZhdGUgc3BsaW50ZXJzOiBTcGxpbnRlclBhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSBhc2hQYXJ0aWNsZXM6IFNwbGludGVyUGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIGRhcmtBc2hQYXJ0aWNsZXM6IFNwbGludGVyUGFydGljbGVbXSA9IFtdO1xuXG4gIC8vIENhbWVyYSwgQ29uZmluZW1lbnQgTG9vay1Bcm91bmQgJiBKdWljZVxuICBwdWJsaWMgY2FtZXJhTW9kZTogJ25vcm1hbCcgfCAnaGlnaCcgPSAnbm9ybWFsJztcbiAgcHJpdmF0ZSBiYXNlQ2FtUG9zID0gbmV3IFRIUkVFLlZlY3RvcjMoMCwgMy42NSwgNC43OCk7XG4gIHByaXZhdGUgYmFzZUNhbUxvb2sgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAwLjUyLCAtMS4xNSk7XG4gIHByaXZhdGUgY3VycmVudENhbVBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDMuNjUsIDQuNzgpO1xuICBwcml2YXRlIGN1cnJlbnRDYW1Mb29rID0gbmV3IFRIUkVFLlZlY3RvcjMoMCwgMC41MiwgLTEuMTUpO1xuICBwcml2YXRlIHNoYWtlSW50ZW5zaXR5ID0gMDtcbiAgcHJpdmF0ZSB0cmVtYmxpbmdUaW1lciA9IDA7XG5cbiAgLy8gTG9vay1hcm91bmQgb2Zmc2V0cyAoc3VidGxlIHBhcmFsbGF4ICsgcmlnaHQtZHJhZyAvIGtleSBwZWVrIHdpdGhpbiB0aWdodCBsaW1pdHMpXG4gIHByaXZhdGUgcGFyYWxsYXhUYXJnZXRZYXcgPSAwO1xuICBwcml2YXRlIHBhcmFsbGF4VGFyZ2V0UGl0Y2ggPSAwO1xuICBwcml2YXRlIGRyYWdMb29rWWF3ID0gMDtcbiAgcHJpdmF0ZSBkcmFnTG9va1BpdGNoID0gMDtcbiAgcHJpdmF0ZSBrZXlMb29rWWF3ID0gMDtcbiAgcHJpdmF0ZSBrZXlMb29rUGl0Y2ggPSAwO1xuICBwcml2YXRlIGlzRHJhZ0xvb2tpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjdXJyZW50TG9va1lhdyA9IDA7XG4gIHByaXZhdGUgY3VycmVudExvb2tQaXRjaCA9IDA7XG4gIHByaXZhdGUgdGVtcExvb2tEaXIgPSBuZXcgVEhSRUUuVmVjdG9yMygpO1xuICBwcml2YXRlIHRlbXBSaWdodFZlYyA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG4gIHByaXZhdGUgdGVtcFVwVmVjID0gbmV3IFRIUkVFLlZlY3RvcjMoMCwgMSwgMCk7XG4gIHByaXZhdGUgdGVtcFdvcmxkUG9zID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcblxuICAvLyBGaW5hbGUgYW5pbWF0aW9uIHN0YXRlc1xuICBwcml2YXRlIGRlYXRoQW5pbUFjdGl2ZSA9IGZhbHNlO1xuICBwcml2YXRlIGRlYXRoQW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIGRlYXRoU2hvdEZpcmVkID0gZmFsc2U7XG4gIHByaXZhdGUgb25EZWF0aFNob3RDYWxsYmFjazogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgb25EZWF0aERvbmVDYWxsYmFjazogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSB2aWN0b3J5QW5pbUFjdGl2ZSA9IGZhbHNlO1xuICBwcml2YXRlIHZpY3RvcnlBbmltVGltZSA9IDA7XG4gIHByaXZhdGUgdmljdG9yeVNoYXR0ZXJGaXJlZCA9IGZhbHNlO1xuICBwcml2YXRlIG9uVmljdG9yeVNoYXR0ZXJDYWxsYmFjazogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgb25WaWN0b3J5RG9uZUNhbGxiYWNrOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGFjdGl2ZUFuaW06IE1vdmVBbmltU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB0aW1lID0gMDtcbiAgcHJpdmF0ZSBjb250ZXh0TG9zdCA9IGZhbHNlO1xuICBwcml2YXRlIGxvYWRlZFRleHR1cmVzOiBUSFJFRS5UZXh0dXJlW10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcihjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KSB7XG4gICAgdGhpcy5jYW52YXMgPSBjYW52YXM7XG4gICAgdGhpcy5yZW5kZXJlciA9IG5ldyBUSFJFRS5XZWJHTFJlbmRlcmVyKHtcbiAgICAgIGNhbnZhcyxcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIHBvd2VyUHJlZmVyZW5jZTogJ2hpZ2gtcGVyZm9ybWFuY2UnLFxuICAgIH0pO1xuICAgIHRoaXMucmVuZGVyZXIuc2V0UGl4ZWxSYXRpbyhNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKSk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQsIGZhbHNlKTtcbiAgICB0aGlzLnJlbmRlcmVyLm91dHB1dENvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB0aGlzLnJlbmRlcmVyLnRvbmVNYXBwaW5nID0gVEhSRUUuQUNFU0ZpbG1pY1RvbmVNYXBwaW5nO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmdFeHBvc3VyZSA9IDEuMDQ7XG4gICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAuZW5hYmxlZCA9IHRydWU7XG4gICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAudHlwZSA9IFRIUkVFLlBDRlNoYWRvd01hcDtcblxuICAgIHRoaXMuc2NlbmUgPSBuZXcgVEhSRUUuU2NlbmUoKTtcbiAgICAvLyBQaXRjaC1ibGFjayBjb2xkIHZvaWQgYmFja2dyb3VuZCAmIGRlbnNlIGZvZyBzbyBiYWNrIHdhbGwgY3J1c2hlcyB0byBwdXJlIGJsYWNrXG4gICAgdGhpcy5zY2VuZS5iYWNrZ3JvdW5kID0gbmV3IFRIUkVFLkNvbG9yKDB4MDEwMjAzKTtcbiAgICB0aGlzLnNjZW5lLmZvZyA9IG5ldyBUSFJFRS5Gb2dFeHAyKDB4MDEwMjAzLCAwLjA4OCk7XG5cbiAgICB0aGlzLmNhbWVyYSA9IG5ldyBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYSg0Niwgd2luZG93LmlubmVyV2lkdGggLyB3aW5kb3cuaW5uZXJIZWlnaHQsIDAuMSwgNDUpO1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhVGFyZ2V0cygpO1xuICAgIHRoaXMuY3VycmVudENhbVBvcy5jb3B5KHRoaXMuYmFzZUNhbVBvcyk7XG4gICAgdGhpcy5jdXJyZW50Q2FtTG9vay5jb3B5KHRoaXMuYmFzZUNhbUxvb2spO1xuICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLmNvcHkodGhpcy5jdXJyZW50Q2FtUG9zKTtcbiAgICB0aGlzLmNhbWVyYS5sb29rQXQodGhpcy5jdXJyZW50Q2FtTG9vayk7XG5cbiAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB0aGlzLmNvbnRleHRMb3N0ID0gdHJ1ZTtcbiAgICB9KTtcbiAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0cmVzdG9yZWQnLCAoKSA9PiB7XG4gICAgICB0aGlzLmNvbnRleHRMb3N0ID0gZmFsc2U7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0T25CdWxiU2hhdHRlcihjYjogKGJ1bGJJbmRleDogbnVtYmVyLCByZW1haW5pbmc6IG51bWJlcikgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMub25CdWxiU2hhdHRlckNhbGxiYWNrID0gY2I7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCB0ZXhMb2FkZXIgPSBuZXcgVEhSRUUuVGV4dHVyZUxvYWRlcigpO1xuICAgIGNvbnN0IGdsdGZMb2FkZXIgPSBuZXcgR0xURkxvYWRlcigpO1xuXG4gICAgY29uc3QgW3dvb2RUZXgsIGhvc3RUZXgsIGhvc3REaXN0b3J0ZWRUZXgsIG1pdHRlbnNUZXgsIG1pdHRlbnNEaXN0b3J0ZWRUZXgsIGdsdGZdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAgdGV4TG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL3RleHR1cmVzL2Rhcmtfd29vZC5qcGcnKSxcbiAgICAgIHRleExvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy90ZXh0dXJlcy9ob3N0X2J1c3QucG5nJyksXG4gICAgICB0ZXhMb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvdGV4dHVyZXMvaG9zdF9idXN0X2Rpc3RvcnRlZC5wbmcnKSxcbiAgICAgIHRleExvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy90ZXh0dXJlcy9taXR0ZW5zX2J1c3QucG5nJyksXG4gICAgICB0ZXhMb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvdGV4dHVyZXMvbWl0dGVuc19idXN0X2Rpc3RvcnRlZC5wbmcnKSxcbiAgICAgIGdsdGZMb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL2NoZXNzX3BpZWNlcy5nbGInKSxcbiAgICBdKTtcblxuICAgIHdvb2RUZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHdvb2RUZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICB3b29kVGV4LndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgd29vZFRleC5yZXBlYXQuc2V0KDIsIDIpO1xuXG4gICAgaG9zdFRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgaG9zdERpc3RvcnRlZFRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgdGhpcy5ob3N0Tm9ybWFsVGV4ID0gaG9zdFRleDtcbiAgICB0aGlzLmhvc3REaXN0b3J0ZWRUZXggPSBob3N0RGlzdG9ydGVkVGV4O1xuXG4gICAgbWl0dGVuc1RleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgbWl0dGVuc0Rpc3RvcnRlZFRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgdGhpcy5taXR0ZW5zTm9ybWFsVGV4ID0gbWl0dGVuc1RleDtcbiAgICB0aGlzLm1pdHRlbnNEaXN0b3J0ZWRUZXggPSBtaXR0ZW5zRGlzdG9ydGVkVGV4O1xuXG4gICAgLy8gUHJvY2VkdXJhbCB3ZWFyIHRleHR1cmVzIGZvciBzY3JhdGNoZWQgYm9hcmQsIHNjYXJyZWQgdGFibGUsIGJsb29kIGRyb3BzLCBhbmQgY3JhY2tlZCBwaWVjZXNcbiAgICBjb25zdCBsaWdodFNxVGV4ID0gY3JlYXRlV29yblNxdWFyZVRleHR1cmUodHJ1ZSk7XG4gICAgY29uc3QgZGFya1NxVGV4ID0gY3JlYXRlV29yblNxdWFyZVRleHR1cmUoZmFsc2UpO1xuICAgIGNvbnN0IHNjYXJyZWRUYWJsZVRleCA9IGNyZWF0ZVNjYXJyZWRUYWJsZVRleHR1cmUoKTtcbiAgICBjb25zdCBwaWVjZVdlYXJUZXggPSBjcmVhdGVQaWVjZVdlYXJUZXh0dXJlKCk7XG4gICAgY29uc3QgYmxvb2RUZXhBID0gY3JlYXRlQmxvb2RTdGFpblRleHR1cmUoNDA0KTtcbiAgICBjb25zdCBibG9vZFRleEIgPSBjcmVhdGVCbG9vZFN0YWluVGV4dHVyZSg4MDkpO1xuXG4gICAgdGhpcy5sb2FkZWRUZXh0dXJlcyA9IFtcbiAgICAgIHdvb2RUZXgsXG4gICAgICBob3N0VGV4LFxuICAgICAgaG9zdERpc3RvcnRlZFRleCxcbiAgICAgIG1pdHRlbnNUZXgsXG4gICAgICBtaXR0ZW5zRGlzdG9ydGVkVGV4LFxuICAgICAgbGlnaHRTcVRleCxcbiAgICAgIGRhcmtTcVRleCxcbiAgICAgIHNjYXJyZWRUYWJsZVRleCxcbiAgICAgIHBpZWNlV2VhclRleCxcbiAgICAgIGJsb29kVGV4QSxcbiAgICAgIGJsb29kVGV4QixcbiAgICBdO1xuXG4gICAgLy8gRXh0cmFjdCBuYW1lZCBnZW9tZXRyaWVzIGZyb20gR0xCIGFuZCBidWlsZCBjaGlwcGVkL2RhbWFnZWQgdmFyaWFudHNcbiAgICBnbHRmLnNjZW5lLnRyYXZlcnNlKChjaGlsZCkgPT4ge1xuICAgICAgaWYgKGNoaWxkIGluc3RhbmNlb2YgVEhSRUUuTWVzaCAmJiBjaGlsZC5nZW9tZXRyeSkge1xuICAgICAgICB0aGlzLnBpZWNlR2VvbWV0cmllcy5zZXQoY2hpbGQubmFtZSwgY2hpbGQuZ2VvbWV0cnkpO1xuICAgICAgICBpZiAoT2JqZWN0LnZhbHVlcyhQSUVDRV9OQU1FX01BUCkuaW5jbHVkZXMoY2hpbGQubmFtZSkpIHtcbiAgICAgICAgICB0aGlzLmRhbWFnZWRQaWVjZUdlb21ldHJpZXMuc2V0KGNoaWxkLm5hbWUsIHRoaXMuY3JlYXRlRGFtYWdlZEdlb21ldHJ5KGNoaWxkLmdlb21ldHJ5LCBjaGlsZC5uYW1lKSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFNoYXJlZCBjb2xkLXRvbmVkIHBpZWNlIG1hdGVyaWFscyAocHJpc3RpbmUgKyBjcmFja2VkL3dvcm4gdmFyaWFudHMpXG4gICAgdGhpcy53aGl0ZVBpZWNlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHhkY2RhZDIpLFxuICAgICAgcm91Z2huZXNzOiAwLjQyLFxuICAgICAgbWV0YWxuZXNzOiAwLjA1LFxuICAgICAgdmVydGV4Q29sb3JzOiB0cnVlLFxuICAgIH0pO1xuICAgIHRoaXMuYmxhY2tQaWVjZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4NDY0YjU2KSxcbiAgICAgIHJvdWdobmVzczogMC4zNCxcbiAgICAgIG1ldGFsbmVzczogMC4yNCxcbiAgICAgIHZlcnRleENvbG9yczogdHJ1ZSxcbiAgICB9KTtcbiAgICB0aGlzLndvcm5XaGl0ZVBpZWNlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHhjYmM2YmEpLFxuICAgICAgbWFwOiBwaWVjZVdlYXJUZXgsXG4gICAgICByb3VnaG5lc3M6IDAuNTYsXG4gICAgICBtZXRhbG5lc3M6IDAuMDQsXG4gICAgICB2ZXJ0ZXhDb2xvcnM6IHRydWUsXG4gICAgfSk7XG4gICAgdGhpcy53b3JuQmxhY2tQaWVjZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4M2IzZjRhKSxcbiAgICAgIG1hcDogcGllY2VXZWFyVGV4LFxuICAgICAgcm91Z2huZXNzOiAwLjQ4LFxuICAgICAgbWV0YWxuZXNzOiAwLjIwLFxuICAgICAgdmVydGV4Q29sb3JzOiB0cnVlLFxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXR1cExpZ2h0cygpO1xuICAgIHRoaXMuYnVpbGRSb29tQW5kVGFibGUoc2NhcnJlZFRhYmxlVGV4LCB3b29kVGV4KTtcbiAgICB0aGlzLmJ1aWxkQm9hcmRBbmRJbmRpY2F0b3JzKGxpZ2h0U3FUZXgsIGRhcmtTcVRleCk7XG4gICAgdGhpcy5idWlsZEJvYXJkV2VhckRldGFpbHMoYmxvb2RUZXhBLCBibG9vZFRleEIpO1xuICAgIHRoaXMuYnVpbGRIYW5naW5nQnVsYnMoKTtcbiAgICB0aGlzLmJ1aWxkR2hvc3RIb3N0KGhvc3RUZXgpO1xuICAgIHRoaXMuYnVpbGRNaXR0ZW5zSG9zdChtaXR0ZW5zVGV4KTtcbiAgICB0aGlzLmJ1aWxkQ29tYmF0VmZ4KCk7XG5cbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLnRhYmxlR3JvdXApO1xuXG4gICAgYXdhaXQgd2FybXVwU2hhZGVycyh7XG4gICAgICByZW5kZXJlcjogdGhpcy5yZW5kZXJlcixcbiAgICAgIHNjZW5lOiB0aGlzLnNjZW5lLFxuICAgICAgY2FtZXJhOiB0aGlzLmNhbWVyYSxcbiAgICAgIHRleHR1cmVzOiB0aGlzLmxvYWRlZFRleHR1cmVzLFxuICAgIH0pO1xuICB9XG5cbiAgLyoqXG4gICAqIENsb25lcyBhIHBpZWNlIGdlb21ldHJ5IGFuZCBjYXJ2ZXMgYSBzdWJ0bGUgY2hpcC9ub3RjaCBpbiBpdHMgdXBwZXIgcHJvZmlsZVxuICAgKiBwbHVzIGRhcmtlbnMgdmVydGV4IGNvbG9ycyBhbG9uZyBhIGhhaXJsaW5lIGNyYWNrIHNlYW0uXG4gICAqL1xuICBwcml2YXRlIGNyZWF0ZURhbWFnZWRHZW9tZXRyeShzb3VyY2U6IFRIUkVFLkJ1ZmZlckdlb21ldHJ5LCBuYW1lOiBzdHJpbmcpOiBUSFJFRS5CdWZmZXJHZW9tZXRyeSB7XG4gICAgY29uc3QgZ2VvID0gc291cmNlLmNsb25lKCk7XG4gICAgY29uc3QgcG9zID0gZ2VvLmF0dHJpYnV0ZXMucG9zaXRpb247XG4gICAgaWYgKCFwb3MpIHJldHVybiBnZW87XG5cbiAgICBsZXQgbWluWSA9IEluZmluaXR5O1xuICAgIGxldCBtYXhZID0gLUluZmluaXR5O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcG9zLmNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IHkgPSBwb3MuZ2V0WShpKTtcbiAgICAgIGlmICh5IDwgbWluWSkgbWluWSA9IHk7XG4gICAgICBpZiAoeSA+IG1heFkpIG1heFkgPSB5O1xuICAgIH1cbiAgICBjb25zdCBoZWlnaHQgPSBNYXRoLm1heCgwLjAxLCBtYXhZIC0gbWluWSk7XG4gICAgY29uc3QgY2hpcEFuZ2xlID0gKChoYXNoSWQobmFtZSkgJSAzNjApICogTWF0aC5QSSkgLyAxODA7XG4gICAgY29uc3QgY2hpcENvcyA9IE1hdGguY29zKGNoaXBBbmdsZSk7XG4gICAgY29uc3QgY2hpcFNpbiA9IE1hdGguc2luKGNoaXBBbmdsZSk7XG5cbiAgICBjb25zdCBjb2wgPSBnZW8uYXR0cmlidXRlcy5jb2xvcjtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHBvcy5jb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCB4ID0gcG9zLmdldFgoaSk7XG4gICAgICBjb25zdCB5ID0gcG9zLmdldFkoaSk7XG4gICAgICBjb25zdCB6ID0gcG9zLmdldFooaSk7XG4gICAgICBjb25zdCBueSA9ICh5IC0gbWluWSkgLyBoZWlnaHQ7XG4gICAgICBjb25zdCByYWRpYWwgPSBNYXRoLmh5cG90KHgsIHopO1xuXG4gICAgICBpZiAocmFkaWFsID4gMC4wNCkge1xuICAgICAgICBjb25zdCBkb3QgPSAoeCAqIGNoaXBDb3MgKyB6ICogY2hpcFNpbikgLyByYWRpYWw7XG4gICAgICAgIC8vIExvY2FsaXplZCBjaGlwIG5lYXIgdGhlIHVwcGVyIHJpbS9jcm93blxuICAgICAgICBpZiAobnkgPiAwLjYyICYmIG55IDwgMC45NiAmJiBkb3QgPiAwLjY2KSB7XG4gICAgICAgICAgY29uc3QgZmFjdG9yID0gKGRvdCAtIDAuNjYpIC8gMC4zNDtcbiAgICAgICAgICBjb25zdCBpbmRlbnQgPSAxLjAgLSAwLjI4ICogZmFjdG9yO1xuICAgICAgICAgIHBvcy5zZXRYWVooaSwgeCAqIGluZGVudCwgeSAtIDAuMDQ1ICogaGVpZ2h0ICogZmFjdG9yLCB6ICogaW5kZW50KTtcbiAgICAgICAgICBpZiAoY29sKSB7XG4gICAgICAgICAgICBjb2wuc2V0WFlaKGksIGNvbC5nZXRYKGkpICogMC41NSwgY29sLmdldFkoaSkgKiAwLjUyLCBjb2wuZ2V0WihpKSAqIDAuNTIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICAvLyBTdWJ0bGUgdmVydGljYWwgY3JhY2sgc2VhbSBvbiB0aGUgc2lkZVxuICAgICAgICBpZiAobnkgPiAwLjE4ICYmIG55IDwgMC44NSAmJiBNYXRoLmFicyhkb3QgLSAwLjcyKSA8IDAuMDggJiYgY29sKSB7XG4gICAgICAgICAgY29sLnNldFhZWihpLCBjb2wuZ2V0WChpKSAqIDAuNjIsIGNvbC5nZXRZKGkpICogMC41NiwgY29sLmdldFooaSkgKiAwLjU2KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHBvcy5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgaWYgKGNvbCkgY29sLm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgICBnZW8uY29tcHV0ZVZlcnRleE5vcm1hbHMoKTtcbiAgICByZXR1cm4gZ2VvO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cExpZ2h0cygpOiB2b2lkIHtcbiAgICAvLyBDb2xkIHNpY2tseSBwYWxlLWJsdWUgLyBzdGVlbC13aGl0ZSBhbWJpZW50IGZpbGw7IGxvdyBlbm91Z2ggZm9yIGRlZXAgc2hhZG93cyB3aGlsZSBrZWVwaW5nIHBpZWNlcyBjbGVhclxuICAgIHRoaXMuaGVtaUxpZ2h0ID0gbmV3IFRIUkVFLkhlbWlzcGhlcmVMaWdodCgweDc2OTRiYywgMHgwYTBmMTgsIDAuOTIpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuaGVtaUxpZ2h0KTtcblxuICAgIC8vIFN0ZWVwIGNvbGQgb3ZlcmhlYWQgZGlyZWN0aW9uYWwga2V5IGxpZ2h0IGZvY3VzZWQgb24gYm9hcmQgJiBob3N0XG4gICAgdGhpcy5kaXJMaWdodCA9IG5ldyBUSFJFRS5EaXJlY3Rpb25hbExpZ2h0KDB4ZDRlOGZmLCAxLjUyKTtcbiAgICB0aGlzLmRpckxpZ2h0LnBvc2l0aW9uLnNldCgxLjIsIDguOCwgMi4wKTtcbiAgICB0aGlzLmRpckxpZ2h0LmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93Lm1hcFNpemUuc2V0KDEwMjQsIDEwMjQpO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93LmNhbWVyYS5uZWFyID0gMS4wO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93LmNhbWVyYS5mYXIgPSAxOC4wO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93LmNhbWVyYS5sZWZ0ID0gLTUuNTtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5jYW1lcmEucmlnaHQgPSA1LjU7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuY2FtZXJhLnRvcCA9IDUuNTtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5jYW1lcmEuYm90dG9tID0gLTUuNTtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5iaWFzID0gLTAuMDAwODtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmRpckxpZ2h0KTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRSb29tQW5kVGFibGUoc2NhcnJlZFRhYmxlVGV4OiBUSFJFRS5UZXh0dXJlLCB3b29kVGV4OiBUSFJFRS5UZXh0dXJlKTogdm9pZCB7XG4gICAgLy8gQ3J1c2hlZCBwaXRjaC1ibGFjayB3YWxscyBzbyBMZXZ5IGVtZXJnZXMgZGlyZWN0bHkgb3V0IG9mIHB1cmUgZGFya25lc3NcbiAgICBjb25zdCB2b2lkV2FsbE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4MDIwMzA0KSxcbiAgICAgIHJvdWdobmVzczogMC45OSxcbiAgICAgIG1ldGFsbmVzczogMC4wLFxuICAgIH0pO1xuXG4gICAgY29uc3QgYmFja1dhbGwgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgyOCwgMTYpLCB2b2lkV2FsbE1hdCk7XG4gICAgYmFja1dhbGwucG9zaXRpb24uc2V0KDAsIDQuMiwgLTguNSk7XG4gICAgdGhpcy5zY2VuZS5hZGQoYmFja1dhbGwpO1xuXG4gICAgY29uc3QgbGVmdFdhbGwgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgyNCwgMTYpLCB2b2lkV2FsbE1hdCk7XG4gICAgbGVmdFdhbGwucm90YXRpb24ueSA9IE1hdGguUEkgLyAyO1xuICAgIGxlZnRXYWxsLnBvc2l0aW9uLnNldCgtOS41LCA0LjIsIDApO1xuICAgIHRoaXMuc2NlbmUuYWRkKGxlZnRXYWxsKTtcblxuICAgIGNvbnN0IHJpZ2h0V2FsbCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDI0LCAxNiksIHZvaWRXYWxsTWF0KTtcbiAgICByaWdodFdhbGwucm90YXRpb24ueSA9IC1NYXRoLlBJIC8gMjtcbiAgICByaWdodFdhbGwucG9zaXRpb24uc2V0KDkuNSwgNC4yLCAwKTtcbiAgICB0aGlzLnNjZW5lLmFkZChyaWdodFdhbGwpO1xuXG4gICAgLy8gUGl0Y2gtYmxhY2sgY2VpbGluZyBhYm92ZSB0aGUgaGFuZ2luZyBjb3Jkc1xuICAgIGNvbnN0IGNlaWxpbmcgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgyNiwgMjQpLCB2b2lkV2FsbE1hdCk7XG4gICAgY2VpbGluZy5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDI7XG4gICAgY2VpbGluZy5wb3NpdGlvbi5zZXQoMCwgNi4wNSwgMCk7XG4gICAgdGhpcy5zY2VuZS5hZGQoY2VpbGluZyk7XG5cbiAgICAvLyBOZWFyLWJsYWNrIGZsb29yXG4gICAgY29uc3QgZmxvb3JNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiB3b29kVGV4LFxuICAgICAgY29sb3I6IG5ldyBUSFJFRS5Db2xvcigweDBkMGYxMyksXG4gICAgICByb3VnaG5lc3M6IDAuOTIsXG4gICAgfSk7XG4gICAgY29uc3QgZmxvb3IgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgyNCwgMjQpLCBmbG9vck1hdCk7XG4gICAgZmxvb3Iucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICBmbG9vci5wb3NpdGlvbi55ID0gLTIuNjtcbiAgICB0aGlzLnNjZW5lLmFkZChmbG9vcik7XG5cbiAgICAvLyBDb2xkLCBzY2FycmVkIGRhcmsgd29vZGVuIGNoZXNzIHRhYmxlXG4gICAgY29uc3QgdGFibGVNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiBzY2FycmVkVGFibGVUZXgsXG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4NmU2YTY4KSxcbiAgICAgIHJvdWdobmVzczogMC43MixcbiAgICAgIG1ldGFsbmVzczogMC4wNixcbiAgICB9KTtcbiAgICBjb25zdCB0YWJsZVRvcCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSg4LjIsIDAuMzQsIDYuMiksIHRhYmxlTWF0KTtcbiAgICB0YWJsZVRvcC5wb3NpdGlvbi5zZXQoMCwgLTAuMTcsIDApO1xuICAgIHRhYmxlVG9wLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIHRhYmxlVG9wLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMudGFibGVHcm91cC5hZGQodGFibGVUb3ApO1xuXG4gICAgLy8gU3VidGxlIDNEIGtuaWZlIGdvdWdlcyBhbG9uZyB0aGUgZnJvbnQgZWRnZSBvZiB0aGUgdGFibGVcbiAgICBjb25zdCBnb3VnZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4MGMwYjBjKSxcbiAgICAgIHJvdWdobmVzczogMC45MixcbiAgICB9KTtcbiAgICBjb25zdCBnb3VnZVNwZWNzID0gW1xuICAgICAgeyB4OiAtMi4xLCB6OiAyLjg2LCBsZW46IDAuNTgsIHJvdDogMC4zMiB9LFxuICAgICAgeyB4OiAtMS44NSwgejogMi45MSwgbGVuOiAwLjM2LCByb3Q6IDAuNDQgfSxcbiAgICAgIHsgeDogMS45MiwgejogMi44NCwgbGVuOiAwLjY0LCByb3Q6IC0wLjI4IH0sXG4gICAgICB7IHg6IDIuODUsIHo6IDAuOTUsIGxlbjogMC40OCwgcm90OiAxLjI0IH0sXG4gICAgICB7IHg6IC0zLjA1LCB6OiAtMC44MiwgbGVuOiAwLjUyLCByb3Q6IC0xLjEyIH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGcgb2YgZ291Z2VTcGVjcykge1xuICAgICAgY29uc3QgZ291Z2UgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoZy5sZW4sIDAuMDA4LCAwLjAxOCksIGdvdWdlTWF0KTtcbiAgICAgIGdvdWdlLnBvc2l0aW9uLnNldChnLngsIDAuMDAyLCBnLnopO1xuICAgICAgZ291Z2Uucm90YXRpb24ueSA9IGcucm90O1xuICAgICAgZ291Z2UucmF5Y2FzdCA9IE5PT1BfUkFZQ0FTVDtcbiAgICAgIHRoaXMudGFibGVHcm91cC5hZGQoZ291Z2UpO1xuICAgIH1cblxuICAgIC8vIFRhYmxlIGxlZ3NcbiAgICBjb25zdCBsZWdHZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4zMiwgMi40LCAwLjMyKTtcbiAgICBjb25zdCBsZWdPZmZzZXRzID0gW1stMy42LCAtMi42XSwgWzMuNiwgLTIuNl0sIFstMy42LCAyLjZdLCBbMy42LCAyLjZdXTtcbiAgICBmb3IgKGNvbnN0IFtseCwgbHpdIG9mIGxlZ09mZnNldHMpIHtcbiAgICAgIGNvbnN0IGxlZyA9IG5ldyBUSFJFRS5NZXNoKGxlZ0dlbywgdGFibGVNYXQpO1xuICAgICAgbGVnLnBvc2l0aW9uLnNldChseCwgLTEuNSwgbHopO1xuICAgICAgdGhpcy50YWJsZUdyb3VwLmFkZChsZWcpO1xuICAgIH1cblxuICAgIC8vIENvbGQgd2VhdGhlcmVkIGJvYXJkIG91dGVyIGZyYW1lICYgdGFybmlzaGVkIGlyb24vcGV3dGVyIHRyaW1cbiAgICBjb25zdCBmcmFtZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IHNjYXJyZWRUYWJsZVRleCxcbiAgICAgIGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHgzYTM3M2EpLFxuICAgICAgcm91Z2huZXNzOiAwLjY0LFxuICAgICAgbWV0YWxuZXNzOiAwLjEwLFxuICAgIH0pO1xuICAgIGNvbnN0IGZyYW1lID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDUuNTIsIDAuMDYsIDUuNTIpLCBmcmFtZU1hdCk7XG4gICAgZnJhbWUucG9zaXRpb24uc2V0KDAsIC0wLjAxLCAwKTtcbiAgICBmcmFtZS5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLnRhYmxlR3JvdXAuYWRkKGZyYW1lKTtcblxuICAgIGNvbnN0IHRyaW1NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IG5ldyBUSFJFRS5Db2xvcigweDRiNTA1OCksXG4gICAgICByb3VnaG5lc3M6IDAuNTIsXG4gICAgICBtZXRhbG5lc3M6IDAuNTgsXG4gICAgfSk7XG4gICAgY29uc3QgdHJpbSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSg1LjYyLCAwLjAzNSwgNS42MiksIHRyaW1NYXQpO1xuICAgIHRyaW0ucG9zaXRpb24uc2V0KDAsIC0wLjAyNSwgMCk7XG4gICAgdGhpcy50YWJsZUdyb3VwLmFkZCh0cmltKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRCb2FyZEFuZEluZGljYXRvcnMobGlnaHRTcVRleDogVEhSRUUuVGV4dHVyZSwgZGFya1NxVGV4OiBUSFJFRS5UZXh0dXJlKTogdm9pZCB7XG4gICAgY29uc3QgbGlnaHRTcU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IGxpZ2h0U3FUZXgsXG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4YjZiOWI4KSxcbiAgICAgIHJvdWdobmVzczogMC42MixcbiAgICAgIG1ldGFsbmVzczogMC4wNCxcbiAgICB9KTtcbiAgICBjb25zdCBkYXJrU3FNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiBkYXJrU3FUZXgsXG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4NTI1NzYwKSxcbiAgICAgIHJvdWdobmVzczogMC42NixcbiAgICAgIG1ldGFsbmVzczogMC4wNixcbiAgICB9KTtcbiAgICBjb25zdCBzcUdlbyA9IG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShTUV9TSVpFLCAwLjAyLCBTUV9TSVpFKTtcblxuICAgIHRoaXMuc3F1YXJlTWVzaGVzID0gbmV3IEFycmF5KDY0KTtcbiAgICBmb3IgKGxldCByYW5rID0gMDsgcmFuayA8IDg7IHJhbmsrKykge1xuICAgICAgZm9yIChsZXQgZmlsZSA9IDA7IGZpbGUgPCA4OyBmaWxlKyspIHtcbiAgICAgICAgY29uc3Qgc3EgPSByYW5rICogOCArIGZpbGU7XG4gICAgICAgIGNvbnN0IGlzTGlnaHQgPSAocmFuayArIGZpbGUpICUgMiA9PT0gMTtcbiAgICAgICAgY29uc3QgbWVzaCA9IG5ldyBUSFJFRS5NZXNoKHNxR2VvLCBpc0xpZ2h0ID8gbGlnaHRTcU1hdCA6IGRhcmtTcU1hdCk7XG4gICAgICAgIGNvbnN0IHBvcyA9IHRoaXMuc3F1YXJlVG9Xb3JsZChzcSk7XG4gICAgICAgIG1lc2gucG9zaXRpb24uc2V0KHBvcy54LCBCT0FSRF9ZIC0gMC4wMSwgcG9zLnopO1xuICAgICAgICAvLyBSb3RhdGUgZWFjaCBzcXVhcmUgYnkgMC85MC8xODAvMjcwIGRlZyBkZXRlcm1pbmlzdGljYWxseSBzbyB3b29kIGdyYWluICYgc2NyYXRjaGVzIHZhcnkgbmF0dXJhbGx5XG4gICAgICAgIG1lc2gucm90YXRpb24ueSA9ICgoKHJhbmsgKiA3ICsgZmlsZSAqIDEzKSAlIDQpICogTWF0aC5QSSkgLyAyO1xuICAgICAgICBtZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgICBtZXNoLnVzZXJEYXRhID0geyBzcXVhcmU6IHNxIH07XG4gICAgICAgIHRoaXMuYm9hcmRHcm91cC5hZGQobWVzaCk7XG4gICAgICAgIHRoaXMuc3F1YXJlTWVzaGVzW3NxXSA9IG1lc2g7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU2VsZWN0aW9uIHJpbmcgKGNvbGQgcGFsZSBzdGVlbC1nb2xkIGNvbnRyYXN0KVxuICAgIGNvbnN0IHJpbmdHZW8gPSBuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KFNRX1NJWkUgKiAwLjM0LCBTUV9TSVpFICogMC40NSwgMjQpO1xuICAgIHJpbmdHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgIHRoaXMuc2VsZWN0UmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgcmluZ0dlbyxcbiAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGFhZDhmZiwgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuOTIsIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUgfSlcbiAgICApO1xuICAgIHRoaXMuc2VsZWN0UmluZy5wb3NpdGlvbi55ID0gQk9BUkRfWSArIDAuMDA5O1xuICAgIHRoaXMuc2VsZWN0UmluZy52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5ib2FyZEdyb3VwLmFkZCh0aGlzLnNlbGVjdFJpbmcpO1xuXG4gICAgLy8gS2luZyBpbiBjaGVjayBjcmltc29uIHJpbmdcbiAgICB0aGlzLmNoZWNrUmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgcmluZ0dlbyxcbiAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmMWUyNCwgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuOTIsIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUgfSlcbiAgICApO1xuICAgIHRoaXMuY2hlY2tSaW5nLnBvc2l0aW9uLnkgPSBCT0FSRF9ZICsgMC4wMTA7XG4gICAgdGhpcy5jaGVja1JpbmcudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuYm9hcmRHcm91cC5hZGQodGhpcy5jaGVja1JpbmcpO1xuXG4gICAgLy8gTGFzdC1tb3ZlIHNxdWFyZSBwbGF0ZXNcbiAgICBjb25zdCBwbGF0ZUdlbyA9IG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KFNRX1NJWkUgKiAwLjk2LCBTUV9TSVpFICogMC45Nik7XG4gICAgcGxhdGVHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgIGNvbnN0IGxhc3RNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4NmVhNmQ4LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjI2LFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgfSk7XG4gICAgdGhpcy5sYXN0RnJvbVBsYXRlID0gbmV3IFRIUkVFLk1lc2gocGxhdGVHZW8sIGxhc3RNYXQpO1xuICAgIHRoaXMubGFzdEZyb21QbGF0ZS5wb3NpdGlvbi55ID0gQk9BUkRfWSArIDAuMDA1O1xuICAgIHRoaXMubGFzdEZyb21QbGF0ZS52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5ib2FyZEdyb3VwLmFkZCh0aGlzLmxhc3RGcm9tUGxhdGUpO1xuXG4gICAgdGhpcy5sYXN0VG9QbGF0ZSA9IG5ldyBUSFJFRS5NZXNoKHBsYXRlR2VvLCBsYXN0TWF0KTtcbiAgICB0aGlzLmxhc3RUb1BsYXRlLnBvc2l0aW9uLnkgPSBCT0FSRF9ZICsgMC4wMDU7XG4gICAgdGhpcy5sYXN0VG9QbGF0ZS52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5ib2FyZEdyb3VwLmFkZCh0aGlzLmxhc3RUb1BsYXRlKTtcblxuICAgIC8vIFBvb2xlZCBsZWdhbCBtb3ZlIGRvdHMgJiBjYXB0dXJlIHRhcmdldCByaW5nc1xuICAgIGNvbnN0IGRvdEdlbyA9IG5ldyBUSFJFRS5DaXJjbGVHZW9tZXRyeShTUV9TSVpFICogMC4xNCwgMTYpO1xuICAgIGRvdEdlby5yb3RhdGVYKC1NYXRoLlBJIC8gMik7XG4gICAgY29uc3QgZG90TWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IDB4YmNlMGZmLCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogMC44MiB9KTtcblxuICAgIGNvbnN0IGNhcFJpbmdHZW8gPSBuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KFNRX1NJWkUgKiAwLjMwLCBTUV9TSVpFICogMC40NCwgMjApO1xuICAgIGNhcFJpbmdHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgIGNvbnN0IGNhcFJpbmdNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHhmZjMwMzgsIHRyYW5zcGFyZW50OiB0cnVlLCBvcGFjaXR5OiAwLjg4LCBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlIH0pO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyODsgaSsrKSB7XG4gICAgICBjb25zdCBkb3QgPSBuZXcgVEhSRUUuTWVzaChkb3RHZW8sIGRvdE1hdCk7XG4gICAgICBkb3QucG9zaXRpb24ueSA9IEJPQVJEX1kgKyAwLjAwODtcbiAgICAgIGRvdC52aXNpYmxlID0gZmFsc2U7XG4gICAgICB0aGlzLmJvYXJkR3JvdXAuYWRkKGRvdCk7XG4gICAgICB0aGlzLmxlZ2FsRG90cy5wdXNoKGRvdCk7XG5cbiAgICAgIGNvbnN0IGNhcCA9IG5ldyBUSFJFRS5NZXNoKGNhcFJpbmdHZW8sIGNhcFJpbmdNYXQpO1xuICAgICAgY2FwLnBvc2l0aW9uLnkgPSBCT0FSRF9ZICsgMC4wMDk7XG4gICAgICBjYXAudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgdGhpcy5ib2FyZEdyb3VwLmFkZChjYXApO1xuICAgICAgdGhpcy5jYXB0dXJlUmluZ3MucHVzaChjYXApO1xuICAgIH1cblxuICAgIHRoaXMudGFibGVHcm91cC5hZGQodGhpcy5ib2FyZEdyb3VwKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBBZGRzIG9sZCBzb2xpZGlmaWVkIG1lbHRlZCB3YXggcHVkZGxlcyBvbnRvIHNldmVyYWwgc3F1YXJlcy9mcmFtZSBlZGdlc1xuICAgKiBhbmQgc21hbGwgZGFyayBkcmllZCBibG9vZCBkcm9wcy9zdGFpbnMgYWNyb3NzIHRoZSBib2FyZCBhbmQgdGFibGUuXG4gICAqL1xuICBwcml2YXRlIGJ1aWxkQm9hcmRXZWFyRGV0YWlscyhibG9vZFRleEE6IFRIUkVFLlRleHR1cmUsIGJsb29kVGV4QjogVEhSRUUuVGV4dHVyZSk6IHZvaWQge1xuICAgIC8vIDEuIE9sZCBjb2xkIG1lbHRlZCB3YXggcHVkZGxlcyBwb29saW5nIG9udG8gc3F1YXJlcyAmIGJvcmRlclxuICAgIGNvbnN0IHdheE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4ODg4NDc2KSxcbiAgICAgIHJvdWdobmVzczogMC4yOCxcbiAgICAgIG1ldGFsbmVzczogMC4wMixcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC44NixcbiAgICB9KTtcbiAgICBjb25zdCB3YXhEaXNjR2VvID0gbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMSwgMS4xNSwgMC4wMTQsIDEyKTtcblxuICAgIGNvbnN0IHdheFBvb2xzOiBBcnJheTx7IHg6IG51bWJlcjsgejogbnVtYmVyOyBzY2FsZTogbnVtYmVyOyB5OiBudW1iZXIgfT4gPSBbXG4gICAgICAvLyBPbiBib2FyZCBzcXVhcmVzIChvZmZzZXQgbmVhciBlZGdlcyBzbyBwaWVjZXMgc3RpbGwgcmVhZCBjbGVhcmx5KVxuICAgICAgeyB4OiB0aGlzLnNxdWFyZVRvV29ybGQoOCkueCAtIDAuMTQsIHo6IHRoaXMuc3F1YXJlVG9Xb3JsZCg4KS56ICsgMC4xMiwgc2NhbGU6IDAuMTMsIHk6IEJPQVJEX1kgKyAwLjAwMiB9LCAgIC8vIGEyXG4gICAgICB7IHg6IHRoaXMuc3F1YXJlVG9Xb3JsZCg0OSkueCArIDAuMTIsIHo6IHRoaXMuc3F1YXJlVG9Xb3JsZCg0OSkueiAtIDAuMTEsIHNjYWxlOiAwLjE0LCB5OiBCT0FSRF9ZICsgMC4wMDIgfSwgLy8gYjdcbiAgICAgIHsgeDogdGhpcy5zcXVhcmVUb1dvcmxkKDIyKS54ICsgMC4xMywgejogdGhpcy5zcXVhcmVUb1dvcmxkKDIyKS56ICsgMC4xMCwgc2NhbGU6IDAuMTIsIHk6IEJPQVJEX1kgKyAwLjAwMiB9LCAvLyBnM1xuICAgICAgeyB4OiB0aGlzLnNxdWFyZVRvV29ybGQoNDcpLnggLSAwLjEwLCB6OiB0aGlzLnNxdWFyZVRvV29ybGQoNDcpLnogLSAwLjE0LCBzY2FsZTogMC4xMywgeTogQk9BUkRfWSArIDAuMDAyIH0sIC8vIGg2XG4gICAgICB7IHg6IHRoaXMuc3F1YXJlVG9Xb3JsZCg1KS54ICsgMC4xNiwgejogdGhpcy5zcXVhcmVUb1dvcmxkKDUpLnogKyAwLjE1LCBzY2FsZTogMC4xMSwgeTogQk9BUkRfWSArIDAuMDAyIH0sICAgLy8gZjFcbiAgICAgIC8vIERyaXBwaW5nIG9udG8gb3V0ZXIgYm9hcmQgZnJhbWUgJiB0YWJsZVxuICAgICAgeyB4OiAtMi42MiwgejogMS4yNSwgc2NhbGU6IDAuMTgsIHk6IDAuMDIyIH0sXG4gICAgICB7IHg6IDIuNjYsIHo6IC0xLjQyLCBzY2FsZTogMC4xNywgeTogMC4wMjIgfSxcbiAgICAgIHsgeDogLTIuOTUsIHo6IC0wLjQ1LCBzY2FsZTogMC4yMCwgeTogMC4wMDQgfSxcbiAgICBdO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB3YXhQb29scy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3Qgd3AgPSB3YXhQb29sc1tpXTtcbiAgICAgIGNvbnN0IHBvb2xHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgICAgcG9vbEdyb3VwLnBvc2l0aW9uLnNldCh3cC54LCB3cC55LCB3cC56KTtcblxuICAgICAgLy8gMyBvdmVybGFwcGluZyBvcmdhbmljIGZsYXR0ZW5lZCBibG9icyBwZXIgd2F4IHB1ZGRsZVxuICAgICAgY29uc3QgbG9iZUNvdW50ID0gMztcbiAgICAgIGZvciAobGV0IGwgPSAwOyBsIDwgbG9iZUNvdW50OyBsKyspIHtcbiAgICAgICAgY29uc3QgbG9iZSA9IG5ldyBUSFJFRS5NZXNoKHdheERpc2NHZW8sIHdheE1hdCk7XG4gICAgICAgIGNvbnN0IGFuZyA9IGwgKiAyLjE1ICsgaSAqIDEuMztcbiAgICAgICAgY29uc3QgZGlzdCA9IGwgPT09IDAgPyAwIDogd3Auc2NhbGUgKiAwLjQ4O1xuICAgICAgICBjb25zdCByID0gd3Auc2NhbGUgKiAobCA9PT0gMCA/IDEuMCA6IDAuNjIgLSBsICogMC4xKTtcbiAgICAgICAgbG9iZS5wb3NpdGlvbi5zZXQoTWF0aC5jb3MoYW5nKSAqIGRpc3QsIGwgKiAwLjAwMTgsIE1hdGguc2luKGFuZykgKiBkaXN0KTtcbiAgICAgICAgbG9iZS5zY2FsZS5zZXQociwgMC43ICsgbCAqIDAuMjUsIHIgKiAoMC44MiArIChsICUgMikgKiAwLjI4KSk7XG4gICAgICAgIGxvYmUucm90YXRpb24ueSA9IGFuZztcbiAgICAgICAgbG9iZS5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICAgICAgbG9iZS5yYXljYXN0ID0gTk9PUF9SQVlDQVNUO1xuICAgICAgICBwb29sR3JvdXAuYWRkKGxvYmUpO1xuICAgICAgfVxuICAgICAgdGhpcy50YWJsZUdyb3VwLmFkZChwb29sR3JvdXApO1xuICAgIH1cblxuICAgIC8vIDIuIFNtYWxsIGRhcmsgZHJpZWQgYmxvb2QgZHJvcHMgJiBzdGFpbnMgb24gYm9hcmQgc3F1YXJlcyBhbmQgdGFibGUgZWRnZVxuICAgIGNvbnN0IGJsb29kTWF0QSA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IGJsb29kVGV4QSxcbiAgICAgIGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHg1YzA2MGEpLFxuICAgICAgcm91Z2huZXNzOiAwLjIyLFxuICAgICAgbWV0YWxuZXNzOiAwLjA2LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICAgIHBvbHlnb25PZmZzZXQ6IHRydWUsXG4gICAgICBwb2x5Z29uT2Zmc2V0RmFjdG9yOiAtMSxcbiAgICB9KTtcbiAgICBjb25zdCBibG9vZE1hdEIgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiBibG9vZFRleEIsXG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4NGMwNTA4KSxcbiAgICAgIHJvdWdobmVzczogMC4yNixcbiAgICAgIG1ldGFsbmVzczogMC4wNCxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICBwb2x5Z29uT2Zmc2V0OiB0cnVlLFxuICAgICAgcG9seWdvbk9mZnNldEZhY3RvcjogLTEsXG4gICAgfSk7XG5cbiAgICBjb25zdCBibG9vZERlY2FsR2VvID0gbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMSwgMSk7XG4gICAgYmxvb2REZWNhbEdlby5yb3RhdGVYKC1NYXRoLlBJIC8gMik7XG5cbiAgICBjb25zdCBibG9vZFNwb3RzOiBBcnJheTx7IHg6IG51bWJlcjsgejogbnVtYmVyOyBzaXplOiBudW1iZXI7IHk6IG51bWJlcjsgcm90OiBudW1iZXI7IGFsdDogYm9vbGVhbiB9PiA9IFtcbiAgICAgIHsgeDogdGhpcy5zcXVhcmVUb1dvcmxkKDI3KS54ICsgMC4wOCwgejogdGhpcy5zcXVhcmVUb1dvcmxkKDI3KS56IC0gMC4wNiwgc2l6ZTogMC40NCwgeTogQk9BUkRfWSArIDAuMDAyOCwgcm90OiAwLjQsIGFsdDogZmFsc2UgfSwgLy8gZDRcbiAgICAgIHsgeDogdGhpcy5zcXVhcmVUb1dvcmxkKDM2KS54IC0gMC4wOSwgejogdGhpcy5zcXVhcmVUb1dvcmxkKDM2KS56ICsgMC4wOCwgc2l6ZTogMC4zOCwgeTogQk9BUkRfWSArIDAuMDAyOCwgcm90OiAyLjEsIGFsdDogdHJ1ZSB9LCAgLy8gZTVcbiAgICAgIHsgeDogdGhpcy5zcXVhcmVUb1dvcmxkKDE4KS54ICsgMC4xMSwgejogdGhpcy5zcXVhcmVUb1dvcmxkKDE4KS56ICsgMC4wNywgc2l6ZTogMC4zNCwgeTogQk9BUkRfWSArIDAuMDAyOCwgcm90OiAxLjMsIGFsdDogdHJ1ZSB9LCAgLy8gYzNcbiAgICAgIHsgeDogdGhpcy5zcXVhcmVUb1dvcmxkKDQ1KS54IC0gMC4wNiwgejogdGhpcy5zcXVhcmVUb1dvcmxkKDQ1KS56IC0gMC4wOSwgc2l6ZTogMC40MCwgeTogQk9BUkRfWSArIDAuMDAyOCwgcm90OiA0LjUsIGFsdDogZmFsc2UgfSwgLy8gZjZcbiAgICAgIHsgeDogdGhpcy5zcXVhcmVUb1dvcmxkKDMyKS54ICsgMC4wNCwgejogdGhpcy5zcXVhcmVUb1dvcmxkKDMyKS56ICsgMC4wNSwgc2l6ZTogMC4zMiwgeTogQk9BUkRfWSArIDAuMDAyOCwgcm90OiAzLjAsIGFsdDogdHJ1ZSB9LCAgLy8gYTVcbiAgICAgIHsgeDogdGhpcy5zcXVhcmVUb1dvcmxkKDU0KS54IC0gMC4wOCwgejogdGhpcy5zcXVhcmVUb1dvcmxkKDU0KS56ICsgMC4wNiwgc2l6ZTogMC4zNiwgeTogQk9BUkRfWSArIDAuMDAyOCwgcm90OiA1LjIsIGFsdDogZmFsc2UgfSwgLy8gZzdcbiAgICAgIC8vIERhcmsgYmxvb2QgZHJpcHMgb24gdGFibGUgcmltXG4gICAgICB7IHg6IDEuNDUsIHo6IDIuODgsIHNpemU6IDAuNTIsIHk6IDAuMDAzLCByb3Q6IDAuOSwgYWx0OiBmYWxzZSB9LFxuICAgICAgeyB4OiAtMi44OCwgejogMS43Miwgc2l6ZTogMC40NiwgeTogMC4wMDMsIHJvdDogMi43LCBhbHQ6IHRydWUgfSxcbiAgICBdO1xuXG4gICAgZm9yIChjb25zdCBicyBvZiBibG9vZFNwb3RzKSB7XG4gICAgICBjb25zdCBkZWNhbCA9IG5ldyBUSFJFRS5NZXNoKGJsb29kRGVjYWxHZW8sIGJzLmFsdCA/IGJsb29kTWF0QiA6IGJsb29kTWF0QSk7XG4gICAgICBkZWNhbC5wb3NpdGlvbi5zZXQoYnMueCwgYnMueSwgYnMueik7XG4gICAgICBkZWNhbC5zY2FsZS5zZXRTY2FsYXIoYnMuc2l6ZSk7XG4gICAgICBkZWNhbC5yb3RhdGlvbi55ID0gYnMucm90O1xuICAgICAgZGVjYWwucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICBkZWNhbC5yYXljYXN0ID0gTk9PUF9SQVlDQVNUO1xuICAgICAgdGhpcy50YWJsZUdyb3VwLmFkZChkZWNhbCk7XG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIEJ1aWxkcyA0IG92ZXJoZWFkIGhhbmdpbmcgbGlnaHQgYnVsYnMgb24gY29yZHMgYWJvdmUgdGhlIGJvYXJkLCBzd2F5aW5nIHN1YnRseSxcbiAgICogd2l0aCBkZWRpY2F0ZWQgUG9pbnRMaWdodHMgKGtlcHQgdmlzaWJsZT10cnVlLCB0b2dnbGVkIHZpYSBpbnRlbnNpdHk9MCkgYW5kIHBvb2xlZFxuICAgKiBnbGFzcyBzaGFyZHMgJiBlbGVjdHJpYyBzcGFya3MgZm9yIGRyYW1hdGljIHNoYXR0ZXJpbmcgd2hlbiBMZXZ5IGlzIGxvc2luZy5cbiAgICovXG4gIHByaXZhdGUgYnVpbGRIYW5naW5nQnVsYnMoKTogdm9pZCB7XG4gICAgY29uc3QgY29yZE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4MTQxNjFhKSxcbiAgICAgIHJvdWdobmVzczogMC45LFxuICAgICAgbWV0YWxuZXNzOiAwLjEsXG4gICAgfSk7XG4gICAgY29uc3Qgc29ja2V0TWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHgyZDMyMzgpLFxuICAgICAgcm91Z2huZXNzOiAwLjU1LFxuICAgICAgbWV0YWxuZXNzOiAwLjY1LFxuICAgIH0pO1xuICAgIGNvbnN0IGJyb2tlblJpbU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4ODhhOGM0KSxcbiAgICAgIHJvdWdobmVzczogMC4yNSxcbiAgICAgIG1ldGFsbmVzczogMC4xNSxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC43MixcbiAgICB9KTtcblxuICAgIGNvbnN0IGJ1bGJDb25maWdzID0gW1xuICAgICAgeyB4OiAtMS44MiwgejogMC42OCwgY29yZExlbjogMy4zNiwgcGhhc2U6IDAuMiwgc3BlZWQ6IDAuOTIgfSxcbiAgICAgIHsgeDogMS44MiwgejogMC42MiwgY29yZExlbjogMy4zMCwgcGhhc2U6IDEuOSwgc3BlZWQ6IDEuMDQgfSxcbiAgICAgIHsgeDogLTEuMjYsIHo6IC0xLjYyLCBjb3JkTGVuOiAzLjQyLCBwaGFzZTogMy41LCBzcGVlZDogMC44NiB9LFxuICAgICAgeyB4OiAxLjI2LCB6OiAtMS42OCwgY29yZExlbjogMy4zNywgcGhhc2U6IDUuMSwgc3BlZWQ6IDAuOTggfSxcbiAgICBdO1xuXG4gICAgY29uc3Qgc29ja2V0R2VvID0gbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC4wNTIsIDAuMDY4LCAwLjE1LCAxMCk7XG4gICAgY29uc3QgYnVsYkdlbyA9IG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgwLjExNSwgMTQsIDEyKTtcbiAgICBidWxiR2VvLnNjYWxlKDAuODgsIDEuMjQsIDAuODgpO1xuICAgIGNvbnN0IGZpbGFtZW50R2VvID0gbmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoMC4wMzIsIDAuMDA4LCA2LCAxMCk7XG4gICAgY29uc3QgYnJva2VuUmltR2VvID0gbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC4wNTUsIDAuMDMyLCAwLjA3NSwgNywgMSwgdHJ1ZSk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGJ1bGJDb25maWdzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBjZmcgPSBidWxiQ29uZmlnc1tpXTtcbiAgICAgIGNvbnN0IGFuY2hvclBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKGNmZy54LCA2LjAsIGNmZy56KTtcbiAgICAgIGNvbnN0IHBpdm90ID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgICBwaXZvdC5wb3NpdGlvbi5jb3B5KGFuY2hvclBvcyk7XG5cbiAgICAgIC8vIEhhbmdpbmcgZWxlY3RyaWNhbCBjb3JkXG4gICAgICBjb25zdCBjb3JkR2VvID0gbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC4wMTIsIDAuMDEyLCBjZmcuY29yZExlbiwgNik7XG4gICAgICBjb25zdCBjb3JkTWVzaCA9IG5ldyBUSFJFRS5NZXNoKGNvcmRHZW8sIGNvcmRNYXQpO1xuICAgICAgY29yZE1lc2gucG9zaXRpb24ueSA9IC1jZmcuY29yZExlbiAqIDAuNTtcbiAgICAgIGNvcmRNZXNoLnJheWNhc3QgPSBOT09QX1JBWUNBU1Q7XG4gICAgICBwaXZvdC5hZGQoY29yZE1lc2gpO1xuXG4gICAgICAvLyBSdXN0ZWQgZGFyayBtZXRhbCBzb2NrZXQgY2FwXG4gICAgICBjb25zdCBzb2NrZXRNZXNoID0gbmV3IFRIUkVFLk1lc2goc29ja2V0R2VvLCBzb2NrZXRNYXQpO1xuICAgICAgc29ja2V0TWVzaC5wb3NpdGlvbi55ID0gLWNmZy5jb3JkTGVuO1xuICAgICAgc29ja2V0TWVzaC5yYXljYXN0ID0gTk9PUF9SQVlDQVNUO1xuICAgICAgcGl2b3QuYWRkKHNvY2tldE1lc2gpO1xuXG4gICAgICAvLyBHbGFzcyBidWxiIG1lc2ggd2l0aCBjb2xkIHNpY2tseSBwYWxlLWJsdWUgLyBzdGVlbC13aGl0ZSBnbG93XG4gICAgICBjb25zdCBidWxiTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IG5ldyBUSFJFRS5Db2xvcigweGRjZjBmZiksXG4gICAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHhhNmQyZmYpLFxuICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMi4xLFxuICAgICAgICByb3VnaG5lc3M6IDAuMTgsXG4gICAgICAgIG1ldGFsbmVzczogMC4wNSxcbiAgICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICAgIG9wYWNpdHk6IDAuOTIsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGJ1bGJNZXNoID0gbmV3IFRIUkVFLk1lc2goYnVsYkdlbywgYnVsYk1hdCk7XG4gICAgICBidWxiTWVzaC5wb3NpdGlvbi55ID0gLWNmZy5jb3JkTGVuIC0gMC4xNjtcbiAgICAgIGJ1bGJNZXNoLnJheWNhc3QgPSBOT09QX1JBWUNBU1Q7XG4gICAgICBwaXZvdC5hZGQoYnVsYk1lc2gpO1xuXG4gICAgICAvLyBJbm5lciBnbG93aW5nIGZpbGFtZW50XG4gICAgICBjb25zdCBmaWxhbWVudE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHhmNGZiZmYpIH0pO1xuICAgICAgY29uc3QgZmlsYW1lbnRNZXNoID0gbmV3IFRIUkVFLk1lc2goZmlsYW1lbnRHZW8sIGZpbGFtZW50TWF0KTtcbiAgICAgIGZpbGFtZW50TWVzaC5wb3NpdGlvbi55ID0gLWNmZy5jb3JkTGVuIC0gMC4xNDtcbiAgICAgIGZpbGFtZW50TWVzaC5yYXljYXN0ID0gTk9PUF9SQVlDQVNUO1xuICAgICAgcGl2b3QuYWRkKGZpbGFtZW50TWVzaCk7XG5cbiAgICAgIC8vIEphZ2dlZCBicm9rZW4gZ2xhc3MgcmltICh2aXNpYmxlIG9ubHkgYWZ0ZXIgc2hhdHRlcmluZylcbiAgICAgIGNvbnN0IGJyb2tlblJpbU1lc2ggPSBuZXcgVEhSRUUuTWVzaChicm9rZW5SaW1HZW8sIGJyb2tlblJpbU1hdCk7XG4gICAgICBicm9rZW5SaW1NZXNoLnBvc2l0aW9uLnkgPSAtY2ZnLmNvcmRMZW4gLSAwLjA5NTtcbiAgICAgIGJyb2tlblJpbU1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgYnJva2VuUmltTWVzaC5yYXljYXN0ID0gTk9PUF9SQVlDQVNUO1xuICAgICAgcGl2b3QuYWRkKGJyb2tlblJpbU1lc2gpO1xuXG4gICAgICB0aGlzLnNjZW5lLmFkZChwaXZvdCk7XG5cbiAgICAgIC8vIERlZGljYXRlZCBQb2ludExpZ2h0IChhbHdheXMgdmlzaWJsZT10cnVlIHNvIHNoYWRlcnMgbmV2ZXIgcmVjb21waWxlOyB0dXJuZWQgb2ZmIHZpYSBpbnRlbnNpdHk9MClcbiAgICAgIGNvbnN0IGxpZ2h0ID0gbmV3IFRIUkVFLlBvaW50TGlnaHQoMHhiY2UwZmYsIDUuMiwgMTYsIDEuNDgpO1xuICAgICAgbGlnaHQucG9zaXRpb24uc2V0KGNmZy54LCBhbmNob3JQb3MueSAtIGNmZy5jb3JkTGVuIC0gMC4yMiwgY2ZnLnopO1xuICAgICAgdGhpcy5zY2VuZS5hZGQobGlnaHQpO1xuXG4gICAgICB0aGlzLmhhbmdpbmdCdWxicy5wdXNoKHtcbiAgICAgICAgaW5kZXg6IGksXG4gICAgICAgIHBpdm90LFxuICAgICAgICBhbmNob3JQb3MsXG4gICAgICAgIGNvcmRMZW46IGNmZy5jb3JkTGVuLFxuICAgICAgICBidWxiTWVzaCxcbiAgICAgICAgYnVsYk1hdCxcbiAgICAgICAgZmlsYW1lbnRNZXNoLFxuICAgICAgICBmaWxhbWVudE1hdCxcbiAgICAgICAgYnJva2VuUmltTWVzaCxcbiAgICAgICAgbGlnaHQsXG4gICAgICAgIGludGFjdDogdHJ1ZSxcbiAgICAgICAgYmxhc3RGbGFzaFRpbWVyOiAwLFxuICAgICAgICBzd2F5UGhhc2U6IGNmZy5waGFzZSxcbiAgICAgICAgc3dheVNwZWVkOiBjZmcuc3BlZWQsXG4gICAgICAgIHN3YXlBbXA6IDAuMDIyICsgaSAqIDAuMDAzLFxuICAgICAgICBmbGlja2VyU2VlZDogaSAqIDE3LjMgKyA0LjEsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBQb29sZWQgZ2xhc3Mgc2hhcmRzICYgZWxlY3RyaWMgc3BhcmtzIGZvciBidWxiIHNoYXR0ZXJpbmdcbiAgICBjb25zdCBnbGFzc0dlbyA9IG5ldyBUSFJFRS5UZXRyYWhlZHJvbkdlb21ldHJ5KDAuMDQ4LCAwKTtcbiAgICBjb25zdCBnbGFzc01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4Y2NlOGZmKSxcbiAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHgzYTY0ODgpLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNDUsXG4gICAgICByb3VnaG5lc3M6IDAuMTIsXG4gICAgICBtZXRhbG5lc3M6IDAuMixcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC44NSxcbiAgICB9KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM2OyBpKyspIHtcbiAgICAgIGNvbnN0IG0gPSBuZXcgVEhSRUUuTWVzaChnbGFzc0dlbywgZ2xhc3NNYXQpO1xuICAgICAgbS52aXNpYmxlID0gZmFsc2U7XG4gICAgICBtLnJheWNhc3QgPSBOT09QX1JBWUNBU1Q7XG4gICAgICB0aGlzLnNjZW5lLmFkZChtKTtcbiAgICAgIHRoaXMuYnVsYkdsYXNzU2hhcmRzLnB1c2goe1xuICAgICAgICBtZXNoOiBtLFxuICAgICAgICB2ZWw6IG5ldyBUSFJFRS5WZWN0b3IzKCksXG4gICAgICAgIHJvdFZlbDogbmV3IFRIUkVFLlZlY3RvcjMoKSxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMS4xNSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGNvbnN0IHNwYXJrR2VvID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMDIyLCAwLjA4NSwgMC4wMjIpO1xuICAgIGNvbnN0IHNwYXJrTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IG5ldyBUSFJFRS5Db2xvcigweGQ4ZjRmZikgfSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0MDsgaSsrKSB7XG4gICAgICBjb25zdCBtID0gbmV3IFRIUkVFLk1lc2goc3BhcmtHZW8sIHNwYXJrTWF0KTtcbiAgICAgIG0udmlzaWJsZSA9IGZhbHNlO1xuICAgICAgbS5yYXljYXN0ID0gTk9PUF9SQVlDQVNUO1xuICAgICAgdGhpcy5zY2VuZS5hZGQobSk7XG4gICAgICB0aGlzLmJ1bGJTcGFya3MucHVzaCh7XG4gICAgICAgIG1lc2g6IG0sXG4gICAgICAgIHZlbDogbmV3IFRIUkVFLlZlY3RvcjMoKSxcbiAgICAgICAgcm90VmVsOiBuZXcgVEhSRUUuVmVjdG9yMygpLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiAwLjU4LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEdob3N0SG9zdChob3N0VGV4OiBUSFJFRS5UZXh0dXJlKTogdm9pZCB7XG4gICAgdGhpcy5ob3N0R3JvdXAucG9zaXRpb24uc2V0KDAsIC0wLjEsIC0zLjU1KTtcblxuICAgIHRoaXMuaG9zdEhlYWRHcm91cC5wb3NpdGlvbi5zZXQoMCwgMC4wLCAwLjA4KTtcbiAgICB0aGlzLmhvc3RQb3J0cmFpdE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IGhvc3RUZXgsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIGFscGhhVGVzdDogMC4wOCxcbiAgICAgIHJvdWdobmVzczogMC43NCxcbiAgICAgIG1ldGFsbmVzczogMC4wNCxcbiAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHgwOTEzMWUpLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuMjYsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgIH0pO1xuXG4gICAgY29uc3QgYnVzdFcgPSAyLjIwO1xuICAgIGNvbnN0IGJ1c3RIID0gMy4zODtcbiAgICBjb25zdCBidXN0R2VvID0gbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoYnVzdFcsIGJ1c3RILCAxNiwgMjQpO1xuICAgIGNvbnN0IHBvc0F0dHIgPSBidXN0R2VvLmF0dHJpYnV0ZXMucG9zaXRpb247XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwb3NBdHRyLmNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IHggPSBwb3NBdHRyLmdldFgoaSk7XG4gICAgICBjb25zdCB5ID0gcG9zQXR0ci5nZXRZKGkpO1xuICAgICAgY29uc3QgbnggPSB4IC8gKGJ1c3RXICogMC41KTtcbiAgICAgIGNvbnN0IG55ID0gKHkgKyBidXN0SCAqIDAuNSkgLyBidXN0SDtcbiAgICAgIGNvbnN0IGN1cnZlWiA9IC0wLjI0ICogbnggKiBueCArIDAuMDcgKiBNYXRoLnNpbihueSAqIE1hdGguUEkpO1xuICAgICAgcG9zQXR0ci5zZXRaKGksIGN1cnZlWik7XG4gICAgfVxuICAgIGJ1c3RHZW8uY29tcHV0ZVZlcnRleE5vcm1hbHMoKTtcblxuICAgIHRoaXMuaG9zdFBvcnRyYWl0TWVzaCA9IG5ldyBUSFJFRS5NZXNoKGJ1c3RHZW8sIHRoaXMuaG9zdFBvcnRyYWl0TWF0KTtcbiAgICB0aGlzLmhvc3RQb3J0cmFpdE1lc2gucG9zaXRpb24uc2V0KDAsIDEuMDksIDApO1xuICAgIHRoaXMuaG9zdFBvcnRyYWl0TWVzaC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLmhvc3RQb3J0cmFpdE1lc2gucmF5Y2FzdCA9IE5PT1BfUkFZQ0FTVDtcbiAgICB0aGlzLmhvc3RIZWFkR3JvdXAuYWRkKHRoaXMuaG9zdFBvcnRyYWl0TWVzaCk7XG5cbiAgICB0aGlzLmhvc3RHcm91cC5hZGQodGhpcy5ob3N0SGVhZEdyb3VwKTtcblxuICAgIC8vIFNjdWxwdGVkIDNEIFJldm9sdmVyIChoaWRkZW4gZG93biBiZWhpbmQgdGFibGUgdW50aWwgY2hlY2ttYXRlIGV4ZWN1dGlvbilcbiAgICB0aGlzLmhvc3RSZXZvbHZlckdyb3VwLnBvc2l0aW9uLnNldCgwLjg1LCAwLjM1LCAwLjc1KTtcbiAgICB0aGlzLmhvc3RSZXZvbHZlckdyb3VwLnZpc2libGUgPSBmYWxzZTtcbiAgICBjb25zdCByZXZHZW8gPSB0aGlzLnBpZWNlR2VvbWV0cmllcy5nZXQoJ1Jldm9sdmVyJyk7XG4gICAgaWYgKHJldkdlbykge1xuICAgICAgY29uc3QgcmV2TWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IG5ldyBUSFJFRS5Db2xvcigweDNhM2M0NCksXG4gICAgICAgIHJvdWdobmVzczogMC4zNSxcbiAgICAgICAgbWV0YWxuZXNzOiAwLjc4LFxuICAgICAgICB2ZXJ0ZXhDb2xvcnM6IHRydWUsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IHJldk1lc2ggPSBuZXcgVEhSRUUuTWVzaChyZXZHZW8sIHJldk1hdCk7XG4gICAgICByZXZNZXNoLnNjYWxlLnNldFNjYWxhcigxLjY1KTtcbiAgICAgIHJldk1lc2gucm90YXRpb24ueSA9IE1hdGguUEk7XG4gICAgICB0aGlzLmhvc3RSZXZvbHZlckdyb3VwLmFkZChyZXZNZXNoKTtcbiAgICB9XG4gICAgdGhpcy5ob3N0R3JvdXAuYWRkKHRoaXMuaG9zdFJldm9sdmVyR3JvdXApO1xuXG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5ob3N0R3JvdXApO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZE1pdHRlbnNIb3N0KG1pdHRlbnNUZXg6IFRIUkVFLlRleHR1cmUpOiB2b2lkIHtcbiAgICAvLyBTaXQgTWl0dGVucyByaWdodCBhY3Jvc3MgdGhlIHRhYmxlIGluIHBsYWNlIG9mIExldnksIGxvb21pbmcgb3ZlciB0aGUgYmFjayByYW5rXG4gICAgdGhpcy5taXR0ZW5zR3JvdXAucG9zaXRpb24uc2V0KDAsIC0wLjE4LCAtMy41MCk7XG5cbiAgICB0aGlzLm1pdHRlbnNIZWFkR3JvdXAucG9zaXRpb24uc2V0KDAsIDAuMCwgMC4wOCk7XG4gICAgdGhpcy5taXR0ZW5zUG9ydHJhaXRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiBtaXR0ZW5zVGV4LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBhbHBoYVRlc3Q6IDAuMDgsXG4gICAgICByb3VnaG5lc3M6IDAuNzIsXG4gICAgICBtZXRhbG5lc3M6IDAuMDQsXG4gICAgICBlbWlzc2l2ZTogbmV3IFRIUkVFLkNvbG9yKDB4MTQwZTE4KSxcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjI4LFxuICAgICAgc2lkZTogVEhSRUUuRG91YmxlU2lkZSxcbiAgICB9KTtcblxuICAgIC8vIEFzcGVjdCByYXRpbyBtYXRjaGVzIDQwMHg1MjAgcHJvY2Vzc2VkIHRyYW5zcGFyZW50IGJ1c3QgY2FudmFzICgwLjc2OSlcbiAgICBjb25zdCBidXN0VyA9IDIuNDY7XG4gICAgY29uc3QgYnVzdEggPSAzLjIwO1xuICAgIGNvbnN0IGJ1c3RHZW8gPSBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeShidXN0VywgYnVzdEgsIDE2LCAyNCk7XG4gICAgY29uc3QgcG9zQXR0ciA9IGJ1c3RHZW8uYXR0cmlidXRlcy5wb3NpdGlvbjtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHBvc0F0dHIuY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgeCA9IHBvc0F0dHIuZ2V0WChpKTtcbiAgICAgIGNvbnN0IHkgPSBwb3NBdHRyLmdldFkoaSk7XG4gICAgICBjb25zdCBueCA9IHggLyAoYnVzdFcgKiAwLjUpO1xuICAgICAgY29uc3QgbnkgPSAoeSArIGJ1c3RIICogMC41KSAvIGJ1c3RIO1xuICAgICAgY29uc3QgY3VydmVaID0gLTAuMjIgKiBueCAqIG54ICsgMC4wNyAqIE1hdGguc2luKG55ICogTWF0aC5QSSk7XG4gICAgICBwb3NBdHRyLnNldFooaSwgY3VydmVaKTtcbiAgICB9XG4gICAgYnVzdEdlby5jb21wdXRlVmVydGV4Tm9ybWFscygpO1xuXG4gICAgdGhpcy5taXR0ZW5zUG9ydHJhaXRNZXNoID0gbmV3IFRIUkVFLk1lc2goYnVzdEdlbywgdGhpcy5taXR0ZW5zUG9ydHJhaXRNYXQpO1xuICAgIHRoaXMubWl0dGVuc1BvcnRyYWl0TWVzaC5wb3NpdGlvbi5zZXQoMCwgMS4zOCwgMCk7XG4gICAgdGhpcy5taXR0ZW5zUG9ydHJhaXRNZXNoLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMubWl0dGVuc1BvcnRyYWl0TWVzaC5yYXljYXN0ID0gTk9PUF9SQVlDQVNUO1xuICAgIHRoaXMubWl0dGVuc0hlYWRHcm91cC5hZGQodGhpcy5taXR0ZW5zUG9ydHJhaXRNZXNoKTtcblxuICAgIHRoaXMubWl0dGVuc0dyb3VwLmFkZCh0aGlzLm1pdHRlbnNIZWFkR3JvdXApO1xuXG4gICAgLy8gU3VidGxlIHNpbmlzdGVyIHNwZWN0cmFsIGF1cmEgaGFsbyBiZWhpbmQgTWl0dGVucyBzbyBzaWxob3VldHRlIHBvcHMgZnJvbSB0aGUgcGl0Y2gtYmxhY2sgdm9pZFxuICAgIHRoaXMubWl0dGVuc0F1cmFNYXQgPSBuZXcgVEhSRUUuU2hhZGVyTWF0ZXJpYWwoe1xuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICAgIGJsZW5kaW5nOiBUSFJFRS5BZGRpdGl2ZUJsZW5kaW5nLFxuICAgICAgdW5pZm9ybXM6IHtcbiAgICAgICAgdVRpbWU6IHsgdmFsdWU6IDAgfSxcbiAgICAgICAgdUludGVuc2l0eTogeyB2YWx1ZTogMC40NSB9LFxuICAgICAgICB1Q29sb3JJbm5lcjogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKDB4NWMxODJjKSB9LFxuICAgICAgICB1Q29sb3JPdXRlcjogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKDB4MWEwYzJlKSB9LFxuICAgICAgfSxcbiAgICAgIHZlcnRleFNoYWRlcjogYFxuICAgICAgICB2YXJ5aW5nIHZlYzIgdlV2O1xuICAgICAgICB2b2lkIG1haW4oKSB7XG4gICAgICAgICAgdlV2ID0gdXY7XG4gICAgICAgICAgZ2xfUG9zaXRpb24gPSBwcm9qZWN0aW9uTWF0cml4ICogbW9kZWxWaWV3TWF0cml4ICogdmVjNChwb3NpdGlvbiwgMS4wKTtcbiAgICAgICAgfVxuICAgICAgYCxcbiAgICAgIGZyYWdtZW50U2hhZGVyOiBgXG4gICAgICAgIHVuaWZvcm0gZmxvYXQgdVRpbWU7XG4gICAgICAgIHVuaWZvcm0gZmxvYXQgdUludGVuc2l0eTtcbiAgICAgICAgdW5pZm9ybSB2ZWMzIHVDb2xvcklubmVyO1xuICAgICAgICB1bmlmb3JtIHZlYzMgdUNvbG9yT3V0ZXI7XG4gICAgICAgIHZhcnlpbmcgdmVjMiB2VXY7XG4gICAgICAgIHZvaWQgbWFpbigpIHtcbiAgICAgICAgICB2ZWMyIHAgPSAodlV2IC0gMC41KSAqIDIuMDtcbiAgICAgICAgICBmbG9hdCByID0gbGVuZ3RoKHApO1xuICAgICAgICAgIGZsb2F0IGFuZ2xlID0gYXRhbihwLnksIHAueCk7XG4gICAgICAgICAgZmxvYXQgd2lzcCA9IDAuODQgKyAwLjE2ICogc2luKGFuZ2xlICogNS4wICsgdVRpbWUgKiAyLjIpICogY29zKHIgKiA0LjUgLSB1VGltZSAqIDEuNik7XG4gICAgICAgICAgZmxvYXQgcmFkaWFsID0gc21vb3Roc3RlcCgxLjAsIDAuMTgsIHIpICogd2lzcDtcbiAgICAgICAgICB2ZWMzIGNvbCA9IG1peCh1Q29sb3JPdXRlciwgdUNvbG9ySW5uZXIsIHNtb290aHN0ZXAoMC45LCAwLjE1LCByKSk7XG4gICAgICAgICAgZmxvYXQgYWxwaGEgPSByYWRpYWwgKiByYWRpYWwgKiB1SW50ZW5zaXR5O1xuICAgICAgICAgIGdsX0ZyYWdDb2xvciA9IHZlYzQoY29sLCBhbHBoYSk7XG4gICAgICAgIH1cbiAgICAgIGAsXG4gICAgfSk7XG4gICAgY29uc3QgYXVyYU1lc2ggPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgzLjYsIDMuOCksIHRoaXMubWl0dGVuc0F1cmFNYXQpO1xuICAgIGF1cmFNZXNoLnBvc2l0aW9uLnNldCgwLCAxLjU1LCAtMC40OCk7XG4gICAgYXVyYU1lc2gucmF5Y2FzdCA9IE5PT1BfUkFZQ0FTVDtcbiAgICB0aGlzLm1pdHRlbnNHcm91cC5hZGQoYXVyYU1lc2gpO1xuXG4gICAgdGhpcy5taXR0ZW5zR3JvdXAudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMubWl0dGVuc0dyb3VwKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRDb21iYXRWZngoKTogdm9pZCB7XG4gICAgLy8gMS4gUXVlZW4ncyBzcGVjdHJhbCBzd29yZFxuICAgIGNvbnN0IHN3b3JkR2VvID0gdGhpcy5waWVjZUdlb21ldHJpZXMuZ2V0KCdTd29yZCcpID8/IG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjA4LCAxLjEsIDAuMDMpO1xuICAgIHRoaXMuc3dvcmRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IG5ldyBUSFJFRS5Db2xvcigweGQ4ZWNmZiksXG4gICAgICBlbWlzc2l2ZTogbmV3IFRIUkVFLkNvbG9yKDB4NTI4OGZmKSxcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAxLjUsXG4gICAgICByb3VnaG5lc3M6IDAuMixcbiAgICAgIG1ldGFsbmVzczogMC43NSxcbiAgICB9KTtcbiAgICB0aGlzLnN3b3JkTWVzaCA9IG5ldyBUSFJFRS5NZXNoKHN3b3JkR2VvLCB0aGlzLnN3b3JkTWF0KTtcbiAgICB0aGlzLnN3b3JkTWVzaC5zY2FsZS5zZXRTY2FsYXIoMC44NSk7XG4gICAgdGhpcy5zd29yZE1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMudGFibGVHcm91cC5hZGQodGhpcy5zd29yZE1lc2gpO1xuXG4gICAgLy8gMi4gQmlzaG9wJ3MgYXJjYW5lIHJ1bmUgcmluZyAmIG1hZ2ljIGJlYW1cbiAgICB0aGlzLm1hZ2ljTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHg5YTY4ZmYpLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjksXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgIH0pO1xuICAgIGNvbnN0IG1SaW5nR2VvID0gbmV3IFRIUkVFLlJpbmdHZW9tZXRyeSgwLjI0LCAwLjM0LCAyNCk7XG4gICAgbVJpbmdHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgIHRoaXMubWFnaWNSaW5nID0gbmV3IFRIUkVFLk1lc2gobVJpbmdHZW8sIHRoaXMubWFnaWNNYXQpO1xuICAgIHRoaXMubWFnaWNSaW5nLnZpc2libGUgPSBmYWxzZTtcbiAgICB0aGlzLnRhYmxlR3JvdXAuYWRkKHRoaXMubWFnaWNSaW5nKTtcblxuICAgIGNvbnN0IGJlYW1HZW8gPSBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjA1NSwgMC4wOSwgMS4wLCAxMCk7XG4gICAgYmVhbUdlby5yb3RhdGVYKE1hdGguUEkgLyAyKTtcbiAgICB0aGlzLm1hZ2ljQmVhbSA9IG5ldyBUSFJFRS5NZXNoKGJlYW1HZW8sIHRoaXMubWFnaWNNYXQpO1xuICAgIHRoaXMubWFnaWNCZWFtLnZpc2libGUgPSBmYWxzZTtcbiAgICB0aGlzLnRhYmxlR3JvdXAuYWRkKHRoaXMubWFnaWNCZWFtKTtcblxuICAgIC8vIDMuIFJvb2sgLyBLaW5nIGltcGFjdCBzaG9ja3dhdmUgcmluZ1xuICAgIHRoaXMuc2hvY2t3YXZlTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiBuZXcgVEhSRUUuQ29sb3IoMHhmZjQyMzgpLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjg1LFxuICAgICAgc2lkZTogVEhSRUUuRG91YmxlU2lkZSxcbiAgICB9KTtcbiAgICBjb25zdCBzaG9ja0dlbyA9IG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkoMC4xOCwgMC4zMiwgMjQpO1xuICAgIHNob2NrR2VvLnJvdGF0ZVgoLU1hdGguUEkgLyAyKTtcbiAgICB0aGlzLnNob2Nrd2F2ZVJpbmcgPSBuZXcgVEhSRUUuTWVzaChzaG9ja0dlbywgdGhpcy5zaG9ja3dhdmVNYXQpO1xuICAgIHRoaXMuc2hvY2t3YXZlUmluZy52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy50YWJsZUdyb3VwLmFkZCh0aGlzLnNob2Nrd2F2ZVJpbmcpO1xuXG4gICAgLy8gNC4gUG9vbGVkIHdvb2QvYm9uZSBzcGxpbnRlcnMgZm9yIHBpZWNlIHNoYXR0ZXIgYnVyc3RzXG4gICAgY29uc3Qgc2hhcmRHZW8gPSBuZXcgVEhSRUUuVGV0cmFoZWRyb25HZW9tZXRyeSgwLjA3NSwgMCk7XG4gICAgY29uc3Qgc2hhcmRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhjYmM2YmEsIHJvdWdobmVzczogMC42NSB9KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI4OyBpKyspIHtcbiAgICAgIGNvbnN0IG0gPSBuZXcgVEhSRUUuTWVzaChzaGFyZEdlbywgc2hhcmRNYXQpO1xuICAgICAgbS52aXNpYmxlID0gZmFsc2U7XG4gICAgICB0aGlzLnRhYmxlR3JvdXAuYWRkKG0pO1xuICAgICAgdGhpcy5zcGxpbnRlcnMucHVzaCh7XG4gICAgICAgIG1lc2g6IG0sXG4gICAgICAgIHZlbDogbmV3IFRIUkVFLlZlY3RvcjMoKSxcbiAgICAgICAgcm90VmVsOiBuZXcgVEhSRUUuVmVjdG9yMygpLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiAwLjc1LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gNS4gUG9vbGVkIHBhbGUgc3BlY3RyYWwgY2luZGVycyArIGRhcmsgZHJpZnRpbmcgYXNoIGZsYWtlcyBmb3IgSG9zdCBkZWZlYXQgc2hhdHRlclxuICAgIGNvbnN0IGFzaEdlbyA9IG5ldyBUSFJFRS5PY3RhaGVkcm9uR2VvbWV0cnkoMC4wNjUsIDApO1xuICAgIGNvbnN0IGFzaE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweDk4YzhmZiB9KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY1OyBpKyspIHtcbiAgICAgIGNvbnN0IG0gPSBuZXcgVEhSRUUuTWVzaChhc2hHZW8sIGFzaE1hdCk7XG4gICAgICBtLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIG0ucmF5Y2FzdCA9IE5PT1BfUkFZQ0FTVDtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKG0pO1xuICAgICAgdGhpcy5hc2hQYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIG1lc2g6IG0sXG4gICAgICAgIHZlbDogbmV3IFRIUkVFLlZlY3RvcjMoKSxcbiAgICAgICAgcm90VmVsOiBuZXcgVEhSRUUuVmVjdG9yMygpLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiAyLjMsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBjb25zdCBkYXJrQXNoR2VvID0gbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMC4xNCwgMC4xNCk7XG4gICAgY29uc3QgZGFya0FzaE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogbmV3IFRIUkVFLkNvbG9yKDB4MjgyYjMzKSxcbiAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHgxNjBhMGUpLFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNDUsXG4gICAgICByb3VnaG5lc3M6IDAuOTIsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgIH0pO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgODU7IGkrKykge1xuICAgICAgY29uc3QgbSA9IG5ldyBUSFJFRS5NZXNoKGRhcmtBc2hHZW8sIGRhcmtBc2hNYXQpO1xuICAgICAgbS52aXNpYmxlID0gZmFsc2U7XG4gICAgICBtLnJheWNhc3QgPSBOT09QX1JBWUNBU1Q7XG4gICAgICB0aGlzLnNjZW5lLmFkZChtKTtcbiAgICAgIHRoaXMuZGFya0FzaFBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgbWVzaDogbSxcbiAgICAgICAgdmVsOiBuZXcgVEhSRUUuVmVjdG9yMygpLFxuICAgICAgICByb3RWZWw6IG5ldyBUSFJFRS5WZWN0b3IzKCksXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDIuNixcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzcXVhcmVUb1dvcmxkKHNxOiBudW1iZXIpOiBUSFJFRS5WZWN0b3IzIHtcbiAgICBjb25zdCByYW5rID0gc3EgPj4gMztcbiAgICBjb25zdCBmaWxlID0gc3EgJiA3O1xuICAgIGNvbnN0IHggPSAoZmlsZSAtIDMuNSkgKiBTUV9TSVpFO1xuICAgIGNvbnN0IHogPSAoMy41IC0gcmFuaykgKiBTUV9TSVpFO1xuICAgIHJldHVybiBuZXcgVEhSRUUuVmVjdG9yMyh4LCBCT0FSRF9ZLCB6KTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jQm9hcmQoYm9hcmQ6IChQaWVjZSB8IG51bGwpW10pOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIHRoaXMucGllY2VzQnlJZC52YWx1ZXMoKSkge1xuICAgICAgdGhpcy5ib2FyZEdyb3VwLnJlbW92ZShlbnRyeS5ncm91cCk7XG4gICAgfVxuICAgIHRoaXMucGllY2VzQnlJZC5jbGVhcigpO1xuXG4gICAgZm9yIChsZXQgc3EgPSAwOyBzcSA8IDY0OyBzcSsrKSB7XG4gICAgICBjb25zdCBwID0gYm9hcmRbc3FdO1xuICAgICAgaWYgKCFwKSBjb250aW51ZTtcbiAgICAgIHRoaXMuc3Bhd25QaWVjZU1lc2gocCwgc3EpO1xuICAgIH1cbiAgICB0aGlzLmNsZWFySGlnaGxpZ2h0cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blBpZWNlTWVzaChwaWVjZTogUGllY2UsIHNxOiBudW1iZXIpOiBBY3RpdmVQaWVjZU1lc2gge1xuICAgIGNvbnN0IGdlb05hbWUgPSBQSUVDRV9OQU1FX01BUFtwaWVjZS50eXBlXTtcbiAgICBjb25zdCBoID0gaGFzaElkKHBpZWNlLmlkKTtcbiAgICBjb25zdCBpc0RhbWFnZWQgPSAoaCAlIDUpIDwgMjsgLy8gfjQwJSBvZiBwaWVjZXMgY2FycnkgY2hpcHBlZC9jcmFja2VkIGdlb21ldHJ5ICYgd2VhclxuXG4gICAgY29uc3QgZ2VvID1cbiAgICAgIChpc0RhbWFnZWQgPyB0aGlzLmRhbWFnZWRQaWVjZUdlb21ldHJpZXMuZ2V0KGdlb05hbWUpIDogdW5kZWZpbmVkKSA/P1xuICAgICAgdGhpcy5waWVjZUdlb21ldHJpZXMuZ2V0KGdlb05hbWUpID8/XG4gICAgICBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjE4LCAwLjI0LCAwLjYsIDEyKTtcblxuICAgIGNvbnN0IG1hdCA9XG4gICAgICBwaWVjZS5jb2xvciA9PT0gJ3cnXG4gICAgICAgID8gaXNEYW1hZ2VkXG4gICAgICAgICAgPyB0aGlzLndvcm5XaGl0ZVBpZWNlTWF0XG4gICAgICAgICAgOiB0aGlzLndoaXRlUGllY2VNYXRcbiAgICAgICAgOiBpc0RhbWFnZWRcbiAgICAgICAgICA/IHRoaXMud29ybkJsYWNrUGllY2VNYXRcbiAgICAgICAgICA6IHRoaXMuYmxhY2tQaWVjZU1hdDtcblxuICAgIGNvbnN0IGdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgY29uc3QgbWVzaCA9IG5ldyBUSFJFRS5NZXNoKGdlbywgbWF0KTtcbiAgICBtZXNoLnNjYWxlLnNldFNjYWxhcihQSUVDRV9TQ0FMRV9NQVBbcGllY2UudHlwZV0pO1xuICAgIG1lc2guY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgbWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcblxuICAgIC8vIEZhY2Uga25pZ2h0cyB0b3dhcmQgb3Bwb25lbnQ7IHNsaWdodGx5IHJvdGF0ZSBkYW1hZ2VkIHBpZWNlcyBzbyBjaGlwcyBmYWNlIHZhcmlvdXMgYW5nbGVzXG4gICAgaWYgKHBpZWNlLnR5cGUgPT09ICduJykge1xuICAgICAgbWVzaC5yb3RhdGlvbi55ID0gcGllY2UuY29sb3IgPT09ICd3JyA/IE1hdGguUEkgOiAwO1xuICAgIH0gZWxzZSBpZiAoaXNEYW1hZ2VkKSB7XG4gICAgICBtZXNoLnJvdGF0aW9uLnkgPSAoKGggJSAxMikgLyAxMikgKiBNYXRoLlBJICogMjtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgdW5zZXR0bGluZyBsZWFuIG9uIGEgZmV3IGRhbWFnZWQgcGllY2VzXG4gICAgY29uc3QgYmFzZVRpbHRYID0gaXNEYW1hZ2VkICYmIChoICUgMyA9PT0gMCkgPyAoKChoID4+IDQpICUgNykgLSAzKSAqIDAuMDEyIDogMDtcbiAgICBjb25zdCBiYXNlVGlsdFogPSBpc0RhbWFnZWQgJiYgKGggJSAyID09PSAwKSA/ICgoKGggPj4gOCkgJSA3KSAtIDMpICogMC4wMTQgOiAwO1xuICAgIG1lc2gucm90YXRpb24ueCA9IGJhc2VUaWx0WDtcbiAgICBtZXNoLnJvdGF0aW9uLnogPSBiYXNlVGlsdFo7XG5cbiAgICBtZXNoLnVzZXJEYXRhID0geyBwaWVjZUlkOiBwaWVjZS5pZCB9O1xuICAgIGdyb3VwLmFkZChtZXNoKTtcblxuICAgIGNvbnN0IHBvcyA9IHRoaXMuc3F1YXJlVG9Xb3JsZChzcSk7XG4gICAgZ3JvdXAucG9zaXRpb24uY29weShwb3MpO1xuICAgIHRoaXMuYm9hcmRHcm91cC5hZGQoZ3JvdXApO1xuXG4gICAgY29uc3QgZW50cnk6IEFjdGl2ZVBpZWNlTWVzaCA9IHtcbiAgICAgIGlkOiBwaWVjZS5pZCxcbiAgICAgIGNvbG9yOiBwaWVjZS5jb2xvcixcbiAgICAgIHR5cGU6IHBpZWNlLnR5cGUsXG4gICAgICBzcXVhcmU6IHNxLFxuICAgICAgZ3JvdXAsXG4gICAgICBtZXNoLFxuICAgICAgYmFzZVRpbHRYLFxuICAgICAgYmFzZVRpbHRaLFxuICAgIH07XG4gICAgdGhpcy5waWVjZXNCeUlkLnNldChwaWVjZS5pZCwgZW50cnkpO1xuICAgIHJldHVybiBlbnRyeTtcbiAgfVxuXG4gIHB1YmxpYyBwcm9tb3RlUGllY2VNZXNoKHNxOiBudW1iZXIsIG5ld1R5cGU6IFBpZWNlVHlwZSk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZW50cnkgb2YgdGhpcy5waWVjZXNCeUlkLnZhbHVlcygpKSB7XG4gICAgICBpZiAoZW50cnkuc3F1YXJlID09PSBzcSkge1xuICAgICAgICBlbnRyeS50eXBlID0gbmV3VHlwZTtcbiAgICAgICAgY29uc3QgZ2VvID0gdGhpcy5waWVjZUdlb21ldHJpZXMuZ2V0KFBJRUNFX05BTUVfTUFQW25ld1R5cGVdKTtcbiAgICAgICAgaWYgKGdlbykge1xuICAgICAgICAgIGVudHJ5Lm1lc2guZ2VvbWV0cnkgPSBnZW87XG4gICAgICAgICAgZW50cnkubWVzaC5zY2FsZS5zZXRTY2FsYXIoUElFQ0VfU0NBTEVfTUFQW25ld1R5cGVdKTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgaGlnaGxpZ2h0U2VsZWN0aW9uKHNlbGVjdGVkU3E6IG51bWJlciB8IG51bGwsIGxlZ2FsTW92ZXM6IENoZXNzTW92ZVtdKTogdm9pZCB7XG4gICAgaWYgKHNlbGVjdGVkU3EgPT09IG51bGwpIHtcbiAgICAgIHRoaXMuc2VsZWN0UmluZy52aXNpYmxlID0gZmFsc2U7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnNxdWFyZVRvV29ybGQoc2VsZWN0ZWRTcSk7XG4gICAgICB0aGlzLnNlbGVjdFJpbmcucG9zaXRpb24uc2V0KHAueCwgQk9BUkRfWSArIDAuMDA5LCBwLnopO1xuICAgICAgdGhpcy5zZWxlY3RSaW5nLnZpc2libGUgPSB0cnVlO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5sZWdhbERvdHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIHRoaXMubGVnYWxEb3RzW2ldLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIHRoaXMuY2FwdHVyZVJpbmdzW2ldLnZpc2libGUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBsZXQgZG90SWR4ID0gMDtcbiAgICBsZXQgY2FwSWR4ID0gMDtcbiAgICBjb25zdCBzZWVuID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgZm9yIChjb25zdCBtIG9mIGxlZ2FsTW92ZXMpIHtcbiAgICAgIGlmIChzZWVuLmhhcyhtLnRvKSkgY29udGludWU7XG4gICAgICBzZWVuLmFkZChtLnRvKTtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnNxdWFyZVRvV29ybGQobS50byk7XG4gICAgICBpZiAobS5jYXB0dXJlZCkge1xuICAgICAgICBpZiAoY2FwSWR4IDwgdGhpcy5jYXB0dXJlUmluZ3MubGVuZ3RoKSB7XG4gICAgICAgICAgdGhpcy5jYXB0dXJlUmluZ3NbY2FwSWR4XS5wb3NpdGlvbi5zZXQocC54LCBCT0FSRF9ZICsgMC4wMDksIHAueik7XG4gICAgICAgICAgdGhpcy5jYXB0dXJlUmluZ3NbY2FwSWR4XS52aXNpYmxlID0gdHJ1ZTtcbiAgICAgICAgICBjYXBJZHgrKztcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaWYgKGRvdElkeCA8IHRoaXMubGVnYWxEb3RzLmxlbmd0aCkge1xuICAgICAgICAgIHRoaXMubGVnYWxEb3RzW2RvdElkeF0ucG9zaXRpb24uc2V0KHAueCwgQk9BUkRfWSArIDAuMDA4LCBwLnopO1xuICAgICAgICAgIHRoaXMubGVnYWxEb3RzW2RvdElkeF0udmlzaWJsZSA9IHRydWU7XG4gICAgICAgICAgZG90SWR4Kys7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgaGlnaGxpZ2h0TGFzdE1vdmUoZnJvbVNxOiBudW1iZXIgfCBudWxsLCB0b1NxOiBudW1iZXIgfCBudWxsKTogdm9pZCB7XG4gICAgaWYgKGZyb21TcSA9PT0gbnVsbCB8fCB0b1NxID09PSBudWxsKSB7XG4gICAgICB0aGlzLmxhc3RGcm9tUGxhdGUudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgdGhpcy5sYXN0VG9QbGF0ZS52aXNpYmxlID0gZmFsc2U7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHAxID0gdGhpcy5zcXVhcmVUb1dvcmxkKGZyb21TcSk7XG4gICAgY29uc3QgcDIgPSB0aGlzLnNxdWFyZVRvV29ybGQodG9TcSk7XG4gICAgdGhpcy5sYXN0RnJvbVBsYXRlLnBvc2l0aW9uLnNldChwMS54LCBCT0FSRF9ZICsgMC4wMDUsIHAxLnopO1xuICAgIHRoaXMubGFzdFRvUGxhdGUucG9zaXRpb24uc2V0KHAyLngsIEJPQVJEX1kgKyAwLjAwNSwgcDIueik7XG4gICAgdGhpcy5sYXN0RnJvbVBsYXRlLnZpc2libGUgPSB0cnVlO1xuICAgIHRoaXMubGFzdFRvUGxhdGUudmlzaWJsZSA9IHRydWU7XG4gIH1cblxuICBwdWJsaWMgaGlnaGxpZ2h0Q2hlY2soa2luZ1NxOiBudW1iZXIgfCBudWxsKTogdm9pZCB7XG4gICAgaWYgKGtpbmdTcSA9PT0gbnVsbCkge1xuICAgICAgdGhpcy5jaGVja1JpbmcudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBwID0gdGhpcy5zcXVhcmVUb1dvcmxkKGtpbmdTcSk7XG4gICAgdGhpcy5jaGVja1JpbmcucG9zaXRpb24uc2V0KHAueCwgQk9BUkRfWSArIDAuMDEwLCBwLnopO1xuICAgIHRoaXMuY2hlY2tSaW5nLnZpc2libGUgPSB0cnVlO1xuICB9XG5cbiAgcHVibGljIGNsZWFySGlnaGxpZ2h0cygpOiB2b2lkIHtcbiAgICB0aGlzLmhpZ2hsaWdodFNlbGVjdGlvbihudWxsLCBbXSk7XG4gICAgdGhpcy5oaWdobGlnaHRMYXN0TW92ZShudWxsLCBudWxsKTtcbiAgICB0aGlzLmhpZ2hsaWdodENoZWNrKG51bGwpO1xuICB9XG5cbiAgLyoqXG4gICAqIFVwZGF0ZXMgc3VidGxlIGNvbmZpbmVtZW50IG1vdXNlLXBhcmFsbGF4IGxvb2sgb2Zmc2V0LlxuICAgKi9cbiAgcHVibGljIHNldEhvdmVyQ2xpZW50UG9zKGNsaWVudFg6IG51bWJlciwgY2xpZW50WTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcmVjdCA9IHRoaXMuY2FudmFzLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGlmIChyZWN0LndpZHRoID09PSAwIHx8IHJlY3QuaGVpZ2h0ID09PSAwKSByZXR1cm47XG4gICAgY29uc3QgbnggPSAoKGNsaWVudFggLSByZWN0LmxlZnQpIC8gcmVjdC53aWR0aCkgKiAyIC0gMTtcbiAgICBjb25zdCBueSA9IC0oKGNsaWVudFkgLSByZWN0LnRvcCkgLyByZWN0LmhlaWdodCkgKiAyICsgMTtcblxuICAgIC8vIFN1YnRsZSBtb3VzZS1wYXJhbGxheCBsb29rLWFyb3VuZCB3aXRoIGdlbnRsZSBjZW50ZXIgZGVhZHpvbmUgc28gY2xpY2tpbmcgc3RheXMgcm9jay1zdGVhZHlcbiAgICBjb25zdCBkZWFkem9uZVggPSBNYXRoLmFicyhueCkgPiAwLjIyID8gKG54IC0gTWF0aC5zaWduKG54KSAqIDAuMjIpIC8gMC43OCA6IDA7XG4gICAgY29uc3QgZGVhZHpvbmVZID0gTWF0aC5hYnMobnkpID4gMC4yNSA/IChueSAtIE1hdGguc2lnbihueSkgKiAwLjI1KSAvIDAuNzUgOiAwO1xuICAgIHRoaXMucGFyYWxsYXhUYXJnZXRZYXcgPSAtZGVhZHpvbmVYICogMC4xMjtcbiAgICB0aGlzLnBhcmFsbGF4VGFyZ2V0UGl0Y2ggPSBkZWFkem9uZVkgKiAwLjA1NTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydERyYWdMb29rKCk6IHZvaWQge1xuICAgIHRoaXMuaXNEcmFnTG9va2luZyA9IHRydWU7XG4gIH1cblxuICBwdWJsaWMgZHJhZ0xvb2tEZWx0YShkeFB4OiBudW1iZXIsIGR5UHg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5pc0RyYWdMb29raW5nKSByZXR1cm47XG4gICAgdGhpcy5kcmFnTG9va1lhdyA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcCh0aGlzLmRyYWdMb29rWWF3IC0gZHhQeCAqIDAuMDAzMiwgLTAuNjIsIDAuNjIpO1xuICAgIHRoaXMuZHJhZ0xvb2tQaXRjaCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcCh0aGlzLmRyYWdMb29rUGl0Y2ggLSBkeVB4ICogMC4wMDI2LCAtMC4xMCwgMC40Mik7XG4gIH1cblxuICBwdWJsaWMgZW5kRHJhZ0xvb2soKTogdm9pZCB7XG4gICAgdGhpcy5pc0RyYWdMb29raW5nID0gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgc2V0S2V5TG9vayh5YXc6IG51bWJlciwgcGl0Y2g6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMua2V5TG9va1lhdyA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcCh5YXcsIC0wLjU4LCAwLjU4KTtcbiAgICB0aGlzLmtleUxvb2tQaXRjaCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChwaXRjaCwgLTAuMDgsIDAuMzgpO1xuICB9XG5cbiAgcHVibGljIHNldExvb2tPZmZzZXQoeWF3OiBudW1iZXIsIHBpdGNoOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmRyYWdMb29rWWF3ID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKHlhdywgLTAuNjIsIDAuNjIpO1xuICAgIHRoaXMuZHJhZ0xvb2tQaXRjaCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChwaXRjaCwgLTAuMTAsIDAuNDIpO1xuICAgIHRoaXMuY3VycmVudExvb2tZYXcgPSB0aGlzLmRyYWdMb29rWWF3O1xuICAgIHRoaXMuY3VycmVudExvb2tQaXRjaCA9IHRoaXMuZHJhZ0xvb2tQaXRjaDtcbiAgfVxuXG4gIHB1YmxpYyBwaWNrU3F1YXJlQXRDbGllbnRQb3MoY2xpZW50WDogbnVtYmVyLCBjbGllbnRZOiBudW1iZXIpOiBudW1iZXIgfCBudWxsIHtcbiAgICBjb25zdCByZWN0ID0gdGhpcy5jYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgaWYgKHJlY3Qud2lkdGggPT09IDAgfHwgcmVjdC5oZWlnaHQgPT09IDApIHJldHVybiBudWxsO1xuICAgIHRoaXMucG9pbnRlci54ID0gKChjbGllbnRYIC0gcmVjdC5sZWZ0KSAvIHJlY3Qud2lkdGgpICogMiAtIDE7XG4gICAgdGhpcy5wb2ludGVyLnkgPSAtKChjbGllbnRZIC0gcmVjdC50b3ApIC8gcmVjdC5oZWlnaHQpICogMiArIDE7XG4gICAgdGhpcy5yYXljYXN0ZXIuc2V0RnJvbUNhbWVyYSh0aGlzLnBvaW50ZXIsIHRoaXMuY2FtZXJhKTtcblxuICAgIGNvbnN0IHBpZWNlTWVzaGVzID0gQXJyYXkuZnJvbSh0aGlzLnBpZWNlc0J5SWQudmFsdWVzKCkpLm1hcCgoZSkgPT4gZS5tZXNoKTtcbiAgICBjb25zdCBwaWVjZUhpdHMgPSB0aGlzLnJheWNhc3Rlci5pbnRlcnNlY3RPYmplY3RzKHBpZWNlTWVzaGVzLCBmYWxzZSk7XG4gICAgaWYgKHBpZWNlSGl0cy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBwaWQgPSBwaWVjZUhpdHNbMF0ub2JqZWN0LnVzZXJEYXRhPy5waWVjZUlkIGFzIHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICAgIGlmIChwaWQpIHtcbiAgICAgICAgY29uc3QgZW50cnkgPSB0aGlzLnBpZWNlc0J5SWQuZ2V0KHBpZCk7XG4gICAgICAgIGlmIChlbnRyeSkgcmV0dXJuIGVudHJ5LnNxdWFyZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzcUhpdHMgPSB0aGlzLnJheWNhc3Rlci5pbnRlcnNlY3RPYmplY3RzKHRoaXMuc3F1YXJlTWVzaGVzLCBmYWxzZSk7XG4gICAgaWYgKHNxSGl0cy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBzcSA9IHNxSGl0c1swXS5vYmplY3QudXNlckRhdGE/LnNxdWFyZTtcbiAgICAgIGlmICh0eXBlb2Ygc3EgPT09ICdudW1iZXInKSByZXR1cm4gc3E7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kUGllY2VBdFNxdWFyZShzcTogbnVtYmVyKTogQWN0aXZlUGllY2VNZXNoIHwgbnVsbCB7XG4gICAgZm9yIChjb25zdCBlbnRyeSBvZiB0aGlzLnBpZWNlc0J5SWQudmFsdWVzKCkpIHtcbiAgICAgIGlmIChlbnRyeS5zcXVhcmUgPT09IHNxKSByZXR1cm4gZW50cnk7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHVibGljIGFuaW1hdGVNb3ZlKFxuICAgIG1vdmU6IENoZXNzTW92ZSxcbiAgICBvbkltcGFjdDogKCkgPT4gdm9pZCxcbiAgICBvbkNvbXBsZXRlOiAoKSA9PiB2b2lkXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGF0dGFja2VyID0gdGhpcy5maW5kUGllY2VBdFNxdWFyZShtb3ZlLmZyb20pO1xuICAgIGlmICghYXR0YWNrZXIpIHtcbiAgICAgIG9uSW1wYWN0KCk7XG4gICAgICBvbkNvbXBsZXRlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgY2FwU3EgPSBtb3ZlLmNhcHR1cmVkU3F1YXJlID8/IG1vdmUudG87XG4gICAgY29uc3QgdmljdGltID0gbW92ZS5jYXB0dXJlZCA/IHRoaXMuZmluZFBpZWNlQXRTcXVhcmUoY2FwU3EpIDogbnVsbDtcblxuICAgIGxldCByb29rUGFydG5lcjogTW92ZUFuaW1TdGF0ZVsncm9va1BhcnRuZXInXSA9IG51bGw7XG4gICAgaWYgKG1vdmUuaXNDYXN0bGVLaW5nIHx8IG1vdmUuaXNDYXN0bGVRdWVlbikge1xuICAgICAgY29uc3QgckZyb20gPSBtb3ZlLmlzQ2FzdGxlS2luZ1xuICAgICAgICA/IChtb3ZlLmNvbG9yID09PSAndycgPyA3IDogNjMpXG4gICAgICAgIDogKG1vdmUuY29sb3IgPT09ICd3JyA/IDAgOiA1Nik7XG4gICAgICBjb25zdCByVG8gPSBtb3ZlLmlzQ2FzdGxlS2luZ1xuICAgICAgICA/IChtb3ZlLmNvbG9yID09PSAndycgPyA1IDogNjEpXG4gICAgICAgIDogKG1vdmUuY29sb3IgPT09ICd3JyA/IDMgOiA1OSk7XG4gICAgICBjb25zdCByb29rID0gdGhpcy5maW5kUGllY2VBdFNxdWFyZShyRnJvbSk7XG4gICAgICBpZiAocm9vaykge1xuICAgICAgICByb29rUGFydG5lciA9IHtcbiAgICAgICAgICBwaWVjZTogcm9vayxcbiAgICAgICAgICBmcm9tUG9zOiB0aGlzLnNxdWFyZVRvV29ybGQockZyb20pLFxuICAgICAgICAgIHRvUG9zOiB0aGlzLnNxdWFyZVRvV29ybGQoclRvKSxcbiAgICAgICAgfTtcbiAgICAgICAgcm9vay5zcXVhcmUgPSByVG87XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgc3RhcnRQb3MgPSB0aGlzLnNxdWFyZVRvV29ybGQobW92ZS5mcm9tKTtcbiAgICBjb25zdCBlbmRQb3MgPSB0aGlzLnNxdWFyZVRvV29ybGQobW92ZS50byk7XG4gICAgYXR0YWNrZXIuc3F1YXJlID0gbW92ZS50bztcblxuICAgIGNvbnN0IGlzQ2FwdHVyZSA9IHZpY3RpbSAhPT0gbnVsbDtcbiAgICBsZXQgZHVyYXRpb24gPSAwLjM0O1xuICAgIGlmIChpc0NhcHR1cmUpIHtcbiAgICAgIGR1cmF0aW9uID0gbW92ZS5waWVjZSA9PT0gJ3InID8gMC45MiA6IG1vdmUucGllY2UgPT09ICdxJyB8fCBtb3ZlLnBpZWNlID09PSAnYicgPyAwLjg4IDogMC43MjtcbiAgICB9XG5cbiAgICB0aGlzLmFjdGl2ZUFuaW0gPSB7XG4gICAgICBtb3ZlLFxuICAgICAgYXR0YWNrZXIsXG4gICAgICB2aWN0aW0sXG4gICAgICByb29rUGFydG5lcixcbiAgICAgIHN0YXJ0UG9zLFxuICAgICAgZW5kUG9zLFxuICAgICAgZWxhcHNlZDogMCxcbiAgICAgIGR1cmF0aW9uLFxuICAgICAgaW1wYWN0VHJpZ2dlcmVkOiBmYWxzZSxcbiAgICAgIG9uSW1wYWN0LFxuICAgICAgb25Db21wbGV0ZSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blNwbGludGVycyhwb3M6IFRIUkVFLlZlY3RvcjMpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5zcGxpbnRlcnMpIHtcbiAgICAgIHAubWVzaC52aXNpYmxlID0gdHJ1ZTtcbiAgICAgIHAubWVzaC5wb3NpdGlvbi5zZXQoXG4gICAgICAgIHBvcy54ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4yLFxuICAgICAgICBwb3MueSArIDAuMTUgKyBNYXRoLnJhbmRvbSgpICogMC4zNSxcbiAgICAgICAgcG9zLnogKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjJcbiAgICAgICk7XG4gICAgICBjb25zdCBhbmcgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICBjb25zdCBzcGQgPSAxLjIgKyBNYXRoLnJhbmRvbSgpICogMi40O1xuICAgICAgcC52ZWwuc2V0KE1hdGguY29zKGFuZykgKiBzcGQsIDIuMCArIE1hdGgucmFuZG9tKCkgKiAyLjgsIE1hdGguc2luKGFuZykgKiBzcGQpO1xuICAgICAgcC5yb3RWZWwuc2V0KChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDE0LCAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxNCwgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTQpO1xuICAgICAgcC5saWZlID0gcC5tYXhMaWZlO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25CdWxiU2hhdHRlclBhcnRpY2xlcyh3b3JsZFBvczogVEhSRUUuVmVjdG9yMyk6IHZvaWQge1xuICAgIC8vIEdsYXNzIHNoYXJkcyBjYXNjYWRpbmcgZG93biBvbnRvIHRoZSBib2FyZC90YWJsZVxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLmJ1bGJHbGFzc1NoYXJkcykge1xuICAgICAgcC5tZXNoLnZpc2libGUgPSB0cnVlO1xuICAgICAgcC5tZXNoLnBvc2l0aW9uLnNldChcbiAgICAgICAgd29ybGRQb3MueCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMTYsXG4gICAgICAgIHdvcmxkUG9zLnkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjE0LFxuICAgICAgICB3b3JsZFBvcy56ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4xNlxuICAgICAgKTtcbiAgICAgIGNvbnN0IGFuZyA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGNvbnN0IHNwZCA9IDAuOCArIE1hdGgucmFuZG9tKCkgKiAyLjI7XG4gICAgICBwLnZlbC5zZXQoTWF0aC5jb3MoYW5nKSAqIHNwZCwgLTAuNCArIE1hdGgucmFuZG9tKCkgKiAxLjQsIE1hdGguc2luKGFuZykgKiBzcGQpO1xuICAgICAgcC5yb3RWZWwuc2V0KChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDE4LCAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxOCwgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTgpO1xuICAgICAgcC5saWZlID0gcC5tYXhMaWZlICogKDAuNyArIE1hdGgucmFuZG9tKCkgKiAwLjM1KTtcbiAgICB9XG5cbiAgICAvLyBCcmlnaHQgZWxlY3RyaWMgc3BhcmtzIHNuYXBwaW5nIG91dHdhcmRcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5idWxiU3BhcmtzKSB7XG4gICAgICBwLm1lc2gudmlzaWJsZSA9IHRydWU7XG4gICAgICBwLm1lc2gucG9zaXRpb24uY29weSh3b3JsZFBvcyk7XG4gICAgICBjb25zdCBhbmcgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICBjb25zdCBzcGQgPSAxLjggKyBNYXRoLnJhbmRvbSgpICogMy44O1xuICAgICAgcC52ZWwuc2V0KE1hdGguY29zKGFuZykgKiBzcGQsIDAuMiArIE1hdGgucmFuZG9tKCkgKiAyLjEsIE1hdGguc2luKGFuZykgKiBzcGQpO1xuICAgICAgcC5yb3RWZWwuc2V0KChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDI0LCAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyNCwgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjQpO1xuICAgICAgcC5saWZlID0gcC5tYXhMaWZlICogKDAuNTUgKyBNYXRoLnJhbmRvbSgpICogMC41KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0SW50YWN0QnVsYkNvdW50KCk6IG51bWJlciB7XG4gICAgbGV0IGNvdW50ID0gMDtcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5oYW5naW5nQnVsYnMpIHtcbiAgICAgIGlmIChiLmludGFjdCkgY291bnQrKztcbiAgICB9XG4gICAgcmV0dXJuIGNvdW50O1xuICB9XG5cbiAgcHVibGljIGdldFNoYXR0ZXJlZEJ1bGJDb3VudCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmhhbmdpbmdCdWxicy5sZW5ndGggLSB0aGlzLmdldEludGFjdEJ1bGJDb3VudCgpO1xuICB9XG5cbiAgcHVibGljIGlzSG9zdERpc3RvcnRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVIb3N0ID09PSAnbWl0dGVucycgPyB0aGlzLm1pdHRlbnNEaXN0b3J0ZWQgOiB0aGlzLmhvc3REaXN0b3J0ZWQ7XG4gIH1cblxuICBwdWJsaWMgaXNNaXR0ZW5zRGlzdG9ydGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1pdHRlbnNEaXN0b3J0ZWQ7XG4gIH1cblxuICBwdWJsaWMgc2V0TWl0dGVuc0Rpc3RvcnRlZChkaXN0b3J0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5taXR0ZW5zRGlzdG9ydGVkID09PSBkaXN0b3J0ZWQpIHJldHVybjtcbiAgICB0aGlzLm1pdHRlbnNEaXN0b3J0ZWQgPSBkaXN0b3J0ZWQ7XG4gICAgaWYgKHRoaXMubWl0dGVuc1BvcnRyYWl0TWF0KSB7XG4gICAgICB0aGlzLm1pdHRlbnNQb3J0cmFpdE1hdC5tYXAgPSBkaXN0b3J0ZWQgPyB0aGlzLm1pdHRlbnNEaXN0b3J0ZWRUZXggOiB0aGlzLm1pdHRlbnNOb3JtYWxUZXg7XG4gICAgfVxuICAgIGlmIChkaXN0b3J0ZWQpIHtcbiAgICAgIHRoaXMudHJpZ2dlck1pY3JvVHdpdGNoKCduZWNrX3NuYXAnKTtcbiAgICAgIHRoaXMuYnVsYlJhdHRsZSA9IE1hdGgubWF4KHRoaXMuYnVsYlJhdHRsZSwgMS4zNSk7XG4gICAgICB0aGlzLnNoYWtlSW50ZW5zaXR5ID0gTWF0aC5tYXgodGhpcy5zaGFrZUludGVuc2l0eSwgMC4xNCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXRIb3N0RGlzdG9ydGVkKGRpc3RvcnRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmICh0aGlzLmhvc3REaXN0b3J0ZWQgPT09IGRpc3RvcnRlZCkgcmV0dXJuO1xuICAgIHRoaXMuaG9zdERpc3RvcnRlZCA9IGRpc3RvcnRlZDtcbiAgICBpZiAodGhpcy5ob3N0UG9ydHJhaXRNYXQpIHtcbiAgICAgIHRoaXMuaG9zdFBvcnRyYWl0TWF0Lm1hcCA9IGRpc3RvcnRlZCA/IHRoaXMuaG9zdERpc3RvcnRlZFRleCA6IHRoaXMuaG9zdE5vcm1hbFRleDtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hhdHRlck5leHRCdWxiKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5leHQgPSB0aGlzLmhhbmdpbmdCdWxicy5maW5kKChiKSA9PiBiLmludGFjdCk7XG4gICAgaWYgKCFuZXh0KSByZXR1cm4gZmFsc2U7XG5cbiAgICBuZXh0LmludGFjdCA9IGZhbHNlO1xuICAgIG5leHQuYnVsYk1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIG5leHQuZmlsYW1lbnRNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICBuZXh0LmJyb2tlblJpbU1lc2gudmlzaWJsZSA9IHRydWU7XG4gICAgbmV4dC5ibGFzdEZsYXNoVGltZXIgPSAwLjExO1xuICAgIG5leHQubGlnaHQuY29sb3Iuc2V0SGV4KDB4ZWFmN2ZmKTtcbiAgICBuZXh0LmxpZ2h0LmludGVuc2l0eSA9IDIyLjA7XG5cbiAgICBuZXh0LmJ1bGJNZXNoLmdldFdvcmxkUG9zaXRpb24odGhpcy50ZW1wV29ybGRQb3MpO1xuICAgIHRoaXMuc3Bhd25CdWxiU2hhdHRlclBhcnRpY2xlcyh0aGlzLnRlbXBXb3JsZFBvcyk7XG5cbiAgICB0aGlzLmJ1bGJSYXR0bGUgPSBNYXRoLm1heCh0aGlzLmJ1bGJSYXR0bGUsIDEuODUpO1xuICAgIHRoaXMuc2hha2VJbnRlbnNpdHkgPSBNYXRoLm1heCh0aGlzLnNoYWtlSW50ZW5zaXR5LCAwLjIyKTtcbiAgICB0aGlzLmhvc3RHbGFyZVRpbWVyID0gTWF0aC5tYXgodGhpcy5ob3N0R2xhcmVUaW1lciwgMS4xKTtcblxuICAgIC8vIFN3YXAgTGV2eSdzIHBvcnRyYWl0IHRvIHRoZSBkaXN0b3J0ZWQgZmFjZSBhcyBzb29uIGFzIDIgb3ZlcmhlYWQgYnVsYnMgaGF2ZSBzaGF0dGVyZWRcbiAgICBpZiAoIXRoaXMuaG9zdERpc3RvcnRlZCAmJiB0aGlzLmdldFNoYXR0ZXJlZEJ1bGJDb3VudCgpID49IDIpIHtcbiAgICAgIHRoaXMuc2V0SG9zdERpc3RvcnRlZCh0cnVlKTtcbiAgICAgIHRoaXMudHJpZ2dlck1pY3JvVHdpdGNoKCduZWNrX3NuYXAnKTtcbiAgICB9XG5cbiAgICB0aGlzLm9uQnVsYlNoYXR0ZXJDYWxsYmFjaz8uKG5leHQuaW5kZXgsIHRoaXMuZ2V0SW50YWN0QnVsYkNvdW50KCkpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgLyoqXG4gICAqIFVwZGF0ZXMgc2NlbmUgdGVuc2lvbiBmcm9tIHRoZSBjaGVzcyBldmFsdWF0aW9uIChmcm9tIFdoaXRlL3BsYXllciBwZXJzcGVjdGl2ZSkuXG4gICAqIC0gV2hlbiBMZXZ5IGlzIGxvc2luZyAod2hpdGVFdmFsQ3AgPj0gMjUwLzUyMC84NTAvMTMwMCBvciBtYXRlIHRocmVhdCksIGJsYXN0cyBidWxicyBvbmUgYnkgb25lLlxuICAgKiAtIFdoZW4gdGhlIHBsYXllciBpcyBsb3NpbmcgKHdoaXRlRXZhbENwIDw9IC0xODAgb3Igd2hpdGVJbkNoZWNrKSwgZW5hYmxlcyByYXJlIHN1ZGRlbiBtaWNyby10d2l0Y2hlcyBvbiBMZXZ5LlxuICAgKi9cbiAgcHVibGljIHNldFBvc2l0aW9uVGVuc2lvbih3aGl0ZUV2YWxDcDogbnVtYmVyLCB3aGl0ZUluQ2hlY2s6IGJvb2xlYW4sIGJsYWNrSW5DaGVjazogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMud2hpdGVFdmFsQ3AgPSB3aGl0ZUV2YWxDcDtcbiAgICB0aGlzLndoaXRlSW5DaGVjayA9IHdoaXRlSW5DaGVjaztcbiAgICB0aGlzLmJsYWNrSW5DaGVjayA9IGJsYWNrSW5DaGVjaztcblxuICAgIGxldCBkZXNpcmVkQnJva2VuID0gMDtcbiAgICBpZiAod2hpdGVFdmFsQ3AgPj0gMjUwKSBkZXNpcmVkQnJva2VuID0gMTtcbiAgICBpZiAod2hpdGVFdmFsQ3AgPj0gNTIwKSBkZXNpcmVkQnJva2VuID0gMjtcbiAgICBpZiAod2hpdGVFdmFsQ3AgPj0gODUwKSBkZXNpcmVkQnJva2VuID0gMztcbiAgICBpZiAod2hpdGVFdmFsQ3AgPj0gMTMwMCB8fCAoYmxhY2tJbkNoZWNrICYmIHdoaXRlRXZhbENwID49IDYwMCkpIGRlc2lyZWRCcm9rZW4gPSA0O1xuXG4gICAgY29uc3QgY3VycmVudEJyb2tlbiA9IDQgLSB0aGlzLmdldEludGFjdEJ1bGJDb3VudCgpO1xuICAgIGlmIChkZXNpcmVkQnJva2VuID4gY3VycmVudEJyb2tlbiArIHRoaXMucGVuZGluZ0J1bGJTaGF0dGVycykge1xuICAgICAgdGhpcy5wZW5kaW5nQnVsYlNoYXR0ZXJzID0gZGVzaXJlZEJyb2tlbiAtIGN1cnJlbnRCcm9rZW47XG4gICAgICB0aGlzLmJ1bGJTaGF0dGVyRGVsYXkgPSAwLjA4O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyTWljcm9Ud2l0Y2goa2luZD86IE1pY3JvVHdpdGNoS2luZCk6IHZvaWQge1xuICAgIGNvbnN0IGtpbmRzOiBNaWNyb1R3aXRjaEtpbmRbXSA9IFsnbmVja19zbmFwJywgJ3NodWRkZXInLCAncmVkX2ZsYXNoJ107XG4gICAgdGhpcy5taWNyb1R3aXRjaEtpbmQgPSBraW5kID8/IGtpbmRzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGtpbmRzLmxlbmd0aCldO1xuICAgIHRoaXMubWljcm9Ud2l0Y2hEdXJhdGlvbiA9XG4gICAgICB0aGlzLm1pY3JvVHdpdGNoS2luZCA9PT0gJ25lY2tfc25hcCcgPyAwLjI4IDogdGhpcy5taWNyb1R3aXRjaEtpbmQgPT09ICdzaHVkZGVyJyA/IDAuMzIgOiAwLjIyO1xuICAgIHRoaXMubWljcm9Ud2l0Y2hUaW1lciA9IHRoaXMubWljcm9Ud2l0Y2hEdXJhdGlvbjtcbiAgICB0aGlzLm1pY3JvVHdpdGNoU2lnbiA9IE1hdGgucmFuZG9tKCkgPCAwLjUgPyAtMSA6IDE7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckNhbmRsZVJhdHRsZShzdHJlbmd0aCA9IDEuMCk6IHZvaWQge1xuICAgIHRoaXMuYnVsYlJhdHRsZSA9IE1hdGgubWF4KHRoaXMuYnVsYlJhdHRsZSwgc3RyZW5ndGgpO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJDYW5kbGVCbG9vZFJvYXIoZHVyYXRpb24gPSAyLjYpOiB2b2lkIHtcbiAgICB0aGlzLmJ1bGJCbG9vZFRpbWVyID0gTWF0aC5tYXgodGhpcy5idWxiQmxvb2RUaW1lciwgZHVyYXRpb24pO1xuICAgIHRoaXMuc2hha2VJbnRlbnNpdHkgPSBNYXRoLm1heCh0aGlzLnNoYWtlSW50ZW5zaXR5LCAwLjE0KTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VySG9zdENhcHR1cmVQYWluKCk6IHZvaWQge1xuICAgIHRoaXMuaG9zdEdsYXJlVGltZXIgPSAyLjE7XG4gICAgdGhpcy5zaGFrZUludGVuc2l0eSA9IE1hdGgubWF4KHRoaXMuc2hha2VJbnRlbnNpdHksIDAuMTgpO1xuICAgIHRoaXMuYnVsYlJhdHRsZSA9IDEuNDtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTdWZmb2NhdGluZ0RhcmsodHVybnM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3VmZm9jYXRpbmdEYXJrVHVybnMgPSB0dXJucztcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyVHJlbWJsaW5nSGFuZHMoc2Vjb25kcyA9IDYuMCk6IHZvaWQge1xuICAgIHRoaXMudHJlbWJsaW5nVGltZXIgPSBzZWNvbmRzO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZUNhbWVyYU1vZGUoKTogJ25vcm1hbCcgfCAnaGlnaCcge1xuICAgIHRoaXMuY2FtZXJhTW9kZSA9IHRoaXMuY2FtZXJhTW9kZSA9PT0gJ25vcm1hbCcgPyAnaGlnaCcgOiAnbm9ybWFsJztcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYVRhcmdldHMoKTtcbiAgICByZXR1cm4gdGhpcy5jYW1lcmFNb2RlO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUNhbWVyYVRhcmdldHMoKTogdm9pZCB7XG4gICAgY29uc3QgYXNwZWN0ID0gd2luZG93LmlubmVyV2lkdGggLyBNYXRoLm1heCgxLCB3aW5kb3cuaW5uZXJIZWlnaHQpO1xuICAgIGNvbnN0IHBvcnRyYWl0Qm9vc3QgPSBhc3BlY3QgPCAwLjg1ID8gKDAuODUgLSBhc3BlY3QpICogMy44IDogMDtcblxuICAgIGlmICh0aGlzLmNhbWVyYU1vZGUgPT09ICdub3JtYWwnKSB7XG4gICAgICB0aGlzLmJhc2VDYW1Qb3Muc2V0KDAsIDMuNjUgKyBwb3J0cmFpdEJvb3N0ICogMC43NSwgNC43OCArIHBvcnRyYWl0Qm9vc3QgKiAxLjE1KTtcbiAgICAgIHRoaXMuYmFzZUNhbUxvb2suc2V0KDAsIDAuNTIsIC0xLjE1KTtcbiAgICAgIHRoaXMuY2FtZXJhLmZvdiA9IGFzcGVjdCA8IDAuODUgPyA1NCA6IDQ2O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJhc2VDYW1Qb3Muc2V0KDAsIDUuNzUgKyBwb3J0cmFpdEJvb3N0ICogMS4wLCAzLjM1ICsgcG9ydHJhaXRCb29zdCAqIDAuOSk7XG4gICAgICB0aGlzLmJhc2VDYW1Mb29rLnNldCgwLCAwLjEsIC0wLjM1KTtcbiAgICAgIHRoaXMuY2FtZXJhLmZvdiA9IGFzcGVjdCA8IDAuODUgPyA1MiA6IDQ0O1xuICAgIH1cbiAgICB0aGlzLmNhbWVyYS5hc3BlY3QgPSBhc3BlY3Q7XG4gICAgdGhpcy5jYW1lcmEudXBkYXRlUHJvamVjdGlvbk1hdHJpeCgpO1xuICB9XG5cbiAgcHVibGljIGhhbmRsZVJlc2l6ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlcmVyLnNldFNpemUod2luZG93LmlubmVyV2lkdGgsIHdpbmRvdy5pbm5lckhlaWdodCwgZmFsc2UpO1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhVGFyZ2V0cygpO1xuICB9XG5cbiAgcHVibGljIHNldEFjdGl2ZUhvc3QoaG9zdDogJ2xldnknIHwgJ21pdHRlbnMnLCBlbWVyZ2UgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlSG9zdCA9IGhvc3Q7XG4gICAgdGhpcy5ob3N0U2hhdHRlcmVkID0gZmFsc2U7XG4gICAgdGhpcy5ob3N0UmV2b2x2ZXJHcm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgaWYgKGhvc3QgPT09ICdsZXZ5Jykge1xuICAgICAgdGhpcy5ob3N0R3JvdXAudmlzaWJsZSA9IHRydWU7XG4gICAgICB0aGlzLm1pdHRlbnNHcm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgICB0aGlzLm1pdHRlbnNFbWVyZ2VQcm9ncmVzcyA9IDE7XG4gICAgICB0aGlzLm1pdHRlbnNNYW5pYWNhbFRpbWVyID0gMDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ob3N0R3JvdXAudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgdGhpcy5taXR0ZW5zR3JvdXAudmlzaWJsZSA9IHRydWU7XG4gICAgICB0aGlzLm1pdHRlbnNFbWVyZ2VQcm9ncmVzcyA9IGVtZXJnZSA/IDAgOiAxO1xuICAgICAgdGhpcy5taXR0ZW5zTWFuaWFjYWxUaW1lciA9IGVtZXJnZSA/IDIuNiA6IDA7XG4gICAgICB0aGlzLm1pdHRlbnNHcm91cC5wb3NpdGlvbi5zZXQoMCwgZW1lcmdlID8gLTIuMiA6IC0wLjE4LCAtMy41MCk7XG4gICAgICB0aGlzLm1pdHRlbnNHcm91cC5zY2FsZS5zZXRTY2FsYXIoMSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRyaWdnZXJNaXR0ZW5zTWFuaWFjYWxMYXVnaChkdXJhdGlvbiA9IDIuNCk6IHZvaWQge1xuICAgIHRoaXMubWl0dGVuc01hbmlhY2FsVGltZXIgPSBNYXRoLm1heCh0aGlzLm1pdHRlbnNNYW5pYWNhbFRpbWVyLCBkdXJhdGlvbik7XG4gIH1cblxuICBwdWJsaWMgcGxheUNoZWNrbWF0ZUxvc3NGaW5hbGUob25TaG90OiAoKSA9PiB2b2lkLCBvbkRvbmU6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLmRlYXRoQW5pbUFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy5kZWF0aEFuaW1UaW1lID0gMDtcbiAgICB0aGlzLmRlYXRoU2hvdEZpcmVkID0gZmFsc2U7XG4gICAgdGhpcy5vbkRlYXRoU2hvdENhbGxiYWNrID0gb25TaG90O1xuICAgIHRoaXMub25EZWF0aERvbmVDYWxsYmFjayA9IG9uRG9uZTtcbiAgICBpZiAodGhpcy5hY3RpdmVIb3N0ID09PSAnbGV2eScpIHtcbiAgICAgIHRoaXMuaG9zdFJldm9sdmVyR3JvdXAudmlzaWJsZSA9IHRydWU7XG4gICAgICB0aGlzLmhvc3RSZXZvbHZlckdyb3VwLnBvc2l0aW9uLnNldCgwLjk1LCAwLjI1LCAwLjc1KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ob3N0UmV2b2x2ZXJHcm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgICB0aGlzLm1pdHRlbnNNYW5pYWNhbFRpbWVyID0gNC4wO1xuICAgIH1cbiAgICB0aGlzLmhvc3RHbGFyZVRpbWVyID0gMy41O1xuICB9XG5cbiAgcHVibGljIHBsYXlWaWN0b3J5RmluYWxlKG9uU2hhdHRlcjogKCkgPT4gdm9pZCwgb25Eb25lOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy52aWN0b3J5QW5pbUFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy52aWN0b3J5QW5pbVRpbWUgPSAwO1xuICAgIHRoaXMudmljdG9yeVNoYXR0ZXJGaXJlZCA9IGZhbHNlO1xuICAgIHRoaXMub25WaWN0b3J5U2hhdHRlckNhbGxiYWNrID0gb25TaGF0dGVyO1xuICAgIHRoaXMub25WaWN0b3J5RG9uZUNhbGxiYWNrID0gb25Eb25lO1xuICAgIHRoaXMuaG9zdEdsYXJlVGltZXIgPSAyLjA7XG4gICAgLy8gU2hhdHRlciBhbnkgcmVtYWluaW5nIGJ1bGJzIGRyYW1hdGljYWxseSBhcyB0aGUgaG9zdCBjb2xsYXBzZXMgaW50byBhc2ghXG4gICAgY29uc3QgcmVtYWluaW5nID0gdGhpcy5nZXRJbnRhY3RCdWxiQ291bnQoKTtcbiAgICBpZiAocmVtYWluaW5nID4gMCkge1xuICAgICAgdGhpcy5wZW5kaW5nQnVsYlNoYXR0ZXJzID0gcmVtYWluaW5nO1xuICAgICAgdGhpcy5idWxiU2hhdHRlckRlbGF5ID0gMC4wNTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVzZXRWaXN1YWxzKGhvc3Q6ICdsZXZ5JyB8ICdtaXR0ZW5zJyA9ICdsZXZ5JywgZW1lcmdlID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZUFuaW0gPSBudWxsO1xuICAgIHRoaXMuc3dvcmRNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICB0aGlzLm1hZ2ljUmluZy52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5tYWdpY0JlYW0udmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2hvY2t3YXZlUmluZy52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5ob3N0UmV2b2x2ZXJHcm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5ob3N0U2hhdHRlcmVkID0gZmFsc2U7XG4gICAgdGhpcy5kZWF0aEFuaW1BY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnZpY3RvcnlBbmltQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5idWxiQmxvb2RUaW1lciA9IDA7XG4gICAgdGhpcy5idWxiUmF0dGxlID0gMDtcbiAgICB0aGlzLmhvc3RHbGFyZVRpbWVyID0gMDtcbiAgICB0aGlzLnN1ZmZvY2F0aW5nRGFya1R1cm5zID0gMDtcbiAgICB0aGlzLnRyZW1ibGluZ1RpbWVyID0gMDtcbiAgICB0aGlzLnNoYWtlSW50ZW5zaXR5ID0gMDtcbiAgICB0aGlzLndoaXRlRXZhbENwID0gMDtcbiAgICB0aGlzLndoaXRlSW5DaGVjayA9IGZhbHNlO1xuICAgIHRoaXMuYmxhY2tJbkNoZWNrID0gZmFsc2U7XG4gICAgdGhpcy5wZW5kaW5nQnVsYlNoYXR0ZXJzID0gMDtcbiAgICB0aGlzLmJ1bGJTaGF0dGVyRGVsYXkgPSAwO1xuICAgIHRoaXMubWljcm9Ud2l0Y2hUaW1lciA9IDA7XG4gICAgdGhpcy5taWNyb1R3aXRjaENvb2xkb3duID0gMy42O1xuICAgIHRoaXMuZHJhZ0xvb2tZYXcgPSAwO1xuICAgIHRoaXMuZHJhZ0xvb2tQaXRjaCA9IDA7XG4gICAgdGhpcy5rZXlMb29rWWF3ID0gMDtcbiAgICB0aGlzLmtleUxvb2tQaXRjaCA9IDA7XG4gICAgdGhpcy5jdXJyZW50TG9va1lhdyA9IDA7XG4gICAgdGhpcy5jdXJyZW50TG9va1BpdGNoID0gMDtcbiAgICB0aGlzLmNhbWVyYS5yb3RhdGlvbi56ID0gMDtcbiAgICB0aGlzLnNldEhvc3REaXN0b3J0ZWQoZmFsc2UpO1xuICAgIHRoaXMuc2V0TWl0dGVuc0Rpc3RvcnRlZChmYWxzZSk7XG4gICAgdGhpcy5ob3N0UG9ydHJhaXRNYXQuY29sb3Iuc2V0SGV4KDB4ZmZmZmZmKTtcbiAgICB0aGlzLmhvc3RQb3J0cmFpdE1hdC5vcGFjaXR5ID0gMS4wO1xuICAgIGlmICh0aGlzLm1pdHRlbnNQb3J0cmFpdE1hdCkge1xuICAgICAgdGhpcy5taXR0ZW5zUG9ydHJhaXRNYXQuY29sb3Iuc2V0SGV4KDB4ZmZmZmZmKTtcbiAgICAgIHRoaXMubWl0dGVuc1BvcnRyYWl0TWF0Lm9wYWNpdHkgPSAxLjA7XG4gICAgfVxuICAgIHRoaXMubWl0dGVuc0hlYWRHcm91cC5wb3NpdGlvbi5zZXQoMCwgMCwgMC4wOCk7XG4gICAgdGhpcy5taXR0ZW5zSGVhZEdyb3VwLnJvdGF0aW9uLnNldCgwLCAwLCAwKTtcblxuICAgIHRoaXMuc2V0QWN0aXZlSG9zdChob3N0LCBlbWVyZ2UpO1xuXG4gICAgLy8gUmVzdG9yZSBhbGwgNCBvdmVyaGVhZCBoYW5naW5nIGJ1bGJzIChjb2xkIGJsdWUgZm9yIExldnksIGVlcmllIHBhbGUgdmlvbGV0LWFtYmVyIGZvciBNaXR0ZW5zKVxuICAgIGNvbnN0IGJ1bGJFbWlzc2l2ZUhleCA9IGhvc3QgPT09ICdtaXR0ZW5zJyA/IDB4ZDJiOGZmIDogMHhhNmQyZmY7XG4gICAgY29uc3QgYnVsYkxpZ2h0SGV4ID0gaG9zdCA9PT0gJ21pdHRlbnMnID8gMHhkY2NhZmYgOiAweGJjZTBmZjtcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5oYW5naW5nQnVsYnMpIHtcbiAgICAgIGIuaW50YWN0ID0gdHJ1ZTtcbiAgICAgIGIuYmxhc3RGbGFzaFRpbWVyID0gMDtcbiAgICAgIGIuYnVsYk1lc2gudmlzaWJsZSA9IHRydWU7XG4gICAgICBiLmZpbGFtZW50TWVzaC52aXNpYmxlID0gdHJ1ZTtcbiAgICAgIGIuYnJva2VuUmltTWVzaC52aXNpYmxlID0gZmFsc2U7XG4gICAgICBiLmJ1bGJNYXQuZW1pc3NpdmUuc2V0SGV4KGJ1bGJFbWlzc2l2ZUhleCk7XG4gICAgICBiLmJ1bGJNYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAyLjE7XG4gICAgICBiLmxpZ2h0LmNvbG9yLnNldEhleChidWxiTGlnaHRIZXgpO1xuICAgICAgYi5saWdodC5pbnRlbnNpdHkgPSA1LjI7XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVDYW1lcmFUYXJnZXRzKCk7XG4gICAgdGhpcy5jdXJyZW50Q2FtUG9zLmNvcHkodGhpcy5iYXNlQ2FtUG9zKTtcbiAgICB0aGlzLmN1cnJlbnRDYW1Mb29rLmNvcHkodGhpcy5iYXNlQ2FtTG9vayk7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMuc3BsaW50ZXJzKSBwLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLmFzaFBhcnRpY2xlcykgcC5tZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5kYXJrQXNoUGFydGljbGVzKSBwLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLmJ1bGJHbGFzc1NoYXJkcykgcC5tZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5idWxiU3BhcmtzKSBwLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy50aW1lICs9IGR0O1xuICAgIHRoaXMudXBkYXRlTW92ZUFuaW1hdGlvbihkdCk7XG4gICAgdGhpcy51cGRhdGVIYW5naW5nQnVsYnMoZHQpO1xuICAgIHRoaXMudXBkYXRlR2hvc3RIb3N0KGR0KTtcbiAgICB0aGlzLnVwZGF0ZVBhcnRpY2xlcyhkdCk7XG4gICAgdGhpcy51cGRhdGVGaW5hbGVzQW5kQ2FtZXJhKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTW92ZUFuaW1hdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYW5pbSA9IHRoaXMuYWN0aXZlQW5pbTtcbiAgICBpZiAoIWFuaW0pIHJldHVybjtcblxuICAgIGFuaW0uZWxhcHNlZCArPSBkdDtcbiAgICBjb25zdCB0ID0gTWF0aC5taW4oMSwgYW5pbS5lbGFwc2VkIC8gYW5pbS5kdXJhdGlvbik7XG4gICAgY29uc3QgeyBtb3ZlLCBhdHRhY2tlciwgdmljdGltLCBzdGFydFBvcywgZW5kUG9zIH0gPSBhbmltO1xuXG4gICAgaWYgKGFuaW0ucm9va1BhcnRuZXIpIHtcbiAgICAgIGNvbnN0IHJ0ID0gTWF0aC5taW4oMSwgdCAqIDEuMTUpO1xuICAgICAgY29uc3QgZWFzZSA9IHJ0ICogcnQgKiAoMyAtIDIgKiBydCk7XG4gICAgICBhbmltLnJvb2tQYXJ0bmVyLnBpZWNlLmdyb3VwLnBvc2l0aW9uLmxlcnBWZWN0b3JzKGFuaW0ucm9va1BhcnRuZXIuZnJvbVBvcywgYW5pbS5yb29rUGFydG5lci50b1BvcywgZWFzZSk7XG4gICAgICBhbmltLnJvb2tQYXJ0bmVyLnBpZWNlLmdyb3VwLnBvc2l0aW9uLnkgPSBCT0FSRF9ZICsgTWF0aC5zaW4oZWFzZSAqIE1hdGguUEkpICogMC4yNTtcbiAgICB9XG5cbiAgICBpZiAoIXZpY3RpbSkge1xuICAgICAgY29uc3QgZWFzZSA9IHQgKiB0ICogKDMgLSAyICogdCk7XG4gICAgICBhdHRhY2tlci5ncm91cC5wb3NpdGlvbi5sZXJwVmVjdG9ycyhzdGFydFBvcywgZW5kUG9zLCBlYXNlKTtcbiAgICAgIGNvbnN0IGxpZnQgPSBtb3ZlLnBpZWNlID09PSAnbicgPyAwLjg1IDogMC4zNDtcbiAgICAgIGF0dGFja2VyLmdyb3VwLnBvc2l0aW9uLnkgPSBCT0FSRF9ZICsgTWF0aC5zaW4odCAqIE1hdGguUEkpICogbGlmdDtcblxuICAgICAgaWYgKHQgPj0gMSkge1xuICAgICAgICBhdHRhY2tlci5ncm91cC5wb3NpdGlvbi5jb3B5KGVuZFBvcyk7XG4gICAgICAgIHRoaXMuYWN0aXZlQW5pbSA9IG51bGw7XG4gICAgICAgIHRoaXMudHJpZ2dlckNhbmRsZVJhdHRsZSgwLjkpO1xuICAgICAgICBhbmltLm9uSW1wYWN0KCk7XG4gICAgICAgIGFuaW0ub25Db21wbGV0ZSgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGRpciA9IG5ldyBUSFJFRS5WZWN0b3IzKCkuc3ViVmVjdG9ycyhlbmRQb3MsIHN0YXJ0UG9zKTtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5tYXgoZGlyLmxlbmd0aCgpLCAwLjAxKTtcbiAgICBjb25zdCBkaXJOb3JtID0gZGlyLmNsb25lKCkuZGl2aWRlU2NhbGFyKGRpc3QpO1xuICAgIGNvbnN0IGFwcHJvYWNoUG9zID0gZW5kUG9zLmNsb25lKCkuYWRkU2NhbGVkVmVjdG9yKGRpck5vcm0sIC0wLjQyKTtcbiAgICBjb25zdCBpbXBhY3RUID0gbW92ZS5waWVjZSA9PT0gJ3InID8gMC43MiA6IDAuNjI7XG5cbiAgICBpZiAobW92ZS5waWVjZSA9PT0gJ3EnKSB7XG4gICAgICBjb25zdCBtb3ZlVCA9IE1hdGgubWluKDEsIHQgLyAwLjQyKTtcbiAgICAgIGF0dGFja2VyLmdyb3VwLnBvc2l0aW9uLmxlcnBWZWN0b3JzKHN0YXJ0UG9zLCBhcHByb2FjaFBvcywgbW92ZVQpO1xuICAgICAgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24ueSA9IEJPQVJEX1kgKyBNYXRoLnNpbihNYXRoLm1pbigxLCB0ICogMS40KSAqIE1hdGguUEkpICogMC40MjtcblxuICAgICAgdGhpcy5zd29yZE1lc2gudmlzaWJsZSA9IHRydWU7XG4gICAgICB0aGlzLnN3b3JkTWVzaC5wb3NpdGlvbi5zZXQoYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24ueCwgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24ueSArIDAuNjUsIGF0dGFja2VyLmdyb3VwLnBvc2l0aW9uLnopO1xuICAgICAgY29uc3QgeWF3ID0gTWF0aC5hdGFuMihkaXJOb3JtLngsIGRpck5vcm0ueik7XG4gICAgICBjb25zdCBzbGFzaFByb2dyZXNzID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgKHQgLSAwLjM4KSAvIDAuMzQpKTtcbiAgICAgIGNvbnN0IHN3aW5nID0gLTEuMjUgKyBzbGFzaFByb2dyZXNzICogMi43NTtcbiAgICAgIHRoaXMuc3dvcmRNZXNoLnJvdGF0aW9uLnNldCgwLjc1LCB5YXcgKyBzd2luZywgLTAuNTUpO1xuXG4gICAgICBpZiAodCA+IDAuNzgpIHtcbiAgICAgICAgY29uc3Qgc2V0dGxlVCA9ICh0IC0gMC43OCkgLyAwLjIyO1xuICAgICAgICBhdHRhY2tlci5ncm91cC5wb3NpdGlvbi5sZXJwVmVjdG9ycyhhcHByb2FjaFBvcywgZW5kUG9zLCBzZXR0bGVUKTtcbiAgICAgICAgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24ueSA9IEJPQVJEX1k7XG4gICAgICAgIHRoaXMuc3dvcmRNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKG1vdmUucGllY2UgPT09ICdiJykge1xuICAgICAgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24uY29weShzdGFydFBvcyk7XG4gICAgICBjb25zdCBob3ZlciA9IHQgPCAwLjcyID8gTWF0aC5zaW4oTWF0aC5taW4oMSwgdCAvIDAuMykgKiAoTWF0aC5QSSAvIDIpKSAqIDAuNDggOiAoMSAtICh0IC0gMC43MikgLyAwLjI4KSAqIDAuNDg7XG4gICAgICBhdHRhY2tlci5ncm91cC5wb3NpdGlvbi55ID0gQk9BUkRfWSArIGhvdmVyO1xuXG4gICAgICB0aGlzLm1hZ2ljUmluZy52aXNpYmxlID0gdCA8IDAuNzg7XG4gICAgICB0aGlzLm1hZ2ljUmluZy5wb3NpdGlvbi5zZXQoc3RhcnRQb3MueCwgQk9BUkRfWSArIDAuMDgsIHN0YXJ0UG9zLnopO1xuICAgICAgdGhpcy5tYWdpY1Jpbmcucm90YXRpb24ueiA9IHRoaXMudGltZSAqIDcuNTtcbiAgICAgIHRoaXMubWFnaWNSaW5nLnNjYWxlLnNldFNjYWxhcigwLjkgKyBNYXRoLnNpbih0aGlzLnRpbWUgKiAyMikgKiAwLjE0KTtcblxuICAgICAgaWYgKHQgPj0gMC4zMCAmJiB0IDw9IDAuNzIpIHtcbiAgICAgICAgdGhpcy5tYWdpY0JlYW0udmlzaWJsZSA9IHRydWU7XG4gICAgICAgIGNvbnN0IGZyb21QdCA9IG5ldyBUSFJFRS5WZWN0b3IzKHN0YXJ0UG9zLngsIHN0YXJ0UG9zLnkgKyAwLjcyLCBzdGFydFBvcy56KTtcbiAgICAgICAgY29uc3QgdG9QdCA9IG5ldyBUSFJFRS5WZWN0b3IzKGVuZFBvcy54LCBlbmRQb3MueSArIDAuMzUsIGVuZFBvcy56KTtcbiAgICAgICAgY29uc3QgbWlkID0gZnJvbVB0LmNsb25lKCkuYWRkKHRvUHQpLm11bHRpcGx5U2NhbGFyKDAuNSk7XG4gICAgICAgIHRoaXMubWFnaWNCZWFtLnBvc2l0aW9uLmNvcHkobWlkKTtcbiAgICAgICAgdGhpcy5tYWdpY0JlYW0ubG9va0F0KHRvUHQpO1xuICAgICAgICB0aGlzLm1hZ2ljQmVhbS5zY2FsZS5zZXQoMSwgMSwgZnJvbVB0LmRpc3RhbmNlVG8odG9QdCkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5tYWdpY0JlYW0udmlzaWJsZSA9IGZhbHNlO1xuICAgICAgfVxuXG4gICAgICBpZiAodCA+IDAuNzIpIHtcbiAgICAgICAgY29uc3QgZ2xpZGVUID0gKHQgLSAwLjcyKSAvIDAuMjg7XG4gICAgICAgIGF0dGFja2VyLmdyb3VwLnBvc2l0aW9uLmxlcnBWZWN0b3JzKHN0YXJ0UG9zLCBlbmRQb3MsIGdsaWRlVCk7XG4gICAgICAgIGF0dGFja2VyLmdyb3VwLnBvc2l0aW9uLnkgPSBCT0FSRF9ZICsgKDEgLSBnbGlkZVQpICogMC4zNTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKG1vdmUucGllY2UgPT09ICdyJykge1xuICAgICAgaWYgKHQgPCAwLjQ0KSB7XG4gICAgICAgIGNvbnN0IHJpc2VUID0gdCAvIDAuNDQ7XG4gICAgICAgIGNvbnN0IGVhc2UgPSByaXNlVCAqIHJpc2VUICogKDMgLSAyICogcmlzZVQpO1xuICAgICAgICBhdHRhY2tlci5ncm91cC5wb3NpdGlvbi5sZXJwVmVjdG9ycyhzdGFydFBvcywgZW5kUG9zLCBlYXNlKTtcbiAgICAgICAgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24ueSA9IEJPQVJEX1kgKyBlYXNlICogMi4zNTtcbiAgICAgIH0gZWxzZSBpZiAodCA8IDAuNjApIHtcbiAgICAgICAgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24uc2V0KGVuZFBvcy54LCBCT0FSRF9ZICsgMi4zNSArIE1hdGguc2luKHRoaXMudGltZSAqIDMwKSAqIDAuMDMsIGVuZFBvcy56KTtcbiAgICAgIH0gZWxzZSBpZiAodCA8IDAuNzQpIHtcbiAgICAgICAgY29uc3Qgc2xhbVQgPSAodCAtIDAuNjApIC8gMC4xNDtcbiAgICAgICAgY29uc3QgZHJvcCA9IHNsYW1UICogc2xhbVQ7XG4gICAgICAgIGF0dGFja2VyLmdyb3VwLnBvc2l0aW9uLnNldChlbmRQb3MueCwgQk9BUkRfWSArICgxIC0gZHJvcCkgKiAyLjM1LCBlbmRQb3Mueik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhdHRhY2tlci5ncm91cC5wb3NpdGlvbi5jb3B5KGVuZFBvcyk7XG4gICAgICAgIGNvbnN0IHNob2NrVCA9ICh0IC0gMC43NCkgLyAwLjI2O1xuICAgICAgICB0aGlzLnNob2Nrd2F2ZVJpbmcudmlzaWJsZSA9IHRydWU7XG4gICAgICAgIHRoaXMuc2hvY2t3YXZlUmluZy5wb3NpdGlvbi5zZXQoZW5kUG9zLngsIEJPQVJEX1kgKyAwLjAzLCBlbmRQb3Mueik7XG4gICAgICAgIHRoaXMuc2hvY2t3YXZlUmluZy5zY2FsZS5zZXRTY2FsYXIoMC42ICsgc2hvY2tUICogMi40KTtcbiAgICAgICAgdGhpcy5zaG9ja3dhdmVNYXQub3BhY2l0eSA9ICgxIC0gc2hvY2tUKSAqIDAuOTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKG1vdmUucGllY2UgPT09ICduJykge1xuICAgICAgaWYgKHQgPCAwLjI1KSB7XG4gICAgICAgIGNvbnN0IHJlYXIgPSB0IC8gMC4yNTtcbiAgICAgICAgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24uY29weShzdGFydFBvcyk7XG4gICAgICAgIGF0dGFja2VyLmdyb3VwLnJvdGF0aW9uLnggPSAtcmVhciAqIDAuMzU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBsZWFwVCA9IE1hdGgubWluKDEsICh0IC0gMC4yNSkgLyAwLjU1KTtcbiAgICAgICAgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24ubGVycFZlY3RvcnMoc3RhcnRQb3MsIGVuZFBvcywgbGVhcFQpO1xuICAgICAgICBhdHRhY2tlci5ncm91cC5wb3NpdGlvbi55ID0gQk9BUkRfWSArIE1hdGguc2luKGxlYXBUICogTWF0aC5QSSkgKiAxLjQ1O1xuICAgICAgICBhdHRhY2tlci5ncm91cC5yb3RhdGlvbi54ID0gKDEgLSBsZWFwVCkgKiAwLjI1O1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzdHJpa2VUID0gTWF0aC5taW4oMSwgdCAvIDAuNjgpO1xuICAgICAgY29uc3QgZWFzZSA9IHN0cmlrZVQgKiBzdHJpa2VUO1xuICAgICAgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24ubGVycFZlY3RvcnMoc3RhcnRQb3MsIGVuZFBvcywgZWFzZSk7XG4gICAgICBhdHRhY2tlci5ncm91cC5wb3NpdGlvbi55ID0gQk9BUkRfWSArIE1hdGguc2luKHN0cmlrZVQgKiBNYXRoLlBJKSAqIDAuMzU7XG4gICAgICBhdHRhY2tlci5ncm91cC5yb3RhdGlvbi54ID0gTWF0aC5zaW4oc3RyaWtlVCAqIE1hdGguUEkpICogKG1vdmUuY29sb3IgPT09ICd3JyA/IC0wLjM1IDogMC4zNSk7XG4gICAgfVxuXG4gICAgaWYgKCFhbmltLmltcGFjdFRyaWdnZXJlZCAmJiB0ID49IGltcGFjdFQpIHtcbiAgICAgIGFuaW0uaW1wYWN0VHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYm9hcmRHcm91cC5yZW1vdmUodmljdGltLmdyb3VwKTtcbiAgICAgIHRoaXMucGllY2VzQnlJZC5kZWxldGUodmljdGltLmlkKTtcbiAgICAgIHRoaXMuc3Bhd25TcGxpbnRlcnMoZW5kUG9zKTtcbiAgICAgIHRoaXMudHJpZ2dlckNhbmRsZVJhdHRsZSgxLjM1KTtcbiAgICAgIHRoaXMuc2hha2VJbnRlbnNpdHkgPSBNYXRoLm1heCh0aGlzLnNoYWtlSW50ZW5zaXR5LCBtb3ZlLnBpZWNlID09PSAncicgPyAwLjIyIDogMC4xMik7XG4gICAgICBhbmltLm9uSW1wYWN0KCk7XG4gICAgfVxuXG4gICAgaWYgKHQgPj0gMSkge1xuICAgICAgYXR0YWNrZXIuZ3JvdXAucG9zaXRpb24uY29weShlbmRQb3MpO1xuICAgICAgYXR0YWNrZXIuZ3JvdXAucm90YXRpb24uc2V0KDAsIDAsIDApO1xuICAgICAgdGhpcy5zd29yZE1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgdGhpcy5tYWdpY1JpbmcudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgdGhpcy5tYWdpY0JlYW0udmlzaWJsZSA9IGZhbHNlO1xuICAgICAgdGhpcy5zaG9ja3dhdmVSaW5nLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIHRoaXMuYWN0aXZlQW5pbSA9IG51bGw7XG4gICAgICBhbmltLm9uQ29tcGxldGUoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUhhbmdpbmdCdWxicyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYnVsYlJhdHRsZSA+IDApIHRoaXMuYnVsYlJhdHRsZSA9IE1hdGgubWF4KDAsIHRoaXMuYnVsYlJhdHRsZSAtIGR0ICogMS44KTtcbiAgICBpZiAodGhpcy5idWxiQmxvb2RUaW1lciA+IDApIHRoaXMuYnVsYkJsb29kVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmJ1bGJCbG9vZFRpbWVyIC0gZHQpO1xuXG4gICAgLy8gUHJvY2VzcyBxdWV1ZWQgYnVsYiBibGFzdHMgd2l0aCBkcmFtYXRpYyBzdGFnZ2VyaW5nXG4gICAgaWYgKHRoaXMucGVuZGluZ0J1bGJTaGF0dGVycyA+IDApIHtcbiAgICAgIHRoaXMuYnVsYlNoYXR0ZXJEZWxheSAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmJ1bGJTaGF0dGVyRGVsYXkgPD0gMCkge1xuICAgICAgICB0aGlzLnBlbmRpbmdCdWxiU2hhdHRlcnMtLTtcbiAgICAgICAgdGhpcy5idWxiU2hhdHRlckRlbGF5ID0gMC4yODtcbiAgICAgICAgdGhpcy5zaGF0dGVyTmV4dEJ1bGIoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBpc0Jsb29kID0gdGhpcy5idWxiQmxvb2RUaW1lciA+IDA7XG4gICAgY29uc3QgaXNEYXJrUnVsZSA9IHRoaXMuc3VmZm9jYXRpbmdEYXJrVHVybnMgPiAwO1xuICAgIGNvbnN0IGlzTWl0dGVucyA9IHRoaXMuYWN0aXZlSG9zdCA9PT0gJ21pdHRlbnMnO1xuICAgIGNvbnN0IGxldnlQcmVzc3VyZWQgPSB0aGlzLndoaXRlRXZhbENwID49IDE2MCB8fCB0aGlzLmJsYWNrSW5DaGVjaztcblxuICAgIGxldCBpbnRhY3RDb3VudCA9IDA7XG4gICAgY29uc3QgYmFzZUxpZ2h0SGV4ID0gaXNNaXR0ZW5zID8gMHhkY2NhZmYgOiAweGJjZTBmZjtcbiAgICBjb25zdCBiYXNlRW1pc3NpdmVIZXggPSBpc01pdHRlbnMgPyAweGQyYjhmZiA6IDB4YTZkMmZmO1xuICAgIGNvbnN0IHRhcmdldExpZ2h0SGV4ID0gaXNCbG9vZCA/IDB4ZmYxYzI0IDogaXNEYXJrUnVsZSA/IDB4NjIxYzI0IDogYmFzZUxpZ2h0SGV4O1xuICAgIGNvbnN0IHRhcmdldEVtaXNzaXZlSGV4ID0gaXNCbG9vZCA/IDB4ZmYyMjI4IDogaXNEYXJrUnVsZSA/IDB4N2MyMDI4IDogYmFzZUVtaXNzaXZlSGV4O1xuXG4gICAgZm9yIChjb25zdCBiIG9mIHRoaXMuaGFuZ2luZ0J1bGJzKSB7XG4gICAgICAvLyBTdWJ0bGUgcGVuZHVsdW0gc3dheSAoYW1wbGlmaWVkIGJyaWVmbHkgb24gaW1wYWN0cyAvIGJ1bGIgYmxhc3RzKVxuICAgICAgY29uc3QgYW1wID0gYi5zd2F5QW1wICsgdGhpcy5idWxiUmF0dGxlICogMC4wNDI7XG4gICAgICBjb25zdCBzd2F5WiA9IE1hdGguc2luKHRoaXMudGltZSAqIGIuc3dheVNwZWVkICsgYi5zd2F5UGhhc2UpICogYW1wO1xuICAgICAgY29uc3Qgc3dheVggPSBNYXRoLmNvcyh0aGlzLnRpbWUgKiAoYi5zd2F5U3BlZWQgKiAwLjc3KSArIGIuc3dheVBoYXNlICogMS40KSAqIChhbXAgKiAwLjY1KTtcbiAgICAgIGIucGl2b3Qucm90YXRpb24uc2V0KHN3YXlYLCAwLCBzd2F5Wik7XG5cbiAgICAgIC8vIEtlZXAgUG9pbnRMaWdodCBhbGlnbmVkIHdpdGggc3dheWluZyBidWxiIHRpcFxuICAgICAgYi5idWxiTWVzaC5nZXRXb3JsZFBvc2l0aW9uKHRoaXMudGVtcFdvcmxkUG9zKTtcbiAgICAgIGIubGlnaHQucG9zaXRpb24uY29weSh0aGlzLnRlbXBXb3JsZFBvcyk7XG5cbiAgICAgIGlmICghYi5pbnRhY3QpIHtcbiAgICAgICAgaWYgKGIuYmxhc3RGbGFzaFRpbWVyID4gMCkge1xuICAgICAgICAgIGIuYmxhc3RGbGFzaFRpbWVyID0gTWF0aC5tYXgoMCwgYi5ibGFzdEZsYXNoVGltZXIgLSBkdCk7XG4gICAgICAgICAgYi5saWdodC5pbnRlbnNpdHkgPSAoYi5ibGFzdEZsYXNoVGltZXIgLyAwLjExKSAqIDIyLjA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgYi5saWdodC5pbnRlbnNpdHkgPSAwO1xuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpbnRhY3RDb3VudCsrO1xuICAgICAgLy8gU3VidGxlIGZsdW9yZXNjZW50IGh1bSArIHVuc3RhYmxlIHZvbHRhZ2UgZHJvcCB3aGVuIGhvc3QgaXMgcHJlc3N1cmVkIG9yIHJhdHRsZWRcbiAgICAgIGxldCBmbGlja2VyID1cbiAgICAgICAgTWF0aC5zaW4odGhpcy50aW1lICogMTcuMCArIGIuZmxpY2tlclNlZWQpICogMC4wOCArXG4gICAgICAgIE1hdGguc2luKHRoaXMudGltZSAqIDQzLjAgKyBiLmZsaWNrZXJTZWVkICogMS43KSAqIDAuMDQ7XG4gICAgICBpZiAobGV2eVByZXNzdXJlZCB8fCB0aGlzLmJ1bGJSYXR0bGUgPiAwLjI1KSB7XG4gICAgICAgIGNvbnN0IGRyb3BXYXZlID0gTWF0aC5zaW4odGhpcy50aW1lICogMjcuMCArIGIuZmxpY2tlclNlZWQgKiAzLjEpICogTWF0aC5zaW4odGhpcy50aW1lICogOS4zICsgYi5pbmRleCk7XG4gICAgICAgIGlmIChkcm9wV2F2ZSA+IDAuNjgpIGZsaWNrZXIgLT0gMC43MjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYmFzZUludCA9IGlzQmxvb2QgPyA4LjYgOiBpc0RhcmtSdWxlID8gMi42IDogNi42O1xuICAgICAgY29uc3QgZmluYWxJbnQgPSBNYXRoLm1heCgwLjM1LCBiYXNlSW50ICogKDEuMCArIGZsaWNrZXIpKTtcbiAgICAgIGIubGlnaHQuaW50ZW5zaXR5ID0gZmluYWxJbnQ7XG4gICAgICBiLmxpZ2h0LmNvbG9yLmxlcnAobmV3IFRIUkVFLkNvbG9yKHRhcmdldExpZ2h0SGV4KSwgTWF0aC5taW4oMSwgZHQgKiA4KSk7XG5cbiAgICAgIGIuYnVsYk1hdC5lbWlzc2l2ZS5sZXJwKG5ldyBUSFJFRS5Db2xvcih0YXJnZXRFbWlzc2l2ZUhleCksIE1hdGgubWluKDEsIGR0ICogOCkpO1xuICAgICAgYi5idWxiTWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gTWF0aC5tYXgoMC4zLCAoaXNCbG9vZCA/IDMuMiA6IDIuMikgKiAoMS4wICsgZmxpY2tlciAqIDAuNjUpKTtcbiAgICAgIGIuZmlsYW1lbnRNYXQuY29sb3Iuc2V0SGV4KGlzQmxvb2QgPyAweGZmN2E3YSA6IGlzTWl0dGVucyA/IDB4ZjZlOGZmIDogMHhmNGZiZmYpO1xuICAgIH1cblxuICAgIC8vIFNjYWxlIG92ZXJoZWFkIGRpcmVjdGlvbmFsICYgaGVtaSBmaWxsIHdpdGggaW50YWN0IGJ1bGJzLCBrZWVwaW5nIGJvYXJkIHJlYWRhYmxlIGV2ZW4gYXQgMCBidWxic1xuICAgIGNvbnN0IGJ1bGJSYXRpbyA9IGludGFjdENvdW50IC8gNDtcbiAgICBjb25zdCB0YXJnZXRIZW1pID0gaXNEYXJrUnVsZSA/IDAuNDggOiAwLjQ2ICsgYnVsYlJhdGlvICogMC41NjtcbiAgICBjb25zdCB0YXJnZXREaXIgPSBpc0RhcmtSdWxlID8gMC44MCA6IDAuNjIgKyBidWxiUmF0aW8gKiAxLjIzO1xuICAgIHRoaXMuaGVtaUxpZ2h0LmludGVuc2l0eSArPSAodGFyZ2V0SGVtaSAtIHRoaXMuaGVtaUxpZ2h0LmludGVuc2l0eSkgKiBNYXRoLm1pbigxLCBkdCAqIDUpO1xuICAgIHRoaXMuZGlyTGlnaHQuaW50ZW5zaXR5ICs9ICh0YXJnZXREaXIgLSB0aGlzLmRpckxpZ2h0LmludGVuc2l0eSkgKiBNYXRoLm1pbigxLCBkdCAqIDUpO1xuICAgIGNvbnN0IHRhcmdldERpckNvbG9yID0gaXNCbG9vZCA/IDB4ZmY4ODg4IDogaXNNaXR0ZW5zID8gMHhlNGQ2ZmYgOiAweGQ4ZWNmZjtcbiAgICB0aGlzLmRpckxpZ2h0LmNvbG9yLmxlcnAobmV3IFRIUkVFLkNvbG9yKHRhcmdldERpckNvbG9yKSwgTWF0aC5taW4oMSwgZHQgKiA2KSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUdob3N0SG9zdChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuaG9zdFNoYXR0ZXJlZCkgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMuaG9zdEdsYXJlVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmhvc3RHbGFyZVRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5ob3N0R2xhcmVUaW1lciAtIGR0KTtcbiAgICB9XG4gICAgaWYgKHRoaXMubWl0dGVuc01hbmlhY2FsVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLm1pdHRlbnNNYW5pYWNhbFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5taXR0ZW5zTWFuaWFjYWxUaW1lciAtIGR0KTtcbiAgICB9XG5cbiAgICAvLyBUcmlnZ2VyIHJhcmUsIHN1ZGRlbiBtaWNyby10d2l0Y2hlcyB3aGVuIHBsYXllciBpcyBpbiBhIGxvc2luZyBwb3NpdGlvbiAob3IgcGVyaW9kaWNhbGx5IGZvciBNaXR0ZW5zKVxuICAgIGNvbnN0IHBsYXllckxvc2luZyA9IHRoaXMud2hpdGVFdmFsQ3AgPD0gLTE4MCB8fCB0aGlzLndoaXRlSW5DaGVjayB8fCB0aGlzLmFjdGl2ZUhvc3QgPT09ICdtaXR0ZW5zJztcbiAgICBpZiAodGhpcy5taWNyb1R3aXRjaFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5taWNyb1R3aXRjaFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5taWNyb1R3aXRjaFRpbWVyIC0gZHQpO1xuICAgIH0gZWxzZSBpZiAocGxheWVyTG9zaW5nICYmIHRoaXMuaG9zdEdsYXJlVGltZXIgPD0gMCAmJiAhdGhpcy5kZWF0aEFuaW1BY3RpdmUgJiYgIXRoaXMudmljdG9yeUFuaW1BY3RpdmUpIHtcbiAgICAgIHRoaXMubWljcm9Ud2l0Y2hDb29sZG93biAtPSBkdDtcbiAgICAgIGlmICh0aGlzLm1pY3JvVHdpdGNoQ29vbGRvd24gPD0gMCkge1xuICAgICAgICB0aGlzLnRyaWdnZXJNaWNyb1R3aXRjaCgpO1xuICAgICAgICB0aGlzLm1pY3JvVHdpdGNoQ29vbGRvd24gPSB0aGlzLmFjdGl2ZUhvc3QgPT09ICdtaXR0ZW5zJ1xuICAgICAgICAgID8gMi40ICsgTWF0aC5yYW5kb20oKSAqIDMuNFxuICAgICAgICAgIDogMy4yICsgTWF0aC5yYW5kb20oKSAqIDQuNDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCB0d2l0Y2hBY3RpdmUgPSB0aGlzLm1pY3JvVHdpdGNoVGltZXIgPiAwO1xuICAgIGNvbnN0IHR3aXRjaE5vcm0gPSB0d2l0Y2hBY3RpdmUgPyB0aGlzLm1pY3JvVHdpdGNoVGltZXIgLyB0aGlzLm1pY3JvVHdpdGNoRHVyYXRpb24gOiAwO1xuICAgIC8vIEZhc3QgYXR0YWNrLCBicmllZiBob2xkLCBzbmFwcHkgcmV0dXJuIGVudmVsb3BlXG4gICAgY29uc3QgdHdpdGNoRW52ID0gdHdpdGNoQWN0aXZlID8gTWF0aC5zaW4oTWF0aC5taW4oMSwgdHdpdGNoTm9ybSkgKiBNYXRoLlBJKSA6IDA7XG5cbiAgICBjb25zdCBpc05lY2tTbmFwID0gdHdpdGNoQWN0aXZlICYmIHRoaXMubWljcm9Ud2l0Y2hLaW5kID09PSAnbmVja19zbmFwJztcbiAgICBjb25zdCBpc1NodWRkZXIgPSB0d2l0Y2hBY3RpdmUgJiYgdGhpcy5taWNyb1R3aXRjaEtpbmQgPT09ICdzaHVkZGVyJztcbiAgICBjb25zdCBpc1JlZEZsYXNoID0gdHdpdGNoQWN0aXZlICYmIHRoaXMubWljcm9Ud2l0Y2hLaW5kID09PSAncmVkX2ZsYXNoJztcblxuICAgIGlmICh0aGlzLmFjdGl2ZUhvc3QgPT09ICdtaXR0ZW5zJykge1xuICAgICAgLy8gU21vb3RoIGVtZXJnZW5jZSBvdXQgb2YgdGhlIHBpdGNoLWJsYWNrIHZvaWQgd2hlbiBSb3VuZCBUd28gYmVnaW5zXG4gICAgICBpZiAodGhpcy5taXR0ZW5zRW1lcmdlUHJvZ3Jlc3MgPCAxKSB7XG4gICAgICAgIHRoaXMubWl0dGVuc0VtZXJnZVByb2dyZXNzID0gTWF0aC5taW4oMSwgdGhpcy5taXR0ZW5zRW1lcmdlUHJvZ3Jlc3MgKyBkdCAqIDAuNzIpO1xuICAgICAgfVxuICAgICAgY29uc3QgZW1lcmdlRWFzZSA9IDEgLSBNYXRoLnBvdygxIC0gdGhpcy5taXR0ZW5zRW1lcmdlUHJvZ3Jlc3MsIDMpO1xuICAgICAgY29uc3QgYmFzZVkgPSAtMi4yICsgZW1lcmdlRWFzZSAqIDIuMDI7IC8vIHJpc2VzIHRvIC0wLjE4XG4gICAgICBjb25zdCBtYW5pYWNhbCA9IHRoaXMubWl0dGVuc01hbmlhY2FsVGltZXIgPiAwO1xuXG4gICAgICBpZiAoIXRoaXMuZGVhdGhBbmltQWN0aXZlKSB7XG4gICAgICAgIHRoaXMubWl0dGVuc0dyb3VwLnBvc2l0aW9uLnNldCgwLCBiYXNlWSwgLTMuNTApO1xuICAgICAgfVxuXG4gICAgICAvLyBTdWJ0bGUgY3JlZXB5IGJyZWF0aGluZywgc3dheWluZywgbWFuaWFjYWwgbGF1Z2h0ZXIgc2hha2UgJiBtaWNyby10d2l0Y2hlcyBvbiB0aGUgcG9ydHJhaXQgYnVzdFxuICAgICAgY29uc3Qgc3dheVggPSBNYXRoLnNpbih0aGlzLnRpbWUgKiAxLjA4KSAqIDAuMDQ4O1xuICAgICAgY29uc3QgYnJlYXRoWSA9IE1hdGguc2luKHRoaXMudGltZSAqIDEuOTUpICogMC4wMzg7XG4gICAgICBjb25zdCBtYW5pYWNTaGFrZVggPSBtYW5pYWNhbCA/IE1hdGguc2luKHRoaXMudGltZSAqIDQyKSAqIDAuMDQyIDogMDtcbiAgICAgIGNvbnN0IG1hbmlhY1NoYWtlWSA9IG1hbmlhY2FsID8gTWF0aC5hYnMoTWF0aC5zaW4odGhpcy50aW1lICogMjYpKSAqIDAuMDQ4IDogMDtcbiAgICAgIGNvbnN0IGdsYXJlU2hha2VYID0gdGhpcy5ob3N0R2xhcmVUaW1lciA+IDAgPyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjE0IDogMDtcbiAgICAgIGNvbnN0IGdsYXJlU2hha2VZID0gdGhpcy5ob3N0R2xhcmVUaW1lciA+IDAgPyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjEwIDogMDtcbiAgICAgIGNvbnN0IHNodWRkZXJYID0gaXNTaHVkZGVyID8gTWF0aC5zaW4odGhpcy50aW1lICogNzgpICogMC4wNTUgKiB0d2l0Y2hFbnYgOiAwO1xuICAgICAgY29uc3Qgc2h1ZGRlclJvbGwgPSBpc1NodWRkZXIgPyBNYXRoLmNvcyh0aGlzLnRpbWUgKiA2NCkgKiAwLjA2OCAqIHR3aXRjaEVudiA6IDA7XG4gICAgICBjb25zdCBzbmFwWiA9IGlzTmVja1NuYXAgPyAwLjE0ICogdHdpdGNoRW52IDogMDtcbiAgICAgIGNvbnN0IHNuYXBSb2xsID0gaXNOZWNrU25hcCA/IHRoaXMubWljcm9Ud2l0Y2hTaWduICogMC4yNSAqIHR3aXRjaEVudiA6IDA7XG5cbiAgICAgIHRoaXMubWl0dGVuc0hlYWRHcm91cC5wb3NpdGlvbi5zZXQoXG4gICAgICAgIHN3YXlYICsgbWFuaWFjU2hha2VYICsgZ2xhcmVTaGFrZVggKyBzaHVkZGVyWCxcbiAgICAgICAgYnJlYXRoWSArIG1hbmlhY1NoYWtlWSArIGdsYXJlU2hha2VZLFxuICAgICAgICAwLjA4ICsgc25hcFpcbiAgICAgICk7XG4gICAgICB0aGlzLm1pdHRlbnNIZWFkR3JvdXAucm90YXRpb24ueiA9XG4gICAgICAgIE1hdGguc2luKHRoaXMudGltZSAqIDAuODgpICogMC4wMjggK1xuICAgICAgICBzbmFwUm9sbCArXG4gICAgICAgIHNodWRkZXJSb2xsICtcbiAgICAgICAgKG1hbmlhY2FsID8gTWF0aC5zaW4odGhpcy50aW1lICogMjIpICogMC4wNDUgOiAwKSArXG4gICAgICAgICh0aGlzLmhvc3RHbGFyZVRpbWVyID4gMCA/IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMDggOiAwKTtcbiAgICAgIHRoaXMubWl0dGVuc0hlYWRHcm91cC5yb3RhdGlvbi54ID1cbiAgICAgICAgMC4wNDUgK1xuICAgICAgICBNYXRoLnNpbih0aGlzLnRpbWUgKiAxLjQpICogMC4wMjQgK1xuICAgICAgICAobWFuaWFjYWwgPyBNYXRoLnNpbih0aGlzLnRpbWUgKiAyNCkgKiAwLjA1IDogMCkgK1xuICAgICAgICAodGhpcy5ob3N0R2xhcmVUaW1lciA+IDAgPyAwLjA2IDogMCkgK1xuICAgICAgICAoaXNOZWNrU25hcCA/IDAuMDggKiB0d2l0Y2hFbnYgOiAwKTtcblxuICAgICAgLy8gVGludCAmIGVtaXNzaXZlIGdsb3c6IGtlZXAgbm9ybWFsIGdpbmdlciBjYXQgd2FybS9yZWFkYWJsZSwgZmxhcmUgYmxvb2QtcmVkIG9uIGdsYXJlLFxuICAgICAgLy8gYW5kIGxpZnQgZW1pc3NpdmUgd2hlbiBkaXN0b3J0ZWQgKDwgNjBzKSBzbyB0aGUgZGFyayBob2xsb3ctZXllZCBzY3JlYW1pbmcgY2F0IHN0YXlzIGxlZ2libGVcbiAgICAgIGNvbnN0IHRhcmdldFRpbnQgPVxuICAgICAgICB0aGlzLmhvc3RHbGFyZVRpbWVyID4gMFxuICAgICAgICAgID8gbmV3IFRIUkVFLkNvbG9yKDB4ZmY0MjQyKVxuICAgICAgICAgIDogaXNSZWRGbGFzaFxuICAgICAgICAgICAgPyBuZXcgVEhSRUUuQ29sb3IoMHhmZjg0ODgpXG4gICAgICAgICAgICA6IHRoaXMubWl0dGVuc0Rpc3RvcnRlZFxuICAgICAgICAgICAgICA/IG5ldyBUSFJFRS5Db2xvcigweGY0ZTRkYylcbiAgICAgICAgICAgICAgOiBuZXcgVEhSRUUuQ29sb3IoMHhlZmVhZTYpO1xuICAgICAgdGhpcy5taXR0ZW5zUG9ydHJhaXRNYXQuY29sb3IubGVycCh0YXJnZXRUaW50LCBNYXRoLm1pbigxLCBkdCAqIChpc1JlZEZsYXNoID8gMjQgOiA4KSkpO1xuXG4gICAgICBpZiAodGhpcy5ob3N0R2xhcmVUaW1lciA+IDApIHtcbiAgICAgICAgdGhpcy5taXR0ZW5zUG9ydHJhaXRNYXQuZW1pc3NpdmUuc2V0SGV4KDB4NTIwODBjKTtcbiAgICAgICAgdGhpcy5taXR0ZW5zUG9ydHJhaXRNYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAxLjMyO1xuICAgICAgfSBlbHNlIGlmIChpc1JlZEZsYXNoKSB7XG4gICAgICAgIHRoaXMubWl0dGVuc1BvcnRyYWl0TWF0LmVtaXNzaXZlLnNldEhleCgweDZjMDYwYyk7XG4gICAgICAgIHRoaXMubWl0dGVuc1BvcnRyYWl0TWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMC40ICsgMS4wNSAqIHR3aXRjaEVudjtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5taXR0ZW5zRGlzdG9ydGVkKSB7XG4gICAgICAgIC8vIFN1YnRsZSB3YXJtLWVlcmllIGxpZnQgc28gZGFyayBkaXN0b3J0ZWQgY2F0IGZvbGRzICYgaG9sbG93IGV5ZXMgcmVtYWluIGNsZWFyIGluIGRpbSBsaWdodGluZ1xuICAgICAgICB0aGlzLm1pdHRlbnNQb3J0cmFpdE1hdC5lbWlzc2l2ZS5zZXRIZXgoMHgzNjIwMWMpO1xuICAgICAgICB0aGlzLm1pdHRlbnNQb3J0cmFpdE1hdC5lbWlzc2l2ZUludGVuc2l0eSA9IDAuNjIgKyBNYXRoLnNpbih0aGlzLnRpbWUgKiA2LjApICogMC4wODtcbiAgICAgIH0gZWxzZSBpZiAobWFuaWFjYWwpIHtcbiAgICAgICAgdGhpcy5taXR0ZW5zUG9ydHJhaXRNYXQuZW1pc3NpdmUuc2V0SGV4KDB4MjgxNDFjKTtcbiAgICAgICAgdGhpcy5taXR0ZW5zUG9ydHJhaXRNYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAwLjQyICsgTWF0aC5zaW4odGhpcy50aW1lICogMjApICogMC4wODtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubWl0dGVuc1BvcnRyYWl0TWF0LmVtaXNzaXZlLnNldEhleCgweDE2MTAxOCk7XG4gICAgICAgIHRoaXMubWl0dGVuc1BvcnRyYWl0TWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMC4yODtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMubWl0dGVuc0F1cmFNYXQpIHtcbiAgICAgICAgdGhpcy5taXR0ZW5zQXVyYU1hdC51bmlmb3Jtcy51VGltZS52YWx1ZSA9IHRoaXMudGltZTtcbiAgICAgICAgY29uc3QgdGFyZ2V0QXVyYSA9XG4gICAgICAgICAgdGhpcy5ob3N0R2xhcmVUaW1lciA+IDBcbiAgICAgICAgICAgID8gMC45MFxuICAgICAgICAgICAgOiB0aGlzLm1pdHRlbnNEaXN0b3J0ZWRcbiAgICAgICAgICAgICAgPyAwLjcyXG4gICAgICAgICAgICAgIDogbWFuaWFjYWxcbiAgICAgICAgICAgICAgICA/IDAuNjhcbiAgICAgICAgICAgICAgICA6IDAuNDQ7XG4gICAgICAgIHRoaXMubWl0dGVuc0F1cmFNYXQudW5pZm9ybXMudUludGVuc2l0eS52YWx1ZSArPVxuICAgICAgICAgICh0YXJnZXRBdXJhIC0gdGhpcy5taXR0ZW5zQXVyYU1hdC51bmlmb3Jtcy51SW50ZW5zaXR5LnZhbHVlKSAqIE1hdGgubWluKDEsIGR0ICogNik7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIGNyZWVweSBicmVhdGhpbmcsIHN3YXlpbmcgJiBzdWRkZW4gbmVjay1zbmFwIC8gc2h1ZGRlciBtaWNyby10d2l0Y2hlcyBmb3IgTGV2eVxuICAgIGNvbnN0IHN3YXlYID0gTWF0aC5zaW4odGhpcy50aW1lICogMS4xNSkgKiAwLjA0O1xuICAgIGNvbnN0IGJyZWF0aFkgPSBNYXRoLnNpbih0aGlzLnRpbWUgKiAyLjEpICogMC4wMzI7XG4gICAgY29uc3Qgc2hha2VYID0gdGhpcy5ob3N0R2xhcmVUaW1lciA+IDAgPyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjE0IDogMDtcbiAgICBjb25zdCBzaGFrZVkgPSB0aGlzLmhvc3RHbGFyZVRpbWVyID4gMCA/IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMTAgOiAwO1xuICAgIGNvbnN0IHNodWRkZXJYID0gaXNTaHVkZGVyID8gTWF0aC5zaW4odGhpcy50aW1lICogNzgpICogMC4wNTUgKiB0d2l0Y2hFbnYgOiAwO1xuICAgIGNvbnN0IHNodWRkZXJSb2xsID0gaXNTaHVkZGVyID8gTWF0aC5jb3ModGhpcy50aW1lICogNjQpICogMC4wNjUgKiB0d2l0Y2hFbnYgOiAwO1xuICAgIGNvbnN0IHNuYXBaID0gaXNOZWNrU25hcCA/IDAuMTQgKiB0d2l0Y2hFbnYgOiAwO1xuICAgIGNvbnN0IHNuYXBSb2xsID0gaXNOZWNrU25hcCA/IHRoaXMubWljcm9Ud2l0Y2hTaWduICogMC4yNCAqIHR3aXRjaEVudiA6IDA7XG5cbiAgICB0aGlzLmhvc3RIZWFkR3JvdXAucG9zaXRpb24uc2V0KHN3YXlYICsgc2hha2VYICsgc2h1ZGRlclgsIGJyZWF0aFkgKyBzaGFrZVksIDAuMDggKyBzbmFwWik7XG4gICAgdGhpcy5ob3N0SGVhZEdyb3VwLnJvdGF0aW9uLnogPVxuICAgICAgTWF0aC5zaW4odGhpcy50aW1lICogMC44NSkgKiAwLjAyNCArXG4gICAgICBzbmFwUm9sbCArXG4gICAgICBzaHVkZGVyUm9sbCArXG4gICAgICAodGhpcy5ob3N0R2xhcmVUaW1lciA+IDAgPyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjA4IDogMCk7XG4gICAgdGhpcy5ob3N0SGVhZEdyb3VwLnJvdGF0aW9uLnggPVxuICAgICAgMC4wNDUgK1xuICAgICAgTWF0aC5zaW4odGhpcy50aW1lICogMS4zNSkgKiAwLjAyMiArXG4gICAgICAodGhpcy5ob3N0R2xhcmVUaW1lciA+IDAgPyAwLjA1IDogMCkgK1xuICAgICAgKGlzTmVja1NuYXAgPyAwLjA4ICogdHdpdGNoRW52IDogMCk7XG5cbiAgICAvLyBCbG9vZC1yZWQgZ2xhcmUgdGludCB3aGVuIHlvdSBjYXB0dXJlIGhpcyBwaWVjZSwgb3IgYnJpZWYgcmVkIGZsYXNoIG1pY3JvLXR3aXRjaFxuICAgIGNvbnN0IHRhcmdldFRpbnQgPVxuICAgICAgdGhpcy5ob3N0R2xhcmVUaW1lciA+IDBcbiAgICAgICAgPyBuZXcgVEhSRUUuQ29sb3IoMHhmZjNiM2IpXG4gICAgICAgIDogaXNSZWRGbGFzaFxuICAgICAgICAgID8gbmV3IFRIUkVFLkNvbG9yKDB4ZmY4NDg4KVxuICAgICAgICAgIDogbmV3IFRIUkVFLkNvbG9yKDB4ZGNlNmYyKTtcbiAgICB0aGlzLmhvc3RQb3J0cmFpdE1hdC5jb2xvci5sZXJwKHRhcmdldFRpbnQsIE1hdGgubWluKDEsIGR0ICogKGlzUmVkRmxhc2ggPyAyNCA6IDgpKSk7XG5cbiAgICBpZiAodGhpcy5ob3N0R2xhcmVUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuaG9zdFBvcnRyYWl0TWF0LmVtaXNzaXZlLnNldEhleCgweDRhMDgwYSk7XG4gICAgICB0aGlzLmhvc3RQb3J0cmFpdE1hdC5lbWlzc2l2ZUludGVuc2l0eSA9IDEuMzU7XG4gICAgfSBlbHNlIGlmIChpc1JlZEZsYXNoKSB7XG4gICAgICB0aGlzLmhvc3RQb3J0cmFpdE1hdC5lbWlzc2l2ZS5zZXRIZXgoMHg2ODA2MGEpO1xuICAgICAgdGhpcy5ob3N0UG9ydHJhaXRNYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAwLjM1ICsgMS4wNSAqIHR3aXRjaEVudjtcbiAgICB9IGVsc2UgaWYgKHRoaXMuaG9zdERpc3RvcnRlZCkge1xuICAgICAgdGhpcy5ob3N0UG9ydHJhaXRNYXQuZW1pc3NpdmUuc2V0SGV4KDB4MTYxYzI4KTtcbiAgICAgIHRoaXMuaG9zdFBvcnRyYWl0TWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMC4zODtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ob3N0UG9ydHJhaXRNYXQuZW1pc3NpdmUuc2V0SGV4KDB4MDkxMzFlKTtcbiAgICAgIHRoaXMuaG9zdFBvcnRyYWl0TWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMC4yNDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBhcnRpY2xlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMuc3BsaW50ZXJzKSB7XG4gICAgICBpZiAocC5saWZlIDw9IDApIGNvbnRpbnVlO1xuICAgICAgcC5saWZlIC09IGR0O1xuICAgICAgaWYgKHAubGlmZSA8PSAwKSB7XG4gICAgICAgIHAubWVzaC52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgcC52ZWwueSAtPSA5LjUgKiBkdDtcbiAgICAgIHAubWVzaC5wb3NpdGlvbi5hZGRTY2FsZWRWZWN0b3IocC52ZWwsIGR0KTtcbiAgICAgIGlmIChwLm1lc2gucG9zaXRpb24ueSA8IEJPQVJEX1kpIHtcbiAgICAgICAgcC5tZXNoLnBvc2l0aW9uLnkgPSBCT0FSRF9ZO1xuICAgICAgICBwLnZlbC55ICo9IC0wLjM1O1xuICAgICAgICBwLnZlbC54ICo9IDAuNztcbiAgICAgICAgcC52ZWwueiAqPSAwLjc7XG4gICAgICB9XG4gICAgICBwLm1lc2gucm90YXRpb24ueCArPSBwLnJvdFZlbC54ICogZHQ7XG4gICAgICBwLm1lc2gucm90YXRpb24ueSArPSBwLnJvdFZlbC55ICogZHQ7XG4gICAgICBwLm1lc2guc2NhbGUuc2V0U2NhbGFyKE1hdGgubWF4KDAuMDUsIHAubGlmZSAvIHAubWF4TGlmZSkpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLmJ1bGJHbGFzc1NoYXJkcykge1xuICAgICAgaWYgKHAubGlmZSA8PSAwKSBjb250aW51ZTtcbiAgICAgIHAubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwLmxpZmUgPD0gMCkge1xuICAgICAgICBwLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHAudmVsLnkgLT0gOS44ICogZHQ7XG4gICAgICBwLm1lc2gucG9zaXRpb24uYWRkU2NhbGVkVmVjdG9yKHAudmVsLCBkdCk7XG4gICAgICBpZiAocC5tZXNoLnBvc2l0aW9uLnkgPCBCT0FSRF9ZICsgMC4wMSkge1xuICAgICAgICBwLm1lc2gucG9zaXRpb24ueSA9IEJPQVJEX1kgKyAwLjAxO1xuICAgICAgICBwLnZlbC55ICo9IC0wLjI4O1xuICAgICAgICBwLnZlbC54ICo9IDAuNjU7XG4gICAgICAgIHAudmVsLnogKj0gMC42NTtcbiAgICAgIH1cbiAgICAgIHAubWVzaC5yb3RhdGlvbi54ICs9IHAucm90VmVsLnggKiBkdDtcbiAgICAgIHAubWVzaC5yb3RhdGlvbi55ICs9IHAucm90VmVsLnkgKiBkdDtcbiAgICAgIHAubWVzaC5zY2FsZS5zZXRTY2FsYXIoTWF0aC5tYXgoMC4wOCwgcC5saWZlIC8gcC5tYXhMaWZlKSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMuYnVsYlNwYXJrcykge1xuICAgICAgaWYgKHAubGlmZSA8PSAwKSBjb250aW51ZTtcbiAgICAgIHAubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwLmxpZmUgPD0gMCkge1xuICAgICAgICBwLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHAudmVsLnkgLT0gMTEuMiAqIGR0O1xuICAgICAgcC5tZXNoLnBvc2l0aW9uLmFkZFNjYWxlZFZlY3RvcihwLnZlbCwgZHQpO1xuICAgICAgcC5tZXNoLnJvdGF0aW9uLnggKz0gcC5yb3RWZWwueCAqIGR0O1xuICAgICAgcC5tZXNoLnJvdGF0aW9uLnogKz0gcC5yb3RWZWwueiAqIGR0O1xuICAgICAgcC5tZXNoLnNjYWxlLnNldFNjYWxhcihNYXRoLm1heCgwLjA1LCBwLmxpZmUgLyBwLm1heExpZmUpKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5hc2hQYXJ0aWNsZXMpIHtcbiAgICAgIGlmIChwLmxpZmUgPD0gMCkgY29udGludWU7XG4gICAgICBwLmxpZmUgLT0gZHQ7XG4gICAgICBpZiAocC5saWZlIDw9IDApIHtcbiAgICAgICAgcC5tZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBwLnZlbC55ICs9IDAuNjUgKiBkdDtcbiAgICAgIHAubWVzaC5wb3NpdGlvbi5hZGRTY2FsZWRWZWN0b3IocC52ZWwsIGR0KTtcbiAgICAgIHAubWVzaC5yb3RhdGlvbi54ICs9IHAucm90VmVsLnggKiBkdDtcbiAgICAgIHAubWVzaC5yb3RhdGlvbi55ICs9IHAucm90VmVsLnkgKiBkdDtcbiAgICAgIHAubWVzaC5zY2FsZS5zZXRTY2FsYXIoTWF0aC5tYXgoMC4wNSwgcC5saWZlIC8gcC5tYXhMaWZlKSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMuZGFya0FzaFBhcnRpY2xlcykge1xuICAgICAgaWYgKHAubGlmZSA8PSAwKSBjb250aW51ZTtcbiAgICAgIHAubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwLmxpZmUgPD0gMCkge1xuICAgICAgICBwLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIC8vIEdlbnRsZSBzd2lybGluZyB1cHdhcmQgZHJpZnQgaW50byB0aGUgdm9pZFxuICAgICAgcC52ZWwueSArPSAwLjQyICogZHQ7XG4gICAgICBwLnZlbC54ICs9IE1hdGguc2luKHRoaXMudGltZSAqIDMuNSArIHAucm90VmVsLnopICogMC4zNSAqIGR0O1xuICAgICAgcC5tZXNoLnBvc2l0aW9uLmFkZFNjYWxlZFZlY3RvcihwLnZlbCwgZHQpO1xuICAgICAgcC5tZXNoLnJvdGF0aW9uLnggKz0gcC5yb3RWZWwueCAqIGR0O1xuICAgICAgcC5tZXNoLnJvdGF0aW9uLnkgKz0gcC5yb3RWZWwueSAqIGR0O1xuICAgICAgcC5tZXNoLnJvdGF0aW9uLnogKz0gcC5yb3RWZWwueiAqIGR0O1xuICAgICAgY29uc3QgcmF0aW8gPSBNYXRoLm1heCgwLjA0LCBwLmxpZmUgLyBwLm1heExpZmUpO1xuICAgICAgcC5tZXNoLnNjYWxlLnNldFNjYWxhcihyYXRpbyAqIDEuMTUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRmluYWxlc0FuZENhbWVyYShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gMS4gQ2hlY2ttYXRlIExvc3MgRmluYWxlXG4gICAgaWYgKHRoaXMuZGVhdGhBbmltQWN0aXZlKSB7XG4gICAgICB0aGlzLmRlYXRoQW5pbVRpbWUgKz0gZHQ7XG4gICAgICBjb25zdCB0ID0gdGhpcy5kZWF0aEFuaW1UaW1lO1xuXG4gICAgICBjb25zdCByYWlzZVQgPSBNYXRoLm1pbigxLCB0IC8gMC45NSk7XG4gICAgICBjb25zdCBlYXNlID0gcmFpc2VUICogcmFpc2VUICogKDMgLSAyICogcmFpc2VUKTtcblxuICAgICAgaWYgKHRoaXMuYWN0aXZlSG9zdCA9PT0gJ2xldnknKSB7XG4gICAgICAgIHRoaXMuaG9zdFJldm9sdmVyR3JvdXAucG9zaXRpb24uc2V0KFxuICAgICAgICAgIDAuOTUgLSBlYXNlICogMC43MixcbiAgICAgICAgICAwLjI1ICsgZWFzZSAqIDEuNDUsXG4gICAgICAgICAgMC43NSArIGVhc2UgKiAwLjk1XG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuaG9zdFJldm9sdmVyR3JvdXAucm90YXRpb24ueCA9ICgxIC0gZWFzZSkgKiAwLjY7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBNaXR0ZW5zIGxvb21zIGZvcndhcmQgYWNyb3NzIHRoZSB0YWJsZVxuICAgICAgICB0aGlzLm1pdHRlbnNHcm91cC5wb3NpdGlvbi5zZXQoXG4gICAgICAgICAgTWF0aC5zaW4odCAqIDM2KSAqIDAuMDgsXG4gICAgICAgICAgLTAuMTggKyBlYXNlICogMC41NSxcbiAgICAgICAgICAtMy41MCArIGVhc2UgKiAzLjFcbiAgICAgICAgKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgdGFyZ2V0TG9vayA9IG5ldyBUSFJFRS5WZWN0b3IzKDAuMTUsIDEuODUsIC0yLjUpO1xuICAgICAgdGhpcy5jdXJyZW50Q2FtTG9vay5sZXJwKHRhcmdldExvb2ssIE1hdGgubWluKDEsIGR0ICogNCkpO1xuXG4gICAgICBpZiAodCA+PSAxLjE1ICYmICF0aGlzLmRlYXRoU2hvdEZpcmVkKSB7XG4gICAgICAgIHRoaXMuZGVhdGhTaG90RmlyZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLnNoYWtlSW50ZW5zaXR5ID0gMC41NTtcbiAgICAgICAgdGhpcy5vbkRlYXRoU2hvdENhbGxiYWNrPy4oKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHQgPj0gMS4yMCkge1xuICAgICAgICBjb25zdCBmYWxsVCA9IE1hdGgubWluKDEsICh0IC0gMS4yMCkgLyAxLjEpO1xuICAgICAgICBjb25zdCBmRWFzZSA9IGZhbGxUICogZmFsbFQ7XG4gICAgICAgIHRoaXMuY3VycmVudENhbVBvcy5zZXQoXG4gICAgICAgICAgZkVhc2UgKiAxLjE1LFxuICAgICAgICAgIHRoaXMuYmFzZUNhbVBvcy55IC0gZkVhc2UgKiAzLjE1LFxuICAgICAgICAgIHRoaXMuYmFzZUNhbVBvcy56ICsgZkVhc2UgKiAwLjU1XG4gICAgICAgICk7XG4gICAgICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLmNvcHkodGhpcy5jdXJyZW50Q2FtUG9zKTtcbiAgICAgICAgdGhpcy5jYW1lcmEubG9va0F0KHRoaXMuY3VycmVudENhbUxvb2spO1xuICAgICAgICB0aGlzLmNhbWVyYS5yb3RhdGlvbi56ID0gZkVhc2UgKiAxLjE1O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jYW1lcmEucG9zaXRpb24uY29weSh0aGlzLmN1cnJlbnRDYW1Qb3MpO1xuICAgICAgICB0aGlzLmNhbWVyYS5sb29rQXQodGhpcy5jdXJyZW50Q2FtTG9vayk7XG4gICAgICB9XG5cbiAgICAgIGlmICh0ID49IDIuNTUpIHtcbiAgICAgICAgdGhpcy5kZWF0aEFuaW1BY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5vbkRlYXRoRG9uZUNhbGxiYWNrPy4oKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAyLiBWaWN0b3J5IC8gQXNoLVNoYXR0ZXIgRmluYWxlICh1c2VkIGJvdGggZm9yIExldnkgLT4gUm91bmQgMiB0cmFuc2l0aW9uIGFuZCBNaXR0ZW5zIGRlZmVhdClcbiAgICBpZiAodGhpcy52aWN0b3J5QW5pbUFjdGl2ZSkge1xuICAgICAgdGhpcy52aWN0b3J5QW5pbVRpbWUgKz0gZHQ7XG4gICAgICBjb25zdCB0ID0gdGhpcy52aWN0b3J5QW5pbVRpbWU7XG4gICAgICBpZiAodCA8IDAuODUpIHtcbiAgICAgICAgaWYgKHRoaXMuYWN0aXZlSG9zdCA9PT0gJ2xldnknKSB7XG4gICAgICAgICAgdGhpcy5ob3N0SGVhZEdyb3VwLnBvc2l0aW9uLnggPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjMwO1xuICAgICAgICAgIHRoaXMuaG9zdEhlYWRHcm91cC5wb3NpdGlvbi55ID0gMC4wOCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMjI7XG4gICAgICAgICAgdGhpcy5ob3N0UG9ydHJhaXRNYXQuY29sb3Iuc2V0SGV4KDB4YjRkY2ZmKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLm1pdHRlbnNIZWFkR3JvdXAucG9zaXRpb24ueCA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuMzI7XG4gICAgICAgICAgdGhpcy5taXR0ZW5zSGVhZEdyb3VwLnBvc2l0aW9uLnkgPSAwLjA4ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4yMjtcbiAgICAgICAgICB0aGlzLm1pdHRlbnNQb3J0cmFpdE1hdC5jb2xvci5zZXRIZXgoMHhiNGRjZmYpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKCF0aGlzLnZpY3RvcnlTaGF0dGVyRmlyZWQpIHtcbiAgICAgICAgdGhpcy52aWN0b3J5U2hhdHRlckZpcmVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5ob3N0U2hhdHRlcmVkID0gdHJ1ZTtcbiAgICAgICAgaWYgKHRoaXMuYWN0aXZlSG9zdCA9PT0gJ2xldnknKSB7XG4gICAgICAgICAgdGhpcy5ob3N0R3JvdXAudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMubWl0dGVuc0dyb3VwLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnNoYWtlSW50ZW5zaXR5ID0gMC4zODtcblxuICAgICAgICAvLyBQYWxlIHNwZWN0cmFsIGNpbmRlcnNcbiAgICAgICAgZm9yIChjb25zdCBwIG9mIHRoaXMuYXNoUGFydGljbGVzKSB7XG4gICAgICAgICAgcC5tZXNoLnZpc2libGUgPSB0cnVlO1xuICAgICAgICAgIHAubWVzaC5wb3NpdGlvbi5zZXQoXG4gICAgICAgICAgICAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxLjksXG4gICAgICAgICAgICAwLjE1ICsgTWF0aC5yYW5kb20oKSAqIDIuNixcbiAgICAgICAgICAgIC0zLjQ1ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC44NVxuICAgICAgICAgICk7XG4gICAgICAgICAgcC52ZWwuc2V0KChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDIuNCwgMC43ICsgTWF0aC5yYW5kb20oKSAqIDIuMSwgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMS44KTtcbiAgICAgICAgICBwLnJvdFZlbC5zZXQoKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTAsIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDEwLCAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxMCk7XG4gICAgICAgICAgcC5saWZlID0gcC5tYXhMaWZlICogKDAuNyArIE1hdGgucmFuZG9tKCkgKiAwLjM1KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIERlbnNlIGRhcmsgZHJpZnRpbmcgYXNoIGZsYWtlcyBkaXNzb2x2aW5nIGludG8gdGhlIHZvaWRcbiAgICAgICAgZm9yIChjb25zdCBwIG9mIHRoaXMuZGFya0FzaFBhcnRpY2xlcykge1xuICAgICAgICAgIHAubWVzaC52aXNpYmxlID0gdHJ1ZTtcbiAgICAgICAgICBwLm1lc2gucG9zaXRpb24uc2V0KFxuICAgICAgICAgICAgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMi4xLFxuICAgICAgICAgICAgMC4wNSArIE1hdGgucmFuZG9tKCkgKiAyLjgsXG4gICAgICAgICAgICAtMy40NSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuOVxuICAgICAgICAgICk7XG4gICAgICAgICAgcC52ZWwuc2V0KFxuICAgICAgICAgICAgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMS45LFxuICAgICAgICAgICAgMC4zNSArIE1hdGgucmFuZG9tKCkgKiAxLjY1LFxuICAgICAgICAgICAgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMS40XG4gICAgICAgICAgKTtcbiAgICAgICAgICBwLnJvdFZlbC5zZXQoXG4gICAgICAgICAgICAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxMixcbiAgICAgICAgICAgIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDEyLFxuICAgICAgICAgICAgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTJcbiAgICAgICAgICApO1xuICAgICAgICAgIHAubGlmZSA9IHAubWF4TGlmZSAqICgwLjY1ICsgTWF0aC5yYW5kb20oKSAqIDAuNCk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLm9uVmljdG9yeVNoYXR0ZXJDYWxsYmFjaz8uKCk7XG4gICAgICB9XG4gICAgICBpZiAodCA+PSAyLjQ1KSB7XG4gICAgICAgIHRoaXMudmljdG9yeUFuaW1BY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5vblZpY3RvcnlEb25lQ2FsbGJhY2s/LigpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE5vcm1hbCBjYW1lcmEgc21vb3RoaW5nICsgY29uZmluZW1lbnQgbG9vay1hcm91bmQgKyBicmVhdGhpbmcgKyBzaGFrZVxuICAgIHRoaXMuY3VycmVudENhbVBvcy5sZXJwKHRoaXMuYmFzZUNhbVBvcywgTWF0aC5taW4oMSwgZHQgKiA1KSk7XG4gICAgdGhpcy5jdXJyZW50Q2FtTG9vay5sZXJwKHRoaXMuYmFzZUNhbUxvb2ssIE1hdGgubWluKDEsIGR0ICogNSkpO1xuXG4gICAgLy8gU3ByaW5nLXJldHVybiByaWdodC1kcmFnIGxvb2sgb2Zmc2V0IGdlbnRseSBiYWNrIHRvIGNlbnRlciB3aGVuIHJlbGVhc2VkXG4gICAgaWYgKCF0aGlzLmlzRHJhZ0xvb2tpbmcpIHtcbiAgICAgIGNvbnN0IHNwcmluZyA9IE1hdGgubWluKDEsIGR0ICogMy44KTtcbiAgICAgIHRoaXMuZHJhZ0xvb2tZYXcgKz0gKDAgLSB0aGlzLmRyYWdMb29rWWF3KSAqIHNwcmluZztcbiAgICAgIHRoaXMuZHJhZ0xvb2tQaXRjaCArPSAoMCAtIHRoaXMuZHJhZ0xvb2tQaXRjaCkgKiBzcHJpbmc7XG4gICAgfVxuXG4gICAgY29uc3QgZGVzaXJlZFlhdyA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChcbiAgICAgIHRoaXMucGFyYWxsYXhUYXJnZXRZYXcgKyB0aGlzLmRyYWdMb29rWWF3ICsgdGhpcy5rZXlMb29rWWF3LFxuICAgICAgLTAuNjQsXG4gICAgICAwLjY0XG4gICAgKTtcbiAgICBjb25zdCBkZXNpcmVkUGl0Y2ggPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoXG4gICAgICB0aGlzLnBhcmFsbGF4VGFyZ2V0UGl0Y2ggKyB0aGlzLmRyYWdMb29rUGl0Y2ggKyB0aGlzLmtleUxvb2tQaXRjaCxcbiAgICAgIC0wLjEwLFxuICAgICAgMC40MlxuICAgICk7XG5cbiAgICBjb25zdCBsb29rTGVycCA9IE1hdGgubWluKDEsIGR0ICogNy41KTtcbiAgICB0aGlzLmN1cnJlbnRMb29rWWF3ICs9IChkZXNpcmVkWWF3IC0gdGhpcy5jdXJyZW50TG9va1lhdykgKiBsb29rTGVycDtcbiAgICB0aGlzLmN1cnJlbnRMb29rUGl0Y2ggKz0gKGRlc2lyZWRQaXRjaCAtIHRoaXMuY3VycmVudExvb2tQaXRjaCkgKiBsb29rTGVycDtcblxuICAgIGlmICh0aGlzLnNoYWtlSW50ZW5zaXR5ID4gMCkge1xuICAgICAgdGhpcy5zaGFrZUludGVuc2l0eSA9IE1hdGgubWF4KDAsIHRoaXMuc2hha2VJbnRlbnNpdHkgLSBkdCAqIDAuOSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnRyZW1ibGluZ1RpbWVyID4gMCkge1xuICAgICAgdGhpcy50cmVtYmxpbmdUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMudHJlbWJsaW5nVGltZXIgLSBkdCk7XG4gICAgfVxuXG4gICAgY29uc3QgYnJlYXRoWCA9IE1hdGguc2luKHRoaXMudGltZSAqIDAuOSkgKiAwLjAyNTtcbiAgICBjb25zdCBicmVhdGhZID0gTWF0aC5zaW4odGhpcy50aW1lICogMS42NSkgKiAwLjAyO1xuICAgIGNvbnN0IHRyZW1ibGUgPSB0aGlzLnRyZW1ibGluZ1RpbWVyID4gMCA/IDAuMDQ1IDogMDtcbiAgICBjb25zdCBzeCA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqICh0aGlzLnNoYWtlSW50ZW5zaXR5ICsgdHJlbWJsZSk7XG4gICAgY29uc3Qgc3kgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAodGhpcy5zaGFrZUludGVuc2l0eSArIHRyZW1ibGUpO1xuXG4gICAgdGhpcy5jYW1lcmEucG9zaXRpb24uc2V0KFxuICAgICAgdGhpcy5jdXJyZW50Q2FtUG9zLnggKyBicmVhdGhYICsgc3gsXG4gICAgICB0aGlzLmN1cnJlbnRDYW1Qb3MueSArIGJyZWF0aFkgKyBzeSxcbiAgICAgIHRoaXMuY3VycmVudENhbVBvcy56XG4gICAgKTtcblxuICAgIC8vIEFwcGx5IHRpZ2h0bHktY2xhbXBlZCBjb25maW5lbWVudCB5YXcvcGl0Y2ggbG9vay1hcm91bmQgYXJvdW5kIHRoZSBzZWF0ZWQgdmlld3BvaW50XG4gICAgdGhpcy50ZW1wTG9va0Rpci5zdWJWZWN0b3JzKHRoaXMuY3VycmVudENhbUxvb2ssIHRoaXMuY3VycmVudENhbVBvcyk7XG4gICAgY29uc3QgbG9va0Rpc3QgPSB0aGlzLnRlbXBMb29rRGlyLmxlbmd0aCgpO1xuICAgIHRoaXMudGVtcExvb2tEaXIubm9ybWFsaXplKCk7XG4gICAgdGhpcy50ZW1wTG9va0Rpci5hcHBseUF4aXNBbmdsZSh0aGlzLnRlbXBVcFZlYywgdGhpcy5jdXJyZW50TG9va1lhdyk7XG4gICAgdGhpcy50ZW1wUmlnaHRWZWMuY3Jvc3NWZWN0b3JzKHRoaXMudGVtcExvb2tEaXIsIHRoaXMudGVtcFVwVmVjKS5ub3JtYWxpemUoKTtcbiAgICB0aGlzLnRlbXBMb29rRGlyLmFwcGx5QXhpc0FuZ2xlKHRoaXMudGVtcFJpZ2h0VmVjLCB0aGlzLmN1cnJlbnRMb29rUGl0Y2gpO1xuXG4gICAgdGhpcy5jYW1lcmEubG9va0F0KFxuICAgICAgdGhpcy5jYW1lcmEucG9zaXRpb24ueCArIHRoaXMudGVtcExvb2tEaXIueCAqIGxvb2tEaXN0ICsgc3ggKiAwLjUsXG4gICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbi55ICsgdGhpcy50ZW1wTG9va0Rpci55ICogbG9va0Rpc3QgKyBzeSAqIDAuNSxcbiAgICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLnogKyB0aGlzLnRlbXBMb29rRGlyLnogKiBsb29rRGlzdFxuICAgICk7XG5cbiAgICAvLyBUYWJsZSBzaGFrZSBvbiBiaWcgaW1wYWN0c1xuICAgIHRoaXMudGFibGVHcm91cC5wb3NpdGlvbi5zZXQoc3ggKiAwLjM1LCAwLCBzeSAqIDAuMjUpO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5jb250ZXh0TG9zdCkgcmV0dXJuO1xuICAgIHRoaXMucmVuZGVyZXIucmVuZGVyKHRoaXMuc2NlbmUsIHRoaXMuY2FtZXJhKTtcbiAgfVxufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcblxuZXhwb3J0IGludGVyZmFjZSBXYXJtdXBPcHRpb25zIHtcbiAgcmVuZGVyZXI6IFRIUkVFLldlYkdMUmVuZGVyZXI7XG4gIHNjZW5lOiBUSFJFRS5TY2VuZTtcbiAgY2FtZXJhOiBUSFJFRS5DYW1lcmE7XG4gIGRlZmVycmVkT2JqZWN0cz86IFRIUkVFLk9iamVjdDNEW107XG4gIHRleHR1cmVzPzogVEhSRUUuVGV4dHVyZVtdO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gd2FybXVwU2hhZGVycyh7XG4gIHJlbmRlcmVyLFxuICBzY2VuZSxcbiAgY2FtZXJhLFxuICBkZWZlcnJlZE9iamVjdHMgPSBbXSxcbiAgdGV4dHVyZXMgPSBbXSxcbn06IFdhcm11cE9wdGlvbnMpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc2F2ZWRTdGF0ZTogQXJyYXk8e1xuICAgIG9iajogVEhSRUUuT2JqZWN0M0Q7XG4gICAgdmlzaWJsZTogYm9vbGVhbjtcbiAgICBmcnVzdHVtQ3VsbGVkOiBib29sZWFuO1xuICB9PiA9IFtdO1xuXG4gIGNvbnN0IGxpdmVWaXNpYmxlTGlnaHRzID0gbmV3IFNldDxUSFJFRS5MaWdodD4oKTtcbiAgc2NlbmUudHJhdmVyc2VWaXNpYmxlKChvYmopID0+IHtcbiAgICBpZiAob2JqIGluc3RhbmNlb2YgVEhSRUUuTGlnaHQpIGxpdmVWaXNpYmxlTGlnaHRzLmFkZChvYmopO1xuICB9KTtcblxuICBjb25zdCBzdGFnaW5nR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgc3RhZ2luZ0dyb3VwLm5hbWUgPSAnX1NoYWRlcldhcm11cFN0YWdpbmcnO1xuICBmb3IgKGNvbnN0IG9iaiBvZiBkZWZlcnJlZE9iamVjdHMpIHtcbiAgICBpZiAoIW9iai5wYXJlbnQpIHN0YWdpbmdHcm91cC5hZGQob2JqKTtcbiAgfVxuICBpZiAoc3RhZ2luZ0dyb3VwLmNoaWxkcmVuLmxlbmd0aCA+IDApIHNjZW5lLmFkZChzdGFnaW5nR3JvdXApO1xuXG4gIHRyeSB7XG4gICAgc2NlbmUudHJhdmVyc2UoKG9iaikgPT4ge1xuICAgICAgaWYgKG9iaiBpbnN0YW5jZW9mIFRIUkVFLkxpZ2h0KSB7XG4gICAgICAgIGlmIChvYmoudmlzaWJsZSAmJiAhbGl2ZVZpc2libGVMaWdodHMuaGFzKG9iaikpIHtcbiAgICAgICAgICBzYXZlZFN0YXRlLnB1c2goeyBvYmosIHZpc2libGU6IG9iai52aXNpYmxlLCBmcnVzdHVtQ3VsbGVkOiBvYmouZnJ1c3R1bUN1bGxlZCB9KTtcbiAgICAgICAgICBvYmoudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChvYmogaW5zdGFuY2VvZiBUSFJFRS5DYW1lcmEpIHJldHVybjtcbiAgICAgIGlmICghb2JqLnZpc2libGUgfHwgb2JqLmZydXN0dW1DdWxsZWQpIHtcbiAgICAgICAgc2F2ZWRTdGF0ZS5wdXNoKHsgb2JqLCB2aXNpYmxlOiBvYmoudmlzaWJsZSwgZnJ1c3R1bUN1bGxlZDogb2JqLmZydXN0dW1DdWxsZWQgfSk7XG4gICAgICAgIG9iai52aXNpYmxlID0gdHJ1ZTtcbiAgICAgICAgb2JqLmZydXN0dW1DdWxsZWQgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGZvciAoY29uc3QgdGV4IG9mIHRleHR1cmVzKSByZW5kZXJlci5pbml0VGV4dHVyZSh0ZXgpO1xuICAgIGF3YWl0IHJlbmRlcmVyLmNvbXBpbGVBc3luYyhzY2VuZSwgY2FtZXJhKTtcbiAgICByZW5kZXJlci5yZW5kZXIoc2NlbmUsIGNhbWVyYSk7XG4gICAgYXdhaXQgbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUpID0+IHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiByZXNvbHZlKCkpKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIHNhdmVkU3RhdGUpIHtcbiAgICAgIGVudHJ5Lm9iai52aXNpYmxlID0gZW50cnkudmlzaWJsZTtcbiAgICAgIGVudHJ5Lm9iai5mcnVzdHVtQ3VsbGVkID0gZW50cnkuZnJ1c3R1bUN1bGxlZDtcbiAgICB9XG4gICAgaWYgKHN0YWdpbmdHcm91cC5wYXJlbnQpIHtcbiAgICAgIGZvciAoY29uc3QgY2hpbGQgb2YgWy4uLnN0YWdpbmdHcm91cC5jaGlsZHJlbl0pIHN0YWdpbmdHcm91cC5yZW1vdmUoY2hpbGQpO1xuICAgICAgc2NlbmUucmVtb3ZlKHN0YWdpbmdHcm91cCk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuXG5mdW5jdGlvbiBtdWxiZXJyeTMyKHNlZWQ6IG51bWJlcik6ICgpID0+IG51bWJlciB7XG4gIGxldCBhID0gc2VlZCA+Pj4gMDtcbiAgcmV0dXJuICgpID0+IHtcbiAgICBhIHw9IDA7XG4gICAgYSA9IChhICsgMHg2ZDJiNzlmNSkgfCAwO1xuICAgIGxldCB0ID0gTWF0aC5pbXVsKGEgXiAoYSA+Pj4gMTUpLCAxIHwgYSk7XG4gICAgdCA9ICh0ICsgTWF0aC5pbXVsKHQgXiAodCA+Pj4gNyksIDYxIHwgdCkpIF4gdDtcbiAgICByZXR1cm4gKCh0IF4gKHQgPj4+IDE0KSkgPj4+IDApIC8gNDI5NDk2NzI5NjtcbiAgfTtcbn1cblxuLyoqXG4gKiBHZW5lcmF0ZXMgYSB3b3JuLCBjb2xkLXRvbmVkIHdvb2RlbiBjaGVzcyBzcXVhcmUgdGV4dHVyZSB3aXRoIHN1YnRsZSBncmFpbixcbiAqIGZpbmUgc2NyYXRjaGVzLCBrbmlmZSBnb3VnZXMsIGFuZCBkYXJrZW5lZCBlZGdlIGdyaW1lLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlV29yblNxdWFyZVRleHR1cmUoaXNMaWdodDogYm9vbGVhbik6IFRIUkVFLkNhbnZhc1RleHR1cmUge1xuICBjb25zdCBzaXplID0gNTEyO1xuICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgY2FudmFzLndpZHRoID0gc2l6ZTtcbiAgY2FudmFzLmhlaWdodCA9IHNpemU7XG4gIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpITtcbiAgY29uc3QgcmFuZCA9IG11bGJlcnJ5MzIoaXNMaWdodCA/IDEzMzcgOiA3MzMxKTtcblxuICAvLyBDb2xkIHdlYXRoZXJlZCB3b29kIGJhc2VcbiAgY3R4LmZpbGxTdHlsZSA9IGlzTGlnaHQgPyAnIzllOWM5NicgOiAnIzI2MjcyYic7XG4gIGN0eC5maWxsUmVjdCgwLCAwLCBzaXplLCBzaXplKTtcblxuICAvLyBTdWJ0bGUgd29vZCBncmFpbiBiYW5kc1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDEyMDsgaSsrKSB7XG4gICAgY29uc3QgeSA9IHJhbmQoKSAqIHNpemU7XG4gICAgY29uc3QgaCA9IDEuNSArIHJhbmQoKSAqIDUuNTtcbiAgICBjb25zdCBhbHBoYSA9IDAuMDQgKyByYW5kKCkgKiAwLjA4O1xuICAgIGNvbnN0IGRhcmsgPSByYW5kKCkgPiAwLjQ1O1xuICAgIGN0eC5maWxsU3R5bGUgPSBkYXJrXG4gICAgICA/IGByZ2JhKDEwLCAxMiwgMTYsICR7YWxwaGEudG9GaXhlZCgzKX0pYFxuICAgICAgOiBpc0xpZ2h0XG4gICAgICAgID8gYHJnYmEoMjEwLCAyMTQsIDIxOCwgJHsoYWxwaGEgKiAwLjcpLnRvRml4ZWQoMyl9KWBcbiAgICAgICAgOiBgcmdiYSg3NiwgODIsIDkyLCAkeyhhbHBoYSAqIDAuNjUpLnRvRml4ZWQoMyl9KWA7XG4gICAgY3R4LmZpbGxSZWN0KDAsIHksIHNpemUsIGgpO1xuICB9XG5cbiAgLy8gQWdlZCBncmltZSAmIGRhcmsgdmlnbmV0dGUgYXJvdW5kIHNxdWFyZSBib3JkZXJcbiAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudChzaXplICogMC41LCBzaXplICogMC41LCBzaXplICogMC4yMiwgc2l6ZSAqIDAuNSwgc2l6ZSAqIDAuNSwgc2l6ZSAqIDAuNzIpO1xuICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgwLDAsMCwwKScpO1xuICBncmFkLmFkZENvbG9yU3RvcCgxLCBpc0xpZ2h0ID8gJ3JnYmEoMTgsIDE2LCAxOCwgMC4zNCknIDogJ3JnYmEoNCwgNSwgOCwgMC41MiknKTtcbiAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gIGN0eC5maWxsUmVjdCgwLCAwLCBzaXplLCBzaXplKTtcblxuICAvLyBGaW5lIHN1cmZhY2Ugc2NyYXRjaGVzICYga25pZmUgZ291Z2VzXG4gIGNvbnN0IHNjcmF0Y2hDb3VudCA9IGlzTGlnaHQgPyA0MiA6IDM0O1xuICBmb3IgKGxldCBpID0gMDsgaSA8IHNjcmF0Y2hDb3VudDsgaSsrKSB7XG4gICAgY29uc3QgeDAgPSByYW5kKCkgKiBzaXplO1xuICAgIGNvbnN0IHkwID0gcmFuZCgpICogc2l6ZTtcbiAgICBjb25zdCBhbmcgPSAocmFuZCgpIC0gMC41KSAqIE1hdGguUEkgKiAxLjQ7XG4gICAgY29uc3QgbGVuID0gMjQgKyByYW5kKCkgKiAxNDA7XG4gICAgY29uc3QgeDEgPSB4MCArIE1hdGguY29zKGFuZykgKiBsZW47XG4gICAgY29uc3QgeTEgPSB5MCArIE1hdGguc2luKGFuZykgKiBsZW47XG4gICAgY29uc3QgaXNEZWVwID0gcmFuZCgpID4gMC43MjtcblxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHgwLCB5MCk7XG4gICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oXG4gICAgICAoeDAgKyB4MSkgKiAwLjUgKyAocmFuZCgpIC0gMC41KSAqIDE0LFxuICAgICAgKHkwICsgeTEpICogMC41ICsgKHJhbmQoKSAtIDAuNSkgKiAxNCxcbiAgICAgIHgxLFxuICAgICAgeTFcbiAgICApO1xuICAgIGN0eC5saW5lV2lkdGggPSBpc0RlZXAgPyAxLjggKyByYW5kKCkgKiAxLjYgOiAwLjcgKyByYW5kKCkgKiAwLjk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gaXNEZWVwXG4gICAgICA/IGlzTGlnaHRcbiAgICAgICAgPyAncmdiYSgyNiwgMjIsIDIyLCAwLjQyKSdcbiAgICAgICAgOiAncmdiYSg2LCA3LCAxMCwgMC42MiknXG4gICAgICA6IGlzTGlnaHRcbiAgICAgICAgPyAncmdiYSgyMjUsIDIyOCwgMjMyLCAwLjIyKSdcbiAgICAgICAgOiAncmdiYSgxMTAsIDExOCwgMTMwLCAwLjE2KSc7XG4gICAgY3R4LnN0cm9rZSgpO1xuICB9XG5cbiAgLy8gU3VidGxlIGRhcmsgc3BlY2tsZXMgLyB3YXRlciAmIGFnZSBzcG90c1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDY1OyBpKyspIHtcbiAgICBjb25zdCB4ID0gcmFuZCgpICogc2l6ZTtcbiAgICBjb25zdCB5ID0gcmFuZCgpICogc2l6ZTtcbiAgICBjb25zdCByID0gMSArIHJhbmQoKSAqIDQuNTtcbiAgICBjdHguZmlsbFN0eWxlID0gYHJnYmEoMTIsIDEwLCAxMiwgJHsoMC4wNiArIHJhbmQoKSAqIDAuMTQpLnRvRml4ZWQoMyl9KWA7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoeCwgeSwgciwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5maWxsKCk7XG4gIH1cblxuICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjYW52YXMpO1xuICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICB0ZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgdGV4LndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gIHRleC5hbmlzb3Ryb3B5ID0gNDtcbiAgcmV0dXJuIHRleDtcbn1cblxuLyoqXG4gKiBHZW5lcmF0ZXMgYSBkYXJrLCBzY2FycmVkIHdvb2RlbiB0YWJsZSB0ZXh0dXJlIHdpdGggZGVlcCBnb3VnZXMsIHNjcmF0Y2hlcywgYW5kIGdyaW1lLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlU2NhcnJlZFRhYmxlVGV4dHVyZSgpOiBUSFJFRS5DYW52YXNUZXh0dXJlIHtcbiAgY29uc3Qgc2l6ZSA9IDUxMjtcbiAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gIGNhbnZhcy53aWR0aCA9IHNpemU7XG4gIGNhbnZhcy5oZWlnaHQgPSBzaXplO1xuICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKSE7XG4gIGNvbnN0IHJhbmQgPSBtdWxiZXJyeTMyKDkwMjEwKTtcblxuICAvLyBDb2xkIGRhcmsgd2VhdGhlcmVkIHdhbG51dC9hc2ggYmFzZVxuICBjdHguZmlsbFN0eWxlID0gJyMyYjI4MjknO1xuICBjdHguZmlsbFJlY3QoMCwgMCwgc2l6ZSwgc2l6ZSk7XG5cbiAgLy8gUGxhbmsgc2VhbXMgJiBncmFpbiBzdHJlYWtzXG4gIGZvciAobGV0IHAgPSAxOyBwIDwgNDsgcCsrKSB7XG4gICAgY29uc3QgcHkgPSAocCAqIHNpemUpIC8gNDtcbiAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoNCwgNSwgNywgMC42MiknO1xuICAgIGN0eC5maWxsUmVjdCgwLCBweSAtIDEuNSwgc2l6ZSwgMyk7XG4gIH1cbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAxODA7IGkrKykge1xuICAgIGNvbnN0IHkgPSByYW5kKCkgKiBzaXplO1xuICAgIGNvbnN0IGggPSAxICsgcmFuZCgpICogNDtcbiAgICBjdHguZmlsbFN0eWxlID0gcmFuZCgpID4gMC41XG4gICAgICA/IGByZ2JhKDgsIDEwLCAxMywgJHsoMC4wOCArIHJhbmQoKSAqIDAuMTQpLnRvRml4ZWQoMyl9KWBcbiAgICAgIDogYHJnYmEoODAsIDg2LCA5NCwgJHsoMC4wNCArIHJhbmQoKSAqIDAuMDgpLnRvRml4ZWQoMyl9KWA7XG4gICAgY3R4LmZpbGxSZWN0KDAsIHksIHNpemUsIGgpO1xuICB9XG5cbiAgLy8gRGVlcCBzY3JhdGNoZXMgJiBjbGF3L2tuaWZlIG1hcmtzXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNzA7IGkrKykge1xuICAgIGNvbnN0IHgwID0gcmFuZCgpICogc2l6ZTtcbiAgICBjb25zdCB5MCA9IHJhbmQoKSAqIHNpemU7XG4gICAgY29uc3QgYW5nID0gKHJhbmQoKSAtIDAuNSkgKiAxLjY7XG4gICAgY29uc3QgbGVuID0gMjggKyByYW5kKCkgKiAxNjU7XG4gICAgY29uc3QgeDEgPSB4MCArIE1hdGguY29zKGFuZykgKiBsZW47XG4gICAgY29uc3QgeTEgPSB5MCArIE1hdGguc2luKGFuZykgKiBsZW47XG5cbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyh4MCwgeTApO1xuICAgIGN0eC5saW5lVG8oeDEsIHkxKTtcbiAgICBjdHgubGluZVdpZHRoID0gMS4wICsgcmFuZCgpICogMi4yO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IHJhbmQoKSA+IDAuNCA/ICdyZ2JhKDYsIDcsIDksIDAuNTgpJyA6ICdyZ2JhKDkyLCA5NiwgMTAyLCAwLjIyKSc7XG4gICAgY3R4LnN0cm9rZSgpO1xuICB9XG5cbiAgLy8gRHJpZWQgc3RhaW4gYmxvdGNoZXNcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAxODsgaSsrKSB7XG4gICAgY29uc3QgeCA9IHJhbmQoKSAqIHNpemU7XG4gICAgY29uc3QgeSA9IHJhbmQoKSAqIHNpemU7XG4gICAgY29uc3QgciA9IDEwICsgcmFuZCgpICogMzQ7XG4gICAgY29uc3QgZyA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCh4LCB5LCAyLCB4LCB5LCByKTtcbiAgICBnLmFkZENvbG9yU3RvcCgwLCAncmdiYSgxOCwgOCwgOSwgMC4zNCknKTtcbiAgICBnLmFkZENvbG9yU3RvcCgxLCAncmdiYSgxOCwgOCwgOSwgMCknKTtcbiAgICBjdHguZmlsbFN0eWxlID0gZztcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYyh4LCB5LCByLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGwoKTtcbiAgfVxuXG4gIGNvbnN0IHRleCA9IG5ldyBUSFJFRS5DYW52YXNUZXh0dXJlKGNhbnZhcyk7XG4gIHRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gIHRleC53cmFwUyA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICB0ZXgud3JhcFQgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgdGV4LnJlcGVhdC5zZXQoMiwgMik7XG4gIHRleC5hbmlzb3Ryb3B5ID0gNDtcbiAgcmV0dXJuIHRleDtcbn1cblxuLyoqXG4gKiBHZW5lcmF0ZXMgYSB0cmFuc3BhcmVudCBSR0JBIGRhcmsgYmxvb2QgZHJvcCAvIHNwbGF0dGVyIGRlY2FsIHRleHR1cmUuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVCbG9vZFN0YWluVGV4dHVyZShzZWVkID0gNDA0KTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gIGNvbnN0IHNpemUgPSAyNTY7XG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICBjYW52YXMud2lkdGggPSBzaXplO1xuICBjYW52YXMuaGVpZ2h0ID0gc2l6ZTtcbiAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJykhO1xuICBjb25zdCByYW5kID0gbXVsYmVycnkzMihzZWVkKTtcblxuICBjdHguY2xlYXJSZWN0KDAsIDAsIHNpemUsIHNpemUpO1xuXG4gIGNvbnN0IGN4ID0gc2l6ZSAqIDAuNTtcbiAgY29uc3QgY3kgPSBzaXplICogMC41O1xuXG4gIC8vIE1haW4gZHJpZWQgZGFyayBjcmltc29uIGRyb3AgY2x1c3RlclxuICBjb25zdCBtYWluRHJvcHMgPSAzICsgTWF0aC5mbG9vcihyYW5kKCkgKiA0KTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBtYWluRHJvcHM7IGkrKykge1xuICAgIGNvbnN0IGR4ID0gKHJhbmQoKSAtIDAuNSkgKiBzaXplICogMC4zNDtcbiAgICBjb25zdCBkeSA9IChyYW5kKCkgLSAwLjUpICogc2l6ZSAqIDAuMzQ7XG4gICAgY29uc3QgcnggPSAxNCArIHJhbmQoKSAqIDM0O1xuICAgIGNvbnN0IHJ5ID0gcnggKiAoMC43MiArIHJhbmQoKSAqIDAuNDUpO1xuICAgIGNvbnN0IHJvdCA9IHJhbmQoKSAqIE1hdGguUEk7XG5cbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC50cmFuc2xhdGUoY3ggKyBkeCwgY3kgKyBkeSk7XG4gICAgY3R4LnJvdGF0ZShyb3QpO1xuICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoMCwgMCwgcnggKiAwLjE1LCAwLCAwLCByeCk7XG4gICAgZy5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoNjgsIDQsIDcsIDAuOTIpJyk7XG4gICAgZy5hZGRDb2xvclN0b3AoMC42OCwgJ3JnYmEoOTIsIDYsIDEwLCAwLjg2KScpO1xuICAgIGcuYWRkQ29sb3JTdG9wKDAuOTIsICdyZ2JhKDQ2LCAzLCA1LCAwLjcyKScpO1xuICAgIGcuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDMwLCAyLCA0LCAwKScpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBnO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguZWxsaXBzZSgwLCAwLCByeCwgcnksIDAsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICAvLyBUaW55IHNhdGVsbGl0ZSBkcm9wbGV0c1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDE4OyBpKyspIHtcbiAgICBjb25zdCBhbmcgPSByYW5kKCkgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBkaXN0ID0gMjggKyByYW5kKCkgKiA4MjtcbiAgICBjb25zdCB4ID0gY3ggKyBNYXRoLmNvcyhhbmcpICogZGlzdDtcbiAgICBjb25zdCB5ID0gY3kgKyBNYXRoLnNpbihhbmcpICogZGlzdDtcbiAgICBjb25zdCByID0gMS44ICsgcmFuZCgpICogNi41O1xuICAgIGN0eC5maWxsU3R5bGUgPSBgcmdiYSg3NCwgNSwgOCwgJHsoMC41NSArIHJhbmQoKSAqIDAuMzgpLnRvRml4ZWQoMil9KWA7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoeCwgeSwgciwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5maWxsKCk7XG4gIH1cblxuICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjYW52YXMpO1xuICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICByZXR1cm4gdGV4O1xufVxuXG4vKipcbiAqIEdlbmVyYXRlcyBhIHN1YnRsZSBjcmFja2VkL3NjdWZmZWQgdGV4dHVyZSBmb3IgZGFtYWdlZCBjaGVzcyBwaWVjZXMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVQaWVjZVdlYXJUZXh0dXJlKCk6IFRIUkVFLkNhbnZhc1RleHR1cmUge1xuICBjb25zdCBzaXplID0gMjU2O1xuICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgY2FudmFzLndpZHRoID0gc2l6ZTtcbiAgY2FudmFzLmhlaWdodCA9IHNpemU7XG4gIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpITtcbiAgY29uc3QgcmFuZCA9IG11bGJlcnJ5MzIoNTUxMik7XG5cbiAgY3R4LmZpbGxTdHlsZSA9ICcjZThlNmUyJztcbiAgY3R4LmZpbGxSZWN0KDAsIDAsIHNpemUsIHNpemUpO1xuXG4gIC8vIEdyaW1lIG1vdHRsaW5nXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNTU7IGkrKykge1xuICAgIGNvbnN0IHggPSByYW5kKCkgKiBzaXplO1xuICAgIGNvbnN0IHkgPSByYW5kKCkgKiBzaXplO1xuICAgIGNvbnN0IHIgPSA4ICsgcmFuZCgpICogMjg7XG4gICAgY29uc3QgZyA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCh4LCB5LCAxLCB4LCB5LCByKTtcbiAgICBnLmFkZENvbG9yU3RvcCgwLCAncmdiYSg0MiwgMzgsIDM2LCAwLjI0KScpO1xuICAgIGcuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDQyLCAzOCwgMzYsIDApJyk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGc7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoeCwgeSwgciwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5maWxsKCk7XG4gIH1cblxuICAvLyBIYWlybGluZSBjcmFja3NcbiAgZm9yIChsZXQgYyA9IDA7IGMgPCAxNDsgYysrKSB7XG4gICAgbGV0IHggPSByYW5kKCkgKiBzaXplO1xuICAgIGxldCB5ID0gcmFuZCgpICogc2l6ZTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyh4LCB5KTtcbiAgICBjb25zdCBzZWdzID0gNCArIE1hdGguZmxvb3IocmFuZCgpICogNSk7XG4gICAgZm9yIChsZXQgcyA9IDA7IHMgPCBzZWdzOyBzKyspIHtcbiAgICAgIHggKz0gKHJhbmQoKSAtIDAuNSkgKiA0NDtcbiAgICAgIHkgKz0gMTAgKyByYW5kKCkgKiAyODtcbiAgICAgIGN0eC5saW5lVG8oeCwgeSk7XG4gICAgfVxuICAgIGN0eC5saW5lV2lkdGggPSAxLjEgKyByYW5kKCkgKiAxLjQ7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMjAsIDE0LCAxNiwgMC42NSknO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgfVxuXG4gIC8vIEZhaW50IGRyaWVkIGRhcmsgc21lYXIgbmVhciBiYXNlXG4gIGNvbnN0IHN0YWluID0gY3R4LmNyZWF0ZUxpbmVhckdyYWRpZW50KDAsIHNpemUgKiAwLjcyLCAwLCBzaXplKTtcbiAgc3RhaW4uYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDY1LCA4LCAxMCwgMCknKTtcbiAgc3RhaW4uYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDU4LCA4LCAxMCwgMC4zNCknKTtcbiAgY3R4LmZpbGxTdHlsZSA9IHN0YWluO1xuICBjdHguZmlsbFJlY3QoMCwgc2l6ZSAqIDAuNzIsIHNpemUsIHNpemUgKiAwLjI4KTtcblxuICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjYW52YXMpO1xuICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICB0ZXgud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgdGV4LndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gIHJldHVybiB0ZXg7XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IE1JVFRFTlNfTElORVMgfSBmcm9tICcuLi9jaGVzcy9kaWFsb2d1ZSc7XG5cbi8qKlxuICogTmF0dXJhbCBuZXVyYWwgVFRTIHZvaWNlIHBsYXllciBmb3IgTWl0dGVucyAoUm91bmQgVHdvIEJvc3MpLlxuICogUGxheXMgcHJlLWdlbmVyYXRlZCBuYXR1cmFsIG5ldXJhbCBzcGVlY2ggY2xpcHMgKC5tcDMpIHZpYSBXZWIgQXVkaW9cbiAqICh3aXRoIEhUTUxBdWRpb0VsZW1lbnQgZmFsbGJhY2sgYW5kIGNsZWFuIGNhbmNlbGxhdGlvbiBzbyBsaW5lcyBuZXZlclxuICogb3ZlcmxhcCksIGVsaW1pbmF0aW5nIHJvYm90aWMgV2ViIFNwZWVjaCBwaXRjaC1zaGlmdGluZyBhbmQgc3ludGggZHJvbmVzLlxuICovXG5cbmNvbnN0IE1JVFRFTlNfQ0xJUF9FTlRSSUVTOiBSZWFkb25seUFycmF5PHJlYWRvbmx5IFtzdHJpbmcsIHN0cmluZ10+ID0gW1xuICBbTUlUVEVOU19MSU5FUy5pbnRybywgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL2ludHJvLm1wMyddLFxuICBbTUlUVEVOU19MSU5FUy5vcGVuaW5nWzFdLCAnYXNzZXRzL2F1ZGlvL21pdHRlbnMvZmVhcl9taW5kX2tpbGxlci5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMub3BlbmluZ1syXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL2xpZ2h0X3R3aWNlX2JyaWdodC5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuY2FzdGxlWzBdLCAnYXNzZXRzL2F1ZGlvL21pdHRlbnMvY2FzdGxlX3dhbGxzLm1wMyddLFxuICBbTUlUVEVOU19MSU5FUy5jYXN0bGVbMV0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9jYXN0bGVfdHVjay5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuYmx1bmRlclswXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL2JsdW5kZXJfZmF0YWwubXAzJ10sXG4gIFtNSVRURU5TX0xJTkVTLnNhY3JpZmljZVswXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL3NhY3JpZmljZV9xdWFpbnQubXAzJ10sXG4gIFtNSVRURU5TX0xJTkVTLnNhY3JpZmljZVsxXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL3NhY3JpZmljZV9hYnlzcy5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuaG9zdFJvb2tbMF0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9yb29rX3NsaWRlcy5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuaG9zdFJvb2tbMV0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9yb29rX2ZvcnRyZXNzLm1wMyddLFxuICBbTUlUVEVOU19MSU5FUy5ob3N0UGF3blswXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL3Bhd25fZm9yd2FyZC5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuaG9zdFBhd25bMV0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9wYXduX3ByZWRhdG9yLm1wMyddLFxuICBbTUlUVEVOU19MSU5FUy5ob3N0Q2FwdHVyZVswXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL2NhcHR1cmVfY3J1bmNoLm1wMyddLFxuICBbTUlUVEVOU19MSU5FUy5ob3N0Q2FwdHVyZVsyXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL2NhcHR1cmVfc3RyYXkubXAzJ10sXG4gIFtNSVRURU5TX0xJTkVTLnBsYXllckNhcHR1cmVbMF0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9wbGF5ZXJfY2FwdHVyZV9jbGF3cy5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMucGxheWVyQ2FwdHVyZVsxXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL3BsYXllcl9jYXB0dXJlX2NvbWZvcnQubXAzJ10sXG4gIFtNSVRURU5TX0xJTkVTLnBsYXllckNhcHR1cmVbMl0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9wbGF5ZXJfY2FwdHVyZV9iaXRlLm1wMyddLFxuICBbTUlUVEVOU19MSU5FUy5hbWJpZW50RWVyaWVbMF0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9hbWJpZW50X3RpbWVsaW5lcy5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuYW1iaWVudEVlcmllWzFdLCAnYXNzZXRzL2F1ZGlvL21pdHRlbnMvYW1iaWVudF9qdW5nbGUubXAzJ10sXG4gIFtNSVRURU5TX0xJTkVTLmFtYmllbnRFZXJpZVsyXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL2FtYmllbnRfZ3JhbmRtYXN0ZXJzLm1wMyddLFxuICBbTUlUVEVOU19MSU5FUy5hbWJpZW50RWVyaWVbNV0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9hbWJpZW50X2FwcGV0aXplci5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuY2hlY2tQbGF5ZXJbMF0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9jaGVja19tb3VzZS5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuY2hlY2tQbGF5ZXJbMV0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9jaGVja190aHJvYXQubXAzJ10sXG4gIFtNSVRURU5TX0xJTkVTLmNoZWNrbWF0ZUxvc3NbMF0sICdhc3NldHMvYXVkaW8vbWl0dGVucy9jaGVja21hdGVfbG9zcy5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuY2hlY2ttYXRlV2luWzBdLCAnYXNzZXRzL2F1ZGlvL21pdHRlbnMvY2hlY2ttYXRlX3dpbi5tcDMnXSxcbiAgW01JVFRFTlNfTElORVMuZHJhd1swXSwgJ2Fzc2V0cy9hdWRpby9taXR0ZW5zL2RyYXdfcHJvcGhlY3kubXAzJ10sXG5dO1xuXG5mdW5jdGlvbiBub3JtYWxpemVLZXkodGV4dDogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIHRleHQudHJpbSgpLnJlcGxhY2UoL1xccysvZywgJyAnKS50b0xvd2VyQ2FzZSgpO1xufVxuXG5jb25zdCBDTElQX0JZX1RFWFQgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPihcbiAgTUlUVEVOU19DTElQX0VOVFJJRVMubWFwKChbbGluZSwgdXJsXSkgPT4gW25vcm1hbGl6ZUtleShsaW5lKSwgdXJsXSlcbik7XG5cbmV4cG9ydCBjbGFzcyBNaXR0ZW5zVm9pY2Uge1xuICBwcml2YXRlIG11dGVkID0gZmFsc2U7XG4gIHByaXZhdGUgcGxheVRva2VuID0gMDtcbiAgcHJpdmF0ZSBhY3RpdmVTdG9wRm46ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFycmF5QnVmZmVyQ2FjaGUgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIHByaXZhdGUgZGVjb2RlZENhY2hlID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBwcml2YXRlIGluZmxpZ2h0RmV0Y2hlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4+KCk7XG4gIHByaXZhdGUgZmFsbGJhY2tWb2ljZTogU3BlZWNoU3ludGhlc2lzVm9pY2UgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB2b2ljZXNJbml0aWFsaXplZCA9IGZhbHNlO1xuICBwdWJsaWMgbGFzdENsaXBVcmw6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuaW5pdEZhbGxiYWNrVm9pY2VzKCk7XG4gIH1cblxuICAvKiogUHJlLWZldGNoIHRoZSBpbnRybyBjbGlwIHNvIFJvdW5kIFR3byBiZWdpbnMgc3BlYWtpbmcgaW1tZWRpYXRlbHkuICovXG4gIHB1YmxpYyBwcmVsb2FkSW50cm8oKTogdm9pZCB7XG4gICAgdm9pZCB0aGlzLmZldGNoQXVkaW9CeXRlcygnYXNzZXRzL2F1ZGlvL21pdHRlbnMvaW50cm8ubXAzJyk7XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm11dGVkID0gbXV0ZWQ7XG4gICAgaWYgKG11dGVkKSB7XG4gICAgICB0aGlzLnN0b3AoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RvcCgpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXlUb2tlbisrO1xuICAgIGlmICh0aGlzLmFjdGl2ZVN0b3BGbikge1xuICAgICAgY29uc3QgZm4gPSB0aGlzLmFjdGl2ZVN0b3BGbjtcbiAgICAgIHRoaXMuYWN0aXZlU3RvcEZuID0gbnVsbDtcbiAgICAgIHRyeSB7XG4gICAgICAgIGZuKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gSWdub3JlIGNsZWFudXAgZXJyb3JzXG4gICAgICB9XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiAnc3BlZWNoU3ludGhlc2lzJyBpbiB3aW5kb3cgJiYgd2luZG93LnNwZWVjaFN5bnRoZXNpcykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgd2luZG93LnNwZWVjaFN5bnRoZXNpcy5jYW5jZWwoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBJZ25vcmUgY2FuY2VsbGF0aW9uIGVycm9ycyBpbiByZXN0cmljdGVkIGVudmlyb25tZW50c1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZXNvbHZlQ2xpcFVybCh0ZXh0OiBzdHJpbmcpOiBzdHJpbmcgfCBudWxsIHtcbiAgICByZXR1cm4gQ0xJUF9CWV9URVhULmdldChub3JtYWxpemVLZXkodGV4dCkpID8/IG51bGw7XG4gIH1cblxuICBwdWJsaWMgc3BlYWsoXG4gICAgdGV4dDogc3RyaW5nLFxuICAgIG9wdHM/OiB7XG4gICAgICBtYW5pYWNhbD86IGJvb2xlYW47XG4gICAgICBkaXN0b3J0ZWQ/OiBib29sZWFuO1xuICAgICAgYXVkaW9DdHg/OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAgICAgc2Z4R2Fpbj86IEdhaW5Ob2RlIHwgbnVsbDtcbiAgICB9XG4gICk6IHZvaWQge1xuICAgIGlmICh0aGlzLm11dGVkIHx8ICF0ZXh0LnRyaW0oKSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zdG9wKCk7XG4gICAgY29uc3QgdG9rZW4gPSB0aGlzLnBsYXlUb2tlbjtcbiAgICBjb25zdCBjbGlwVXJsID0gdGhpcy5yZXNvbHZlQ2xpcFVybCh0ZXh0KTtcbiAgICBjb25zdCBkaXN0b3J0ZWQgPSBCb29sZWFuKG9wdHM/LmRpc3RvcnRlZCk7XG5cbiAgICBpZiAoY2xpcFVybCkge1xuICAgICAgdGhpcy5sYXN0Q2xpcFVybCA9IGNsaXBVcmw7XG4gICAgICB2b2lkIHRoaXMucGxheU5ldXJhbENsaXAoY2xpcFVybCwgdG9rZW4sIGRpc3RvcnRlZCwgb3B0cz8uYXVkaW9DdHggPz8gbnVsbCwgb3B0cz8uc2Z4R2FpbiA/PyBudWxsKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBGYWxsYmFjayBmb3IgYW55IHVubWFwcGVkIGR5bmFtaWMgdGV4dDogbmF0dXJhbC1waXRjaCBFZGdlIE5ldXJhbCAvIGJyb3dzZXIgdm9pY2VcbiAgICB0aGlzLmxhc3RDbGlwVXJsID0gbnVsbDtcbiAgICB0aGlzLnNwZWFrTmF0dXJhbEZhbGxiYWNrKHRleHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBmZXRjaEF1ZGlvQnl0ZXModXJsOiBzdHJpbmcpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIGNvbnN0IGNhY2hlZCA9IHRoaXMuYXJyYXlCdWZmZXJDYWNoZS5nZXQodXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuXG4gICAgbGV0IGluZmxpZ2h0ID0gdGhpcy5pbmZsaWdodEZldGNoZXMuZ2V0KHVybCk7XG4gICAgaWYgKCFpbmZsaWdodCkge1xuICAgICAgaW5mbGlnaHQgPSBmZXRjaCh1cmwpXG4gICAgICAgIC50aGVuKChyZXMpID0+IChyZXMub2sgPyByZXMuYXJyYXlCdWZmZXIoKSA6IG51bGwpKVxuICAgICAgICAudGhlbigoYnVmKSA9PiB7XG4gICAgICAgICAgaWYgKGJ1Zikge1xuICAgICAgICAgICAgdGhpcy5hcnJheUJ1ZmZlckNhY2hlLnNldCh1cmwsIGJ1Zik7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMuaW5mbGlnaHRGZXRjaGVzLmRlbGV0ZSh1cmwpO1xuICAgICAgICAgIHJldHVybiBidWY7XG4gICAgICAgIH0pXG4gICAgICAgIC5jYXRjaCgoKSA9PiB7XG4gICAgICAgICAgdGhpcy5pbmZsaWdodEZldGNoZXMuZGVsZXRlKHVybCk7XG4gICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH0pO1xuICAgICAgdGhpcy5pbmZsaWdodEZldGNoZXMuc2V0KHVybCwgaW5mbGlnaHQpO1xuICAgIH1cbiAgICByZXR1cm4gaW5mbGlnaHQ7XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIHBsYXlOZXVyYWxDbGlwKFxuICAgIHVybDogc3RyaW5nLFxuICAgIHRva2VuOiBudW1iZXIsXG4gICAgZGlzdG9ydGVkOiBib29sZWFuLFxuICAgIGF1ZGlvQ3R4OiBBdWRpb0NvbnRleHQgfCBudWxsLFxuICAgIHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbFxuICApOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAvLyBTdWJ0bGUgNSUgc2xvd2VyIHBhY2luZyB3aGVuIHVuZGVyIDEgbWludXRlIFx1MjAxNCBzdGF5cyBjb21wbGV0ZWx5IG5hdHVyYWwgd2l0aG91dCByb2JvdGljIGFydGlmYWN0c1xuICAgIGNvbnN0IHBsYXliYWNrUmF0ZSA9IGRpc3RvcnRlZCA/IDAuOTUgOiAxLjA7XG5cbiAgICBpZiAoYXVkaW9DdHggJiYgYXVkaW9DdHguc3RhdGUgIT09ICdjbG9zZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0b2tlbiAhPT0gdGhpcy5wbGF5VG9rZW4gfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuXG4gICAgICAgIGxldCBkZWNvZGVkID0gdGhpcy5kZWNvZGVkQ2FjaGUuZ2V0KHVybCk7XG4gICAgICAgIGlmICghZGVjb2RlZCkge1xuICAgICAgICAgIGNvbnN0IHJhdyA9IGF3YWl0IHRoaXMuZmV0Y2hBdWRpb0J5dGVzKHVybCk7XG4gICAgICAgICAgaWYgKCFyYXcgfHwgdG9rZW4gIT09IHRoaXMucGxheVRva2VuIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICAgICAgICAvLyBzbGljZSgwKSBiZWNhdXNlIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hlcyB0aGUgcGFzc2VkIEFycmF5QnVmZmVyXG4gICAgICAgICAgZGVjb2RlZCA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShyYXcuc2xpY2UoMCkpO1xuICAgICAgICAgIHRoaXMuZGVjb2RlZENhY2hlLnNldCh1cmwsIGRlY29kZWQpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0b2tlbiAhPT0gdGhpcy5wbGF5VG9rZW4gfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IHNyYyA9IGF1ZGlvQ3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBzcmMuYnVmZmVyID0gZGVjb2RlZDtcbiAgICAgICAgc3JjLnBsYXliYWNrUmF0ZS52YWx1ZSA9IHBsYXliYWNrUmF0ZTtcblxuICAgICAgICBjb25zdCBnYWluID0gYXVkaW9DdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSAxLjE1O1xuXG4gICAgICAgIHNyYy5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2FpbiA/PyBhdWRpb0N0eC5kZXN0aW5hdGlvbik7XG5cbiAgICAgICAgbGV0IHN0b3BwZWQgPSBmYWxzZTtcbiAgICAgICAgY29uc3Qgc3RvcE5vdyA9ICgpOiB2b2lkID0+IHtcbiAgICAgICAgICBpZiAoc3RvcHBlZCkgcmV0dXJuO1xuICAgICAgICAgIHN0b3BwZWQgPSB0cnVlO1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCB0ID0gYXVkaW9DdHguY3VycmVudFRpbWU7XG4gICAgICAgICAgICBnYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzKHQpO1xuICAgICAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKE1hdGgubWF4KDAuMDAwMSwgZ2Fpbi5nYWluLnZhbHVlKSwgdCk7XG4gICAgICAgICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIHQgKyAwLjA1KTtcbiAgICAgICAgICAgIHNyYy5zdG9wKHQgKyAwLjA2KTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIEFscmVhZHkgc3RvcHBlZFxuICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5hY3RpdmVTdG9wRm4gPSBzdG9wTm93O1xuICAgICAgICBzcmMub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgICBpZiAodGhpcy5hY3RpdmVTdG9wRm4gPT09IHN0b3BOb3cpIHtcbiAgICAgICAgICAgIHRoaXMuYWN0aXZlU3RvcEZuID0gbnVsbDtcbiAgICAgICAgICB9XG4gICAgICAgIH07XG5cbiAgICAgICAgc3JjLnN0YXJ0KDApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIEhUTUxBdWRpb0VsZW1lbnQgaWYgV2ViIEF1ZGlvIGRlY29kZS9wbGF5YmFjayBmYWlsc1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0b2tlbiAhPT0gdGhpcy5wbGF5VG9rZW4gfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIHRoaXMucGxheVZpYUh0bWxBdWRpbyh1cmwsIHRva2VuLCBwbGF5YmFja1JhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5VmlhSHRtbEF1ZGlvKHVybDogc3RyaW5nLCB0b2tlbjogbnVtYmVyLCBwbGF5YmFja1JhdGU6IG51bWJlcik6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBlbCA9IG5ldyBBdWRpbyh1cmwpO1xuICAgICAgZWwudm9sdW1lID0gMC45NTtcbiAgICAgIGVsLnBsYXliYWNrUmF0ZSA9IHBsYXliYWNrUmF0ZTtcblxuICAgICAgY29uc3Qgc3RvcE5vdyA9ICgpOiB2b2lkID0+IHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBlbC5wYXVzZSgpO1xuICAgICAgICAgIGVsLmN1cnJlbnRUaW1lID0gMDtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gSWdub3JlXG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICB0aGlzLmFjdGl2ZVN0b3BGbiA9IHN0b3BOb3c7XG4gICAgICBlbC5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5hY3RpdmVTdG9wRm4gPT09IHN0b3BOb3cpIHtcbiAgICAgICAgICB0aGlzLmFjdGl2ZVN0b3BGbiA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG5cbiAgICAgIGlmICh0b2tlbiAhPT0gdGhpcy5wbGF5VG9rZW4gfHwgdGhpcy5tdXRlZCkge1xuICAgICAgICBzdG9wTm93KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHZvaWQgZWwucGxheSgpLmNhdGNoKCgpID0+IHtcbiAgICAgICAgLy8gSWdub3JlIGF1dG9wbGF5IHJlamVjdGlvbiBiZWZvcmUgdXNlciBnZXN0dXJlXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBpbiByZXN0cmljdGVkIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaW5pdEZhbGxiYWNrVm9pY2VzKCk6IHZvaWQge1xuICAgIGlmICh0eXBlb2Ygd2luZG93ID09PSAndW5kZWZpbmVkJyB8fCAhKCdzcGVlY2hTeW50aGVzaXMnIGluIHdpbmRvdykgfHwgIXdpbmRvdy5zcGVlY2hTeW50aGVzaXMpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcGlja1ZvaWNlID0gKCk6IHZvaWQgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgdm9pY2VzID0gd2luZG93LnNwZWVjaFN5bnRoZXNpcy5nZXRWb2ljZXMoKTtcbiAgICAgICAgaWYgKCF2b2ljZXMgfHwgdm9pY2VzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgICAgICB0aGlzLnZvaWNlc0luaXRpYWxpemVkID0gdHJ1ZTtcblxuICAgICAgICBjb25zdCBlblZvaWNlcyA9IHZvaWNlcy5maWx0ZXIoKHYpID0+IC9eZW4vaS50ZXN0KHYubGFuZykpO1xuICAgICAgICBjb25zdCBwb29sID0gZW5Wb2ljZXMubGVuZ3RoID4gMCA/IGVuVm9pY2VzIDogdm9pY2VzO1xuXG4gICAgICAgIC8vIFByZWZlciBuYXR1cmFsIEVkZ2UgTmV1cmFsIHZvaWNlcyBmaXJzdFxuICAgICAgICBjb25zdCBwcmVmZXJyZWRQYXR0ZXJucyA9IFtcbiAgICAgICAgICAvbWljcm9zb2Z0IGNocmlzdG9waGVyLipuYXR1cmFsL2ksXG4gICAgICAgICAgL21pY3Jvc29mdCBlcmljLipuYXR1cmFsL2ksXG4gICAgICAgICAgL21pY3Jvc29mdCBndXkuKm5hdHVyYWwvaSxcbiAgICAgICAgICAvbWljcm9zb2Z0IHJ5YW4uKm5hdHVyYWwvaSxcbiAgICAgICAgICAvbmF0dXJhbC9pLFxuICAgICAgICAgIC9uZXVyYWwvaSxcbiAgICAgICAgICAvZ29vZ2xlIHVrIGVuZ2xpc2ggbWFsZS9pLFxuICAgICAgICAgIC9taWNyb3NvZnQgZ2VvcmdlL2ksXG4gICAgICAgICAgL2RhbmllbC9pLFxuICAgICAgICBdO1xuICAgICAgICBmb3IgKGNvbnN0IHBhdCBvZiBwcmVmZXJyZWRQYXR0ZXJucykge1xuICAgICAgICAgIGNvbnN0IG1hdGNoID0gcG9vbC5maW5kKCh2KSA9PiBwYXQudGVzdCh2Lm5hbWUpKTtcbiAgICAgICAgICBpZiAobWF0Y2gpIHtcbiAgICAgICAgICAgIHRoaXMuZmFsbGJhY2tWb2ljZSA9IG1hdGNoO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLmZhbGxiYWNrVm9pY2UgPSBwb29sWzBdID8/IG51bGw7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgLy8gSWdub3JlXG4gICAgICB9XG4gICAgfTtcblxuICAgIHBpY2tWb2ljZSgpO1xuICAgIGlmICh0eXBlb2Ygd2luZG93LnNwZWVjaFN5bnRoZXNpcy5hZGRFdmVudExpc3RlbmVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICB3aW5kb3cuc3BlZWNoU3ludGhlc2lzLmFkZEV2ZW50TGlzdGVuZXIoJ3ZvaWNlc2NoYW5nZWQnLCBwaWNrVm9pY2UpO1xuICAgIH0gZWxzZSBpZiAoJ29udm9pY2VzY2hhbmdlZCcgaW4gd2luZG93LnNwZWVjaFN5bnRoZXNpcykge1xuICAgICAgd2luZG93LnNwZWVjaFN5bnRoZXNpcy5vbnZvaWNlc2NoYW5nZWQgPSBwaWNrVm9pY2U7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGVha05hdHVyYWxGYWxsYmFjayh0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ3VuZGVmaW5lZCcgfHwgISgnc3BlZWNoU3ludGhlc2lzJyBpbiB3aW5kb3cpIHx8ICF3aW5kb3cuc3BlZWNoU3ludGhlc2lzKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBpZiAoIXRoaXMudm9pY2VzSW5pdGlhbGl6ZWQpIHtcbiAgICAgICAgdGhpcy5pbml0RmFsbGJhY2tWb2ljZXMoKTtcbiAgICAgIH1cbiAgICAgIHdpbmRvdy5zcGVlY2hTeW50aGVzaXMuY2FuY2VsKCk7XG4gICAgICBjb25zdCB1dHRlciA9IG5ldyBTcGVlY2hTeW50aGVzaXNVdHRlcmFuY2UodGV4dCk7XG4gICAgICBpZiAodGhpcy5mYWxsYmFja1ZvaWNlKSB7XG4gICAgICAgIHV0dGVyLnZvaWNlID0gdGhpcy5mYWxsYmFja1ZvaWNlO1xuICAgICAgfVxuICAgICAgdXR0ZXIubGFuZyA9IHRoaXMuZmFsbGJhY2tWb2ljZT8ubGFuZyB8fCAnZW4tVVMnO1xuICAgICAgdXR0ZXIucGl0Y2ggPSAwLjk0O1xuICAgICAgdXR0ZXIucmF0ZSA9IDAuOTY7XG4gICAgICB1dHRlci52b2x1bWUgPSAwLjk1O1xuICAgICAgd2luZG93LnNwZWVjaFN5bnRoZXNpcy5zcGVhayh1dHRlcik7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBHcmFjZWZ1bGx5IGlnbm9yZSBpbiBoZWFkbGVzcyAvIHJlc3RyaWN0ZWQgZW52aXJvbm1lbnRzXG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IFBpZWNlVHlwZSB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IE1pdHRlbnNWb2ljZSB9IGZyb20gJy4vbWl0dGVuc1ZvaWNlJztcblxuZXhwb3J0IHR5cGUgU2Z4TmFtZSA9XG4gIHwgJ3RodWQnXG4gIHwgJ3NlbGVjdCdcbiAgfCAnc2xhc2gnXG4gIHwgJ21hZ2ljJ1xuICB8ICdjcnVzaCdcbiAgfCAnY2hhcmdlJ1xuICB8ICdqYWInXG4gIHwgJ2NhbmRsZV9yb2FyJ1xuICB8ICdnYXNwJ1xuICB8ICdndW5zaG90J1xuICB8ICdzaGF0dGVyJ1xuICB8ICdoZWFydGJlYXQnXG4gIHwgJ3doaXNwZXJfY2hpbWUnXG4gIHwgJ2J1bGJfcG9wJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kTWFuYWdlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBtaXR0ZW5zVm9pY2UgPSBuZXcgTWl0dGVuc1ZvaWNlKCk7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuNDIsXG4gICAgICBzZnhWb2x1bWU6IDAuNzgsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3BoYW50b21zX2dhbWJpdF9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQwLFxuICAgIH0pO1xuICAgIHRoaXMubWl0dGVuc1ZvaWNlLnNldE11dGVkKHRoaXMuYXVkaW8uaXNNdXRlZCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vaG9ycm9yX2JnbS5tcDMnLFxuICAgICAgdGh1ZDogJ2Fzc2V0cy9hdWRpby90aHVkLndhdicsXG4gICAgICBzZWxlY3Q6ICdhc3NldHMvYXVkaW8vc2VsZWN0LndhdicsXG4gICAgICBzbGFzaDogJ2Fzc2V0cy9hdWRpby9zbGFzaC53YXYnLFxuICAgICAgbWFnaWM6ICdhc3NldHMvYXVkaW8vbWFnaWMud2F2JyxcbiAgICAgIGNydXNoOiAnYXNzZXRzL2F1ZGlvL2NydXNoLndhdicsXG4gICAgICBjaGFyZ2U6ICdhc3NldHMvYXVkaW8vY2hhcmdlLndhdicsXG4gICAgICBqYWI6ICdhc3NldHMvYXVkaW8vamFiLndhdicsXG4gICAgICBjYW5kbGVfcm9hcjogJ2Fzc2V0cy9hdWRpby9jYW5kbGVfcm9hci53YXYnLFxuICAgICAgZ2FzcDogJ2Fzc2V0cy9hdWRpby9nYXNwLndhdicsXG4gICAgICBndW5zaG90OiAnYXNzZXRzL2F1ZGlvL2d1bnNob3Qud2F2JyxcbiAgICAgIHNoYXR0ZXI6ICdhc3NldHMvYXVkaW8vc2hhdHRlci53YXYnLFxuICAgICAgaGVhcnRiZWF0OiAnYXNzZXRzL2F1ZGlvL2hlYXJ0YmVhdC53YXYnLFxuICAgICAgd2hpc3Blcl9jaGltZTogJ2Fzc2V0cy9hdWRpby93aGlzcGVyX2NoaW1lLndhdicsXG4gICAgICBidWxiX3BvcDogJ2Fzc2V0cy9hdWRpby9idWxiX3BvcC53YXYnLFxuICAgIH0pO1xuICAgIHRoaXMubWl0dGVuc1ZvaWNlLnByZWxvYWRJbnRybygpO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkICYmIHRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjQ0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkobmFtZTogU2Z4TmFtZSwgdm9sdW1lID0gMC44LCBqaXR0ZXIgPSAwLjA2KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChuYW1lLCB7IHZvbHVtZSwgaml0dGVyIH0pO1xuICB9XG5cbiAgcHVibGljIHNwZWFrTWl0dGVucyh0ZXh0OiBzdHJpbmcsIG1hbmlhY2FsID0gZmFsc2UsIGRpc3RvcnRlZCA9IGZhbHNlKTogdm9pZCB7XG4gICAgdGhpcy5taXR0ZW5zVm9pY2Uuc3BlYWsodGV4dCwge1xuICAgICAgbWFuaWFjYWwsXG4gICAgICBkaXN0b3J0ZWQsXG4gICAgICBhdWRpb0N0eDogdGhpcy5hdWRpby5jb250ZXh0LFxuICAgICAgc2Z4R2FpbjogdGhpcy5hdWRpby5zZnhHYWluLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHN0b3BNaXR0ZW5zVm9pY2UoKTogdm9pZCB7XG4gICAgdGhpcy5taXR0ZW5zVm9pY2Uuc3RvcCgpO1xuICB9XG5cbiAgcHVibGljIHBsYXlDYXB0dXJlQXR0YWNrKHBpZWNlOiBQaWVjZVR5cGUpOiB2b2lkIHtcbiAgICBzd2l0Y2ggKHBpZWNlKSB7XG4gICAgICBjYXNlICdxJzpcbiAgICAgICAgdGhpcy5wbGF5KCdzbGFzaCcsIDAuOTIsIDAuMDUpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2InOlxuICAgICAgICB0aGlzLnBsYXkoJ21hZ2ljJywgMC44OCwgMC4wNSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAncic6XG4gICAgICAgIHRoaXMucGxheSgnY3J1c2gnLCAwLjk1LCAwLjA0KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICduJzpcbiAgICAgICAgdGhpcy5wbGF5KCdjaGFyZ2UnLCAwLjg2LCAwLjA2KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdwJzpcbiAgICAgIGNhc2UgJ2snOlxuICAgICAgICB0aGlzLnBsYXkoJ2phYicsIDAuODQsIDAuMDYpO1xuICAgICAgICBicmVhaztcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICAgIHRoaXMubWl0dGVuc1ZvaWNlLnNldE11dGVkKG11dGVkKTtcbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLm1pdHRlbnNWb2ljZS5zdG9wKCk7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IENvbG9yLCBEaWZmaWN1bHR5LCBQaWVjZVR5cGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IFBJRUNFX1VOSUNPREVfV0hJVEU6IFJlY29yZDxQaWVjZVR5cGUsIHN0cmluZz4gPSB7XG4gIHA6ICdcdTI2NTknLCBuOiAnXHUyNjU4JywgYjogJ1x1MjY1NycsIHI6ICdcdTI2NTYnLCBxOiAnXHUyNjU1JywgazogJ1x1MjY1NCcsXG59O1xuY29uc3QgUElFQ0VfVU5JQ09ERV9CTEFDSzogUmVjb3JkPFBpZWNlVHlwZSwgc3RyaW5nPiA9IHtcbiAgcDogJ1x1MjY1RicsIG46ICdcdTI2NUUnLCBiOiAnXHUyNjVEJywgcjogJ1x1MjY1QycsIHE6ICdcdTI2NUInLCBrOiAnXHUyNjVBJyxcbn07XG5cbmV4cG9ydCBpbnRlcmZhY2UgSHVkQ2FsbGJhY2tzIHtcbiAgb25TdGFydDogKGRpZmZpY3VsdHk6IERpZmZpY3VsdHkpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVDYW1lcmE6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGh1ZFJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJvb3QnKSE7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhcnQtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZGlmZlN0ZEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaWZmLXN0YW5kYXJkJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZGlmZlJ1dGhCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlmZi1ydXRobGVzcycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGNvbnRyb2xzSGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb250cm9scy1oaW50JykhO1xuXG4gIHByaXZhdGUgdHVybkJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1cm4tYmFkZ2UnKSE7XG4gIHByaXZhdGUgd2lja2VkQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dpY2tlZC1iYW5uZXInKSE7XG4gIHByaXZhdGUgY2xvY2tXaGl0ZUJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjbG9jay13aGl0ZScpITtcbiAgcHJpdmF0ZSBjbG9ja0JsYWNrQm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nsb2NrLWJsYWNrJykhO1xuICBwcml2YXRlIGNsb2NrV2hpdGVWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2xvY2std2hpdGUtdmFsJykhO1xuICBwcml2YXRlIGNsb2NrQmxhY2tWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2xvY2stYmxhY2stdmFsJykhO1xuXG4gIHByaXZhdGUgYnRuQ2FtID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jYW0nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBjaGF0UGFuZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hhdC1wYW5lbCcpITtcbiAgcHJpdmF0ZSBjaGF0VG9nZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoYXQtdG9nZ2xlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgY2hhdExvZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGF0LWxvZycpITtcbiAgcHJpdmF0ZSBob3N0U3VidGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaG9zdC1zdWJ0aXRsZScpITtcbiAgcHJpdmF0ZSBob3N0U3VidGl0bGVUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hvc3Qtc3VidGl0bGUtdGV4dCcpITtcbiAgcHJpdmF0ZSBob3N0U3VidGl0bGVDdXJzb3IgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaG9zdC1zdWJ0aXRsZS1jdXJzb3InKSE7XG5cbiAgcHJpdmF0ZSBjYXBCeVBsYXllckljb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhcC1ieS1wbGF5ZXItaWNvbnMnKSE7XG4gIHByaXZhdGUgY2FwQnlIb3N0SWNvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FwLWJ5LWhvc3QtaWNvbnMnKSE7XG5cbiAgcHJpdmF0ZSBwcm9tb01vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Byb21vLW1vZGFsJykhO1xuICBwcml2YXRlIGdhbWVvdmVyT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1vdmVybGF5JykhO1xuICBwcml2YXRlIGdhbWVvdmVyVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItdGl0bGUnKSE7XG4gIHByaXZhdGUgZ2FtZW92ZXJSZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItcmVhc29uJykhO1xuICBwcml2YXRlIGdhbWVvdmVyU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItc3RhdHMnKSE7XG4gIHByaXZhdGUgcmVzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN0YXJ0LWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgYmxvb2RWaWduZXR0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdibG9vZC12aWduZXR0ZScpITtcbiAgcHJpdmF0ZSBtdXp6bGVGbGFzaCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtdXp6bGUtZmxhc2gnKSE7XG5cbiAgcHJpdmF0ZSBzZWxlY3RlZERpZmZpY3VsdHk6IERpZmZpY3VsdHkgPSAnc3RhbmRhcmQnO1xuICBwcml2YXRlIHN1YnRpdGxlVGltZXIgPSAwO1xuICBwcml2YXRlIHR3RnVsbFRleHQgPSAnJztcbiAgcHJpdmF0ZSB0d1JldmVhbGVkQ291bnQgPSAwO1xuICBwcml2YXRlIHR3Q2hhckFjY3VtID0gMDtcbiAgcHJpdmF0ZSB0d0NoYXJJbnRlcnZhbCA9IDAuMDM4O1xuICBwcml2YXRlIHR3U2lkZTogJ2xlZnQnIHwgJ3JpZ2h0JyA9ICdyaWdodCc7XG4gIHByaXZhdGUgdHdDdXJyZW50V29yZEVsOiBIVE1MU3BhbkVsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB3aWNrZWRUaW1lciA9IDA7XG4gIHByaXZhdGUgYmxvb2RQdWxzZSA9IDA7XG4gIHByaXZhdGUgbXV6emxlQWxwaGEgPSAwO1xuICBwcml2YXRlIHByb21vUmVzb2x2ZXI6ICgocDogUGllY2VUeXBlKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzKSB7XG4gICAgLy8gQ29hcnNlLXBvaW50ZXIgY29weSBmb3IgdG91Y2ggZGV2aWNlc1xuICAgIGlmICh3aW5kb3cubWF0Y2hNZWRpYSgnKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzKSB7XG4gICAgICB0aGlzLmNvbnRyb2xzSGludC50ZXh0Q29udGVudCA9ICdUYXAgYSBwaWVjZSB0byBzZWxlY3QsIHRoZW4gdGFwIGEgaGlnaGxpZ2h0ZWQgc3F1YXJlIHRvIG1vdmUuJztcbiAgICB9XG5cbiAgICB0aGlzLmRpZmZTdGRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNlbGVjdGVkRGlmZmljdWx0eSA9ICdzdGFuZGFyZCc7XG4gICAgICB0aGlzLmRpZmZTdGRCdG4uY2xhc3NMaXN0LmFkZCgnc2VsZWN0ZWQnKTtcbiAgICAgIHRoaXMuZGlmZlJ1dGhCdG4uY2xhc3NMaXN0LnJlbW92ZSgnc2VsZWN0ZWQnKTtcbiAgICB9KTtcbiAgICB0aGlzLmRpZmZSdXRoQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZWxlY3RlZERpZmZpY3VsdHkgPSAncnV0aGxlc3MnO1xuICAgICAgdGhpcy5kaWZmUnV0aEJ0bi5jbGFzc0xpc3QuYWRkKCdzZWxlY3RlZCcpO1xuICAgICAgdGhpcy5kaWZmU3RkQnRuLmNsYXNzTGlzdC5yZW1vdmUoJ3NlbGVjdGVkJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc3RhcnRCdG4uZGlzYWJsZWQpIHJldHVybjtcbiAgICAgIGNhbGxiYWNrcy5vblN0YXJ0KHRoaXMuc2VsZWN0ZWREaWZmaWN1bHR5KTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVzdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNhbGxiYWNrcy5vblJlc3RhcnQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ2FtLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY2FsbGJhY2tzLm9uVG9nZ2xlQ2FtZXJhKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IGNhbGxiYWNrcy5vblRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTRlgnO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jaGF0VG9nZ2xlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgY29sbGFwc2VkID0gdGhpcy5jaGF0UGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgnY29sbGFwc2VkJyk7XG4gICAgICB0aGlzLmNoYXRUb2dnbGUudGV4dENvbnRlbnQgPSBjb2xsYXBzZWQgPyAnU2hvdycgOiAnSGlkZSc7XG4gICAgfSk7XG5cbiAgICBjb25zdCBwcm9tb0J1dHRvbnMgPSB0aGlzLnByb21vTW9kYWwucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5wcm9tby1jaG9pY2UnKTtcbiAgICBwcm9tb0J1dHRvbnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHBpZWNlID0gKGJ0bi5kYXRhc2V0LnBpZWNlID8/ICdxJykgYXMgUGllY2VUeXBlO1xuICAgICAgICB0aGlzLnByb21vTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgICBpZiAodGhpcy5wcm9tb1Jlc29sdmVyKSB7XG4gICAgICAgICAgY29uc3QgcmVzb2x2ZSA9IHRoaXMucHJvbW9SZXNvbHZlcjtcbiAgICAgICAgICB0aGlzLnByb21vUmVzb2x2ZXIgPSBudWxsO1xuICAgICAgICAgIHJlc29sdmUocGllY2UpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBtYXJrUmVhZHkoaXNNdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc3RhcnRCdG4uZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXJ0QnRuLnRleHRDb250ZW50ID0gJ1NpdCBhdCB0aGUgVGFibGUnO1xuICAgIHRoaXMuc3RhcnRCdG4uc2V0QXR0cmlidXRlKCdkYXRhLWdhdGUnLCAncmVhZHknKTtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBpc011dGVkID8gJ011dGVkJyA6ICdTRlgnO1xuICB9XG5cbiAgcHVibGljIHNob3dUaXRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmh1ZFJvb3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScsICd2aWN0b3J5Jyk7XG4gICAgdGhpcy5oaWRlSG9zdERpYWxvZ3VlKCk7XG4gIH1cblxuICBwdWJsaWMgaGlkZVRpdGxlKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkUm9vdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBoaWRlR2FtZU92ZXIoKTogdm9pZCB7XG4gICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScsICd2aWN0b3J5Jyk7XG4gIH1cblxuICBwdWJsaWMgc2V0SG9zdElkZW50aXR5KGhvc3Q6ICdsZXZ5JyB8ICdtaXR0ZW5zJyk6IHZvaWQge1xuICAgIGNvbnN0IGxhYmVsID0gdGhpcy5jbG9ja0JsYWNrQm94LnF1ZXJ5U2VsZWN0b3IoJy5jbG9jay1sYWJlbCcpO1xuICAgIGlmIChsYWJlbCkge1xuICAgICAgbGFiZWwudGV4dENvbnRlbnQgPSBob3N0ID09PSAnbWl0dGVucycgPyAnTWl0dGVucycgOiAnTGV2eSc7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNob3dHYW1lT3ZlcihcbiAgICBvdXRjb21lOiAncGxheWVyX3dpbicgfCAnaG9zdF93aW4nIHwgJ2RyYXcnLFxuICAgIHJlYXNvbjogc3RyaW5nLFxuICAgIG1vdmVzOiBudW1iZXIsXG4gICAgY2FwdHVyZWQ6IG51bWJlcixcbiAgICByb3VuZDogMSB8IDIgPSAxXG4gICk6IHZvaWQge1xuICAgIHRoaXMuZ2FtZW92ZXJPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBpZiAob3V0Y29tZSA9PT0gJ3BsYXllcl93aW4nKSB7XG4gICAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCd2aWN0b3J5Jyk7XG4gICAgICB0aGlzLmdhbWVvdmVyVGl0bGUudGV4dENvbnRlbnQgPSByb3VuZCA9PT0gMiA/ICdERVNUUk9ZRVIgREVGRUFURUQnIDogJ1ZJQ1RPUlknO1xuICAgIH0gZWxzZSBpZiAob3V0Y29tZSA9PT0gJ2RyYXcnKSB7XG4gICAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aWN0b3J5Jyk7XG4gICAgICB0aGlzLmdhbWVvdmVyVGl0bGUudGV4dENvbnRlbnQgPSByb3VuZCA9PT0gMiA/ICdQUk9QSEVDWSBVTkZVTEZJTExFRCcgOiAnU1RBTEVNQVRFJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmljdG9yeScpO1xuICAgICAgdGhpcy5nYW1lb3ZlclRpdGxlLnRleHRDb250ZW50ID0gcm91bmQgPT09IDIgPyAnTUVPVy4uLiBDSEVDS01BVEUnIDogJ0NIRUNLTUFURSc7XG4gICAgfVxuICAgIHRoaXMuZ2FtZW92ZXJSZWFzb24udGV4dENvbnRlbnQgPSByZWFzb247XG4gICAgY29uc3QgaG9zdExhYmVsID0gcm91bmQgPT09IDIgPyAnTWl0dGVucycgOiAnTGV2eSc7XG4gICAgdGhpcy5nYW1lb3ZlclN0YXRzLnRleHRDb250ZW50ID0gYFJvdW5kICR7cm91bmR9ICgke2hvc3RMYWJlbH0pICB8ICBNb3ZlczogJHttb3Zlc30gIHwgIFBpZWNlcyBUYWtlbjogJHtjYXB0dXJlZH1gO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZVR1cm4odHVybjogQ29sb3IsIGluQ2hlY2s6IGJvb2xlYW4sIHRoaW5raW5nOiBib29sZWFuLCBob3N0TmFtZTogJ0xldnknIHwgJ01pdHRlbnMnID0gJ0xldnknKTogdm9pZCB7XG4gICAgaWYgKHR1cm4gPT09ICd3Jykge1xuICAgICAgdGhpcy50dXJuQmFkZ2UudGV4dENvbnRlbnQgPSBpbkNoZWNrID8gJ0NIRUNLIFx1MjAxNCBZb3VyIFR1cm4hJyA6ICdZb3VyIFR1cm4nO1xuICAgICAgdGhpcy50dXJuQmFkZ2UuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgaW5DaGVjayk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHVybkJhZGdlLnRleHRDb250ZW50ID0gdGhpbmtpbmcgPyBgJHtob3N0TmFtZX0gaXMgVGhpbmtpbmcuLi5gIDogYCR7aG9zdE5hbWV9J3MgVHVybmA7XG4gICAgICB0aGlzLnR1cm5CYWRnZS5jbGFzc0xpc3QuYWRkKCdkYW5nZXInKTtcbiAgICB9XG4gICAgdGhpcy5jbG9ja1doaXRlQm94LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHR1cm4gPT09ICd3Jyk7XG4gICAgdGhpcy5jbG9ja0JsYWNrQm94LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHR1cm4gPT09ICdiJyk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlQ2xvY2tzKHBsYXllclNlYzogbnVtYmVyLCBob3N0U2VjOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmNsb2NrV2hpdGVWYWwudGV4dENvbnRlbnQgPSB0aGlzLmZvcm1hdENsb2NrKHBsYXllclNlYyk7XG4gICAgdGhpcy5jbG9ja0JsYWNrVmFsLnRleHRDb250ZW50ID0gdGhpcy5mb3JtYXRDbG9jayhob3N0U2VjKTtcbiAgICB0aGlzLmNsb2NrV2hpdGVCb3guY2xhc3NMaXN0LnRvZ2dsZSgnbG93LXRpbWUnLCBwbGF5ZXJTZWMgPD0gMzApO1xuICAgIHRoaXMuY2xvY2tCbGFja0JveC5jbGFzc0xpc3QudG9nZ2xlKCdsb3ctdGltZScsIGhvc3RTZWMgPD0gMzApO1xuICB9XG5cbiAgcHJpdmF0ZSBmb3JtYXRDbG9jayhzZWM6IG51bWJlcik6IHN0cmluZyB7XG4gICAgY29uc3QgcyA9IE1hdGgubWF4KDAsIE1hdGguY2VpbChzZWMpKTtcbiAgICBjb25zdCBtID0gTWF0aC5mbG9vcihzIC8gNjApO1xuICAgIGNvbnN0IHJlbSA9IHMgJSA2MDtcbiAgICByZXR1cm4gYCR7U3RyaW5nKG0pLnBhZFN0YXJ0KDIsICcwJyl9OiR7U3RyaW5nKHJlbSkucGFkU3RhcnQoMiwgJzAnKX1gO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUNhcHR1cmVkKGJ5UGxheWVyOiBQaWVjZVR5cGVbXSwgYnlIb3N0OiBQaWVjZVR5cGVbXSk6IHZvaWQge1xuICAgIHRoaXMuY2FwQnlQbGF5ZXJJY29ucy50ZXh0Q29udGVudCA9IGJ5UGxheWVyLmxlbmd0aFxuICAgICAgPyBieVBsYXllci5tYXAoKHApID0+IFBJRUNFX1VOSUNPREVfQkxBQ0tbcF0pLmpvaW4oJycpXG4gICAgICA6ICdcdTIwMTQnO1xuICAgIHRoaXMuY2FwQnlIb3N0SWNvbnMudGV4dENvbnRlbnQgPSBieUhvc3QubGVuZ3RoXG4gICAgICA/IGJ5SG9zdC5tYXAoKHApID0+IFBJRUNFX1VOSUNPREVfV0hJVEVbcF0pLmpvaW4oJycpXG4gICAgICA6ICdcdTIwMTQnO1xuICB9XG5cbiAgcHVibGljIGNsZWFyQ2hhdCgpOiB2b2lkIHtcbiAgICB0aGlzLmNoYXRMb2cuaW5uZXJIVE1MID0gJyc7XG4gICAgdGhpcy5oaWRlSG9zdERpYWxvZ3VlKCk7XG4gIH1cblxuICBwcml2YXRlIGhpZGVIb3N0RGlhbG9ndWUoKTogdm9pZCB7XG4gICAgdGhpcy5zdWJ0aXRsZVRpbWVyID0gMDtcbiAgICB0aGlzLnR3RnVsbFRleHQgPSAnJztcbiAgICB0aGlzLnR3UmV2ZWFsZWRDb3VudCA9IDA7XG4gICAgdGhpcy50d0NoYXJBY2N1bSA9IDA7XG4gICAgdGhpcy50d0N1cnJlbnRXb3JkRWwgPSBudWxsO1xuICAgIHRoaXMuaG9zdFN1YnRpdGxlVGV4dC5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLmhvc3RTdWJ0aXRsZUN1cnNvci5jbGFzc0xpc3QuYWRkKCdkb25lJyk7XG4gICAgdGhpcy5ob3N0U3VidGl0bGUuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICB9XG5cbiAgcHVibGljIHB1c2hDaGF0KHRleHQ6IHN0cmluZywga2luZDogJ2hvc3QnIHwgJ3BhbmljJyB8ICdtb3ZlJyA9ICdob3N0Jyk6IHZvaWQge1xuICAgIGNvbnN0IGRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgIGRpdi5jbGFzc05hbWUgPSBgY2hhdC1saW5lICR7a2luZH1gO1xuICAgIGRpdi50ZXh0Q29udGVudCA9IHRleHQ7XG4gICAgdGhpcy5jaGF0TG9nLmFwcGVuZENoaWxkKGRpdik7XG4gICAgd2hpbGUgKHRoaXMuY2hhdExvZy5jaGlsZHJlbi5sZW5ndGggPiAzNikge1xuICAgICAgdGhpcy5jaGF0TG9nLnJlbW92ZUNoaWxkKHRoaXMuY2hhdExvZy5maXJzdENoaWxkISk7XG4gICAgfVxuICAgIHRoaXMuY2hhdExvZy5zY3JvbGxUb3AgPSB0aGlzLmNoYXRMb2cuc2Nyb2xsSGVpZ2h0O1xuICB9XG5cbiAgcHVibGljIHNwZWFrSG9zdChsaW5lOiBzdHJpbmcsIGR1cmF0aW9uID0gNC4yKTogdm9pZCB7XG4gICAgLy8gQWx0ZXJuYXRlIGxlZnQgYW5kIHJpZ2h0IHNpZGVzIG9mIExldnkgc28gbGluZXMgZmVlbCB1bnNldHRsaW5nIGFuZCBkeW5hbWljXG4gICAgdGhpcy50d1NpZGUgPSB0aGlzLnR3U2lkZSA9PT0gJ2xlZnQnID8gJ3JpZ2h0JyA6ICdsZWZ0JztcbiAgICB0aGlzLmhvc3RTdWJ0aXRsZS5jbGFzc0xpc3QudG9nZ2xlKCdzaWRlLWxlZnQnLCB0aGlzLnR3U2lkZSA9PT0gJ2xlZnQnKTtcbiAgICB0aGlzLmhvc3RTdWJ0aXRsZS5jbGFzc0xpc3QudG9nZ2xlKCdzaWRlLXJpZ2h0JywgdGhpcy50d1NpZGUgPT09ICdyaWdodCcpO1xuXG4gICAgdGhpcy50d0Z1bGxUZXh0ID0gbGluZTtcbiAgICB0aGlzLnR3UmV2ZWFsZWRDb3VudCA9IDA7XG4gICAgdGhpcy50d0NoYXJBY2N1bSA9IDA7XG4gICAgdGhpcy50d0N1cnJlbnRXb3JkRWwgPSBudWxsO1xuICAgIHRoaXMuaG9zdFN1YnRpdGxlVGV4dC5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLmhvc3RTdWJ0aXRsZUN1cnNvci5jbGFzc0xpc3QucmVtb3ZlKCdkb25lJyk7XG5cbiAgICAvLyBUeXBld3JpdGVyIHBhY2luZzogZmFzdCBlbm91Z2ggdG8gcmVhZCBjbGVhbmx5LCBjYXBwZWQgc28gbG9uZyBsaW5lcyBmaW5pc2ggaW4gPD0gMi4xc1xuICAgIGNvbnN0IGxlbiA9IE1hdGgubWF4KDEsIGxpbmUubGVuZ3RoKTtcbiAgICB0aGlzLnR3Q2hhckludGVydmFsID0gTWF0aC5taW4oMC4wNDQsIE1hdGgubWF4KDAuMDIyLCAyLjEgLyBsZW4pKTtcbiAgICBjb25zdCB0eXBpbmdEdXJhdGlvbiA9IGxlbiAqIHRoaXMudHdDaGFySW50ZXJ2YWw7XG4gICAgdGhpcy5zdWJ0aXRsZVRpbWVyID0gTWF0aC5tYXgoZHVyYXRpb24sIHR5cGluZ0R1cmF0aW9uICsgMi40KTtcblxuICAgIC8vIFJldmVhbCBmaXJzdCBjaGFyYWN0ZXIgaW1tZWRpYXRlbHkgc28gdGhlIHByb21wdCBhcHBlYXJzIHJlc3BvbnNpdmUgcmlnaHQgYXdheVxuICAgIHRoaXMuYXBwZW5kTmV4dFR5cGV3cml0ZXJDaGFyKCk7XG4gICAgdGhpcy5ob3N0U3VidGl0bGUuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIHRoaXMucHVzaENoYXQobGluZSwgJ2hvc3QnKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwZW5kTmV4dFR5cGV3cml0ZXJDaGFyKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnR3UmV2ZWFsZWRDb3VudCA+PSB0aGlzLnR3RnVsbFRleHQubGVuZ3RoKSByZXR1cm47XG4gICAgY29uc3QgaWR4ID0gdGhpcy50d1JldmVhbGVkQ291bnQ7XG4gICAgY29uc3QgY2ggPSB0aGlzLnR3RnVsbFRleHRbaWR4XTtcbiAgICB0aGlzLnR3UmV2ZWFsZWRDb3VudCsrO1xuXG4gICAgaWYgKGNoID09PSAnICcpIHtcbiAgICAgIHRoaXMudHdDdXJyZW50V29yZEVsID0gbnVsbDtcbiAgICAgIHRoaXMuaG9zdFN1YnRpdGxlVGV4dC5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZSgnICcpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKCF0aGlzLnR3Q3VycmVudFdvcmRFbCkge1xuICAgICAgICAvLyBNZWFzdXJlIHVwY29taW5nIHdvcmQgbGVuZ3RoIHNvIHVsdHJhLWxvbmcgd29yZHMgKGUuZy4gXCJyb29vb29vb29vb29ra2tra2tra2tra2tra2trLi4uXCIpIGNhbiB3cmFwIGNsZWFubHlcbiAgICAgICAgbGV0IGVuZCA9IGlkeDtcbiAgICAgICAgd2hpbGUgKGVuZCA8IHRoaXMudHdGdWxsVGV4dC5sZW5ndGggJiYgdGhpcy50d0Z1bGxUZXh0W2VuZF0gIT09ICcgJykgZW5kKys7XG4gICAgICAgIGNvbnN0IHdvcmRTcGFuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICB3b3JkU3Bhbi5jbGFzc05hbWUgPSBlbmQgLSBpZHggPiAxNiA/ICd0dy13b3JkIGJyZWFrYWJsZScgOiAndHctd29yZCc7XG4gICAgICAgIHRoaXMuaG9zdFN1YnRpdGxlVGV4dC5hcHBlbmRDaGlsZCh3b3JkU3Bhbik7XG4gICAgICAgIHRoaXMudHdDdXJyZW50V29yZEVsID0gd29yZFNwYW47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGNoYXJTcGFuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgY2hhclNwYW4uY2xhc3NOYW1lID0gaWR4ICUgMiA9PT0gMCA/ICd0dy1jaGFyJyA6ICd0dy1jaGFyIGFsdCc7XG4gICAgICBjaGFyU3Bhbi5zdHlsZS5zZXRQcm9wZXJ0eSgnLS1qZCcsIGAkey0oKGlkeCAqIDAuMDcpICUgMC4zMSkudG9GaXhlZCgyKX1zYCk7XG4gICAgICBjaGFyU3Bhbi50ZXh0Q29udGVudCA9IGNoO1xuICAgICAgdGhpcy50d0N1cnJlbnRXb3JkRWwuYXBwZW5kQ2hpbGQoY2hhclNwYW4pO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnR3UmV2ZWFsZWRDb3VudCA+PSB0aGlzLnR3RnVsbFRleHQubGVuZ3RoKSB7XG4gICAgICB0aGlzLmhvc3RTdWJ0aXRsZUN1cnNvci5jbGFzc0xpc3QuYWRkKCdkb25lJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNob3dXaWNrZWRSdWxlKHRpdGxlOiBzdHJpbmcsIGRlc2NyaXB0aW9uOiBzdHJpbmcsIGR1cmF0aW9uID0gNC41KTogdm9pZCB7XG4gICAgdGhpcy53aWNrZWRCYW5uZXIudGV4dENvbnRlbnQgPSBgJHt0aXRsZX0gXHUyMDE0ICR7ZGVzY3JpcHRpb259YDtcbiAgICB0aGlzLndpY2tlZEJhbm5lci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgdGhpcy53aWNrZWRUaW1lciA9IGR1cmF0aW9uO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJCbG9vZFB1bHNlKHN0cmVuZ3RoID0gMC45Mik6IHZvaWQge1xuICAgIHRoaXMuYmxvb2RQdWxzZSA9IE1hdGgubWF4KHRoaXMuYmxvb2RQdWxzZSwgc3RyZW5ndGgpO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJNdXp6bGVGbGFzaCgpOiB2b2lkIHtcbiAgICB0aGlzLm11enpsZUFscGhhID0gMS4wO1xuICB9XG5cbiAgcHVibGljIHByb21wdFByb21vdGlvbigpOiBQcm9taXNlPFBpZWNlVHlwZT4ge1xuICAgIHRoaXMucHJvbW9Nb2RhbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgcmV0dXJuIG5ldyBQcm9taXNlPFBpZWNlVHlwZT4oKHJlc29sdmUpID0+IHtcbiAgICAgIHRoaXMucHJvbW9SZXNvbHZlciA9IHJlc29sdmU7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdGljayhkdDogbnVtYmVyLCBpbkNoZWNrOiBib29sZWFuLCBsb3dUaW1lOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudHdSZXZlYWxlZENvdW50IDwgdGhpcy50d0Z1bGxUZXh0Lmxlbmd0aCkge1xuICAgICAgdGhpcy50d0NoYXJBY2N1bSArPSBkdDtcbiAgICAgIHdoaWxlICh0aGlzLnR3Q2hhckFjY3VtID49IHRoaXMudHdDaGFySW50ZXJ2YWwgJiYgdGhpcy50d1JldmVhbGVkQ291bnQgPCB0aGlzLnR3RnVsbFRleHQubGVuZ3RoKSB7XG4gICAgICAgIHRoaXMudHdDaGFyQWNjdW0gLT0gdGhpcy50d0NoYXJJbnRlcnZhbDtcbiAgICAgICAgdGhpcy5hcHBlbmROZXh0VHlwZXdyaXRlckNoYXIoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdWJ0aXRsZVRpbWVyID4gMCkge1xuICAgICAgdGhpcy5zdWJ0aXRsZVRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuc3VidGl0bGVUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuaG9zdFN1YnRpdGxlLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMud2lja2VkVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLndpY2tlZFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMud2lja2VkVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLndpY2tlZEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYmxvb2RQdWxzZSA+IDApIHtcbiAgICAgIHRoaXMuYmxvb2RQdWxzZSA9IE1hdGgubWF4KDAsIHRoaXMuYmxvb2RQdWxzZSAtIGR0ICogMC41NSk7XG4gICAgfVxuICAgIGNvbnN0IGJhc2VEYW5nZXIgPSBpbkNoZWNrID8gMC4zNCA6IGxvd1RpbWUgPyAwLjIyIDogMDtcbiAgICBjb25zdCBwdWxzZSA9IGJhc2VEYW5nZXIgPiAwID8gYmFzZURhbmdlciAqICgwLjc1ICsgMC4yNSAqIE1hdGguc2luKHBlcmZvcm1hbmNlLm5vdygpICogMC4wMDgpKSA6IDA7XG4gICAgY29uc3QgZmluYWxCbG9vZCA9IE1hdGgubWluKDEsIE1hdGgubWF4KHRoaXMuYmxvb2RQdWxzZSwgcHVsc2UpKTtcbiAgICB0aGlzLmJsb29kVmlnbmV0dGUuc3R5bGUub3BhY2l0eSA9IGZpbmFsQmxvb2QudG9GaXhlZCgzKTtcblxuICAgIGlmICh0aGlzLm11enpsZUFscGhhID4gMCkge1xuICAgICAgdGhpcy5tdXp6bGVBbHBoYSA9IE1hdGgubWF4KDAsIHRoaXMubXV6emxlQWxwaGEgLSBkdCAqIDQuNSk7XG4gICAgICB0aGlzLm11enpsZUZsYXNoLnN0eWxlLm9wYWNpdHkgPSB0aGlzLm11enpsZUFscGhhLnRvRml4ZWQoMyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLm11enpsZUZsYXNoLnN0eWxlLm9wYWNpdHkgIT09ICcwJykge1xuICAgICAgdGhpcy5tdXp6bGVGbGFzaC5zdHlsZS5vcGFjaXR5ID0gJzAnO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFlBQVlBLFlBQVc7OztBQ3FCdkIsSUFBTSxlQUEwQztBQUFBLEVBQzlDLEdBQUc7QUFBQSxFQUNILEdBQUc7QUFBQSxFQUNILEdBQUc7QUFBQSxFQUNILEdBQUc7QUFBQSxFQUNILEdBQUc7QUFBQSxFQUNILEdBQUc7QUFDTDtBQUlBLElBQU0sV0FBVztBQUFBLEVBQ2Y7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFDNUI7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFDNUI7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFDNUI7QUFBQSxFQUFJO0FBQUEsRUFBRztBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFDNUI7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUFJO0FBQUEsRUFBSztBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFDNUI7QUFBQSxFQUFHO0FBQUEsRUFBRztBQUFBLEVBQU07QUFBQSxFQUFJO0FBQUEsRUFBRTtBQUFBLEVBQUs7QUFBQSxFQUFLO0FBQUEsRUFDNUI7QUFBQSxFQUFHO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUFJO0FBQUEsRUFBSztBQUFBLEVBQUk7QUFBQSxFQUFLO0FBQUEsRUFDNUI7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQzlCO0FBRUEsSUFBTSxhQUFhO0FBQUEsRUFDbEI7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFDNUI7QUFBQSxFQUFJO0FBQUEsRUFBTTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUU7QUFBQSxFQUFJO0FBQUEsRUFDNUI7QUFBQSxFQUFNO0FBQUEsRUFBRztBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFFO0FBQUEsRUFDNUI7QUFBQSxFQUFNO0FBQUEsRUFBRztBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFFO0FBQUEsRUFDNUI7QUFBQSxFQUFNO0FBQUEsRUFBRztBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFFO0FBQUEsRUFDNUI7QUFBQSxFQUFNO0FBQUEsRUFBRztBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFFO0FBQUEsRUFDNUI7QUFBQSxFQUFJO0FBQUEsRUFBTTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUU7QUFBQSxFQUFJO0FBQUEsRUFDNUI7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQzdCO0FBRUEsSUFBTSxhQUFhO0FBQUEsRUFDbEI7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFDNUI7QUFBQSxFQUFNO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFFO0FBQUEsRUFDNUI7QUFBQSxFQUFNO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUFJO0FBQUEsRUFBSztBQUFBLEVBQUk7QUFBQSxFQUFFO0FBQUEsRUFDNUI7QUFBQSxFQUFNO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUFJO0FBQUEsRUFBSztBQUFBLEVBQUk7QUFBQSxFQUFFO0FBQUEsRUFDNUI7QUFBQSxFQUFNO0FBQUEsRUFBRztBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFFO0FBQUEsRUFDNUI7QUFBQSxFQUFLO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFHO0FBQUEsRUFDNUI7QUFBQSxFQUFNO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFFO0FBQUEsRUFDNUI7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQzdCO0FBRUEsSUFBTSxXQUFXO0FBQUEsRUFDZjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUM1QjtBQUFBLEVBQUc7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUM3QjtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUM1QjtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUM1QjtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUM1QjtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUM1QjtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUMzQjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFDOUI7QUFFQSxJQUFNLFlBQVk7QUFBQSxFQUNqQjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSztBQUFBLEVBQUk7QUFBQSxFQUFHO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUM1QjtBQUFBLEVBQU07QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUU7QUFBQSxFQUM1QjtBQUFBLEVBQU07QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUU7QUFBQSxFQUMzQjtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUMzQjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUc7QUFBQSxFQUM3QjtBQUFBLEVBQU07QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUU7QUFBQSxFQUM1QjtBQUFBLEVBQU07QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUU7QUFBQSxFQUM1QjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSztBQUFBLEVBQUk7QUFBQSxFQUFHO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFDN0I7QUFFQSxJQUFNLFdBQVc7QUFBQSxFQUNoQjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUM1QjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUM1QjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUM1QjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUM1QjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUM1QjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUMzQjtBQUFBLEVBQUk7QUFBQSxFQUFLO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBRztBQUFBLEVBQUk7QUFBQSxFQUM1QjtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSztBQUFBLEVBQUk7QUFBQSxFQUFHO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFDOUI7QUFFQSxJQUFNLG1CQUFtQjtBQUFBLEVBQ3hCO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQzVCO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFNO0FBQUEsRUFBSTtBQUFBLEVBQUU7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQzVCO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFHO0FBQUEsRUFBSTtBQUFBLEVBQzVCO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFHO0FBQUEsRUFBSTtBQUFBLEVBQzVCO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFHO0FBQUEsRUFBSTtBQUFBLEVBQzVCO0FBQUEsRUFBSTtBQUFBLEVBQUs7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFHO0FBQUEsRUFBSTtBQUFBLEVBQzVCO0FBQUEsRUFBSTtBQUFBLEVBQU07QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFFO0FBQUEsRUFBSTtBQUFBLEVBQzVCO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUFBLEVBQUk7QUFBQSxFQUFJO0FBQUEsRUFBSTtBQUM3QjtBQUVBLElBQU0sVUFBdUM7QUFBQSxFQUMzQyxHQUFHO0FBQUEsRUFDSCxHQUFHO0FBQUEsRUFDSCxHQUFHO0FBQUEsRUFDSCxHQUFHO0FBQUEsRUFDSCxHQUFHO0FBQUEsRUFDSCxHQUFHO0FBQ0w7QUFFTyxTQUFTLGNBQWMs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RSxhQUFhLEVBQUUsY0FBYyxJQUFJO0FBQ3ZHLFlBQUksQ0FBQyxNQUFPLFFBQU87QUFDbkIsYUFBSyxrQkFBa0IsS0FBSztBQUM1QixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0Esc0JBQXNCLE1BQU0sS0FBSywyQkFBMkI7QUFBQSxNQUM1RCxnQkFBZ0IsTUFBTSxLQUFLLHFCQUFxQjtBQUFBLE1BQ2hELGFBQWEsTUFBTSxLQUFLLGtCQUFrQixZQUFZO0FBQUEsTUFDdEQsaUJBQWlCLE1BQU0sS0FBSyxNQUFNLGdCQUFnQjtBQUFBLE1BQ2xELG9CQUFvQixDQUFDLFNBQVMsS0FBSyxNQUFNLG1CQUFtQixJQUFJO0FBQUEsTUFDaEUsZUFBZSxDQUFDLEtBQUssVUFBVSxLQUFLLE1BQU0sY0FBYyxLQUFLLEtBQUs7QUFBQSxJQUNwRTtBQUNBLFNBQUs7QUFDTCxTQUFLLEtBQUs7QUFBQSxFQUNaO0FBQ0Y7QUFFQSxJQUFJLG1CQUFtQjsiLAogICJuYW1lcyI6IFsiVEhSRUUiLCAiVEhSRUUiLCAiVEhSRUUiLCAic3dheVgiLCAiYnJlYXRoWSIsICJzaHVkZGVyWCIsICJzaHVkZGVyUm9sbCIsICJzbmFwWiIsICJzbmFwUm9sbCIsICJ0YXJnZXRUaW50Il0KfQo=
