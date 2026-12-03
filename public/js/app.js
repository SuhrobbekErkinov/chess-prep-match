import { Chess } from '../vendor/chess.js';
import { ChessBoard } from './board.js';
import { REPERTOIRE_CHAPTERS, OPENING_DRILLS, REAL_GAME_PUZZLES } from './curriculum.js';

const STORAGE_KEY = 'chess_prep_82163ff_v1';

const state = {
  data: null,
  activeTab: 'scout',
  activeSubtab: 'explorer',
  progress: loadProgress(),

  // Repertoire Lab
  repBoard: null,
  repChapIdx: 0,
  repStepIdx: 0,
  repSandbox: false,
  repSandboxChess: null,

  // Opening Drills
  drillBoard: null,
  drillIdx: 0,
  drillSeqIdx: 0,
  drillChess: null,
  drillMistakes: 0,
  drillDone: false,
  drillTimer: null,

  // Puzzles
  puzBoard: null,
  puzIdx: 0,
  puzSolIdx: 0,
  puzChess: null,
  puzSolvedCurrent: false,
  puzUsedHintOrReveal: false,
  puzTimer: null,

  // Games Explorer
  expBoard: null,
  expFilter: 'all',
  expGameNum: 18, // Start on W#18 (Slav blueprint!)
  expPlyIdx: 0,

  // Sparring Bot (5+5)
  sparBoard: null,
  sparChess: new Chess(),
  sparActive: false,
  sparBotThinking: false,
  sparShowEval: true,
  sparLastEval: { cpWhite: 25, mateWhite: null },
  sparClocks: { w: 300, b: 300 }, // seconds
  sparClockInterval: null,
  sparMoveHistory: [], // { san, from, to, source }
  engine: null
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        drillsDone: Array.isArray(parsed.drillsDone) ? parsed.drillsDone : [],
        puzzlesDone: Array.isArray(parsed.puzzlesDone) ? parsed.puzzlesDone : []
      };
    }
  } catch {}
  return { drillsDone: [], puzzlesDone: [] };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch {}
  updateReadinessUI();
}

function updateReadinessUI() {
  const dCount = state.progress.drillsDone.length;
  const pCount = state.progress.puzzlesDone.length;
  const total = OPENING_DRILLS.length + REAL_GAME_PUZZLES.length;
  const done = dCount + pCount;
  const pct = Math.round((done / total) * 100);

  const fill = document.getElementById('readiness-fill');
  const txt = document.getElementById('readiness-text');
  const bd = document.getElementById('badge-drills');
  const bp = document.getElementById('badge-puzzles');

  if (fill) fill.style.width = `${pct}%`;
  if (txt) txt.textContent = `${done}/${total}`;
  if (bd) bd.textContent = `${dCount}/${OPENING_DRILLS.length}`;
  if (bp) bp.textContent = `${pCount}/${REAL_GAME_PUZZLES.length}`;
}

