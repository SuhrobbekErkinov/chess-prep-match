import { Chess } from '../vendor/chess.js';
import { PIECE_SVGS } from './pieces.js';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8'];

const ARROW_COLORS = {
  green: 'rgba(34, 197, 94, 0.85)',
  red: 'rgba(239, 68, 68, 0.85)',
  gold: 'rgba(245, 158, 11, 0.88)',
  blue: 'rgba(59, 130, 246, 0.85)',
  purple: 'rgba(168, 85, 247, 0.85)'
};

export class ChessBoard {
  constructor(containerEl, options = {}) {
    this.container = containerEl;
    this.orientation = options.orientation || 'black'; // 'black' or 'white'
    this.interactive = options.interactive ?? false;
    this.playableColor = options.playableColor || 'b'; // 'b', 'w', 'both'
    this.onMove = options.onMove || null;

    this.chess = new Chess();
    this.selectedSquare = null;
    this.legalTargets = [];
    this.lastMove = null; // { from, to }
    this.arrows = []; // [{ from, to, color }]
    this.highlights = {}; // { e4: 'gold' | 'red' | 'green' | 'blue' }
    this.feedbackSq = null; // { sq, type: 'good' | 'bad' }
    this.dragging = null;

    this._buildDOM();
    this.render();
  }

  _buildDOM() {
    this.container.innerHTML = '';
    this.wrapper = document.createElement('div');
    this.wrapper.className = 'cb-wrapper';

    this.grid = document.createElement('div');
    this.grid.className = 'cb-grid';
    this.wrapper.appendChild(this.grid);

    this.arrowSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.arrowSvg.setAttribute('viewBox', '0 0 800 800');
    this.arrowSvg.setAttribute('class', 'cb-arrows');
    this.wrapper.appendChild(this.arrowSvg);

    this.promoOverlay = document.createElement('div');
    this.promoOverlay.className = 'cb-promo hidden';
    this.wrapper.appendChild(this.promoOverlay);

    this.container.appendChild(this.wrapper);
  }

  setPosition(fen, opts = {}) {
    try {
      this.chess.load(fen);
    } catch (e) {
      console.error('Invalid FEN:', fen, e);
      return;
    }
    this.selectedSquare = null;
    this.legalTargets = [];
    if ('lastMove' in opts) this.lastMove = opts.lastMove;
    if ('arrows' in opts) this.arrows = opts.arrows || [];
    if ('highlights' in opts) this.highlights = opts.highlights || {};
    if ('clearFeedback' in opts ? opts.clearFeedback : true) this.feedbackSq = null;
    this.render();
  }

  setArrows(arrows) {
    this.arrows = arrows || [];
    this._renderArrows();
  }

  setHighlights(highlights) {
    this.highlights = highlights || {};
    this.render();
  }

  setInteractive(interactive, playableColor = 'b') {
    this.interactive = interactive;
    this.playableColor = playableColor;
    this.selectedSquare = null;
    this.legalTargets = [];
    this.render();
  }

  flip() {
    this.orientation = this.orientation === 'black' ? 'white' : 'black';
    this.render();
  }

  flashSquare(sq, type = 'good') {
    this.feedbackSq = { sq, type };
    this.render();
    clearTimeout(this._flashTimer);
    this._flashTimer = setTimeout(() => {
      this.feedbackSq = null;
      this.render();
    }, 650);
  }

  _sqToCoords(sq) {
    const f = FILES.indexOf(sq[0]);
    const r = RANKS.indexOf(sq[1]);
    if (this.orientation === 'white') {
      return { col: f, row: 7 - r };
    }
    return { col: 7 - f, row: r };
  }

  _canMoveColor(color) {
    if (!this.interactive) return false;
    if (this.chess.turn() !== color) return false;
    if (this.playableColor === 'both') return true;
    return this.playableColor === color;
  }

  _selectSquare(sq) {
    const piece = this.chess.get(sq);
    if (this.selectedSquare && this.legalTargets.some(m => m.to === sq)) {
      this._attemptMove(this.selectedSquare, sq);
      return;
    }
    if (piece && this._canMoveColor(piece.color)) {
      if (this.selectedSquare === sq) {
        this.selectedSquare = null;
        this.legalTargets = [];
      } else {
        this.selectedSquare = sq;
        this.legalTargets = this.chess.moves({ square: sq, verbose: true });
      }
      this.render();
      return;
    }
    this.selectedSquare = null;
    this.legalTargets = [];
    this.render();
  }

