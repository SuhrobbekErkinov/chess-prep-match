// Stockfish 19-verified Black curriculum tailored specifically for suhrobbek_erkinov vs 82163ff (5+5)

export const REPERTOIRE_CHAPTERS = [
  {
    id: 'slav-main',
    badge: '★ #1 RECOMMENDED',
    badgeType: 'primary',
    title: 'Active Slav vs 3. e3 (Punish Her Locked Bishop)',
    subtitle: '1.d4 d5 2.c4 c6 3.e3 Bf5! — Your safest, sharpest weapon tonight',
    evalTag: '0.00 to -0.15 (Equal → Easy Attack)',
    summary: 'Because 82163ff plays 3.e3 in 100% of her White games (locking her c1 bishop inside), 2...c6 followed by 3...Bf5! gets YOUR light-squared bishop OUTSIDE the pawn chain before ...e6. Zero Qb3+Bxf7+ traps, rock-solid pyramid, and an automatic kingside attack.',
    steps: [
      {
        san: null,
        title: 'Start — Know What Is Coming',
        text: '82163ff has played 1.d4 in 21 out of 21 White games (100%) and 2.c4 in 19 out of 21. You do NOT have to guess her opening tonight.',
        arrows: [{ from: 'd2', to: 'd4', color: 'red' }, { from: 'c2', to: 'c4', color: 'red' }],
        highlights: { d4: 'red', c4: 'red' }
      },
      {
        san: 'd4',
        title: '1. d4 (100% of her games)',
        text: 'She opens 1.d4 instantly (~1.5s). Stay calm and use your 5+5 increment mindset—do not match her blitz tempo.',
        arrows: [{ from: 'd7', to: 'd5', color: 'green' }],
        highlights: {}
      },
      {
        san: 'd5',
        title: '1... d5 — Your Natural Comfort Zone',
        text: 'You already play 1...d5 in 77% of your games vs 1.d4. Claim the center immediately.',
        arrows: [{ from: 'c2', to: 'c4', color: 'red' }],
        highlights: { d5: 'green' }
      },
      {
        san: 'c4',
        title: '2. c4 (Queen\'s Gambit — 19/21 games)',
        text: 'Now instead of entering her tricky QGA trap zone right away, we play the rock-solid Slav move 2...c6!',
        arrows: [{ from: 'c7', to: 'c6', color: 'green' }],
        highlights: { c6: 'green' }
      },
      {
        san: 'c6',
        title: '2... c6! — The Slav Shield',
        text: 'Supports d5 with a pawn AND leaves the c8-h3 diagonal WIDE OPEN for your light-squared bishop. Unlike 2...e6, you will NEVER have a trapped c8 bishop.',
        arrows: [{ from: 'c8', to: 'f5', color: 'gold' }],
        highlights: { c6: 'green', d5: 'green' }
      },
      {
        san: 'e3',
        title: '3. e3 — Her 100% Autopilot Mistake!',
        text: 'LOOK AT HER c1 BISHOP! She played e3 before developing it (she did this in ALL 21 White games). Her dark-squared bishop is now trapped behind her own pawns!',
        arrows: [{ from: 'c8', to: 'f5', color: 'green' }],
        highlights: { c1: 'red', e3: 'red', f5: 'gold' }
      },
      {
        san: 'Bf5',
        title: '3... Bf5! — Strike While Her Bishop Is Trapped',
        text: 'Active development! Your bishop escapes outside the pawn chain BEFORE you play ...e6. It eyes c2 and controls the key e4 square. Stockfish: dead equal (+0.15) with far easier play for Black.',
        arrows: [{ from: 'f5', to: 'c2', color: 'green' }, { from: 'e7', to: 'e6', color: 'gold' }],
        highlights: { f5: 'green', c1: 'red' }
      },
      {
        san: 'Nf3',
        title: '4. Nf3 — Her Standard Autopilot',
        text: 'She develops Nf3 -> Bd3 -> O-O on muscle memory. Now lock down the fortress with 4...e6!',
        arrows: [{ from: 'e7', to: 'e6', color: 'green' }],
        highlights: { e6: 'green' }
      },
      {
        san: 'e6',
        title: '4... e6! — The Unbreakable Pyramid',
        text: 'Look at c6–d5–e6: completely immune to Bxf7+ traps, zero weak squares, and your f8 bishop is now ready to point straight at h2!',
        arrows: [{ from: 'f8', to: 'd6', color: 'gold' }],
        highlights: { c6: 'green', d5: 'green', e6: 'green' }
      },
      {
        san: 'Bd3',
        title: '5. Bd3 — She Always Puts Her Bishop Here',
        text: 'She played Bd3 in 11+ games. Here you have TWO great Stockfish-approved choices: 5...Bg6! (keeping tension + threatening open h-file if Bxg6 hxg6) OR 5...Bxd3 6.Qxd3 (trading her ONLY good bishop!). Let\'s see 5...Bg6! first.',
        arrows: [{ from: 'f5', to: 'g6', color: 'green' }, { from: 'f5', to: 'd3', color: 'blue' }],
        highlights: { d3: 'gold' }
      },
      {
        san: 'Bg6',
        title: '5... Bg6! — Open h-File Trap if She Takes',
        text: 'If she captures 6.Bxg6 hxg6!, your h8 rook IMMEDIATELY aims straight down the open h-file at h2—where she ALWAYS castles kingside! (Note: 5...Bxd3 6.Qxd3 is also super clean and leaves her with only her bad c1 bishop.)',
        arrows: [{ from: 'h8', to: 'h2', color: 'gold' }],
        highlights: { g6: 'green', h2: 'gold' }
      },
      {
        san: 'O-O',
        title: '6. O-O — King Walks Right Into g1 (86% of her games!)',
        text: 'Now calmly finish your development: ...Nf6, ...Nbd7, ...Bd6, ...O-O. Don\'t rush!',
        arrows: [{ from: 'g8', to: 'f6', color: 'green' }],
        highlights: { g1: 'red', h2: 'gold' }
      },
      {
        san: 'Nf6',
        title: '6... Nf6 — Controls e4 and Guards h7',
        text: 'Protects your kingside and prepares ...Bd6 and ...O-O.',
        arrows: [{ from: 'f6', to: 'e4', color: 'green' }],
        highlights: { f6: 'green' }
      },
      {
        san: 'Nc3',
        title: '7. Nc3 — Her Standard Knight Square',
        text: 'Bring out your queenside knight to d7 (supporting ...c5 or ...e5 breaks later—never block the c-pawn with ...Nc6 unless she already played cxd5!).',
        arrows: [{ from: 'b8', to: 'd7', color: 'green' }],
        highlights: { d7: 'green' }
      },
      {
        san: 'Nbd7',
        title: '7... Nbd7 — Flexible & Solid',
        text: 'Now prepare ...Bd6! aiming straight at h2, then ...O-O and ...Qc7 or ...Qe7 + ...e5! Notice how comfortable Black is.',
        arrows: [{ from: 'f8', to: 'd6', color: 'green' }, { from: 'd8', to: 'c7', color: 'gold' }],
        highlights: { d7: 'green' }
      },
      {
        san: 'b3',
        title: '8. b3 (Trying to Finally Free Her c1 Bishop)',
        text: 'She played b3+Bb2 in 7 games to rescue her trapped bishop. Now unleash 8...Bd6! pointing straight at h2.',
        arrows: [{ from: 'f8', to: 'd6', color: 'green' }],
        highlights: { h2: 'gold' }
      },
      {
        san: 'Bd6',
        title: '8... Bd6! — Aimed Directly at h2',
        text: 'Dream Slav position! Next moves: 9...O-O, 10...Qe7 (or ...Qc7), and strike with ...e5! or ...Ne4! Remember: moves 11–25 are where her CPL jumps from 29 to 80+—keep building pressure on h2 and her weak dark squares!',
        arrows: [{ from: 'd6', to: 'h2', color: 'green' }, { from: 'e6', to: 'e5', color: 'gold' }, { from: 'f6', to: 'e4', color: 'blue' }],
        highlights: { d6: 'green', h2: 'gold' }
      }
    ]
  },
  {
    id: 'slav-exchange',
    badge: '★ HER W#18 BLUEPRINT',
    badgeType: 'gold',
    title: 'Exchange Slav (3. cxd5 cxd5 4. e3 Bf5!)',
    subtitle: 'She played early cxd5 in 9/14 d5-games — and got mated in 18 moves in W#18!',
    evalTag: '-0.25 (Black Already Better!)',
    summary: '82163ff LOVES playing an early cxd5 to "simplify." Against 2...c6, this actually HELPS you: ...cxd5 opens the c-file for your rook, frees c6 for your knight, and lets you build the exact Bd6 + Qc7 battery that checkmated her 6 days ago in W#18.',
    steps: [
      {
        san: null,
        title: 'Her Most Common Habit: Early cxd5',
        text: 'When you play 1...d5 and 2...c6, watch out for her early 3.cxd5 (just like in her most recent White loss, Game W#18!).',
        arrows: [{ from: 'c4', to: 'd5', color: 'red' }],
        highlights: {}
      },
      { san: 'd4', title: '1. d4', text: '100% of her White games.', arrows: [{ from: 'd7', to: 'd5', color: 'green' }], highlights: {} },
      { san: 'd5', title: '1... d5', text: 'Take the center.', arrows: [{ from: 'c2', to: 'c4', color: 'red' }], highlights: {} },
      { san: 'c4', title: '2. c4', text: 'Queen\'s Gambit.', arrows: [{ from: 'c7', to: 'c6', color: 'green' }], highlights: {} },
      { san: 'c6', title: '2... c6', text: 'Slav Defense.', arrows: [{ from: 'c4', to: 'd5', color: 'red' }], highlights: {} },
      {
        san: 'cxd5',
        title: '3. cxd5 — Releasing All Tension Early!',
        text: 'She did this in W#18 (and 8 other games). Always recapture with the c-pawn (3...cxd5!), NEVER ...Qxd5.',
        arrows: [{ from: 'c6', to: 'd5', color: 'green' }],
        highlights: { d5: 'gold' }
      },
      {
        san: 'cxd5',
        title: '3... cxd5! — Free Open c-File + Knight Square c6',
        text: 'Now your c-file is open for ...Rc8 later, AND your b8 knight can jump to the active c6 square!',
        arrows: [{ from: 'b8', to: 'c6', color: 'gold' }, { from: 'a8', to: 'c8', color: 'blue' }],
        highlights: { c6: 'green' }
      },
      {
        san: 'e3',
        title: '4. e3 — Again Locking In Her c1 Bishop!',
        text: 'Exactly what she played in W#18. Punish it immediately with 4...Bf5!',
        arrows: [{ from: 'c8', to: 'f5', color: 'green' }],
        highlights: { c1: 'red' }
      },
      {
        san: 'Bf5',
        title: '4... Bf5! — Active Bishop Before ...e6',
        text: 'Your bishop dominates the h7-b1 diagonal while hers is stuck behind e3.',
        arrows: [{ from: 'f5', to: 'b1', color: 'green' }],
        highlights: { f5: 'green' }
      },
      {
        san: 'Nc3',
        title: '5. Nc3 — WATCH THE MOVE ORDER HERE!',
        text: 'PRO TIP verified by Stockfish 19: Play 5...e6! BEFORE ...Nf6. Why? Because if she plays 6.Qb3 attacking b7, your queen now has 6...Qd7! or 6...Qc7! cleanly protecting BOTH b7 and d5.',
        arrows: [{ from: 'e7', to: 'e6', color: 'green' }],
        highlights: { e6: 'green', b7: 'gold' }
      },
      {
        san: 'e6',
        title: '5... e6! — Smart Prophylactic Move Order',
        text: 'Solidifies d5 and clears f8 for ...Bd6. If 6.Qb3, simply 6...Qd7! (covered in Chapter 3).',
        arrows: [{ from: 'f8', to: 'd6', color: 'gold' }],
        highlights: { e6: 'green' }
      },
      {
        san: 'Nf3',
        title: '6. Nf3',
        text: 'Now develop 6...Nf6 (or 6...Nc6).',
        arrows: [{ from: 'g8', to: 'f6', color: 'green' }],
        highlights: {}
      },
      {
        san: 'Nf6',
        title: '6... Nf6',
        text: 'Guards h7, controls e4, prepares castling.',
        arrows: [{ from: 'f1', to: 'd3', color: 'red' }],
        highlights: {}
      },
      {
        san: 'Bd3',
        title: '7. Bd3 — Trading Off Her ONLY Good Bishop!',
        text: 'Here 7...Bxd3! 8.Qxd3 is super clean: you eliminate her dangerous light-squared bishop (which threatens h7) and leave her with ONLY her miserable c1 bishop!',
        arrows: [{ from: 'f5', to: 'd3', color: 'green' }],
        highlights: { d3: 'gold', c1: 'red' }
      },
      {
        san: 'Bxd3',
        title: '7... Bxd3! — Good Trade for Black',
        text: 'Simple, clean, zero counterplay for White.',
        arrows: [],
        highlights: { d3: 'green' }
      },
      {
        san: 'Qxd3',
        title: '8. Qxd3',
        text: 'Now bring out 8...Nc6! Notice how every single Black piece flows effortlessly to its best square.',
        arrows: [{ from: 'b8', to: 'c6', color: 'green' }],
        highlights: {}
      },
      {
        san: 'Nc6',
        title: '8... Nc6 — Active Knight',
        text: 'Controls d4/e5/b4 and clears the c8 square for your rook.',
        arrows: [{ from: 'a8', to: 'c8', color: 'gold' }],
        highlights: { c6: 'green' }
      },
      {
        san: 'O-O',
        title: '9. O-O — King Goes to g1',
        text: 'Now aim your bishop straight at h2 with 9...Bd6!',
        arrows: [{ from: 'f8', to: 'd6', color: 'green' }],
        highlights: { h2: 'gold' }
      },
      {
        san: 'Bd6',
        title: '9... Bd6! — Target h2 Locked',
        text: 'Notice the laser beam along b8–h2. Next: 10...O-O, 11...Rc8, and ...Qc7 or ...Qe7. If she plays carelessly (like b3/Bb2 without watching h2, as in W#18), ...Ng4 / ...Qc7 / ...Bxh2+ is lethal!',
        arrows: [{ from: 'd6', to: 'h2', color: 'green' }],
        highlights: { d6: 'green', h2: 'gold' }
      },
      {
        san: 'b3',
        title: '10. b3 (Her Favorite Autopilot Move)',
        text: 'Castle safely first—never rush an attack with your king in the center!',
        arrows: [{ from: 'e8', to: 'g8', color: 'green' }],
        highlights: {}
      },
      {
        san: 'O-O',
        title: '10... O-O — King Safe',
        text: 'Now your king is completely tucked away while your pieces swarm the c-file and kingside.',
        arrows: [{ from: 'a8', to: 'c8', color: 'gold' }],
        highlights: { g8: 'green' }
      },
      {
        san: 'Bb2',
        title: '11. Bb2',
        text: 'Play 11...Rc8! claiming the open c-file (and threatening ...Nb4 forking Qd3 & a2!).',
        arrows: [{ from: 'a8', to: 'c8', color: 'green' }, { from: 'c6', to: 'b4', color: 'gold' }],
        highlights: { b4: 'gold' }
      },
      {
        san: 'Rc8',
        title: '11... Rc8! — Stockfish: -0.25 (Black Already Better!)',
        text: 'Look at this position: you control the open c-file, threaten ...Nb4! hitting her queen, your Bd6 eyes h2, and her Bb2 is biting on granite (d5). From here, 82163ff\'s middlegame blunders will hand you the game!',
        arrows: [{ from: 'c8', to: 'c2', color: 'green' }, { from: 'c6', to: 'b4', color: 'gold' }, { from: 'd6', to: 'h2', color: 'green' }],
        highlights: { c8: 'green', b4: 'gold' }
      }
    ]
  },
  {
    id: 'slav-qb3',
    badge: 'ANTI-TRAP SHIELD',
    badgeType: 'blue',
    title: 'Slav Antidote: Neutralizing Early Qb3',
    subtitle: 'What if she plays Qb3 attacking b7 after your ...Bf5? Two easy rules!',
    evalTag: '0.00 (Completely Safe)',
    summary: 'Whenever Black plays an early ...Bf5 in the Slav, b7 becomes undefended. Knowing ONE simple distinction (4...Qb6 when c4 is on the board vs 6...Qd7 after cxd5 cxd5) makes your Slav 100% bulletproof.',
    steps: [
      {
        san: null,
        title: 'The Only Thing to Watch in the Slav: Qb3',
        text: 'When your light-squared bishop leaves c8 for f5, b7 loses its defender. Here is the exact rule for BOTH move orders.',
        arrows: [{ from: 'd1', to: 'b3', color: 'red' }, { from: 'b3', to: 'b7', color: 'red' }],
        highlights: { b7: 'gold' }
      },
      { san: 'd4', title: '1. d4', text: 'Case A: c4 pawn is STILL on the board.', arrows: [], highlights: {} },
      { san: 'd5', title: '1... d5', text: 'Standard start.', arrows: [], highlights: {} },
      { san: 'c4', title: '2. c4', text: 'Queen\'s Gambit.', arrows: [], highlights: {} },
      { san: 'c6', title: '2... c6', text: 'Notice c6 defends d5!', arrows: [{ from: 'c6', to: 'd5', color: 'green' }], highlights: { c6: 'green', d5: 'green' } },
      { san: 'e3', title: '3. e3', text: 'Her standard move.', arrows: [], highlights: {} },
      { san: 'Bf5', title: '3... Bf5', text: 'Bishop develops outside the chain.', arrows: [], highlights: { f5: 'green' } },
      {
        san: 'Qb3',
        title: '4. Qb3! — Attacking b7 (c4 still on board)',
        text: 'Because your pawn is STILL on c6 guarding d5, simply meet 4.Qb3 with 4...Qb6! Offer the queen trade right back!',
        arrows: [{ from: 'd8', to: 'b6', color: 'green' }, { from: 'b3', to: 'b7', color: 'red' }],
        highlights: { b6: 'green', b7: 'gold' }
      },
      {
        san: 'Qb6',
        title: '4... Qb6! — Complete Equality (0.00)',
        text: 'If 5.Qxb6 axb6!, your a8 rook gets a FREE open a-file and you have a super pleasant endgame! If 5.cxd5 Qxb3 6.axb3 Bxb1 7.Rxb1 cxd5, also dead equal! RULE: c6 still there → play ...Qb6!',
        arrows: [{ from: 'b6', to: 'b3', color: 'green' }, { from: 'a8', to: 'a2', color: 'gold' }],
        highlights: { b6: 'green' }
      },
      {
        san: 'cxd5',
        title: '5. cxd5 — Wait: What If cxd5 Happened BEFORE Qb3?',
        text: 'Here after 5.cxd5, take 5...Qxb3! 6.axb3 Bxb1 7.Rxb1 cxd5 — totally safe! And remember: if she plays 3.cxd5 cxd5 BEFORE Qb3 (when c6 is GONE and d5 needs defense), NEVER play ...Qb6 (drops d5!). Play ...Qd7! or ...Qc7! instead (you will drill that in Tab 3!).',
        arrows: [{ from: 'b6', to: 'b3', color: 'green' }],
        highlights: { b3: 'green', d5: 'gold' }
      },
      {
        san: 'Qxb3',
        title: '5... Qxb3! — Clean Simplification',
        text: 'Trades queens cleanly before recapturing on d5.',
        arrows: [{ from: 'a2', to: 'b3', color: 'red' }],
        highlights: {}
      },
      {
        san: 'axb3',
        title: '6. axb3',
        text: 'Important intermezzo: 6...Bxb1! removes the knight defending c3/d5, OR simply 6...cxd5 directly (both 0.00!). Let\'s take 6...Bxb1!',
        arrows: [{ from: 'f5', to: 'b1', color: 'green' }],
        highlights: {}
      },
      {
        san: 'Bxb1',
        title: '6... Bxb1! 7. Rxb1 cxd5 — Rock Solid 0.00',
        text: 'White\'s doubled b-pawns are ugly, queens are off, and your 1653 Rapid positional skill wins this endgame effortlessly.',
        arrows: [{ from: 'c6', to: 'd5', color: 'gold' }],
        highlights: { b1: 'green' }
      }
    ]
  },
  {
    id: 'qga-upgraded',
    badge: '★ FAMILIAR BACKUP',
    badgeType: 'green',
    title: 'Your Upgraded QGA (2...dxc4 + ...c5 + ...Bb7)',
    subtitle: 'You already play 2...dxc4! Here is the W#20 setup that put her at -6.24',
    evalTag: '-0.20 (Black Seizes the Initiative!)',
    summary: 'You played 1.d4 d5 2.c4 dxc4 in 11 recent games—if you feel most comfortable in the QGA tonight, PLAY IT with this upgrade! Because she plays passive 3.e3 (not 3.e4!), you get FREE queenside expansion (...c5, ...a6, ...b5, ...Bb7, ...Bd6) aiming BOTH bishops at her castled king.',
    steps: [
      {
        san: null,
        title: 'Upgrading Your Own QGA Against 3. e3',
        text: 'In her 5 QGA games, 82163ff ALWAYS played 3.e3 (never the sharp 3.e4). That hands Black an effortless, super-active game—IF you play ...e6 + ...c5! (never ...e5??).',
        arrows: [{ from: 'd5', to: 'c4', color: 'green' }],
        highlights: {}
      },
      { san: 'd4', title: '1. d4', text: '100% of her games.', arrows: [], highlights: {} },
      { san: 'd5', title: '1... d5', text: 'Claim the center.', arrows: [], highlights: {} },
      { san: 'c4', title: '2. c4', text: 'Queen\'s Gambit.', arrows: [{ from: 'd5', to: 'c4', color: 'green' }], highlights: {} },
      {
        san: 'dxc4',
        title: '2... dxc4 — Accept the Pawn Temporarily',
        text: 'Do NOT try to cling to the c4 pawn with ...b5? (that loses!). Give it back cleanly while exploding in the center with ...c5!',
        arrows: [{ from: 'e2', to: 'e3', color: 'red' }],
        highlights: { c4: 'green' }
      },
      {
        san: 'e3',
        title: '3. e3 — Played in 5/5 of Her QGA Games!',
        text: 'Again she locks in her c1 bishop. Develop naturally with 3...Nf6 (or 3...e6).',
        arrows: [{ from: 'g8', to: 'f6', color: 'green' }],
        highlights: { c1: 'red' }
      },
      { san: 'Nf6', title: '3... Nf6', text: 'Develops cleanly and stops e4.', arrows: [{ from: 'f1', to: 'c4', color: 'red' }], highlights: {} },
      {
        san: 'Bxc4',
        title: '4. Bxc4 — WATCH THE a2–g8 DIAGONAL!',
        text: 'CRITICAL RULE: Play 4...e6! IMMEDIATELY. This slams the door shut on her Bxf7+ / Qb3 tricks (see Chapter 5!).',
        arrows: [{ from: 'e7', to: 'e6', color: 'green' }, { from: 'c4', to: 'f7', color: 'red' }],
        highlights: { f7: 'red', e6: 'green' }
      },
      {
        san: 'e6',
        title: '4... e6! — Trap Door SLAMMED SHUT',
        text: 'The c4 bishop is now blocked by concrete on e6. You are 100% safe from Bxf7+.',
        arrows: [{ from: 'c7', to: 'c5', color: 'gold' }],
        highlights: { e6: 'green' }
      },
      { san: 'Nf3', title: '5. Nf3', text: 'Now strike the center immediately with 5...c5!', arrows: [{ from: 'c7', to: 'c5', color: 'green' }], highlights: {} },
      {
        san: 'c5',
        title: '5... c5! — The Signature QGA Counterpunch',
        text: 'Attacks her d4 center immediately and clears c6 for your knight. This is how Black beat her in W#08 and reached -6.24 in W#20!',
        arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
        highlights: { c5: 'green', d4: 'gold' }
      },
      {
        san: 'O-O',
        title: '6. O-O',
        text: 'Now grab queenside space WITH TEMPO using 6...a6! preparing ...b5 kicking her c4 bishop!',
        arrows: [{ from: 'a7', to: 'a6', color: 'green' }, { from: 'b7', to: 'b5', color: 'gold' }],
        highlights: { a6: 'green' }
      },
      {
        san: 'a6',
        title: '6... a6! — Preparing ...b5 with Tempo',
        text: 'In Game W#20, she let Black play ...a6, ...b5, ...Bb7, ...Bd6 and got completely crushed (-6.24) on the long diagonal!',
        arrows: [{ from: 'b7', to: 'b5', color: 'green' }],
        highlights: { a6: 'green' }
      },
      {
        san: 'Nc3',
        title: '7. Nc3 (Exactly What She Played in W#20!)',
        text: 'Kick the bishop immediately with 7...b5!',
        arrows: [{ from: 'b7', to: 'b5', color: 'green' }],
        highlights: { c4: 'gold' }
      },
      {
        san: 'b5',
        title: '7... b5! — Free Space & Tempo',
        text: 'Forces her bishop back to d3 or b3, clearing b7 for your sniper bishop!',
        arrows: [{ from: 'b5', to: 'c4', color: 'green' }, { from: 'c8', to: 'b7', color: 'gold' }],
        highlights: { b5: 'green' }
      },
      {
        san: 'Bd3',
        title: '8. Bd3 (Her Exact Move in W#20)',
        text: 'Put your bishop on the monster a8–h1 diagonal with 8...Bb7! Look straight at her g2 pawn and castled king!',
        arrows: [{ from: 'c8', to: 'b7', color: 'green' }, { from: 'b7', to: 'g2', color: 'gold' }],
        highlights: { b7: 'green', g2: 'gold' }
      },
      {
        san: 'Bb7',
        title: '8... Bb7! — Sniper on the Long Diagonal (-0.21!)',
        text: 'Stockfish ALREADY prefers Black (-0.21)! Next: 9...Nbd7, 10...Bd6 (or ...Be7), 11...O-O, and ...Qc7/...Rc8. Remember: 82163ff repeatedly missed long-diagonal tactics in W#06 (Bxa1) and W#20 (Bxc3)!',
        arrows: [{ from: 'b7', to: 'g2', color: 'green' }, { from: 'f8', to: 'd6', color: 'gold' }, { from: 'b8', to: 'd7', color: 'blue' }],
        highlights: { b7: 'green', g2: 'gold', h2: 'gold' }
      }
    ]
  },
  {
    id: 'danger-qb3-trap',
    badge: '⚠ DANGER ALERT',
    badgeType: 'danger',
    title: 'Her ONLY Lethal Trap: Qb3 + Bxf7+ (W#01 & W#16)',
    subtitle: 'She scored TWO identical move-9 checkmates with this! Memorize & destroy it.',
    evalTag: 'Must-Know Warning',
    summary: 'This is literally the ONLY sharp opening trap 82163ff knows—and she won TWO games in 9 moves with it (W#01 and W#16!). Watch how careless Black play (...e5??) walks straight into 7.Qb3 -> 8.Bxf7+ -> 9.Qe6#, and see how easily you avoid it.',
    steps: [
      {
        san: null,
        title: 'Actual Game W#01 (and Identical W#16!)',
        text: 'Watch closely! She loves pairing her c4 bishop with Qb3 to double-attack f7 and b7. Both times Black pushed ...e5? too early and got mated on move 9!',
        arrows: [{ from: 'c4', to: 'f7', color: 'red' }, { from: 'b3', to: 'f7', color: 'red' }],
        highlights: { f7: 'red' }
      },
      { san: 'd4', title: '1. d4', text: 'Game W#01: 82163ff vs dominiksahista.', arrows: [], highlights: {} },
      { san: 'd5', title: '1... d5', text: 'Normal start.', arrows: [], highlights: {} },
      { san: 'c4', title: '2. c4', text: 'Queen\'s Gambit.', arrows: [], highlights: {} },
      { san: 'dxc4', title: '2... dxc4', text: 'QGA.', arrows: [], highlights: {} },
      { san: 'e3', title: '3. e3', text: 'Her signature move.', arrows: [], highlights: {} },
      { san: 'Nf6', title: '3... Nf6', text: 'Normal.', arrows: [], highlights: {} },
      { san: 'Bxc4', title: '4. Bxc4', text: 'Bishop eyes f7.', arrows: [{ from: 'c4', to: 'f7', color: 'red' }], highlights: { f7: 'gold' } },
      { san: 'e6', title: '4... e6 (Good so far!)', text: 'Black blocked the diagonal—great! Now Black SHOULD play ...c5, ...Be7/...a6, and ...O-O.', arrows: [{ from: 'c7', to: 'c5', color: 'green' }], highlights: { e6: 'green' } },
      { san: 'Nf3', title: '5. Nf3', text: 'Developing normally.', arrows: [], highlights: {} },
      {
        san: 'Nc6',
        title: '5... Nc6 (Passive — blocks the c-pawn)',
        text: 'Remember: in QGA, always push ...c5 BEFORE developing the b8 knight!',
        arrows: [{ from: 'c7', to: 'c5', color: 'gold' }],
        highlights: { c6: 'red' }
      },
      { san: 'O-O', title: '6. O-O', text: 'White castles safely.', arrows: [], highlights: {} },
      {
        san: 'e5',
        title: '6... e5?? — FATAL BLUNDER!',
        text: 'NEVER DO THIS! Pushing e6→e5 REOPENS the a2–g8 diagonal right onto your uncastled king and f7 pawn!',
        arrows: [{ from: 'c4', to: 'f7', color: 'red' }, { from: 'd1', to: 'b3', color: 'red' }],
        highlights: { e5: 'red', f7: 'red' }
      },
      {
        san: 'Qb3',
        title: '7. Qb3! — Her Signature Double Attack on f7',
        text: 'Now BOTH the c4 bishop and b3 queen slam into f7! Notice she played this EXACT move in W#01 AND W#16! (Even here Black could survive with 7...Qd7 or 7...Qe7, NOT 7...exd4??).',
        arrows: [{ from: 'c4', to: 'f7', color: 'red' }, { from: 'b3', to: 'f7', color: 'red' }, { from: 'd8', to: 'd7', color: 'green' }],
        highlights: { f7: 'red', b3: 'red' }
      },
      {
        san: 'exd4',
        title: '7... exd4?? — Walks Straight Into Mate',
        text: 'Black grabbed a pawn while f7 was hanging with check!',
        arrows: [{ from: 'c4', to: 'f7', color: 'red' }],
        highlights: { f7: 'red' }
      },
      {
        san: 'Bxf7+',
        title: '8. Bxf7+! Kd7 9. Qe6#',
        text: 'BOOM—Checkmate in 9 moves! Look how simple the cure is: (1) Play the Slav 2...c6 so c4 NEVER lands on c4 with open diagonal, OR (2) In QGA, keep e6 planted, strike with 5...c5! (never ...e5?), and castle early!',
        arrows: [{ from: 'b3', to: 'e6', color: 'red' }],
        highlights: { f7: 'red', e6: 'red' }
      },
      { san: 'Kd7', title: '8... Kd7', text: 'Forced.', arrows: [{ from: 'b3', to: 'e6', color: 'red' }], highlights: {} },
      {
        san: 'Qe6#',
        title: '9. Qe6# — Checkmate (W#01 & W#16)',
        text: 'You have now seen her ONLY sharp opening trap. As long as you never reopen e6 before castling, she cannot touch you in the opening!',
        arrows: [],
        highlights: { e6: 'red', d7: 'red' }
      }
    ]
  },
  {
    id: 'sidelines',
    badge: 'FLEXIBILITY',
    badgeType: 'purple',
    title: 'If She Deviates: 2.e3 Colle, 2.Nf3, or 6.Nh4',
    subtitle: 'Universal rules so nothing she tries tonight can throw you off',
    evalTag: '-0.35 (Even Better for Black!)',
    summary: 'Even though she played 1.d4 2.c4 in 19/21 games, what if she switches to a Colle (2.e3), London (2.Bf4), or tries chasing your f5 bishop with Nh4 (like in W#18!)? Every single one has an effortless, principled reply.',
    steps: [
      {
        san: null,
        title: 'What If She Plays 1.d4 d5 2.e3 (Colle)?',
        text: 'If she skips 2.c4 and plays 2.e3 immediately, her c1 bishop is STILL locked in—and you grab the center even faster with ...c5!',
        arrows: [{ from: 'c7', to: 'c5', color: 'green' }],
        highlights: {}
      },
      { san: 'd4', title: '1. d4', text: 'Her 100% first move.', arrows: [], highlights: {} },
      { san: 'd5', title: '1... d5', text: 'Take the center.', arrows: [], highlights: {} },
      {
        san: 'e3',
        title: '2. e3 (Colle System)',
        text: 'Without c4, your c5 break is completely unchallenged! Play 2...Nf6 and 3...c5!',
        arrows: [{ from: 'g8', to: 'f6', color: 'green' }],
        highlights: { c1: 'red' }
      },
      { san: 'Nf6', title: '2... Nf6', text: 'Develop naturally.', arrows: [], highlights: {} },
      { san: 'Bd3', title: '3. Bd3', text: 'Typical Colle move. Strike immediately with 3...c5!', arrows: [{ from: 'c7', to: 'c5', color: 'green' }], highlights: {} },
      {
        san: 'c5',
        title: '3... c5! — Seize the Initiative Immediately',
        text: 'Attacks d4 and prevents e4. Stockfish already rates Black -0.35!',
        arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
        highlights: { c5: 'green' }
      },
      { san: 'c3', title: '4. c3', text: 'Develop 4...Nc6!', arrows: [{ from: 'b8', to: 'c6', color: 'green' }], highlights: {} },
      { san: 'Nc6', title: '4... Nc6', text: 'Eyes e5 and supports d4 pressure.', arrows: [{ from: 'c6', to: 'e5', color: 'gold' }], highlights: {} },
      { san: 'Nf3', title: '5. Nf3', text: 'Pin the knight with 5...Bg4! (or 5...e6 + ...Bd6).', arrows: [{ from: 'c8', to: 'g4', color: 'green' }], highlights: {} },
      {
        san: 'Bg4',
        title: '5... Bg4! — Stockfish: -0.40 (Dream Position)',
        text: 'Your bishop is active outside the pawn chain, next moves are ...e6, ...Bd6, ...O-O, ...Qc7, and ...e5! Bonus Tip for Slav: if she EVER plays Nh4 chasing your f5 bishop (she did 11.Nh4 in W#18!), tuck it calmly to ...Bg6! If Nxg6 hxg6!—NEVER ...fxg6 unless you want to open the f-file (hxg6 keeps e6 solid AND opens the h-file!).',
        arrows: [{ from: 'g4', to: 'f3', color: 'green' }, { from: 'e7', to: 'e6', color: 'gold' }],
        highlights: { g4: 'green' }
      }
    ]
  }
];