// ==================== COUNTDOWN TO 10:30 PM ====================
function startCountdown() {
  const el = document.getElementById('countdown-timer');
  function tick() {
    const now = new Date();
    const target = new Date(now);
    target.setHours(22, 30, 0, 0);
    const diffMs = target - now;
    if (diffMs <= 0) {
      el.textContent = 'GAME TIME!';
      el.style.color = '#4ade80';
      return;
    }
    const totalSec = Math.floor(diffMs / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    el.textContent = `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  }
  tick();
  setInterval(tick, 1000);
}

// ==================== EVAL BAR HELPER ====================
function formatEvalText(cpWhite, mateWhite) {
  if (mateWhite !== null && mateWhite !== undefined) {
    if (mateWhite === 0) return '#';
    return (mateWhite > 0 ? '+M' : '-M') + Math.abs(mateWhite);
  }
  if (cpWhite === null || cpWhite === undefined) return '0.0';
  const pawns = cpWhite / 100;
  return (pawns > 0 ? '+' : '') + pawns.toFixed(1);
}

function updateEvalBar(prefix, cpWhite, mateWhite, orientation = 'black') {
  const fill = document.getElementById(`${prefix}-eval-fill`);
  const topLbl = document.getElementById(`${prefix}-eval-top`);
  const botLbl = document.getElementById(`${prefix}-eval-bot`);
  if (!fill) return;
  const outer = fill.parentElement;

  let whitePct = 50;
  if (mateWhite !== null && mateWhite !== undefined) {
    if (mateWhite === 0) whitePct = cpWhite >= 0 ? 100 : 0;
    else whitePct = mateWhite > 0 ? 98 : 2;
  } else if (cpWhite !== null && cpWhite !== undefined) {
    // Sigmoid-like mapping of centipawns to percentage
    const clamped = Math.max(-1000, Math.min(1000, cpWhite));
    whitePct = 50 + (50 * (2 / (1 + Math.exp(-0.004 * clamped)) - 1));
    whitePct = Math.max(4, Math.min(96, whitePct));
  }

  // When Black is at bottom, White sits at top of eval bar!
  if (orientation === 'black') {
    outer.style.flexDirection = 'column';
    fill.style.order = '0';
    outer.querySelector('div[style*="flex:1"]')?.setAttribute('style', 'flex:1;order:1');
  } else {
    outer.style.flexDirection = 'column';
    fill.style.order = '1';
    outer.querySelector('div[style*="flex:1"]')?.setAttribute('style', 'flex:1;order:0');
  }

  fill.style.height = `${whitePct}%`;
  const txt = formatEvalText(cpWhite, mateWhite);
  const whiteAhead = (mateWhite !== null && mateWhite !== undefined)
    ? (mateWhite > 0 || (mateWhite === 0 && cpWhite > 0))
    : (cpWhite ?? 0) >= 0;

  if (orientation === 'black') {
    topLbl.textContent = whiteAhead ? txt : '';
    topLbl.style.color = '#0f172a';
    topLbl.style.textShadow = 'none';
    botLbl.textContent = !whiteAhead ? txt : '';
    botLbl.style.color = '#f8fafc';
  } else {
    topLbl.textContent = !whiteAhead ? txt : '';
    topLbl.style.color = '#f8fafc';
    botLbl.textContent = whiteAhead ? txt : '';
    botLbl.style.color = '#0f172a';
  }
}

// ==================== TAB NAVIGATION ====================
function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-panel').forEach(sec => {
    sec.classList.toggle('active', sec.id === `tab-${tabId}`);
  });
}

function initTabs() {
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.goto));
  });
  document.querySelectorAll('.subtab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeSubtab = btn.dataset.subtab;
      document.querySelectorAll('.subtab-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('subtab-explorer').style.display = state.activeSubtab === 'explorer' ? 'block' : 'none';
      document.getElementById('subtab-spar').style.display = state.activeSubtab === 'spar' ? 'block' : 'none';
      if (state.activeSubtab === 'spar' && !state.engine) {
        initStockfishWorker();
      }
    });
  });
}

// ==================== TAB 1: SCOUTING REPORT ====================
function renderScouting() {
  const opp = state.data.opponent;
  const kpiHost = document.getElementById('scout-kpis');
  const kpis = [
    { label: '1. d4 Frequency (White)', num: '100%', color: '#fbbf24', sub: '21 of 21 White games — zero surprises!' },
    { label: 'Locks c1 Bishop (e3 Early)', num: '21 / 21', color: '#f87171', sub: 'NEVER develops Bf4/Bg5 before e3' },
    { label: 'Reached Lost Position (-2+)', num: `${opp.reachedLostOrWorseCount} / 21`, color: '#4ade80', sub: '62% (7 losses + 6 saved from lost)' },
    { label: 'Her Opening Autopilot Pace', num: `${opp.avgOpenSecAll}s`, color: '#7dd3fc', sub: 'Avg per move (1–10) — don\'t rush with her!' }
  ];
  kpiHost.innerHTML = kpis.map(k => `
    <div class="stat-kpi">
      <div class="stat-kpi-label">${k.label}</div>
      <div class="stat-kpi-num" style="color:${k.color}">${k.num}</div>
      <div class="stat-kpi-sub">${k.sub}</div>
    </div>
  `).join('');

  const habitsHost = document.getElementById('scout-habits');
  habitsHost.innerHTML = opp.habits.map(h => `
    <div class="habit-row">
      <div class="habit-top">
        <span>${h.label}</span>
        <span style="color:#fbbf24">${h.count}/${h.total} (${h.pct}%)</span>
      </div>
      <div class="habit-bar-bg"><div class="habit-bar-fill" style="width:${h.pct}%"></div></div>
      <div class="habit-detail">${h.detail}</div>
    </div>
  `).join('');

  document.getElementById('cpl-open').textContent = opp.avgOpenCPLStandard;
  document.getElementById('cpl-mid').textContent = opp.avgMidCPL;
}

// ==================== TAB 2: REPERTOIRE LAB ====================
function initRepertoire() {
  state.repBoard = new ChessBoard(document.getElementById('rep-board'), {
    orientation: 'black',
    interactive: false,
    playableColor: 'both',
    onMove: (mv) => {
      if (!state.repSandbox || !state.repSandboxChess) return;
      const res = state.repSandboxChess.move({ from: mv.from, to: mv.to, promotion: mv.promotion || 'q' });
      if (res) {
        state.repBoard.setPosition(state.repSandboxChess.fen(), {
          lastMove: { from: res.from, to: res.to },
          arrows: [],
          highlights: {}
        });
      }
    }
  });

  renderRepChapterList();
  loadRepChapter(0);

  document.getElementById('rep-first').addEventListener('click', () => goRepStep(0));
  document.getElementById('rep-prev').addEventListener('click', () => goRepStep(state.repStepIdx - 1));
  document.getElementById('rep-next').addEventListener('click', () => goRepStep(state.repStepIdx + 1));
  document.getElementById('rep-last').addEventListener('click', () => {
    const ch = REPERTOIRE_CHAPTERS[state.repChapIdx];
    goRepStep(ch.steps.length - 1);
  });
  document.getElementById('rep-flip').addEventListener('click', () => state.repBoard.flip());
  document.getElementById('rep-sandbox-btn').addEventListener('click', toggleRepSandbox);
}

function renderRepChapterList() {
  const host = document.getElementById('rep-chapter-list');
  host.innerHTML = REPERTOIRE_CHAPTERS.map((ch, idx) => {
    const badgeClass = ch.badgeType === 'danger' ? 'pill-red'
      : ch.badgeType === 'gold' ? 'pill-gold'
      : ch.badgeType === 'blue' ? 'pill-blue'
      : ch.badgeType === 'purple' ? 'pill-purple'
      : 'pill-green';
    return `
      <button class="list-item ${idx === state.repChapIdx ? 'active' : ''}" data-chap="${idx}">
        <div class="list-item-head">
          <span class="pill ${badgeClass}">${ch.badge}</span>
          <span style="font-size:11px;color:var(--text-dim)">${ch.steps.length - 1} plies</span>
        </div>
        <div class="list-item-title">${ch.title}</div>
        <div class="list-item-sub">${ch.subtitle}</div>
      </button>
    `;
  }).join('');

  host.querySelectorAll('[data-chap]').forEach(btn => {
    btn.addEventListener('click', () => loadRepChapter(parseInt(btn.dataset.chap, 10)));
  });
}

function loadRepChapter(idx) {
  state.repChapIdx = idx;
  state.repStepIdx = 0;
  exitRepSandbox();
  renderRepChapterList();
  renderRepCurrentStep();
}

function toggleRepSandbox() {
  if (state.repSandbox) {
    exitRepSandbox();
    renderRepCurrentStep();
  } else {
    state.repSandbox = true;
    const { chess } = computeRepPosition(state.repChapIdx, state.repStepIdx);
    state.repSandboxChess = chess;
    state.repBoard.setInteractive(true, 'both');
    state.repBoard.setArrows([]);
    const btn = document.getElementById('rep-sandbox-btn');
    btn.textContent = '← Back to Lesson';
    btn.classList.remove('btn-gold');
    btn.classList.add('btn-danger');
    document.getElementById('rep-step-title').textContent = 'Sandbox Mode (Play Any Move for White or Black)';
    document.getElementById('rep-step-text').textContent = 'Test any "what if she plays X?" idea right on the board. Click "Back to Lesson" anytime to resume the guided chapter.';
  }
}

function exitRepSandbox() {
  state.repSandbox = false;
  state.repSandboxChess = null;
  if (state.repBoard) state.repBoard.setInteractive(false, 'b');
  const btn = document.getElementById('rep-sandbox-btn');
  if (btn) {
    btn.textContent = 'Try Moves';
    btn.classList.add('btn-gold');
    btn.classList.remove('btn-danger');
  }
}

function computeRepPosition(chapIdx, stepIdx) {
  const ch = REPERTOIRE_CHAPTERS[chapIdx];
  const chess = new Chess();
  let lastMove = null;
  for (let i = 1; i <= stepIdx && i < ch.steps.length; i++) {
    const mv = chess.move(ch.steps[i].san);
    if (mv) lastMove = { from: mv.from, to: mv.to };
  }
  return { chess, lastMove };
}

function goRepStep(idx) {
  const ch = REPERTOIRE_CHAPTERS[state.repChapIdx];
  exitRepSandbox();
  state.repStepIdx = Math.max(0, Math.min(ch.steps.length - 1, idx));
  renderRepCurrentStep();
}

function renderRepCurrentStep() {
  const ch = REPERTOIRE_CHAPTERS[state.repChapIdx];
  const st = ch.steps[state.repStepIdx];
  const { chess, lastMove } = computeRepPosition(state.repChapIdx, state.repStepIdx);

  state.repBoard.setPosition(chess.fen(), {
    lastMove,
    arrows: st.arrows || [],
    highlights: st.highlights || {}
  });

  const badgeEl = document.getElementById('rep-badge');
  badgeEl.textContent = ch.badge;
  badgeEl.className = 'pill ' + (ch.badgeType === 'danger' ? 'pill-red'
    : ch.badgeType === 'gold' ? 'pill-gold'
    : ch.badgeType === 'blue' ? 'pill-blue'
    : ch.badgeType === 'purple' ? 'pill-purple'
    : 'pill-green');

  document.getElementById('rep-eval-tag').textContent = ch.evalTag;
  document.getElementById('rep-progress').textContent = `Step ${state.repStepIdx} / ${ch.steps.length - 1}`;
  document.getElementById('rep-title').textContent = ch.title;
  document.getElementById('rep-summary').textContent = ch.summary;
  document.getElementById('rep-step-title').textContent = st.title;
  document.getElementById('rep-step-text').textContent = st.text;

  // Render clickable move chips
  const movesEl = document.getElementById('rep-moves');
  let html = '';
  for (let i = 1; i < ch.steps.length; i++) {
    const isW = i % 2 === 1;
    const mNum = Math.ceil(i / 2);
    if (isW) html += `<span class="mv-num">${mNum}.</span>`;
    html += `<button class="mv-chip ${i === state.repStepIdx ? 'active' : ''}" data-step="${i}">${ch.steps[i].san}</button>`;
  }
  movesEl.innerHTML = html;
  movesEl.querySelectorAll('[data-step]').forEach(btn => {
    btn.addEventListener('click', () => goRepStep(parseInt(btn.dataset.step, 10)));
  });
}

// ==================== TAB 3: OPENING DRILLS ====================
function initDrills() {
  state.drillBoard = new ChessBoard(document.getElementById('drill-board'), {
    orientation: 'black',
    interactive: true,
    playableColor: 'b',
    onMove: onDrillUserMove
  });

  renderDrillList();
  startDrill(0);

  document.getElementById('drill-restart').addEventListener('click', () => startDrill(state.drillIdx));
  document.getElementById('drill-hint').addEventListener('click', showDrillHint);
  document.getElementById('drill-show').addEventListener('click', revealDrillMove);
  document.getElementById('drill-flip').addEventListener('click', () => state.drillBoard.flip());
  document.getElementById('drill-next').addEventListener('click', () => {
    startDrill((state.drillIdx + 1) % OPENING_DRILLS.length);
  });
  document.getElementById('drill-reset-all').addEventListener('click', () => {
    state.progress.drillsDone = [];
    saveProgress();
    renderDrillList();
  });
}

function renderDrillList() {
  const host = document.getElementById('drill-list');
  host.innerHTML = OPENING_DRILLS.map((d, idx) => {
    const isDone = state.progress.drillsDone.includes(d.id);
    return `
      <button class="list-item ${idx === state.drillIdx ? 'active' : ''} ${isDone ? 'done' : ''}" data-drill="${idx}">
        <div class="list-item-head">
          <span class="pill ${isDone ? 'pill-green' : 'pill-dark'}">${isDone ? '✓ Mastered' : d.category}</span>
          <span style="font-size:11px;color:var(--text-dim)">${d.difficulty}</span>
        </div>
        <div class="list-item-title">${d.title}</div>
      </button>
    `;
  }).join('');

  host.querySelectorAll('[data-drill]').forEach(btn => {
    btn.addEventListener('click', () => startDrill(parseInt(btn.dataset.drill, 10)));
  });
}

function startDrill(idx) {
  clearTimeout(state.drillTimer);
  state.drillIdx = idx;
  state.drillSeqIdx = 0;
  state.drillChess = new Chess();
  state.drillMistakes = 0;
  state.drillDone = false;

  const d = OPENING_DRILLS[idx];
  document.getElementById('drill-cat').textContent = d.category;
  document.getElementById('drill-diff').textContent = d.difficulty;
  document.getElementById('drill-title').textContent = d.title;
  document.getElementById('drill-desc').textContent = d.description;
  document.getElementById('drill-mistakes').textContent = 'Mistakes: 0';
  renderDrillList();
  renderDrillMoves();

  state.drillBoard.setPosition(state.drillChess.fen(), { lastMove: null, arrows: [], highlights: {} });
  state.drillBoard.setInteractive(false, 'b');
  setDrillFeedback('info', '82163ff is making her opening move...');

  // Play White's first move automatically after brief pause
  state.drillTimer = setTimeout(advanceDrillWhite, 380);
}

function advanceDrillWhite() {
  const d = OPENING_DRILLS[state.drillIdx];
  if (state.drillSeqIdx >= d.sequence.length) {
    finishDrill();
    return;
  }
  const step = d.sequence[state.drillSeqIdx];
  if (step.side === 'w') {
    const mv = state.drillChess.move(step.san);
    state.drillSeqIdx++;
    state.drillBoard.setPosition(state.drillChess.fen(), {
      lastMove: mv ? { from: mv.from, to: mv.to } : null,
      arrows: [],
      highlights: {}
    });
    renderDrillMoves();
    updateDrillCounter();

    if (state.drillSeqIdx >= d.sequence.length) {
      finishDrill();
    } else {
      state.drillBoard.setInteractive(true, 'b');
      document.getElementById('drill-turn-pill').textContent = 'Your Move (Black)';
      document.getElementById('drill-turn-pill').className = 'pill pill-green';
      setDrillFeedback('info', `82163ff played ${step.san}. ${step.note} Play Black's reply!`);
    }
  }
}