  _attemptMove(from, to) {
    const matching = this.chess.moves({ square: from, verbose: true }).filter(m => m.to === to);
    if (!matching.length) {
      this.selectedSquare = null;
      this.legalTargets = [];
      this.render();
      return;
    }
    if (matching.some(m => m.promotion)) {
      this._showPromotionPicker(from, to, matching[0].color);
      return;
    }
    this.selectedSquare = null;
    this.legalTargets = [];
    if (this.onMove) {
      this.onMove({ from, to, san: matching[0].san, uci: from + to });
    }
  }

  _showPromotionPicker(from, to, color) {
    const pieces = ['q', 'r', 'b', 'n'];
    this.promoOverlay.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'cb-promo-box';
    const title = document.createElement('div');
    title.className = 'cb-promo-title';
    title.textContent = 'Promote to';
    box.appendChild(title);
    const row = document.createElement('div');
    row.className = 'cb-promo-row';
    for (const p of pieces) {
      const btn = document.createElement('button');
      btn.className = 'cb-promo-btn';
      btn.innerHTML = PIECE_SVGS[color + p.toUpperCase()];
      btn.addEventListener('click', () => {
        this.promoOverlay.classList.add('hidden');
        const temp = new Chess(this.chess.fen());
        const mv = temp.move({ from, to, promotion: p });
        this.selectedSquare = null;
        this.legalTargets = [];
        if (mv && this.onMove) {
          this.onMove({ from, to, promotion: p, san: mv.san, uci: from + to + p });
        }
      });
      row.appendChild(btn);
    }
    box.appendChild(row);
    this.promoOverlay.appendChild(box);
    this.promoOverlay.classList.remove('hidden');
  }