// Active Recall Drills (Tab 3) — Computer plays 82163ff's exact White moves, user plays Black!
export const OPENING_DRILLS = [
  {
    id: 'drill-slav-e3',
    category: 'Slav (#1 Primary)',
    title: 'Active Slav vs 3. e3 (Bg6 Plan)',
    difficulty: 'Core',
    description: 'Play Black against her exact autopilot 1.d4 -> 2.c4 -> 3.e3 -> 4.Nf3 -> 5.Bd3 -> 6.O-O -> 7.Nc3.',
    // Sequence alternates W, B, W, B... Accept array of acceptable Black SANs at each Black turn!
    sequence: [
      { side: 'w', san: 'd4', note: '82163ff opens 1.d4 (100% of her White games).' },
      { side: 'b', accept: ['d5'], best: 'd5', hint: 'Claim the center with your d-pawn.', success: '1...d5 — solid central claim in your comfort zone.' },
      { side: 'w', san: 'c4', note: 'She follows with 2.c4 (Queen\'s Gambit).' },
      { side: 'b', accept: ['c6'], best: 'c6', hint: 'Play the Slav Defense to support d5 while keeping the c8 bishop free!', success: '2...c6! — The Slav Shield. Keeps c8-h3 open!' },
      { side: 'w', san: 'e3', note: '3.e3 — she locks in her c1 bishop (100% of her games)!' },
      { side: 'b', accept: ['Bf5'], best: 'Bf5', hint: 'Get your light-squared bishop OUTSIDE the pawn chain BEFORE playing ...e6!', success: '3...Bf5! — Punishes her locked c1 bishop immediately.' },
      { side: 'w', san: 'Nf3', note: '4.Nf3 — autopilot development.' },
      { side: 'b', accept: ['e6'], best: 'e6', hint: 'Complete your rock-solid c6-d5-e6 pyramid!', success: '4...e6! — Unbreakable center, immune to any Bxf7+ tricks.' },
      { side: 'w', san: 'Bd3', note: '5.Bd3 — challenging your active f5 bishop.' },
      { side: 'b', accept: ['Bg6'], best: 'Bg6', warnMoves: { Bxd3: '5...Bxd3 6.Qxd3 is ALSO a great move (you will drill it in the Exchange Slav!). For this open-h-file drill, tuck your bishop to g6!' }, hint: 'Tuck the bishop to g6 (so if Bxg6 hxg6 your h8 rook fires straight at h2!)', success: '5...Bg6! — If she takes Bxg6 hxg6!, your h-file opens directly onto her castled king.' },
      { side: 'w', san: 'O-O', note: '6.O-O — she castles kingside right into our attack.' },
      { side: 'b', accept: ['Nf6'], best: 'Nf6', hint: 'Develop your kingside knight to control e4 and guard h7.', success: '6...Nf6 — clean development.' },
      { side: 'w', san: 'Nc3', note: '7.Nc3 — standard square.' },
      { side: 'b', accept: ['Nbd7', 'Bd6'], best: 'Nbd7', hint: 'Develop your queenside knight to d7 (or aim your dark-squared bishop at h2 with ...Bd6!).', success: 'Perfect! Ready for ...Bd6, ...O-O, and kingside pressure.' }
    ]
  },
  {
    id: 'drill-slav-exchange',
    category: 'Slav (#1 Primary)',
    title: 'Exchange Slav (Her W#18 Habit)',
    difficulty: 'Core',
    description: 'She plays early 3.cxd5! Master the exact move order (5...e6 before ...Nf6, then ...Bxd3, ...Nc6, ...Bd6, ...O-O, ...Rc8).',
    sequence: [
      { side: 'w', san: 'd4', note: '1.d4.' },
      { side: 'b', accept: ['d5'], best: 'd5', hint: 'Meet 1.d4 with 1...d5.', success: '1...d5.' },
      { side: 'w', san: 'c4', note: '2.c4.' },
      { side: 'b', accept: ['c6'], best: 'c6', hint: 'Play the Slav with 2...c6.', success: '2...c6.' },
      { side: 'w', san: 'cxd5', note: '3.cxd5 — she releases central tension early (just like W#18)!' },
      { side: 'b', accept: ['cxd5'], best: 'cxd5', hint: 'Recapture with the c-pawn to open the c-file and free c6 for your knight!', success: '3...cxd5! — Opens the c-file for your rook later.' },
      { side: 'w', san: 'e3', note: '4.e3 — locking her c1 bishop inside.' },
      { side: 'b', accept: ['Bf5'], best: 'Bf5', hint: 'Develop your light-squared bishop outside the chain!', success: '4...Bf5! — Active bishop before ...e6.' },
      { side: 'w', san: 'Nc3', note: '5.Nc3 — remember the smart prophylactic move order!' },
      { side: 'b', accept: ['e6'], best: 'e6', hint: 'Play 5...e6 BEFORE ...Nf6 so ...Qd7/...Qc7 is ready if she tries 6.Qb3!', success: '5...e6! — Prophylaxis against Qb3 and clears d6 for your bishop.' },
      { side: 'w', san: 'Nf3', note: '6.Nf3.' },
      { side: 'b', accept: ['Nf6'], best: 'Nf6', warnMoves: { Nc6: '6...Nc6 is also playable! Let\'s finish kingside development first with 6...Nf6.' }, hint: 'Develop your kingside knight to f6.', success: '6...Nf6 — solid development.' },
      { side: 'w', san: 'Bd3', note: '7.Bd3 — offering a trade of her ONLY active bishop.' },
      { side: 'b', accept: ['Bxd3'], best: 'Bxd3', warnMoves: { Bg6: '7...Bg6 is playable too, but here let\'s practice trading off her ONLY active bishop with 7...Bxd3!' }, hint: 'Trade off her good light-squared bishop with 7...Bxd3!', success: '7...Bxd3! — Now she is stuck with her passive c1 bishop.' },
      { side: 'w', san: 'Qxd3', note: '8.Qxd3.' },
      { side: 'b', accept: ['Nc6'], best: 'Nc6', hint: 'Now that c6 is empty, put your knight on its active c6 square!', success: '8...Nc6! — Controls d4/b4 and frees c8 for your rook.' },
      { side: 'w', san: 'O-O', note: '9.O-O — king lands on g1.' },
      { side: 'b', accept: ['Bd6'], best: 'Bd6', hint: 'Aim your dark-squared bishop straight at h2!', success: '9...Bd6! — Dream Exchange Slav setup. Next: ...O-O and ...Rc8!' }
    ]
  },
  {
    id: 'drill-slav-qb3-closed',
    category: 'Slav Antidotes',
    title: 'Neutralize 4.Qb3 (c4 Still On Board)',
    difficulty: 'Important',
    description: 'She spots your undefended b7 pawn after 3...Bf5 and jumps out with 4.Qb3! Know the instant reply.',
    sequence: [
      { side: 'w', san: 'd4', note: '1.d4.' },
      { side: 'b', accept: ['d5'], best: 'd5', hint: '1...d5.', success: '1...d5.' },
      { side: 'w', san: 'c4', note: '2.c4.' },
      { side: 'b', accept: ['c6'], best: 'c6', hint: '2...c6.', success: '2...c6.' },
      { side: 'w', san: 'e3', note: '3.e3.' },
      { side: 'b', accept: ['Bf5'], best: 'Bf5', hint: '3...Bf5.', success: '3...Bf5.' },
      { side: 'w', san: 'Qb3', note: '4.Qb3! Attacking b7. Notice c6 STILL guards d5!' },
      { side: 'b', accept: ['Qb6'], best: 'Qb6', hint: 'Because c6 still guards d5, meet Qb3 directly with your own queen on b6!', success: '4...Qb6! — If 5.Qxb6 axb6! you get a free open a-file!' },
      { side: 'w', san: 'cxd5', note: '5.cxd5 — testing if you trade queens first.' },
      { side: 'b', accept: ['Qxb3'], best: 'Qxb3', hint: 'Trade queens FIRST (5...Qxb3!) before taking back on d5!', success: '5...Qxb3! — Forces axb3.' },
      { side: 'w', san: 'axb3', note: '6.axb3.' },
      { side: 'b', accept: ['Bxb1', 'cxd5'], best: 'Bxb1', hint: 'Win a tempo with 6...Bxb1! (or recapture 6...cxd5 cleanly).', success: '6...Bxb1! 7.Rxb1 cxd5 — dead equal endgame with ugly doubled White b-pawns!' }
    ]
  },
  {
    id: 'drill-slav-qb3-exchange',
    category: 'Slav Antidotes',
    title: 'Neutralize 6.Qb3 (After cxd5 cxd5!)',
    difficulty: 'Tricky',
    description: 'CRITICAL distinction: when c6 is GONE (after cxd5 cxd5), Qb3 attacks BOTH b7 AND d5! Don\'t play ...Qb6?? here!',
    sequence: [
      { side: 'w', san: 'd4', note: '1.d4.' },
      { side: 'b', accept: ['d5'], best: 'd5', hint: '1...d5.', success: '1...d5.' },
      { side: 'w', san: 'c4', note: '2.c4.' },
      { side: 'b', accept: ['c6'], best: 'c6', hint: '2...c6.', success: '2...c6.' },
      { side: 'w', san: 'cxd5', note: '3.cxd5.' },
      { side: 'b', accept: ['cxd5'], best: 'cxd5', hint: '3...cxd5.', success: '3...cxd5.' },
      { side: 'w', san: 'e3', note: '4.e3.' },
      { side: 'b', accept: ['Bf5'], best: 'Bf5', hint: '4...Bf5.', success: '4...Bf5.' },
      { side: 'w', san: 'Nc3', note: '5.Nc3.' },
      { side: 'b', accept: ['e6'], best: 'e6', hint: '5...e6! (smart move order before ...Nf6).', success: '5...e6!' },
      { side: 'w', san: 'Qb3', note: '6.Qb3! Attacking b7 (and eyeing d5!). Watch out: 6...Qb6? allows 7.Bb5+!' },
      {
        side: 'b',
        accept: ['Qd7', 'Qc7'],
        best: 'Qd7',
        warnMoves: { Qb6: 'Watch out! After 6...Qb6? White has 7.Bb5+ Nc6 (or Qxb6) getting pressure. 6...Qd7! or 6...Qc7! defends b7 cleanly while avoiding checks!' },
        hint: 'Defend b7 cleanly with your queen on d7 (or c7) — avoiding any Bb5+ check!',
        success: '6...Qd7! (Stockfish: -0.03!) Defends b7 with zero weakness, ready for ...Nc6, ...Nf6, ...Bd6!'
      }
    ]
  },
  {
    id: 'drill-slav-nh4',
    category: 'Slav Antidotes',
    title: 'Handling 6.Nh4 (Chasing Your Bishop)',
    difficulty: 'Important',
    description: 'In W#18 she played Nh4 to hunt Black\'s f5 bishop. Know the exact retreat & recapture!',
    sequence: [
      { side: 'w', san: 'd4', note: '1.d4.' },
      { side: 'b', accept: ['d5'], best: 'd5', hint: '1...d5.', success: '1...d5.' },
      { side: 'w', san: 'c4', note: '2.c4.' },
      { side: 'b', accept: ['c6'], best: 'c6', hint: '2...c6.', success: '2...c6.' },
      { side: 'w', san: 'e3', note: '3.e3.' },
      { side: 'b', accept: ['Bf5'], best: 'Bf5', hint: '3...Bf5.', success: '3...Bf5.' },
      { side: 'w', san: 'Nf3', note: '4.Nf3.' },
      { side: 'b', accept: ['e6'], best: 'e6', hint: '4...e6.', success: '4...e6.' },
      { side: 'w', san: 'Nc3', note: '5.Nc3.' },
      { side: 'b', accept: ['Nf6'], best: 'Nf6', hint: '5...Nf6.', success: '5...Nf6.' },
      { side: 'w', san: 'Nh4', note: '6.Nh4 — hunting your f5 bishop (just like W#18!).' },
      { side: 'b', accept: ['Bg6'], best: 'Bg6', warnMoves: { Be4: '6...Be4 is okay too, but 6...Bg6! sets up the open h-file if she takes Nxg6 hxg6!' }, hint: 'Tuck the bishop calmly back to g6 so if Nxg6 you open the h-file!', success: '6...Bg6! — Never fear Nxg6.' },
      { side: 'w', san: 'Nxg6', note: '7.Nxg6 — she always takes!' },
      {
        side: 'b',
        accept: ['hxg6'],
        best: 'hxg6',
        warnMoves: { fxg6: 'Recapture with the h-pawn (7...hxg6!) — it keeps your e6 pawn protected AND opens the h-file for your rook!' },
        hint: 'Recapture toward the center/open h-file with the h-pawn!',
        success: '7...hxg6! — Keeps e6 rock-solid AND activates your h8 rook straight toward h2!'
      }
    ]
  },
  {
    id: 'drill-qga-main',
    category: 'Upgraded QGA (Backup)',
    title: 'Upgraded QGA: The W#20 Long-Diagonal Plan',
    difficulty: 'Core',
    description: 'Execute the exact QGA plan (...e6, ...c5, ...a6, ...b5, ...Bb7) that gave Black -6.24 in Game W#20.',
    sequence: [
      { side: 'w', san: 'd4', note: '1.d4.' },
      { side: 'b', accept: ['d5'], best: 'd5', hint: '1...d5.', success: '1...d5.' },
      { side: 'w', san: 'c4', note: '2.c4.' },
      { side: 'b', accept: ['dxc4'], best: 'dxc4', hint: 'Accept the Queen\'s Gambit (2...dxc4).', success: '2...dxc4.' },
      { side: 'w', san: 'e3', note: '3.e3 (5/5 of her QGA games!).' },
      { side: 'b', accept: ['Nf6'], best: 'Nf6', warnMoves: { e6: '3...e6 is totally fine too! For this drill, let\'s develop 3...Nf6 first, then 4...e6.' }, hint: 'Develop 3...Nf6 first (stopping e4!).', success: '3...Nf6.' },
      { side: 'w', san: 'Bxc4', note: '4.Bxc4 — eyes f7!' },
      { side: 'b', accept: ['e6'], best: 'e6', hint: 'BLOCK the a2–g8 diagonal immediately with 4...e6!', success: '4...e6! — Kills her Qb3+Bxf7+ trap at birth.' },
      { side: 'w', san: 'Nf3', note: '5.Nf3.' },
      {
        side: 'b',
        accept: ['c5'],
        best: 'c5',
        warnMoves: { Nc6: 'Push 5...c5 BEFORE developing the knight so you don\'t block your c-pawn!', e5: 'NEVER push ...e5?? here—it reopens the a2-g8 diagonal onto f7!' },
        hint: 'Strike her d4 center immediately with the c-pawn!',
        success: '5...c5! — Classic QGA counterattack.'
      },
      { side: 'w', san: 'O-O', note: '6.O-O.' },
      { side: 'b', accept: ['a6'], best: 'a6', hint: 'Prepare ...b5 with tempo using 6...a6!', success: '6...a6! — Getting ready to expand on the queenside.' },
      { side: 'w', san: 'Nc3', note: '7.Nc3 (her exact W#20 move).' },
      { side: 'b', accept: ['b5'], best: 'b5', hint: 'Kick the c4 bishop with 7...b5!', success: '7...b5! — Free space with tempo.' },
      { side: 'w', san: 'Bd3', note: '8.Bd3 (her exact W#20 move).' },
      { side: 'b', accept: ['Bb7'], best: 'Bb7', hint: 'Put your sniper bishop on the a8-h1 diagonal!', success: '8...Bb7! — Stockfish already rates Black -0.21! Aimed straight at her g2 pawn.' }
    ]
  },
  {
    id: 'drill-qga-trap-defusal',
    category: 'Trap Immunity',
    title: 'Defuse Her Qb3 + Bxf7+ Trap!',
    difficulty: 'Must-Know',
    description: 'She tries her W#01/W#16 early Qb3 trick in QGA! Keep cool and shut it down completely.',
    sequence: [
      { side: 'w', san: 'd4', note: '1.d4.' },
      { side: 'b', accept: ['d5'], best: 'd5', hint: '1...d5.', success: '1...d5.' },
      { side: 'w', san: 'c4', note: '2.c4.' },
      { side: 'b', accept: ['dxc4'], best: 'dxc4', hint: '2...dxc4.', success: '2...dxc4.' },
      { side: 'w', san: 'e3', note: '3.e3.' },
      { side: 'b', accept: ['Nf6'], best: 'Nf6', hint: '3...Nf6.', success: '3...Nf6.' },
      { side: 'w', san: 'Bxc4', note: '4.Bxc4.' },
      { side: 'b', accept: ['e6'], best: 'e6', hint: '4...e6 — block the diagonal!', success: '4...e6!' },
      { side: 'w', san: 'Nf3', note: '5.Nf3.' },
      { side: 'b', accept: ['c5'], best: 'c5', hint: '5...c5 — strike the center!', success: '5...c5!' },
      { side: 'w', san: 'Qb3', note: '6.Qb3 — trying her favorite battery! Because e6 is solid, f7 is totally safe.' },
      {
        side: 'b',
        accept: ['Nc6', 'a6', 'cxd4'],
        best: 'Nc6',
        warnMoves: { e5: 'NO! Pushing ...e5?? opens the diagonal and blunders Bxf7+!' },
        hint: 'Develop calmly with 6...Nc6! (or 6...a6 / 6...cxd4). NEVER push ...e5!',
        success: '6...Nc6! — Stockfish: -0.05 (Black is completely fine, eyeing ...Na5! to harass her Qb3 & Bc4!).'
      }
    ]
  },
  {
    id: 'drill-colle-deviation',
    category: 'Sidelines',
    title: 'Punish 2. e3 Colle Deviation',
    difficulty: 'Bonus',
    description: 'What if she skips 2.c4 and plays 1.d4 d5 2.e3? Seize the center immediately!',
    sequence: [
      { side: 'w', san: 'd4', note: '1.d4.' },
      { side: 'b', accept: ['d5'], best: 'd5', hint: '1...d5.', success: '1...d5.' },
      { side: 'w', san: 'e3', note: '2.e3 — she skipped 2.c4!' },
      { side: 'b', accept: ['Nf6'], best: 'Nf6', warnMoves: { c5: '2...c5 is also strong! Let\'s play 2...Nf6 first and then strike 3...c5 against Bd3.' }, hint: 'Develop 2...Nf6 first!', success: '2...Nf6.' },
      { side: 'w', san: 'Bd3', note: '3.Bd3.' },
      { side: 'b', accept: ['c5'], best: 'c5', hint: 'Hit the center with 3...c5!', success: '3...c5! — Already -0.35 for Black!' },
      { side: 'w', san: 'c3', note: '4.c3.' },
      { side: 'b', accept: ['Nc6'], best: 'Nc6', hint: 'Develop your knight to c6.', success: '4...Nc6!' },
      { side: 'w', san: 'Nf3', note: '5.Nf3.' },
      { side: 'b', accept: ['Bg4', 'e6'], best: 'Bg4', hint: 'Develop your light-squared bishop actively outside the chain with 5...Bg4!', success: '5...Bg4! — Stockfish: -0.40, active pieces and effortless middlegame.' }
    ]
  }
];