function onDrillUserMove(mv) {
  if (state.drillDone) return;
  const d = OPENING_DRILLS[state.drillIdx];
  const step = d.sequence[state.drillSeqIdx];
  if (!step || step.side !== 'b') return;

  if (step.accept.includes(mv.san)) {
    const played = state.drillChess.move({ from: mv.from, to: mv.to, promotion: mv.promotion || 'q' });
    state.drillSeqIdx++;
    state.drillBoard.setPosition(state.drillChess.fen(), {
      lastMove: { from: played.from, to: played.to },
      arrows: [],
      highlights: {}
    });
    state.drillBoard.flashSquare(played.to, 'good');
    state.drillBoard.setInteractive(false, 'b');
    renderDrillMoves();
    updateDrillCounter();
    setDrillFeedback('good', `✓ ${step.success}`);

    if (state.drillSeqIdx >= d.sequence.length) {
      finishDrill();
    } else {
      document.getElementById('drill-turn-pill').textContent = '82163ff replying...';
      document.getElementById('drill-turn-pill').className = 'pill pill-gold';
      state.drillTimer = setTimeout(advanceDrillWhite, 550);
    }
  } else {
    state.drillMistakes++;
    document.getElementById('drill-mistakes').textContent = `Mistakes: ${state.drillMistakes}`;
    state.drillBoard.flashSquare(mv.to, 'bad');
    const warnMsg = step.warnMoves && step.warnMoves[mv.san];
    if (warnMsg) {
      setDrillFeedback('bad', `⚠ ${mv.san}: ${warnMsg}`);
    } else {
      setDrillFeedback('bad', `Not ${mv.san} — try again! Hint: ${step.hint}`);
    }
  }
}

function showDrillHint() {
  const d = OPENING_DRILLS[state.drillIdx];
  const step = d.sequence[state.drillSeqIdx];
  if (!step || step.side !== 'b' || state.drillDone) return;
  const temp = new Chess(state.drillChess.fen());
  const mv = temp.move(step.best);
  if (mv) {
    state.drillBoard.setHighlights({ [mv.from]: 'gold' });
    setDrillFeedback('gold', `💡 Hint: ${step.hint} (Move the piece on ${mv.from}!)`);
  }
}