  _findCheckKingSquare() {
    if (!this.chess.inCheck()) return null;
    const turn = this.chess.turn();
    const board = this.chess.board();
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const cell = board[r][c];
        if (cell && cell.type === 'k' && cell.color === turn) {
          return cell.square;
        }
      }
    }
    return null;
  }

  render() {
    this.grid.innerHTML = '';
    const checkSq = this._findCheckKingSquare();
    const rows = this.orientation === 'white'
      ? ['8', '7', '6', '5', '4', '3', '2', '1']
      : ['1', '2', '3', '4', '5', '6', '7', '8'];
    const cols = this.orientation === 'white'
      ? ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
      : ['h', 'g', 'f', 'e', 'd', 'c', 'b', 'a'];

    const targetMap = new Map();
    for (const m of this.legalTargets) {
      targetMap.set(m.to, m);
    }

    for (let rIdx = 0; rIdx < 8; rIdx++) {
      for (let cIdx = 0; cIdx < 8; cIdx++) {
        const file = cols[cIdx];
        const rank = rows[rIdx];
        const sq = file + rank;
        const isLight = (FILES.indexOf(file) + RANKS.indexOf(rank)) % 2 === 1;

        const sqEl = document.createElement('div');
        sqEl.className = `cb-sq ${isLight ? 'cb-light' : 'cb-dark'}`;
        sqEl.dataset.sq = sq;

        if (this.lastMove && (this.lastMove.from === sq || this.lastMove.to === sq)) {
          sqEl.classList.add('cb-last');
        }
        if (this.selectedSquare === sq) {
          sqEl.classList.add('cb-selected');
        }
        if (checkSq === sq) {
          sqEl.classList.add('cb-check');
        }
        if (this.highlights[sq]) {
          sqEl.classList.add(`cb-hl-${this.highlights[sq]}`);
        }
        if (this.feedbackSq && this.feedbackSq.sq === sq) {
          sqEl.classList.add(`cb-fb-${this.feedbackSq.type}`);
        }

        // Coordinates on edges
        if (cIdx === 0) {
          const rLbl = document.createElement('span');
          rLbl.className = 'cb-coord cb-coord-rank';
          rLbl.textContent = rank;
          sqEl.appendChild(rLbl);
        }
        if (rIdx === 7) {
          const fLbl = document.createElement('span');
          fLbl.className = 'cb-coord cb-coord-file';
          fLbl.textContent = file;
          sqEl.appendChild(fLbl);
        }

        // Piece
        const piece = this.chess.get(sq);
        if (piece) {
          const pEl = document.createElement('div');
          pEl.className = 'cb-piece';
          if (this._canMoveColor(piece.color)) {
            pEl.classList.add('cb-draggable');
          }
          pEl.innerHTML = PIECE_SVGS[piece.color + piece.type.toUpperCase()];
          if (this._canMoveColor(piece.color)) {
            pEl.addEventListener('pointerdown', (e) => this._onPointerDown(e, sq, piece));
          }
          sqEl.appendChild(pEl);
        }

        // Legal move target marker
        if (targetMap.has(sq)) {
          const m = targetMap.get(sq);
          const marker = document.createElement('div');
          marker.className = (m.captured || piece) ? 'cb-capture-ring' : 'cb-move-dot';
          sqEl.appendChild(marker);
        }

        sqEl.addEventListener('click', () => {
          if (this._justDragged) return;
          this._selectSquare(sq);
        });

        this.grid.appendChild(sqEl);
      }
    }

    this._renderArrows();
  }

  _onPointerDown(e, sq, piece) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const wasSelected = this.selectedSquare === sq;
    let moved = false;
    let ghost = null;

    // Immediately show legal moves for this piece
    this.selectedSquare = sq;
    this.legalTargets = this.chess.moves({ square: sq, verbose: true });

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 8) {
        moved = true;
        this.render();
        const originPiece = this.grid.querySelector(`[data-sq="${sq}"] .cb-piece`);
        if (originPiece) originPiece.style.opacity = '0.25';
        ghost = document.createElement('div');
        ghost.className = 'cb-drag-ghost';
        ghost.innerHTML = PIECE_SVGS[piece.color + piece.type.toUpperCase()];
        const rect = this.grid.getBoundingClientRect();
        const size = rect.width / 8;
        ghost.style.width = `${size}px`;
        ghost.style.height = `${size}px`;
        document.body.appendChild(ghost);
      }
      if (ghost) {
        ghost.style.left = `${ev.clientX}px`;
        ghost.style.top = `${ev.clientY}px`;
      }
    };

    const onUp = (ev) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (ghost) {
        ghost.remove();
        ghost = null;
      }
      this._justDragged = true;
      setTimeout(() => { this._justDragged = false; }, 80);

      if (moved) {
        const rect = this.grid.getBoundingClientRect();
        const relX = ev.clientX - rect.left;
        const relY = ev.clientY - rect.top;
        if (relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height) {
          const cIdx = Math.min(7, Math.max(0, Math.floor((relX / rect.width) * 8)));
          const rIdx = Math.min(7, Math.max(0, Math.floor((relY / rect.height) * 8)));
          const cols = this.orientation === 'white' ? FILES : [...FILES].reverse();
          const rows = this.orientation === 'white' ? [...RANKS].reverse() : RANKS;
          const targetSq = cols[cIdx] + rows[rIdx];
          if (targetSq !== sq) {
            this._attemptMove(sq, targetSq);
            return;
          }
        }
        this.selectedSquare = null;
        this.legalTargets = [];
        this.render();
      } else {
        // Tap / click toggle
        if (wasSelected) {
          this.selectedSquare = null;
          this.legalTargets = [];
        }
        this.render();
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  }

  _renderArrows() {
    this.arrowSvg.innerHTML = '';
    if (!this.arrows || !this.arrows.length) return;

    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    for (const [name, rgba] of Object.entries(ARROW_COLORS)) {
      const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
      marker.setAttribute('id', `cb-head-${name}`);
      marker.setAttribute('orient', 'auto');
      marker.setAttribute('markerWidth', '4');
      marker.setAttribute('markerHeight', '4');
      marker.setAttribute('refX', '2.1');
      marker.setAttribute('refY', '2');
      const poly = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      poly.setAttribute('d', 'M0,0.4 L3.6,2 L0,3.6 Z');
      poly.setAttribute('fill', rgba);
      marker.appendChild(poly);
      defs.appendChild(marker);
    }
    this.arrowSvg.appendChild(defs);

    for (const a of this.arrows) {
      const c1 = this._sqToCoords(a.from);
      const c2 = this._sqToCoords(a.to);
      const x1 = c1.col * 100 + 50;
      const y1 = c1.row * 100 + 50;
      const x2 = c2.col * 100 + 50;
      const y2 = c2.row * 100 + 50;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 1) continue;
      // Shorten start slightly and stop cleanly before arrowhead tip
      const sx = x1 + (dx / len) * 14;
      const sy = y1 + (dy / len) * 14;
      const ex = x2 - (dx / len) * 24;
      const ey = y2 - (dy / len) * 24;

      const colorKey = ARROW_COLORS[a.color] ? a.color : 'green';
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', sx);
      line.setAttribute('y1', sy);
      line.setAttribute('x2', ex);
      line.setAttribute('y2', ey);
      line.setAttribute('stroke', ARROW_COLORS[colorKey]);
      line.setAttribute('stroke-width', '16');
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('marker-end', `url(#cb-head-${colorKey})`);
      this.arrowSvg.appendChild(line);
    }
  }
}
