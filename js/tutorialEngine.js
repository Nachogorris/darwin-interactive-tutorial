/* ==========================================================================
   Progressive 7-Scene State Machine & Official Rulebook Scoring Engine
   In the Footsteps of Darwin — 5-Minute Visual Onboarding
   ========================================================================== */

window.DARWIN_ENGINE = (function () {
  const D = window.DARWIN_DATA;

  function createEmptyGrid() {
    return Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => []));
  }

  function createInitialState(playerCount) {
    return {
      playerCount: playerCount || 4,
      // 7 distinct progressive scenes:
      // 'cover' | 'setup' | 'turn_loop' | 'guide_power' | 'pub_charts' | 'stack_lab' | 'score_ledger'
      scene: 'cover',
      completedScenes: {},
      startedAt: null,
      elapsedSeconds: 0,

      // Scene 1: Progressive visual setup steps (0..4)
      setupStep: 0,
      setupShipPlaced: false,
      setupPoolsPlaced: false,
      setupTilesDealt: false,
      setupNotebookOpen: false,

      // Journey Board
      beaglePos: 1, // N2
      journeyGrid: [[null, null, null], [null, null, null], [null, null, null]],
      drawDeck: [],
      theoryDisplay: [],
      vacatedCell: null, // { r, c, d }
      showStepStones: false,

      // Naturalist Notebook
      notebook: createEmptyGrid(),
      characters: [],
      guides: 0,
      compasses: 0,
      publications: 0,
      completedLines: {},
      theories: [],
      hasDarwinToken: false,

      // Sub-step state
      subStep: null,
      guideMode: null, // null | 'sail'
      usedGuideThisTurn: false,
      usedGuideType: null, // null | 'sail' | 'probe'
      sharedPileCount: (playerCount || 4) * 12,
      probeJustHappened: false,
      lastDrafted: null,
      quiz1Solved: false,
      quiz2Solved: false,
      highlightQuarter: null,
      activeScoreFocus: null, // 'discoveries'|'charts'|'publications'|'theory-0'|'theory-1'|'darwin'
      feedback: null
    };
  }

  function tileCountInfo(n) {
    const drawTiles = n * 12;
    return { players: n, drawTiles, boardTiles: 9, total: drawTiles + 9, unused: 69 - (drawTiles + 9) };
  }

  function makeStartingJourneyGrid() {
    return [
      [D.getTileById('charles_darwin'), D.getTileById('coral_snake'),    D.getTileById('toucan')],
      [D.getTileById('red_kangaroo'),   D.getTileById('saltwater_croc'), D.getTileById('moose')],
      [D.getTileById('giant_panda'),    D.getTileById('japanese_crane'), D.getTileById('burying_beetle')]
    ];
  }

  function makeDrawDeck() {
    return [
      D.getTileById('african_elephant'),
      D.getTileById('black_mamba'),
      D.getTileById('monarch_butterfly'),
      D.getTileById('bengal_tiger'),
      D.getTileById('tsetse_fly'),
      D.getTileById('ostrich'),
      D.getTileById('emu'),
      D.getTileById('conrad_martens')
    ];
  }

  // ---- Scene Transitions ----
  function enterSetup(state) {
    state.scene = 'setup';
    state.setupStep = 0;
    state.setupShipPlaced = false;
    state.setupPoolsPlaced = false;
    state.setupTilesDealt = false;
    state.setupNotebookOpen = false;
    state.beaglePos = 1;
    state.journeyGrid = [[null,null,null],[null,null,null],[null,null,null]];
    state.theoryDisplay = [];
    state.notebook = createEmptyGrid();
    state.characters = [];
    state.guides = 0;
    state.compasses = 0;
    state.publications = 0;
    state.completedLines = {};
    state.theories = [];
    state.hasDarwinToken = false;
    state.vacatedCell = null;
    state.highlightQuarter = null;
    state.feedback = null;
  }

  function advanceSetupStep(state) {
    const info = tileCountInfo(state.playerCount);
    if (state.setupStep === 0) {
      state.setupShipPlaced = true;
      state.beaglePos = 1; // N2
      state.setupStep = 1;
      state.feedback = { type: 'ok', text: 'HMS Beagle docked on N2!' };
    } else if (state.setupStep === 1) {
      state.setupPoolsPlaced = true;
      state.setupStep = 2;
      state.feedback = { type: 'ok', text: 'Guides, Publications (+5 VP) and Compasses placed on the board.' };
    } else if (state.setupStep === 2) {
      state.setupTilesDealt = true;
      state.journeyGrid = makeStartingJourneyGrid();
      state.drawDeck = makeDrawDeck();
      state.sharedPileCount = info.drawTiles;
      state.setupStep = 3;
      state.feedback = { type: 'ok', text: `9 face-up tiles dealt on the grid + ${info.drawTiles} tiles in shared communal draw piles!` };
    } else if (state.setupStep === 3) {
      state.setupNotebookOpen = true;
      state.theories = [D.getTheoryById('ch10')];
      state.theoryDisplay = [D.getTheoryById('ch16'), D.getTheoryById('ch1'), D.getTheoryById('ch14')];
      state.guides = 1;
      state.hasDarwinToken = true;
      state.setupStep = 4;
      state.completedScenes.setup = true;
      state.feedback = { type: 'ok', text: 'Notebook ready: 1 Theory (top-right), 1 Guide (bottom-left), 3 board Theories & Darwin Token (+2 VP)!' };
    }
  }

  function enterTurnLoop(state) {
    state.scene = 'turn_loop';
    state.setupShipPlaced = true;
    state.setupPoolsPlaced = true;
    state.setupTilesDealt = true;
    state.setupNotebookOpen = true;
    state.beaglePos = 1; // N2
    state.journeyGrid = makeStartingJourneyGrid();
    state.drawDeck = makeDrawDeck();
    state.notebook = createEmptyGrid();
    state.characters = [];
    state.guides = 1;
    state.compasses = 0;
    state.publications = 0;
    state.completedLines = {};
    state.theories = [D.getTheoryById('ch10')];
    state.theoryDisplay = [D.getTheoryById('ch16'), D.getTheoryById('ch1'), D.getTheoryById('ch14')];
    state.hasDarwinToken = true;
    state.vacatedCell = null;
    state.showStepStones = false;
    state.highlightQuarter = null;
    state.subStep = 'r1_draft';
    state.feedback = null;
  }

  function enterGuidePower(state) {
    state.scene = 'guide_power';
    state.setupShipPlaced = true;
    state.setupPoolsPlaced = true;
    state.setupTilesDealt = true;
    state.setupNotebookOpen = true;
    if (countAllNotebookTiles(state) === 0) {
      state.journeyGrid = makeStartingJourneyGrid();
      state.drawDeck = makeDrawDeck();
      state.notebook = createEmptyGrid();
      placeTileInternal(state, D.getTileById('japanese_crane'), true);
      state.journeyGrid[2][1] = state.drawDeck.shift();
      state.beaglePos = 4; // E2
      state.theories = [D.getTheoryById('ch10')];
      state.theoryDisplay = [D.getTheoryById('ch16'), D.getTheoryById('ch1'), D.getTheoryById('ch14')];
      state.hasDarwinToken = true;
    }
    state.guides = Math.max(1, state.guides);
    state.sharedPileCount = Math.max(12, state.playerCount * 12 - 1);
    state.vacatedCell = null;
    state.showStepStones = false;
    state.guideMode = null;
    state.usedGuideThisTurn = false;
    state.usedGuideType = null;
    state.probeJustHappened = false;
    state.highlightQuarter = null;
    state.subStep = 'r2_draft';
    state.feedback = null;
  }

  function primeMidGameNotebook(state) {
    state.setupShipPlaced = true;
    state.setupPoolsPlaced = true;
    state.setupTilesDealt = true;
    state.setupNotebookOpen = true;
    state.notebook = createEmptyGrid();
    placeTileInternal(state, D.getTileById('ostrich'), true);          // row 0 col 1 (Africa Bird, 1 VP)
    placeTileInternal(state, D.getTileById('japanese_crane'), true);   // row 0 col 2 (Asia Bird, 3 VP)
    placeTileInternal(state, D.getTileById('emu'), true);              // row 0 col 3 (Oceania Bird, Guide)
    placeTileInternal(state, D.getTileById('armadillo_lizard'), true); // row 2 col 1 (Africa Reptile, Chart)
    placeTileInternal(state, D.getTileById('saltwater_croc'), true);   // row 2 col 3 (Oceania Reptile, Chart)
    placeTileInternal(state, D.getTileById('giant_panda'), true);      // row 1 col 2 (Asia Mammal, 2 VP + Crown)

    state.characters = [D.getTileById('conrad_martens')]; // +1 Chart & +1 Guide
    state.guides = 1;
    state.compasses = 2;
    state.publications = 0;
    state.completedLines = {};
    state.hasDarwinToken = false;
    state.theories = [D.getTheoryById('ch10')];
    state.theoryDisplay = [D.getTheoryById('ch16'), D.getTheoryById('ch1'), D.getTheoryById('ch14')];

    // Beagle at N3 faces Col 2 with Toucan at (1,2, d=2); drafting Toucan legally sails N3+2 -> E2 (facing Imperial Eagle at 1,1!)
    state.beaglePos = 2; // N3
    state.journeyGrid = [
      [D.getTileById('burying_beetle'), D.getTileById('coral_snake'),    D.getTileById('african_elephant')],
      [D.getTileById('red_kangaroo'),   D.getTileById('imperial_eagle'), D.getTileById('toucan')],
      [D.getTileById('bengal_tiger'),   D.getTileById('tsetse_fly'),     D.getTileById('black_mamba')]
    ];
    state.drawDeck = [D.getTileById('monarch_butterfly'), D.getTileById('moose'), D.getTileById('robert_mccormick')];
    state.vacatedCell = null;
    state.guideMode = null;
    state.highlightQuarter = null;
  }

  function enterPubCharts(state) {
    primeMidGameNotebook(state);
    state.scene = 'pub_charts';
    state.subStep = 'r3_pub_draft';
    state.feedback = null;
  }

  function enterStackLab(state) {
    if (!state.completedLines['row-0']) {
      primeMidGameNotebook(state);
      placeTileInternal(state, D.getTileById('toucan'), false);
      state.journeyGrid[1][2] = state.drawDeck.shift() || D.getTileById('moose');
      state.beaglePos = 4; // E2 (legally N3 + 2 CW)
    }
    state.scene = 'stack_lab';
    state.subStep = 'r4_stack_draft';
    state.quiz1Solved = false;
    state.quiz2Solved = false;
    state.highlightQuarter = null;
    state.feedback = null;
  }

  function enterScoreLedger(state) {
    if (state.notebook[0][2].length < 2) {
      enterStackLab(state);
      placeTileInternal(state, D.getTileById('imperial_eagle'), false);
      if (state.theories.length < 2) state.theories.push(D.getTheoryById('ch16'));
    }
    state.scene = 'score_ledger';
    state.subStep = 'done';
    state.vacatedCell = null;
    state.highlightQuarter = null;
    state.activeScoreFocus = 'theory-0';
    state.completedScenes.score_ledger = true;
    state.feedback = null;
  }

  function countAllNotebookTiles(state) {
    let n = state.characters.length;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) n += state.notebook[r][c].length;
    return n;
  }

  function getFacingLine(beaglePos) {
    return D.TRACK[beaglePos].line;
  }

  function placeTileInternal(state, tile, silent) {
    const events = [];
    if (tile.type === 'character') {
      if (state.characters.length < 3) state.characters.push(tile);
      if (tile.bonus === 'darwin_char') {
        if (state.theories.length < 6 && state.theoryDisplay.length > 0) {
          state.theories.push(state.theoryDisplay.shift());
          state.theoryDisplay.push(D.getTheoryById('ch15'));
          events.push('+1 Theory');
        }
        if (state.guides < 2) { state.guides++; events.push('+1 Guide'); }
      } else if (tile.bonus === 'martens_char') {
        if (state.guides < 2) { state.guides++; events.push('+1 Guide'); }
        events.push('+1 Chart');
      } else if (tile.bonus === 'mccormick_char') {
        if (state.guides < 2) { state.guides++; events.push('+1 Guide'); }
        events.push('+4 Discovery VP');
      }
      return { events };
    }

    const r = D.CLASSES.findIndex(x => x.id === tile.animalClass);
    const c = D.CONTINENTS.findIndex(x => x.id === tile.continent);
    state.notebook[r][c].push(tile);

    if (tile.bonus === 'compass' && state.compasses < 5) { state.compasses++; events.push('+1 Compass'); }
    if (tile.bonus === 'guide' && state.guides < 2) { state.guides++; events.push('+1 Guide'); }
    if (tile.crown) { state.hasDarwinToken = true; events.push('Darwin Token (+2 VP)'); }

    if (!silent) {
      const rowKey = 'row-' + r;
      if (!state.completedLines[rowKey] && state.notebook[r].every(st => st.length > 0)) {
        state.completedLines[rowKey] = true;
        state.publications++;
        events.push(`Publication (+5 VP)`);
      }
      const colKey = 'col-' + c;
      if (!state.completedLines[colKey] && [0,1,2,3].every(rr => state.notebook[rr][c].length > 0)) {
        state.completedLines[colKey] = true;
        state.publications++;
        events.push(`Publication (+5 VP)`);
      }
    }
    return { events };
  }

  // ---- Interactive Click Handlers ----
  function handleGridTileClick(state, r, c) {
    // Allow tapping the grid during Setup step 2 to deal tiles!
    if (state.scene === 'setup' && state.setupStep === 2) {
      advanceSetupStep(state);
      return;
    }

    const tile = state.journeyGrid[r][c];
    if (!tile) return;

    const line = getFacingLine(state.beaglePos);
    const match = line.find(pt => pt.r === r && pt.c === c);
    if (!match) {
      state.feedback = { type: 'err', text: `Pick one of the 3 highlighted tiles directly facing the Beagle (${D.TRACK[state.beaglePos].label}).` };
      return;
    }

    if (state.scene === 'turn_loop' && state.subStep === 'r1_draft') {
      const res = placeTileInternal(state, tile, false);
      state.journeyGrid[r][c] = null;
      state.vacatedCell = { r, c, d: match.d };
      state.lastDrafted = { tile, d: match.d };
      state.showStepStones = true;
      state.subStep = 'r1_move';
      state.feedback = { type: 'ok', text: `Placed ${tile.name} (d = ${match.d})${res.events.length ? ' · ' + res.events.join(' · ') : ''}. Follow the numbered steps clockwise!` };
      return;
    }

    if (state.scene === 'guide_power' && state.subStep === 'r2_draft') {
      if (state.guideMode === 'sail') {
        state.feedback = { type: 'warn', text: 'Tap one of the 2 glowing gold spaces beside the Beagle to finish your Sail move first!' };
        return;
      }
      const res = placeTileInternal(state, tile, false);
      state.journeyGrid[r][c] = null;
      state.vacatedCell = { r, c, d: match.d };
      state.lastDrafted = { tile, d: match.d };
      state.showStepStones = true;
      state.subStep = 'r2_move';
      state.feedback = { type: 'ok', text: `Placed ${tile.name} (d = ${match.d})${res.events.length ? ' · ' + res.events.join(' · ') : ''}. Now sail ${match.d} clockwise!` };
      return;
    }

    if (state.scene === 'pub_charts' && state.subStep === 'r3_pub_draft') {
      if (tile.id !== 'toucan') {
        state.feedback = { type: 'warn', text: 'Tap the pulsing Keel-billed Toucan (America · Bird, d = 2) to finish the 4-Bird row!' };
        return;
      }
      const res = placeTileInternal(state, tile, false);
      state.journeyGrid[r][c] = null;
      state.beaglePos = D.advanceTrack(state.beaglePos, match.d); // N3 + 2 -> E2
      state.journeyGrid[r][c] = state.drawDeck.shift() || D.getTileById('moose');
      state.subStep = 'r3_done';
      state.completedScenes.pub_charts = true;
      state.feedback = { type: 'ok', text: `Row complete! ${res.events.join(' · ')} · Charts × Compasses = ${countVisibleCharts(state)} × ${state.compasses} = ${countVisibleCharts(state) * state.compasses} VP!` };
      return;
    }

    if (state.scene === 'stack_lab' && state.subStep === 'r4_stack_draft') {
      if (tile.id !== 'imperial_eagle') {
        state.feedback = { type: 'warn', text: 'Tap the pulsing Imperial Eagle (Asia · Bird) to stack it onto your Japanese Crane!' };
        return;
      }
      placeTileInternal(state, tile, false);
      state.journeyGrid[r][c] = state.drawDeck.shift() || D.getTileById('robert_mccormick');
      state.subStep = 'r4_pick_theory';
      state.highlightQuarter = 'TR';
      state.feedback = { type: 'ok', text: 'Stacked! Tap any crimson Theory ribbon on the right to claim it.' };
    }
  }

  function handleTrackClick(state, targetIdx) {
    // Setup Step 0: tapping N2 docks the Beagle directly!
    if (state.scene === 'setup' && state.setupStep === 0 && targetIdx === 1) {
      advanceSetupStep(state);
      return;
    }

    // Sail Guide (±1)
    if (state.scene === 'guide_power' && state.subStep === 'r2_draft' && state.guideMode === 'sail') {
      const fwd = D.advanceTrack(state.beaglePos, 1);
      const bwd = D.advanceTrack(state.beaglePos, -1);
      if (targetIdx === fwd || targetIdx === bwd) {
        state.beaglePos = targetIdx;
        state.guides = Math.max(0, state.guides - 1);
        state.guideMode = null;
        state.usedGuideThisTurn = true;
        state.usedGuideType = 'sail';
        state.probeJustHappened = false;
        state.feedback = { type: 'ok', text: `Sailed to ${D.TRACK[targetIdx].label}! Now draft a tile from your new facing line.` };
      } else {
        state.feedback = { type: 'err', text: `Sail moves ±1 space only: tap ${D.TRACK[bwd].label} or ${D.TRACK[fwd].label}.` };
      }
      return;
    }

    // Mandatory clockwise ship sailing
    if ((state.scene === 'turn_loop' && state.subStep === 'r1_move') || (state.scene === 'guide_power' && state.subStep === 'r2_move')) {
      if (!state.vacatedCell) return;
      const expected = D.advanceTrack(state.beaglePos, state.vacatedCell.d);
      if (targetIdx === expected) {
        const old = state.vacatedCell;
        state.beaglePos = expected;
        state.journeyGrid[old.r][old.c] = state.drawDeck.shift() || D.getTileById('ostrich');
        state.sharedPileCount = Math.max(0, state.sharedPileCount - 1);
        state.vacatedCell = null;
        state.showStepStones = false;
        state.probeJustHappened = false;
        if (state.scene === 'turn_loop') {
          state.subStep = 'r1_done';
          state.completedScenes.turn_loop = true;
          state.feedback = { type: 'ok', text: `HMS Beagle sailed ${old.d} CW → ${D.TRACK[expected].label} and grid refilled!` };
        } else {
          state.subStep = 'r2_done';
          state.completedScenes.guide_power = true;
          state.feedback = { type: 'ok', text: `Great habit! Always sail the Beagle ${old.d} CW even after spending a Guide.` };
        }
      } else {
        const ccw = D.advanceTrack(state.beaglePos, -state.vacatedCell.d);
        state.feedback = {
          type: 'err',
          text: targetIdx === ccw
            ? 'Wrong direction — follow the clockwise arrows around the border!'
            : `Count ${state.vacatedCell.d} step${state.vacatedCell.d > 1 ? 's' : ''} clockwise to ${D.TRACK[expected].label}.`
        };
      }
    }
  }

  function triggerGuideSail(state) {
    if (state.guides < 1 || state.usedGuideThisTurn) return;
    state.guideMode = 'sail';
    state.feedback = null;
  }

  function triggerGuideProbe(state) {
    if (state.guides < 1 || state.usedGuideThisTurn) return;
    state.guideMode = null;
    state.guides = Math.max(0, state.guides - 1);
    state.usedGuideThisTurn = true;
    state.usedGuideType = 'probe';
    state.probeJustHappened = true;
    // Return 3 facing tiles to bottom of communal draw pile, then draw 3 fresh replacements (net pile count stays identical!)
    const line = getFacingLine(state.beaglePos);
    line.forEach(pt => {
      const oldTile = state.journeyGrid[pt.r][pt.c];
      if (oldTile) state.drawDeck.push(oldTile);
      state.journeyGrid[pt.r][pt.c] = state.drawDeck.shift();
    });
    state.feedback = null;
  }

  function handleTheoryPick(state, idx) {
    if (state.scene !== 'stack_lab' || state.subStep !== 'r4_pick_theory') return;
    const picked = state.theoryDisplay[idx];
    if (!picked) return;
    if (state.theories.length < 6) state.theories.push(picked);
    state.theoryDisplay.splice(idx, 1, D.getTheoryById('ch15'));
    state.subStep = 'r4_quiz1';
    state.highlightQuarter = 'TR';
    state.feedback = { type: 'ok', text: `Claimed Chapter ${picked.numeral}! Now test how stacked tiles score.` };
  }

  function answerQuiz1(state, choice) {
    if (choice === '1') {
      state.quiz1Solved = true;
      state.subStep = 'r4_quiz2';
      state.feedback = { type: 'ok', text: '1 VP! Covered Discovery VP & Chart icons are ignored (claimed tokens stay!).' };
    } else {
      state.feedback = { type: 'err', text: 'Trap avoided! Stacked Discovery VP do NOT add up — only the TOP tile (1 VP) counts.' };
    }
  }

  function answerQuiz2(state, choice) {
    if (choice === '2') {
      state.quiz2Solved = true;
      state.subStep = 'r4_done';
      state.completedScenes.stack_lab = true;
      state.feedback = { type: 'ok', text: '2 animals (2 VP)! Chapters I–XII count ALL animals in the stack, including covered tiles!' };
    } else {
      state.feedback = { type: 'err', text: 'Classic trap! Chapters I–XII count covered animals underneath too — tap 2 animals!' };
    }
  }

  // ---- Official 5-Category Scoring Calculator ----
  function countVisibleCharts(state) {
    let charts = 0;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const st = state.notebook[r][c];
      if (st.length > 0 && st[st.length - 1].bonus === 'chart') charts++;
    }
    state.characters.forEach(ch => { if (ch.bonus === 'martens_char') charts++; });
    return charts;
  }

  function evaluateTheory(state, th) {
    let count = 0;
    const matchingCells = [];
    if (th.targetType === 'class') {
      const r = D.CLASSES.findIndex(x => x.id === th.target);
      for (let c = 0; c < 4; c++) {
        if (state.notebook[r][c].length > 0) { count += state.notebook[r][c].length; matchingCells.push(`${r},${c}`); }
      }
    } else if (th.targetType === 'continent') {
      const c = D.CONTINENTS.findIndex(x => x.id === th.target);
      for (let r = 0; r < 4; r++) {
        if (state.notebook[r][c].length > 0) { count += state.notebook[r][c].length; matchingCells.push(`${r},${c}`); }
      }
    } else if (th.targetType === 'quarter') {
      D.getQuarterCells(th.target).forEach(([r, c]) => {
        if (state.notebook[r][c].length > 0) { count += state.notebook[r][c].length; matchingCells.push(`${r},${c}`); }
      });
    } else if (th.targetType === 'theories') {
      count = state.theories.length;
    } else if (th.targetType === 'publications') {
      count = state.publications;
    } else if (th.targetType === 'visible_guide') {
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
        const st = state.notebook[r][c];
        if (st.length > 0 && st[st.length - 1].bonus === 'guide') { count++; matchingCells.push(`${r},${c}`); }
      }
      state.characters.forEach(ch => {
        if (['darwin_char','martens_char','mccormick_char'].includes(ch.bonus)) count++;
      });
    } else if (th.targetType === 'visible_crown') {
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
        const st = state.notebook[r][c];
        if (st.length > 0 && st[st.length - 1].crown) { count++; matchingCells.push(`${r},${c}`); }
      }
    }
    return { count, vp: count * th.vpEach, matchingCells };
  }

  function calculateScores(state) {
    let discoveries = 0, coveredDiscIgnored = 0;
    const discoveryCells = [];
    const chartCells = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const st = state.notebook[r][c];
      if (st.length > 0) {
        const top = st[st.length - 1];
        if (top.vp > 0) { discoveries += top.vp; discoveryCells.push(`${r},${c}`); }
        if (top.bonus === 'chart') chartCells.push(`${r},${c}`);
        for (let i = 0; i < st.length - 1; i++) coveredDiscIgnored += st[i].vp || 0;
      }
    }
    state.characters.forEach(ch => { if (ch.bonus === 'mccormick_char') discoveries += 4; });

    const visibleCharts = countVisibleCharts(state);
    const chartVP = visibleCharts * state.compasses;
    const pubVP = state.publications * 5;
    const theoryBreakdown = state.theories.map(th => Object.assign({ theory: th }, evaluateTheory(state, th)));
    const theoriesVP = theoryBreakdown.reduce((a, b) => a + b.vp, 0);
    const darwinVP = state.hasDarwinToken ? 2 : 0;

    return {
      discoveries, coveredDiscIgnored, discoveryCells,
      visibleCharts, compasses: state.compasses, chartVP, chartCells,
      publications: state.publications, pubVP,
      theoryBreakdown, theoriesVP,
      darwinVP,
      total: discoveries + chartVP + pubVP + theoriesVP + darwinVP
    };
  }

  return {
    createInitialState, tileCountInfo,
    enterSetup, advanceSetupStep, enterTurnLoop, enterGuidePower,
    enterPubCharts, enterStackLab, enterScoreLedger,
    getFacingLine, handleGridTileClick, handleTrackClick,
    triggerGuideSail, triggerGuideProbe, handleTheoryPick,
    answerQuiz1, answerQuiz2, calculateScores
  };
})();