function revealDrillMove() {
  const d = OPENING_DRILLS[state.drillIdx];
  const step = d.sequence[state.drillSeqIdx];
  if (!step || step.side !== 'b' || state.drillDone) return;
  const temp = new Chess(state.drillChess.fen());
  const mv = temp.move(step.best);
  if (mv) {
    state.drillBoard.setArrows([{ from: mv.from, to: mv.to, color: 'green' }]);
    setDrillFeedback('gold', `Play ${step.best} (${mv.from} → ${mv.to}) on the board!`);
  }
}

function finishDrill() {
  state.drillDone = true;
  state.drillBoard.setInteractive(false, 'b');
  const d = OPENING_DRILLS[state.drillIdx];
  if (!state.progress.drillsDone.includes(d.id)) {
    state.progress.drillsDone.push(d.id);
    saveProgress();
    renderDrillList();
  }
  document.getElementById('drill-turn-pill').textContent = '✓ Drill Mastered!';
  document.getElementById('drill-turn-pill').className = 'pill pill-green';
  const cleanNote = state.drillMistakes === 0
    ? 'FLAWLESS — 0 mistakes! You own this line tonight.'
    : `Completed with ${state.drillMistakes} mistake(s). Hit Restart Drill for a clean 0-mistake run, or move to the next drill!`;
  setDrillFeedback('good', `🏆 Drill Complete! ${cleanNote}`);
}

function setDrillFeedback(type, msg) {
  const el = document.getElementById('drill-feedback');
  el.className = `feedback-banner ${type}`;
  el.textContent = msg;
}

function updateDrillCounter() {
  const d = OPENING_DRILLS[state.drillIdx];
  const blackTotal = d.sequence.filter(s => s.side === 'b').length;
  const blackDone = d.sequence.slice(0, state.drillSeqIdx).filter(s => s.side === 'b').length;
  document.getElementById('drill-step-counter').textContent = `Black Moves: ${blackDone} / ${blackTotal}`;
}

function renderDrillMoves() {
  const history = state.drillChess.history();
  const el = document.getElementById('drill-moves');
  if (!history.length) {
    el.innerHTML = '<span style="color:var(--text-dim)">Starting position...</span>';
    return;
  }
  let html = '';
  for (let i = 0; i < history.length; i++) {
    if (i % 2 === 0) html += `<span class="mv-num">${i / 2 + 1}.</span>`;
    html += `<span class="mv-chip ${i === history.length - 1 ? 'active' : ''}">${history[i]}</span>`;
  }
  el.innerHTML = html;
}

// ==================== TAB 4: REAL-GAME PUZZLES ====================
function initPuzzles() {
  state.puzBoard = new ChessBoard(document.getElementById('puzzle-board'), {
    orientation: 'black',
    interactive: true,
    playableColor: 'b',
    onMove: onPuzzleUserMove
  });

  renderPuzzleList();
  loadPuzzle(0);

  document.getElementById('puz-retry').addEventListener('click', () => loadPuzzle(state.puzIdx));
  document.getElementById('puz-hint').addEventListener('click', showPuzzleHint);
  document.getElementById('puz-solve').addEventListener('click', revealPuzzleSolution);
  document.getElementById('puz-flip').addEventListener('click', () => state.puzBoard.flip());
  document.getElementById('puz-next').addEventListener('click', () => {
    loadPuzzle((state.puzIdx + 1) % REAL_GAME_PUZZLES.length);
  });
}

function renderPuzzleList() {
  const host = document.getElementById('puzzle-list');
  host.innerHTML = REAL_GAME_PUZZLES.map((p, idx) => {
    const isDone = state.progress.puzzlesDone.includes(p.id);
    const pillCls = isDone ? 'pill-green'
      : p.blindspotType === 'danger' ? 'pill-red'
      : p.blindspotType === 'gold' ? 'pill-gold'
      : p.blindspotType === 'blue' ? 'pill-blue'
      : 'pill-purple';
    return `
      <button class="list-item ${idx === state.puzIdx ? 'active' : ''} ${isDone ? 'done' : ''}" data-puz="${idx}">
        <div class="list-item-head">
          <span class="pill ${pillCls}">${isDone ? '✓ Solved' : p.blindspot}</span>
          <span style="font-size:11px;color:var(--text-dim)">W#${String(p.gameNum).padStart(2, '0')}</span>
        </div>
        <div class="list-item-title">${p.title}</div>
      </button>
    `;
  }).join('');

  host.querySelectorAll('[data-puz]').forEach(btn => {
    btn.addEventListener('click', () => loadPuzzle(parseInt(btn.dataset.puz, 10)));
  });
}

function loadPuzzle(idx) {
  clearTimeout(state.puzTimer);
  state.puzIdx = idx;
  state.puzSolIdx = 0;
  state.puzSolvedCurrent = false;
  state.puzUsedHintOrReveal = false;

  const p = REAL_GAME_PUZZLES[idx];
  state.puzChess = new Chess(p.fen);

  state.puzBoard.setPosition(p.fen, {
    lastMove: p.lastMove || null,
    arrows: [],
    highlights: {}
  });
  state.puzBoard.setInteractive(true, 'b');

  document.getElementById('puz-opp-move').textContent = p.opponentMove;
  document.getElementById('puz-blindspot').textContent = p.blindspot;
  document.getElementById('puz-game-label').textContent = p.gameLabel;
  document.getElementById('puz-title').textContent = p.title;
  document.getElementById('puz-prompt').textContent = p.prompt;
  const movesNeeded = Math.ceil(p.solution.length / 2);
  document.getElementById('puz-step-info').textContent = movesNeeded === 1 ? 'Find 1 winning move' : `Find ${movesNeeded}-move tactic`;

  const gameObj = state.data?.games?.find(g => g.gameNum === p.gameNum);
  const url = gameObj?.url || p.url;
  const linkEl = document.getElementById('puz-game-link');
  if (url) {
    linkEl.href = url;
    linkEl.style.display = 'inline';
  } else {
    linkEl.style.display = 'none';
  }

  document.getElementById('puz-eval-note').textContent = 'Solve the tactic to reveal the Stockfish 19 takeaway!';
  setPuzFeedback('info', 'Black to move! Punish 82163ff\'s mistake directly on the board.');
  renderPuzzleList();
}

function onPuzzleUserMove(mv) {
  if (state.puzSolvedCurrent) return;
  const p = REAL_GAME_PUZZLES[state.puzIdx];
  const expected = p.solution[state.puzSolIdx];

  // Accept exact SAN or equivalent checkmate!
  const testChess = new Chess(state.puzChess.fen());
  const played = testChess.move({ from: mv.from, to: mv.to, promotion: mv.promotion || 'q' });
  const isMateAndExpectedMate = played && testChess.isCheckmate() && expected.endsWith('#');

  if (mv.san === expected || isMateAndExpectedMate) {
    state.puzChess.move({ from: mv.from, to: mv.to, promotion: mv.promotion || 'q' });
    state.puzSolIdx++;
    state.puzBoard.setPosition(state.puzChess.fen(), {
      lastMove: { from: mv.from, to: mv.to },
      arrows: [],
      highlights: {}
    });
    state.puzBoard.flashSquare(mv.to, 'good');

    if (state.puzSolIdx >= p.solution.length) {
      completePuzzle();
    } else {
      state.puzBoard.setInteractive(false, 'b');
      setPuzFeedback('good', `✓ ${mv.san}! Great move — keep going!`);
      state.puzTimer = setTimeout(() => {
        const replySan = p.solution[state.puzSolIdx];
        const reply = state.puzChess.move(replySan);
        state.puzSolIdx++;
        state.puzBoard.setPosition(state.puzChess.fen(), {
          lastMove: reply ? { from: reply.from, to: reply.to } : null,
          arrows: [],
          highlights: {}
        });
        state.puzBoard.setInteractive(true, 'b');
        setPuzFeedback('info', `82163ff replies ${replySan}. Finish her off!`);
      }, 500);
    }
  } else {
    state.puzBoard.flashSquare(mv.to, 'bad');
    setPuzFeedback('bad', `${mv.san} misses the knockout! Try again (or click Hint).`);
  }
}