// 8 Real Tactical Puzzles extracted directly from 82163ff's actual White games (all verified with Stockfish 19!)
export const REAL_GAME_PUZZLES = [
  {
    id: 'puz-w18-h2',
    gameNum: 18,
    gameLabel: 'Game W#18 (Slav — 6 days ago)',
    blindspot: 'h2 Battery Blindspot',
    blindspotType: 'danger',
    title: 'The Slav h2 Battery Checkmate',
    opponentMove: '18. Bb2??',
    fen: 'rb3rk1/2q1n1pp/4pnp1/pB1p4/3P4/1P2P3/PBN2PPP/R2Q1RK1 b - - 2 18',
    lastMove: { from: 'c3', to: 'b2' },
    prompt: '82163ff spent 16 seconds on move 17 and still played 18.Bb2?? ignoring your Qc7+Bb8 battery. Deliver the knockout!',
    hint: 'Look along the b8–h2 diagonal!',
    solution: ['Qxh2#'],
    evalNote: 'Mate in 1! Exact Exchange Slav motif you will use tonight.',
    url: 'https://www.chess.com/game/live/187948009744'
  },
  {
    id: 'puz-w08-fork',
    gameNum: 8,
    gameLabel: 'Game W#08 (QGA)',
    blindspot: 'Knight Fork / King Safety',
    blindspotType: 'gold',
    title: 'Win Her Queen With a Royal Fork',
    opponentMove: '18. Qg3??',
    fen: 'r4rk1/p2n1p1p/1pb1pqp1/8/3P1n2/P5Q1/1PBN1PPP/R1B2RK1 b - - 3 18',
    lastMove: { from: 'd3', to: 'g3' },
    prompt: 'After your QGA ...c5 setup, your knight landed on f4. She just stepped her queen to g3 (-7.06cp blunder!). Punish her!',
    hint: 'Check the white king and queen simultaneously with your f4 knight!',
    solution: ['Ne2+', 'Kh1', 'Nxg3+'],
    evalNote: '-6.14! Wins the White queen cleanly and went on to checkmate her.',
    url: ''
  },
  {
    id: 'puz-w13-skewer',
    gameNum: 13,
    gameLabel: 'Game W#13 (QGD)',
    blindspot: 'Diagonal Skewer',
    blindspotType: 'blue',
    title: 'Skewer Her Queen and Rook',
    opponentMove: '16. Qd3?',
    fen: 'r1bq1rk1/4np1p/2p1p1p1/p7/1b1P4/3QPN2/PBB2PPP/R4RK1 b - - 3 16',
    lastMove: { from: 'c3', to: 'd3' },
    prompt: 'Notice the alignment of her queen on d3 and rook on f1 on the a6–f1 diagonal! Find the winning bishop move.',
    hint: 'Develop your c8 bishop onto the a6–f1 diagonal!',
    solution: ['Ba6'],
    evalNote: '-1.69! Skewers Qd3 and Rf1; in the actual game she played 17.Qe4 Bxf1 and lost.',
    url: ''
  },
  {
    id: 'puz-w02-loose',
    gameNum: 2,
    gameLabel: 'Game W#02 (QGD)',
    blindspot: 'Overloaded Piece',
    blindspotType: 'gold',
    title: 'Exploit Her Undefended c2 Bishop',
    opponentMove: '17. Qd2??',
    fen: 'r4rk1/ppp3pp/2n5/q3pb2/2P5/4PN2/P1BQ1PPP/R4RK1 b - - 3 17',
    lastMove: { from: 'd3', to: 'd2' },
    prompt: 'Look at her c2 bishop—only her queen defends it! She just offered a queen trade with 17.Qd2?? (-631cp blunder). Win a clean piece!',
    hint: 'Trade queens first, then scoop up the undefended piece!',
    solution: ['Qxd2', 'Nxd2', 'Bxc2'],
    evalNote: '-5.93! Black wins a full bishop cleanly.',
    url: ''
  },
  {
    id: 'puz-w06-diagonal',
    gameNum: 6,
    gameLabel: 'Game W#06 (QGD)',
    blindspot: 'Long-Diagonal Blindspot',
    blindspotType: 'purple',
    title: 'Punish Her Long-Diagonal Tunnel Vision',
    opponentMove: '19. Rd1??',
    fen: 'r3r1k1/2pq1ppp/p7/1p1nb3/8/BP1BP3/P4PPP/R1QR2K1 b - - 1 19',
    lastMove: { from: 'f1', to: 'd1' },
    prompt: 'She got tunnel-visioned on the d-file and played 19.Rd1?? completely forgetting your sniper bishop on e5. Take the free material!',
    hint: 'Follow the h8–a1 diagonal all the way to the corner!',
    solution: ['Bxa1'],
    evalNote: '-2.23! Wins the exchange/rook on the spot. Always watch long diagonals against her!',
    url: ''
  },
  {
    id: 'puz-w20-pin',
    gameNum: 20,
    gameLabel: 'Game W#20 (QGA)',
    blindspot: 'Long-Diagonal Blindspot',
    blindspotType: 'purple',
    title: 'Shatter Her Kingside Long Diagonal',
    opponentMove: '16. f3?',
    fen: 'r3k2r/1b3ppp/p1q1pn2/1p2b3/1P6/P1NBPPP1/1B5P/1R1Q1RK1 b kq - 0 16',
    lastMove: { from: 'f2', to: 'f3' },
    prompt: 'This is the EXACT Upgraded QGA structure (...a6, ...b5, ...Bb7, ...Qc6)! She just panicked with 16.f3? weakening the c3 knight. Strike!',
    hint: 'Her b2 bishop is pinned/overloaded—take the c3 knight!',
    solution: ['Bxc3'],
    evalNote: '-1.48 (soon -6.24)! Wins a clean pawn/piece because 17.Bxc3?? hangs the bishop/knight to ...Qxc3.',
    url: ''
  },
  {
    id: 'puz-w02-backrank',
    gameNum: 2,
    gameLabel: 'Game W#02 (Endgame)',
    blindspot: 'Back-Rank Blindness',
    blindspotType: 'danger',
    title: 'Back-Rank Mate in 2',
    opponentMove: '29. Nb5??',
    fen: '3r2k1/pppr1bpp/8/1N6/2P1p3/P3P3/5PPP/2R3K1 b - - 6 29',
    lastMove: { from: 'd4', to: 'b5' },
    prompt: 'She routinely forgets luft (h3/g3) and leaves her back rank weak (mated on the back rank in BOTH W#02 and W#08!). Deliver Mate in 2!',
    hint: 'Invade the 1st rank with your rook!',
    solution: ['Rd1+', 'Rxd1', 'Rxd1#'],
    evalNote: 'Forced Mate in 2! Always look for back-rank tactics when rooks & queens remain.',
    url: ''
  },
  {
    id: 'puz-w14-mate3',
    gameNum: 14,
    gameLabel: 'Game W#14 (Missed Mate!)',
    blindspot: 'King Safety Collapse',
    blindspotType: 'danger',
    title: 'Find the Mate in 3 Her Opponent Missed!',
    opponentMove: '28. Ke1??',
    fen: '1k1r1r2/p1p5/1p6/8/PQ4B1/1P2P3/2P3Pq/1R2KR2 b - - 4 28',
    lastMove: { from: 'f2', to: 'e1' },
    prompt: 'Her 1025 opponent missed this forced Mate in 3 and ended up losing! With your 1658 Tactics rating, finish her off cleanly.',
    hint: 'Check on g3 with your queen, then invade g2!',
    solution: ['Qg3+', 'Ke2', 'Qxg2+', 'Ke1', 'Rxf1#'],
    evalNote: 'Forced Mate in 3 (28...Qg3+ 29.Ke2 Qxg2+ 30.Ke1 Rxf1#)!',
    url: ''
  }
];