function showPuzzleHint() {
  if (state.puzSolvedCurrent) return;
  const p = REAL_GAME_PUZZLES[state.puzIdx];
  const expected = p.solution[state.puzSolIdx];
  const temp = new Chess(state.puzChess.fen());
  const mv = temp.move(expected);
  if (mv) {
    state.puzBoard.setHighlights({ [mv.from]: 'gold' });
    setPuzFeedback('gold', `💡 Hint: ${p.hint} (Look at the piece on ${mv.from}!)`);
  }
}

function revealPuzzleSolution() {
  if (state.puzSolvedCurrent) return;
  state.puzUsedHintOrReveal = true;
  const p = REAL_GAME_PUZZLES[state.puzIdx];
  const expected = p.solution[state.puzSolIdx];
  const temp = new Chess(state.puzChess.fen());
  const mv = temp.move(expected);
  if (mv) {
    state.puzBoard.setArrows([{ from: mv.from, to: mv.to, color: 'green' }]);
    setPuzFeedback('gold', `Solution: ${p.solution.join(' ')} — play ${expected} on the board!`);
  }
}

function completePuzzle() {
  state.puzSolvedCurrent = true;
  state.puzBoard.setInteractive(false, 'b');
  const p = REAL_GAME_PUZZLES[state.puzIdx];
  if (!state.progress.puzzlesDone.includes(p.id)) {
    state.progress.puzzlesDone.push(p.id);
    saveProgress();
    renderPuzzleList();
  }
  document.getElementById('puz-eval-note').textContent = p.evalNote;
  setPuzFeedback('good', `🏆 Punished! Solution: ${p.solution.join(' ')} — ${p.evalNote}`);
}

function setPuzFeedback(type, msg) {
  const el = document.getElementById('puz-feedback');
  el.className = `feedback-banner ${type}`;
  el.textContent = msg;
}

// ==================== TAB 5A: 21 GAMES EXPLORER ====================
function initExplorer() {
  state.expBoard = new ChessBoard(document.getElementById('exp-board'), {
    orientation: 'black',
    interactive: false
  });

  document.querySelectorAll('#game-filters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.expFilter = btn.dataset.filter;
      document.querySelectorAll('#game-filters .filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderGameList();
    });
  });

  document.getElementById('exp-first').addEventListener('click', () => goExpPly(0));
  document.getElementById('exp-prev').addEventListener('click', () => goExpPly(state.expPlyIdx - 1));
  document.getElementById('exp-next').addEventListener('click', () => goExpPly(state.expPlyIdx + 1));
  document.getElementById('exp-last').addEventListener('click', () => {
    const g = getExpGame();
    if (g) goExpPly(g.moves.length);
  });
  document.getElementById('exp-flip').addEventListener('click', () => {
    state.expBoard.flip();
    renderExpPly();
  });
  document.getElementById('exp-jump-blunder').addEventListener('click', jumpToNextWhiteBlunder);

  renderGameList();
  selectExpGame(18); // Default to W#18 (Slav Blueprint!)
}

function getFilteredGames() {
  const all = state.data.games;
  if (state.expFilter === 'loss') return all.filter(g => g.isLoss);
  if (state.expFilter === 'saved') return all.filter(g => g.savedFromLost);
  if (state.expFilter === 'slav_qgd') return all.filter(g => g.category === 'slav_qgd');
  if (state.expFilter === 'qga') return all.filter(g => g.category === 'qga');
  return all;
}

function getExpGame() {
  return state.data.games.find(g => g.gameNum === state.expGameNum) || state.data.games[0];
}

function renderGameList() {
  const list = getFilteredGames();
  const host = document.getElementById('game-list');
  host.innerHTML = list.map(g => {
    const pillCls = g.isLoss ? 'pill-green' : (g.savedFromLost ? 'pill-gold' : 'pill-dark');
    const pillTxt = g.isLoss ? `LOST (${g.resultWhite})` : (g.savedFromLost ? `SAVED (-${Math.abs(g.minEval/100).toFixed(1)})` : 'WON');
    return `
      <button class="list-item ${g.gameNum === state.expGameNum ? 'active' : ''}" data-gnum="${g.gameNum}">
        <div class="list-item-head">
          <span class="pill ${pillCls}">${g.label} · ${pillTxt}</span>
          <span style="font-size:11px;color:var(--text-dim)">${g.timeControl} · ${g.moves.length}p</span>
        </div>
        <div class="list-item-title">${g.opening.slice(0, 38)}</div>
        <div class="list-item-sub">vs ${g.blackUser} (${g.blackRating}) · W blunders: ${g.wBlunders}</div>
      </button>
    `;
  }).join('');

  host.querySelectorAll('[data-gnum]').forEach(btn => {
    btn.addEventListener('click', () => selectExpGame(parseInt(btn.dataset.gnum, 10)));
  });
}

function selectExpGame(gameNum) {
  state.expGameNum = gameNum;
  state.expPlyIdx = 0;
  renderGameList();
  renderExpGameMeta();
  renderExpPly();
}

function renderExpGameMeta() {
  const g = getExpGame();
  document.getElementById('exp-white-lbl').textContent = `82163ff (${g.whiteRating}) · White`;
  document.getElementById('exp-black-lbl').textContent = `${g.blackUser} (${g.blackRating}) · Black`;
  const pill = document.getElementById('exp-result-pill');
  pill.textContent = g.isLoss ? `${g.label} · 82163ff LOST (${g.resultWhite})`
    : g.savedFromLost ? `${g.label} · 82163ff SAVED FROM LOST (${(g.minEval/100).toFixed(1)})`
    : `${g.label} · 82163ff WON`;
  pill.className = 'pill ' + (g.isLoss ? 'pill-green' : g.savedFromLost ? 'pill-gold' : 'pill-dark');

  document.getElementById('exp-url').href = g.url;
  document.getElementById('exp-opening').textContent = `${g.eco} — ${g.opening}`;
  document.getElementById('exp-note').textContent = g.note;
  document.getElementById('exp-cpl-tag').textContent = `Open CPL: ${g.openCPL}${g.midCPL !== null ? ' · Mid CPL: ' + g.midCPL : ''}`;

  renderExpSparkline(g);
}

function renderExpSparkline(g) {
  const svg = document.getElementById('exp-spark');
  const evalMoves = g.moves.filter(m => m.evalAfter !== null);
  if (!evalMoves.length) {
    svg.innerHTML = '';
    return;
  }
  const W = 360, H = 78, mid = H / 2;
  const n = evalMoves.length;
  const mapY = (cp) => {
    const c = Math.max(-700, Math.min(700, cp));
    return mid - (c / 700) * (mid - 6);
  };
  const mapX = (i) => n === 1 ? W / 2 : (i / (n - 1)) * (W - 8) + 4;

  let pts = [];
  let blunderDots = '';
  for (let i = 0; i < n; i++) {
    const m = evalMoves[i];
    const x = mapX(i);
    const y = mapY(m.evalAfter);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    if (m.side === 'w' && m.badge === '??') {
      blunderDots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="#ef4444" stroke="#0b0e14" stroke-width="1" />`;
    }
  }

  const areaPath = `M ${mapX(0).toFixed(1)},${mid} L ${pts.join(' L ')} L ${mapX(n - 1).toFixed(1)},${mid} Z`;
  const curIdx = Math.min(n - 1, Math.max(0, state.expPlyIdx - 1));
  const curX = state.expPlyIdx > 0 ? mapX(curIdx) : 4;

  svg.innerHTML = `
    <rect x="0" y="${mid}" width="${W}" height="${mid}" fill="rgba(34,197,94,0.06)" />
    <line x1="0" y1="${mid}" x2="${W}" y2="${mid}" stroke="rgba(255,255,255,0.18)" stroke-dasharray="3,3" />
    <path d="${areaPath}" fill="rgba(56,189,248,0.15)" />
    <polyline points="${pts.join(' ')}" fill="none" stroke="#38bdf8" stroke-width="2" />
    ${blunderDots}
    <line id="spark-cursor" x1="${curX}" y1="2" x2="${curX}" y2="${H - 2}" stroke="#fbbf24" stroke-width="1.8" />
  `;

  svg.onclick = (e) => {
    const rect = svg.getBoundingClientRect();
    const rel = (e.clientX - rect.left) / rect.width;
    const ply = Math.max(1, Math.min(n, Math.round(rel * (n - 1)) + 1));
    goExpPly(ply);
  };
}

function goExpPly(ply) {
  const g = getExpGame();
  state.expPlyIdx = Math.max(0, Math.min(g.moves.length, ply));
  renderExpPly();
}

function jumpToNextWhiteBlunder() {
  const g = getExpGame();
  const blunders = g.moves.filter(m => m.side === 'w' && (m.badge === '??' || m.badge === '?'));
  if (!blunders.length) return;
  const next = blunders.find(m => m.ply > state.expPlyIdx) || blunders[0];
  goExpPly(next.ply);
}

function renderExpPly() {
  const g = getExpGame();
  const chess = new Chess();
  let lastMove = null;
  let lastWClk = '5:00', lastBClk = '5:00';
  let curMoveObj = null;

  for (let i = 0; i < state.expPlyIdx; i++) {
    const m = g.moves[i];
    chess.move(m.san);
    lastMove = { from: m.from, to: m.to };
    if (m.clk) {
      const shortClk = m.clk.replace(/^0:/, '');
      if (m.side === 'w') lastWClk = shortClk;
      else lastBClk = shortClk;
    }
    curMoveObj = m;
  }

  const arrows = [];
  if (curMoveObj && curMoveObj.side === 'w' && curMoveObj.badge === '??') {
    arrows.push({ from: curMoveObj.from, to: curMoveObj.to, color: 'red' });
  }

  state.expBoard.setPosition(chess.fen(), { lastMove, arrows, highlights: {} });
  document.getElementById('exp-w-clk').textContent = lastWClk;
  document.getElementById('exp-b-clk').textContent = lastBClk;

  const cpW = curMoveObj ? curMoveObj.evalAfter : 25;
  const mateW = curMoveObj ? curMoveObj.mateAfter : null;
  updateEvalBar('exp', cpW, mateW, state.expBoard.orientation);

  // Update insight banner
  const ins = document.getElementById('exp-move-insight');
  if (!curMoveObj) {
    ins.className = 'feedback-banner info';
    ins.textContent = `Start of ${g.label}. Click ▶ or "Next White Blunder" to inspect her mistakes.`;
  } else {
    const who = curMoveObj.side === 'w' ? '82163ff (White)' : `${g.blackUser} (Black)`;
    const spentTxt = curMoveObj.spent !== null ? ` · spent ${curMoveObj.spent}s` : '';
    const evalTxt = curMoveObj.evalAfter !== null ? ` · Eval: ${formatEvalText(curMoveObj.evalAfter, curMoveObj.mateAfter)}` : '';
    if (curMoveObj.side === 'w' && curMoveObj.badge === '??') {
      ins.className = 'feedback-banner bad';
      ins.textContent = `BLUNDER! ${who} played ${curMoveObj.moveNum}.${curMoveObj.san}?? (-${curMoveObj.cpLoss}cp${spentTxt}${evalTxt}). Better was ${curMoveObj.bestSan || '—'}.`;
    } else if (curMoveObj.side === 'w' && curMoveObj.badge === '?') {
      ins.className = 'feedback-banner gold';
      ins.textContent = `Mistake: ${who} played ${curMoveObj.moveNum}.${curMoveObj.san}? (-${curMoveObj.cpLoss}cp${spentTxt}${evalTxt}). Better was ${curMoveObj.bestSan || '—'}.`;
    } else {
      ins.className = 'feedback-banner info';
      ins.textContent = `${who} played ${curMoveObj.moveNum}${curMoveObj.side === 'w' ? '.' : '...'}${curMoveObj.san}${spentTxt}${evalTxt}`;
    }
  }

  // Update sparkline cursor
  renderExpSparkline(g);

  // Render moves list
  const movesEl = document.getElementById('exp-moves');
  let html = '';
  for (let i = 0; i < g.moves.length; i++) {
    const m = g.moves[i];
    if (m.side === 'w') html += `<span class="mv-num">${m.moveNum}.</span>`;
    const cls = [
      'mv-chip',
      m.ply === state.expPlyIdx ? 'active' : '',
      m.badge === '??' ? 'blunder' : (m.badge === '?' ? 'mistake' : '')
    ].join(' ');
    html += `<button class="${cls}" data-ply="${m.ply}">${m.san}${m.badge}</button>`;
  }
  movesEl.innerHTML = html;
  movesEl.querySelectorAll('[data-ply]').forEach(btn => {
    btn.addEventListener('click', () => goExpPly(parseInt(btn.dataset.ply, 10)));
  });
}

// ==================== TAB 5B: 5+5 SPARRING BOT (BOOK + STOCKFISH 19 WASM) ====================
function initSparring() {
  state.sparBoard = new ChessBoard(document.getElementById('spar-board'), {
    orientation: 'black',
    interactive: false,
    playableColor: 'b',
    onMove: onSparUserMove
  });

  document.getElementById('spar-new').addEventListener('click', startNewSparMatch);
  document.getElementById('spar-undo').addEventListener('click', sparTakeback);
  document.getElementById('spar-hint-btn').addEventListener('click', requestSparHint);
  document.getElementById('spar-flip').addEventListener('click', () => {
    state.sparBoard.flip();
    updateEvalBar('spar', state.sparLastEval.cpWhite, state.sparLastEval.mateWhite, state.sparBoard.orientation);
  });
  document.getElementById('spar-eval-toggle').addEventListener('click', () => {
    state.sparShowEval = !state.sparShowEval;
    document.getElementById('spar-eval-outer').style.display = state.sparShowEval ? 'flex' : 'none';
    document.getElementById('spar-eval-toggle').textContent = state.sparShowEval ? 'Hide Eval' : 'Show Eval';
  });
}

function initStockfishWorker() {
  const statusPill = document.getElementById('spar-engine-status');
  try {
    const worker = new Worker('./vendor/stockfish-19-lite-single.js');
    let pending = null;
    let lastInfo = null;
    const queue = [];

    function runNext() {
      if (pending || !queue.length) return;
      pending = queue.shift();
      lastInfo = null;
      for (const cmd of pending.cmds) worker.postMessage(cmd);
    }

    worker.onmessage = (e) => {
      const line = typeof e.data === 'string' ? e.data : String(e.data);
      if (line.startsWith('info depth ')) {
        const mScore = line.match(/score (cp|mate) (-?\d+)/);
        const mPv = line.match(/ pv (.+)/);
        if (mScore) {
          lastInfo = {
            type: mScore[1],
            val: parseInt(mScore[2], 10),
            pv: mPv ? mPv[1].trim().split(' ') : []
          };
        }
      } else if (pending && (line.startsWith(pending.waitPrefix))) {
        const p = pending;
        pending = null;
        p.resolve({ line, info: lastInfo });
        runNext();
      }
    };

    function ask(cmds, waitPrefix) {
      return new Promise(resolve => {
        queue.push({ cmds, waitPrefix, resolve });
        runNext();
      });
    }

    state.engine = {
      ready: false,
      async init() {
        await ask(['uci'], 'uciok');
        await ask(['isready'], 'readyok');
        this.ready = true;
        statusPill.textContent = 'Stockfish 19 Ready ✓';
        statusPill.className = 'pill pill-green';
      },
      async getMove(fen, mode) {
        let opts = [];
        let goCmd = 'go depth 5';
        if (mode === 'sim') {
          opts = ['setoption name UCI_LimitStrength value false', 'setoption name Skill Level value 2'];
          goCmd = 'go depth 4';
        } else if (mode === 'hard') {
          opts = ['setoption name UCI_LimitStrength value true', 'setoption name UCI_Elo value 1450', 'setoption name Skill Level value 8'];
          goCmd = 'go depth 8';
        } else {
          opts = ['setoption name UCI_LimitStrength value true', 'setoption name UCI_Elo value 1700', 'setoption name Skill Level value 14'];
          goCmd = 'go depth 10';
        }
        const res = await ask([...opts, 'isready'], 'readyok')
          .then(() => ask([`position fen ${fen}`, goCmd], 'bestmove'));
        const uci = res.line.split(' ')[1];
        return { uci, info: res.info };
      },
      async getBestHintAndEval(fen) {
        const res = await ask([
          'setoption name UCI_LimitStrength value false',
          'setoption name Skill Level value 20',
          'isready'
        ], 'readyok').then(() => ask([`position fen ${fen}`, 'go depth 11'], 'bestmove'));
        const uci = res.line.split(' ')[1];
        return { uci, info: res.info };
      }
    };

    state.engine.init();
  } catch (err) {
    console.error('Stockfish Worker error:', err);
    statusPill.textContent = 'Engine Fallback Mode';
    statusPill.className = 'pill pill-gold';
  }
}

function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function renderSparClocks() {
  const wEl = document.getElementById('spar-w-clk');
  const bEl = document.getElementById('spar-b-clk');
  wEl.textContent = formatClock(state.sparClocks.w);
  bEl.textContent = formatClock(state.sparClocks.b);

  const turn = state.sparChess.turn();
  wEl.className = 'clock-pill' + (state.sparActive && turn === 'w' ? ' running' : '') + (state.sparClocks.w <= 30 ? ' low' : '');
  bEl.className = 'clock-pill' + (state.sparActive && turn === 'b' ? ' running' : '') + (state.sparClocks.b <= 30 ? ' low' : '');
}

function startSparClockTick() {
  clearInterval(state.sparClockInterval);
  state.sparClockInterval = setInterval(() => {
    if (!state.sparActive) return;
    const turn = state.sparChess.turn();
    state.sparClocks[turn] -= 0.25;
    if (state.sparClocks[turn] <= 0) {
      state.sparClocks[turn] = 0;
      state.sparActive = false;
      state.sparBoard.setInteractive(false, 'b');
      clearInterval(state.sparClockInterval);
      setSparStatus(turn === 'w' ? 'good' : 'bad',
        turn === 'w' ? '⏱ 82163ff flagged! You win on time!' : '⏱ You flagged! Remember to keep moving steadily with +5s increment.');
    }
    renderSparClocks();
  }, 250);
}

function startNewSparMatch() {
  if (!state.engine) initStockfishWorker();
  clearInterval(state.sparClockInterval);
  state.sparChess = new Chess();
  state.sparMoveHistory = [];
  state.sparActive = true;
  state.sparBotThinking = false;
  state.sparClocks = { w: 300, b: 300 };
  state.sparLastEval = { cpWhite: 25, mateWhite: null };

  state.sparBoard.setPosition(state.sparChess.fen(), { lastMove: null, arrows: [], highlights: {} });
  state.sparBoard.setInteractive(false, 'b');
  renderSparClocks();
  renderSparMoves();
  updateEvalBar('spar', 25, null, state.sparBoard.orientation);
  setSparStatus('info', '82163ff is opening (100% 1.d4 book)...');

  startSparClockTick();
  setTimeout(makeSparBotMove, 450);
}

function pickBookMove(fen) {
  const key = fen.split(' ').slice(0, 4).join(' ');
  const entries = state.data?.book?.[key];
  if (!entries) return null;
  const pairs = Object.entries(entries);
  const total = pairs.reduce((s, [, c]) => s + c, 0);
  let r = Math.random() * total;
  for (const [san, count] of pairs) {
    r -= count;
    if (r <= 0) return { san, count, total };
  }
  return { san: pairs[0][0], count: pairs[0][1], total };
}

async function makeSparBotMove() {
  if (!state.sparActive || state.sparChess.turn() !== 'w' || state.sparChess.isGameOver()) return;
  state.sparBotThinking = true;
  state.sparBoard.setInteractive(false, 'b');

  const fen = state.sparChess.fen();
  const bookPick = pickBookMove(fen);
  let mv = null;
  let source = 'engine';

  if (bookPick) {
    // Realistic 82163ff autopilot speed (~0.8s in sim)
    await new Promise(r => setTimeout(r, 650));
    if (!state.sparActive) return;
    mv = state.sparChess.move(bookPick.san);
    source = `82163ff Book (${bookPick.count}/${bookPick.total} games)`;
  }

  if (!mv) {
    const level = document.getElementById('spar-level').value;
    if (state.engine && state.engine.ready) {
      const start = performance.now();
      const { uci, info } = await state.engine.getMove(fen, level);
      const elapsed = performance.now() - start;
      if (elapsed < 450) await new Promise(r => setTimeout(r, 450 - elapsed));
      if (!state.sparActive) return;
      if (uci && uci !== '(none)') {
        mv = state.sparChess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
      }
      if (info) {
        // White was to move, so score is from White's perspective
        if (info.type === 'cp') state.sparLastEval = { cpWhite: info.val, mateWhite: null };
        else state.sparLastEval = { cpWhite: info.val > 0 ? 10000 : -10000, mateWhite: info.val };
      }
      source = level === 'sim' ? '82163ff Sim (~1150)' : level === 'hard' ? 'Warmup (~1450)' : 'Stress Test (~1700)';
    } else {
      // Fallback random legal move if worker still loading
      const legals = state.sparChess.moves({ verbose: true });
      if (legals.length) mv = state.sparChess.move(legals[0]);
      source = 'Fallback';
    }
  }

  state.sparBotThinking = false;
  if (!mv) return;

  // Add +5s increment after White moves
  if (state.sparMoveHistory.length > 0) state.sparClocks.w += 5;
  state.sparMoveHistory.push({ san: mv.san, from: mv.from, to: mv.to, source });
  state.sparBoard.setPosition(state.sparChess.fen(), { lastMove: { from: mv.from, to: mv.to }, arrows: [], highlights: {} });
  renderSparClocks();
  renderSparMoves();
  updateEvalBar('spar', state.sparLastEval.cpWhite, state.sparLastEval.mateWhite, state.sparBoard.orientation);

  if (checkSparGameOver()) return;

  state.sparBoard.setInteractive(true, 'b');
  setSparStatus('info', `82163ff played ${mv.san} [${source}]. Your turn (Black) — take your time with +5s!`);
}

async function onSparUserMove(mv) {
  if (!state.sparActive || state.sparBotThinking || state.sparChess.turn() !== 'b') return;
  const played = state.sparChess.move({ from: mv.from, to: mv.to, promotion: mv.promotion || 'q' });
  if (!played) return;

  // Add +5s increment after Black moves!
  state.sparClocks.b += 5;
  state.sparMoveHistory.push({ san: played.san, from: played.from, to: played.to, source: 'You' });
  state.sparBoard.setPosition(state.sparChess.fen(), { lastMove: { from: played.from, to: played.to }, arrows: [], highlights: {} });
  state.sparBoard.setInteractive(false, 'b');
  renderSparClocks();
  renderSparMoves();

  if (checkSparGameOver()) return;

  // Quick eval refresh if engine ready & out of book
  setSparStatus('info', `You played ${played.san} (+5s). 82163ff is thinking...`);
  makeSparBotMove();
}

function sparTakeback() {
  if (!state.sparActive || state.sparBotThinking) return;
  if (state.sparMoveHistory.length < 2) return;
  // Undo Black's move and White's reply (or if White's turn, undo Black's move)
  if (state.sparChess.turn() === 'b') {
    state.sparChess.undo();
    state.sparMoveHistory.pop();
    state.sparChess.undo();
    state.sparMoveHistory.pop();
  }
  const last = state.sparMoveHistory[state.sparMoveHistory.length - 1];
  state.sparBoard.setPosition(state.sparChess.fen(), {
    lastMove: last ? { from: last.from, to: last.to } : null,
    arrows: [],
    highlights: {}
  });
  state.sparBoard.setInteractive(true, 'b');
  renderSparMoves();
  setSparStatus('gold', 'Takeback applied — try a sharper Black move!');
}

async function requestSparHint() {
  if (!state.sparActive || state.sparBotThinking || state.sparChess.turn() !== 'b') return;
  if (!state.engine || !state.engine.ready) {
    setSparStatus('gold', 'Stockfish 19 is still loading — wait 1 second and click Coach Hint again.');
    return;
  }
  setSparStatus('gold', 'Calculating Stockfish 19 Coach Hint...');
  const fen = state.sparChess.fen();
  const { uci, info } = await state.engine.getBestHintAndEval(fen);
  if (uci && uci !== '(none)') {
    const tmp = new Chess(fen);
    const mv = tmp.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    if (mv) {
      state.sparBoard.setArrows([{ from: mv.from, to: mv.to, color: 'green' }]);
      if (info) {
        // Black was to move -> negate for White perspective
        const mult = -1;
        if (info.type === 'cp') state.sparLastEval = { cpWhite: info.val * mult, mateWhite: null };
        else state.sparLastEval = { cpWhite: info.val * mult > 0 ? 10000 : -10000, mateWhite: info.val * mult };
        updateEvalBar('spar', state.sparLastEval.cpWhite, state.sparLastEval.mateWhite, state.sparBoard.orientation);
      }
      setSparStatus('good', `💡 Coach Hint (Stockfish 19): Play ${mv.san} (${mv.from} → ${mv.to})! Eval: ${formatEvalText(state.sparLastEval.cpWhite, state.sparLastEval.mateWhite)}`);
    }
  }
}

function checkSparGameOver() {
  if (!state.sparChess.isGameOver()) return false;
  state.sparActive = false;
  clearInterval(state.sparClockInterval);
  state.sparBoard.setInteractive(false, 'b');
  if (state.sparChess.isCheckmate()) {
    const blackWon = state.sparChess.turn() === 'w';
    setSparStatus(blackWon ? 'good' : 'bad',
      blackWon ? '🏆 CHECKMATE! You crushed the 82163ff Sim as Black!' : 'Checkmated — hit New 5+5 Match and review what happened!');
  } else {
    setSparStatus('gold', 'Game Over — Draw (Stalemate / Repetition / Insufficient Material).');
  }
  return true;
}

function setSparStatus(type, msg) {
  const el = document.getElementById('spar-status');
  el.className = `feedback-banner ${type}`;
  el.textContent = msg;
}

function renderSparMoves() {
  const el = document.getElementById('spar-moves');
  if (!state.sparMoveHistory.length) {
    el.innerHTML = '<span style="color:var(--text-dim)">Press New 5+5 Match to begin...</span>';
    return;
  }
  let html = '';
  for (let i = 0; i < state.sparMoveHistory.length; i++) {
    if (i % 2 === 0) html += `<span class="mv-num">${i / 2 + 1}.</span>`;
    html += `<span class="mv-chip ${i === state.sparMoveHistory.length - 1 ? 'active' : ''}">${state.sparMoveHistory[i].san}</span>`;
  }
  el.innerHTML = html;
}

// ==================== KEYBOARD SHORTCUTS ====================
function initKeyboard() {
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (state.activeTab === 'repertoire') {
      if (e.key === 'ArrowRight') { e.preventDefault(); goRepStep(state.repStepIdx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goRepStep(state.repStepIdx - 1); }
      else if (e.key.toLowerCase() === 'f') { state.repBoard.flip(); }
    } else if (state.activeTab === 'games' && state.activeSubtab === 'explorer') {
      if (e.key === 'ArrowRight') { e.preventDefault(); goExpPly(state.expPlyIdx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goExpPly(state.expPlyIdx - 1); }
      else if (e.key.toLowerCase() === 'f') { state.expBoard.flip(); renderExpPly(); }
    }
  });
}

// ==================== BOOT ====================
async function boot() {
  startCountdown();
  initTabs();
  updateReadinessUI();

  const resp = await fetch('./data/prep_data.json');
  state.data = await resp.json();

  renderScouting();
  initRepertoire();
  initDrills();
  initPuzzles();
  initExplorer();
  initSparring();
  initKeyboard();
}

boot().catch(err => {
  console.error('Failed to boot Chess Prep app:', err);
});
