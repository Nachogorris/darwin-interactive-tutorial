/* ==========================================================================
   Spotlight Coachmark Onboarding Renderer & Controller
   In the Footsteps of Darwin — Studio-Craft Interactive Companion
   Semi-transparent focus veil + anchored floating instruction square
   ========================================================================== */

(function () {
  const D = window.DARWIN_DATA;
  const I = window.DARWIN_ICONS;
  const E = window.DARWIN_ENGINE;

  let state = E.createInitialState(4);
  let timerHandle = null;
  let scoreIntroDismissed = false;
  let lastSpotlightKey = null;

  const $app = document.getElementById('appRoot');
  const $rail = document.getElementById('voyageRail');
  const $timer = document.getElementById('timerDisplay');
  const $modal = document.getElementById('refModal');
  const $modalTitle = document.getElementById('modalTitle');
  const $modalBody = document.getElementById('modalBody');

  const $spotLayer = document.getElementById('spotlightLayer');
  const $cTop = document.getElementById('curtainTop');
  const $cBot = document.getElementById('curtainBottom');
  const $cLeft = document.getElementById('curtainLeft');
  const $cRight = document.getElementById('curtainRight');
  const $spotRing = document.getElementById('spotRing');
  const $coach = document.getElementById('coachSquare');

  function startTimer() {
    if (timerHandle) return;
    state.startedAt = Date.now();
    timerHandle = setInterval(() => {
      state.elapsedSeconds = Math.floor((Date.now() - state.startedAt) / 1000);
      const m = Math.floor(state.elapsedSeconds / 60);
      const s = String(state.elapsedSeconds % 60).padStart(2, '0');
      $timer.textContent = `${m}:${s} / 5:00`;
    }, 1000);
  }

  function resetAll() {
    const p = state.playerCount;
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    state = E.createInitialState(p);
    scoreIntroDismissed = false;
    lastSpotlightKey = null;
    $timer.textContent = '0:00 / 5:00';
    render();
  }

  // ---- Top Voyage Progress Rail ----
  function renderRail() {
    const nodes = [
      { id: 'cover',        n: '0', lbl: 'Cover' },
      { id: 'setup',        n: '1', lbl: 'Setup' },
      { id: 'turn_loop',    n: '2', lbl: 'Turn & Ship' },
      { id: 'guide_power',  n: '3', lbl: 'Guides' },
      { id: 'pub_charts',   n: '4', lbl: 'Pubs & Charts' },
      { id: 'stack_lab',    n: '5', lbl: 'Stacks Lab' },
      { id: 'score_ledger', n: '6', lbl: 'Score & Play' }
    ];
    $rail.innerHTML = nodes.map(nd => {
      const cls = state.scene === nd.id ? 'active' : (state.completedScenes[nd.id] ? 'done' : '');
      return `<button class="voyage-node ${cls}" data-jump="${nd.id}">
        <span class="vn-dot">${state.completedScenes[nd.id] && state.scene !== nd.id ? '✓' : nd.n}</span>
        <span>${nd.lbl}</span>
      </button>`;
    }).join('');
  }

  // ---- Determine Current Step's Spotlight Target + Floating Coachmark Square ----
  function getActiveCoachConfig() {
    const info = E.tileCountInfo(state.playerCount);

    if (state.scene === 'cover') return null;

    if (state.scene === 'setup') {
      if (state.setupStep === 0) {
        return {
          key: 'setup-0', target: 'setup-n2', pad: 10, preferSide: 'right',
          seal: '1.1', title: 'Dock the HMS Beagle',
          bullets: [
            'Place the main <strong>Journey board</strong> in the centre of the table.',
            'Put the wooden <em>HMS Beagle</em> ship on <strong>N2</strong> (top-middle).',
            'The ship decides which 3 tiles you can pick on each turn.'
          ],
          hint: 'Tap N2 on the board',
          btn: `<button class="btn-navy" id="btnSetupAdvance">Place Ship →</button>`
        };
      }
      if (state.setupStep === 1) {
        return {
          key: 'setup-1', target: 'setup-pools', pad: 8, preferSide: 'right',
          seal: '1.2', title: 'Set Up the 3 Token Pools',
          bullets: [
            '<strong>Guides:</strong> helper tokens that let you change your tile choices.',
            '<strong>Publications:</strong> bonus books worth <strong>+5 points</strong> each.',
            '<strong>Compasses:</strong> multiply your golden <strong>Chart</strong> maps at game end.'
          ],
          eq: `${I.svgs.guide} ${I.svgs.publication} ${I.svgs.compass}`,
          hint: 'Tap the dishes',
          btn: `<button class="btn-navy" id="btnSetupAdvance">Fill Pools →</button>`
        };
      }
      if (state.setupStep === 2) {
        const boxLine = info.unused > 0
          ? `Leave the remaining <strong>${info.unused} tiles</strong> in the box.`
          : 'In a 5-player game, <strong>all 69 tiles</strong> are on the table.';
        return {
          key: 'setup-2', target: 'setup-grid', pad: 10, preferSide: 'right',
          seal: '1.3', title: 'Deal Shared Draw Piles &amp; Grid',
          bullets: [
            'Shuffle all Animal &amp; Character tiles together.',
            `Make <strong>${state.playerCount} face-down piles of 12 tiles</strong> (${info.drawTiles} total) — keep one near each player for easy reach, but all piles stay <strong>communal</strong> for everyone.`,
            'Place <strong>9 tiles</strong> face-up on the 3×3 grid. ' + boxLine
          ],
          hint: 'Tap the 3×3 grid',
          btn: `<button class="btn-navy" id="btnSetupAdvance">Deal 9 Tiles →</button>`
        };
      }
      if (state.setupStep === 3) {
        return {
          key: 'setup-3', target: 'setup-theories', pad: 10, preferSide: 'left',
          seal: '1.4', title: 'Notebooks, Theories &amp; First Player',
          bullets: [
            'Give each player a <strong>Notebook</strong>, <strong>1 Theory</strong> (red end-game goal, top-right) and <strong>1 Guide</strong> (bottom-left).',
            'Reveal <strong>3 face-up Theories</strong> on the right of the board.',
            'Give the <strong>Darwin Token (+2 points)</strong> to the starting player.'
          ],
          hint: 'Tap the Theory rack',
          btn: `<button class="btn-navy" id="btnSetupAdvance">Open Notebook →</button>`
        };
      }
      return {
        key: 'setup-4', target: 'setup-notebook', pad: 8, preferSide: 'top',
        seal: '✓', title: 'Your Table Is Ready!',
        bullets: [
          '<strong>Goal:</strong> score the most Victory Points (VP) after <strong>12 turns</strong> each.',
          'Check your notebook: <strong>1 Theory</strong> (top-right) &amp; <strong>1 Guide</strong> (bottom-left).',
          'Now let’s play one quick turn to learn the core rhythm!'
        ],
        btn: `<button class="btn-navy" data-jump="turn_loop">Play Round 1 →</button>`
      };
    }

    if (state.scene === 'turn_loop') {
      if (state.subStep === 'r1_draft') {
        return {
          key: 'r1-draft', target: 'turn-grid', pad: 10, preferSide: 'right',
          seal: '2.1', title: 'Pick 1 Tile Facing the Ship',
          bullets: [
            'On your turn, you may only pick <strong>1 of the 3 highlighted tiles</strong> directly in front of the ship.',
            'A tile’s distance (<strong>d=1, 2 or 3</strong>) decides how far the ship moves next.',
            'Try tapping <strong>Japanese Crane</strong> (worth 3 points, distance 3).'
          ],
          hint: 'Tap a highlighted tile'
        };
      }
      if (state.subStep === 'r1_move') {
        const d = state.vacatedCell.d;
        return {
          key: 'r1-move', target: 'turn-track', pad: 10, preferSide: 'right',
          seal: '2.2', title: `Move the Ship ${d} Space${d > 1 ? 's' : ''} Clockwise`,
          bullets: [
            'Your animal went onto its matching <strong>Class × Continent</strong> square in your notebook.',
            `Now move the <em>Beagle</em> <strong>${d} space${d > 1 ? 's' : ''} clockwise</strong> following the numbered steps.`,
            `Tap landing space <strong>#${d}</strong> to sail and refill the board.`
          ],
          hint: `Tap station #${d}`
        };
      }
      return {
        key: 'r1-done', target: 'turn-notebook', pad: 8, preferSide: 'top',
        seal: '✓', title: 'That’s a Complete Turn!',
        bullets: [
          '<strong>1.</strong> Pick 1 of the 3 tiles facing the ship &amp; place it in your notebook.',
          '<strong>2.</strong> Move the <em>Beagle</em> clockwise by that tile’s distance (1–3).',
          '<strong>3.</strong> Refill the empty space on the board.'
        ],
        btn: `<button class="btn-navy" data-jump="guide_power">Next: What Is a Guide? →</button>`
      };
    }

    if (state.scene === 'guide_power') {
      if (state.subStep === 'r2_draft' && !state.usedGuideThisTurn && state.guideMode !== 'sail') {
        return {
          key: 'r2-guide', target: 'guide-dock', pad: 8, preferSide: 'bottom',
          seal: '3.1', title: 'What Is a Guide?',
          bullets: [
            'A <strong>Guide</strong> is a helper token you can spend <em>before</em> picking a tile when you want better choices.',
            '<strong>Sail:</strong> move the ship 1 space forward or back to face a different row/column.',
            '<strong>Probe:</strong> return the 3 facing tiles to the <strong>bottom of any shared draw pile</strong> and draw 3 fresh replacements (works even in 5-player games!).'
          ],
          hint: 'Try SAIL or PROBE'
        };
      }
      if (state.subStep === 'r2_draft' && state.guideMode === 'sail') {
        return {
          key: 'r2-sail', target: 'turn-track', pad: 10, preferSide: 'right',
          seal: '3.2', title: 'Sail 1 Space for Better Tiles',
          bullets: [
            'You spent <strong>1 Guide</strong> to use <strong>Sail</strong>.',
            'Tap either glowing gold space beside the ship to face a new row or column.',
            'After moving, you will still take your normal turn.'
          ],
          hint: 'Tap a glowing space'
        };
      }
      if (state.subStep === 'r2_draft' && state.usedGuideThisTurn) {
        if (state.usedGuideType === 'probe') {
          return {
            key: 'r2-draft-probe', target: 'turn-grid', pad: 10, preferSide: 'right',
            seal: '3.2', title: 'Probe Complete — Pick a New Tile!',
            bullets: [
              'The 3 unwanted tiles went to the <strong>bottom of a shared draw pile</strong>, and 3 new tiles came from the communal supply.',
              'Notice the shared pile count stayed the same — Probe <strong>never</strong> uses up personal tiles and works in 2–5 player games.',
              'Now pick any of the <strong>3 highlighted tiles</strong>!'
            ],
            hint: 'Tap a facing tile'
          };
        }
        return {
          key: 'r2-draft', target: 'turn-grid', pad: 10, preferSide: 'right',
          seal: '3.2', title: 'Pick from Your New Choices',
          bullets: [
            'Your Guide opened a fresh line of 3 tiles!',
            'Pick any highlighted tile (<strong>Characters</strong> go in your left margin for instant bonuses).'
          ],
          hint: 'Tap a facing tile'
        };
      }
      if (state.subStep === 'r2_move') {
        const d = state.vacatedCell.d;
        return {
          key: 'r2-move', target: 'turn-track', pad: 10, preferSide: 'right',
          seal: '3.3', title: 'Don’t Forget to Move the Ship!',
          bullets: [
            'Even after using a Guide, you <strong>always</strong> finish your turn by sailing clockwise.',
            `Tap landing space <strong>#${d}</strong> to move the ship and refill the grid.`
          ],
          hint: `Tap station #${d}`
        };
      }
      return {
        key: 'r2-done', target: 'turn-notebook', pad: 8, preferSide: 'top',
        seal: '✓', title: 'Guides Mastered!',
        bullets: [
          'Gain more Guides by picking tiles with the blue <strong>Guide icon</strong>.',
          'Hold up to <strong>2 Guides</strong> at once, and spend at most <strong>1 per turn</strong>.'
        ],
        btn: `<button class="btn-navy" data-jump="pub_charts">Next: How to Score →</button>`
      };
    }

    if (state.scene === 'pub_charts') {
      if (state.subStep === 'r3_pub_draft') {
        return {
          key: 'r3-pub', target: 'toucan-tile', pad: 12, preferSide: 'left',
          seal: '4.1', title: 'Publications (+5 VP) &amp; Compasses',
          bullets: [
            'Filling all <strong>4 squares</strong> in any row or column earns a <strong>Publication (+5 points)</strong>.',
            'You already have 3 of 4 Birds—tap <strong>Keel-billed Toucan</strong> to complete the row!',
            'It also gives you a <strong>Compass</strong> and steals the <strong>Darwin Token (+2)</strong>.'
          ],
          hint: 'Tap Keel-billed Toucan'
        };
      }
      return {
        key: 'r3-done', target: 'turn-notebook', pad: 8, preferSide: 'top',
        seal: '✓', title: 'Publications, Charts &amp; Darwin Token',
        bullets: [
          '<strong>Publication (+5 VP):</strong> earned once per completed row or column.',
          '<strong>Charts × Compasses:</strong> at game end, multiply your Compasses by your visible Chart maps.',
          '<strong>Crown icon:</strong> immediately takes the <strong>Darwin Token (+2 VP)</strong>.'
        ],
        btn: `<button class="btn-navy" data-jump="stack_lab">Next: Stacking &amp; Theories →</button>`
      };
    }

    if (state.scene === 'stack_lab') {
      if (state.subStep === 'r4_stack_draft') {
        return {
          key: 'r4-stack', target: 'eagle-tile', pad: 12, preferSide: 'right',
          seal: '5.1', title: 'Stacking &amp; Theories (Key Rule!)',
          bullets: [
            'When you pick an animal whose square is <em>already filled</em>, <strong>stack</strong> it on top!',
            'Every time you stack, you immediately earn a <strong>Theory</strong> (a red bonus goal).',
            'Tap <strong>Imperial Eagle</strong> to stack it onto your <em>Japanese Crane</em>.'
          ],
          hint: 'Tap Imperial Eagle'
        };
      }
      if (state.subStep === 'r4_pick_theory') {
        return {
          key: 'r4-theory', target: 'theory-rack', pad: 10, preferSide: 'left',
          seal: '5.2', title: 'Choose a Bonus Theory',
          bullets: [
            'Each red <strong>Theory</strong> awards end-game points for a specific goal.',
            'Tap any of the <strong>3 face-up Theories</strong> on the right (hold up to 6).'
          ],
          hint: 'Tap any Theory ribbon'
        };
      }
      if (state.subStep === 'r4_quiz1') {
        return {
          key: 'r4-q1', target: 'microscope', pad: 10, preferSide: 'right',
          seal: '5.3', title: 'Quick Check 1: Printed Points',
          bullets: [
            '<em>Imperial Eagle</em> (1 VP) is now covering <em>Japanese Crane</em> (3 VP).',
            'Tap how many <strong>Discovery points</strong> this stack scores at the end.'
          ],
          hint: 'Answer in the X-Ray box'
        };
      }
      if (state.subStep === 'r4_quiz2') {
        return {
          key: 'r4-q2', target: 'stack-duo', pad: 10, preferSide: 'bottom',
          seal: '5.4', title: 'Quick Check 2: Theories on Stacks',
          bullets: [
            `<strong>Theory Chapter X</strong> carries the ${I.svgs.stackedAnimals} <strong>stacked-animals</strong> symbol (all animals in the top-right quarter).`,
            'Tap whether the <strong>covered</strong> Crane underneath still counts!'
          ],
          hint: 'Tap 1 or 2 animals'
        };
      }
      return {
        key: 'r4-done', target: 'microscope', pad: 10, preferSide: 'right',
        seal: '✓', title: 'Two Symbols to Remember',
        bullets: [
          `${I.svgs.stackedAnimals} <strong>12 Theories (Ch. I–XII):</strong> all eligible stacked animals count (including covered tiles).`,
          `${I.svgs.visibleEye} <strong>2 Theories (Ch. XIV Guides &amp; XVI Crowns):</strong> visible elements on top tiles only.`,
          `${I.svgs.visibleEye} <strong>Discovery VP &amp; Charts:</strong> visible top tiles only (claimed tokens stay).`
        ],
        btn: `<button class="btn-navy" data-jump="score_ledger">See Final Scoring →</button>`
      };
    }

    if (state.scene === 'score_ledger' && !scoreIntroDismissed) {
      return {
        key: 'score-intro', target: 'ledger-box', pad: 10, preferSide: 'right',
        seal: '★', title: 'How Final Scoring Works',
        bullets: [
          'After <strong>12 tiles each</strong>, add all 5 scoring categories.',
          'Tap any row on the left to highlight which notebook tiles earn those points.',
          'Tie-breaker: whoever has the most <strong>Theory</strong> points wins.'
        ],
        btn: `<button class="btn-navy" id="btnDismissSpotlight">Got it — Explore →</button>`
      };
    }

    return null;
  }

  // ---- Position the 4 Semi-Transparent Curtains + Floating Coachmark Square ----
  function hideSpotlight() {
    $spotLayer.classList.add('hidden');
    $coach.classList.add('hidden');
  }

  function updateSpotlight(shouldScroll) {
    // Don't show spotlight when a modal is open
    if (!$modal.classList.contains('hidden')) {
      hideSpotlight();
      return;
    }

    const cfg = getActiveCoachConfig();
    if (!cfg) {
      hideSpotlight();
      return;
    }

    const el = document.querySelector(`[data-spot="${cfg.target}"]`);
    if (!el || typeof el.getBoundingClientRect !== 'function') {
      hideSpotlight();
      return;
    }

    // Smoothly bring off-screen target into view on step transition
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let rect = el.getBoundingClientRect();
    if (shouldScroll && (rect.top < 110 || rect.bottom > vh - 30)) {
      if (typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => positionOverlayElements(el, cfg), 320);
      }
    }
    positionOverlayElements(el, cfg);
  }

  function positionOverlayElements(el, cfg) {
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = cfg.pad || 8;
    const topbarEl = document.querySelector('.topbar');
    const topFloor = topbarEl ? topbarEl.getBoundingClientRect().bottom : 0;

    const x = Math.max(4, rect.left - pad);
    const y = Math.max(topFloor + 4, rect.top - pad);
    const right = Math.min(vw - 4, rect.right + pad);
    const bottom = Math.min(vh - 4, rect.bottom + pad);
    const w = Math.max(0, right - x);
    const h = Math.max(0, bottom - y);

    // 4 curtains frame the exact bright interactive hole (starting below topbar so nav stays clickable!)
    $cTop.style.top = topFloor + 'px';
    $cTop.style.left = '0px';
    $cTop.style.width = vw + 'px';
    $cTop.style.height = Math.max(0, y - topFloor) + 'px';

    $cBot.style.top = bottom + 'px';
    $cBot.style.left = '0px';
    $cBot.style.width = vw + 'px';
    $cBot.style.height = Math.max(0, vh - bottom) + 'px';

    $cLeft.style.top = y + 'px';
    $cLeft.style.left = '0px';
    $cLeft.style.width = x + 'px';
    $cLeft.style.height = h + 'px';

    $cRight.style.top = y + 'px';
    $cRight.style.left = right + 'px';
    $cRight.style.width = Math.max(0, vw - right) + 'px';
    $cRight.style.height = h + 'px';

    $spotRing.style.top = y + 'px';
    $spotRing.style.left = x + 'px';
    $spotRing.style.width = w + 'px';
    $spotRing.style.height = h + 'px';
    $spotLayer.classList.remove('hidden');

    // Render Coachmark Square content (only show feedback box on current-step errors/warnings so new steps stay clean)
    const showFb = state.feedback && (state.feedback.type === 'err' || state.feedback.type === 'warn');
    const fbHtml = showFb
      ? `<div class="coach-sq-fb ${state.feedback.type}">${state.feedback.type === 'err' ? '✕' : '⛵'} ${state.feedback.text}</div>`
      : '';
    const bulletsHtml = cfg.bullets
      ? `<ul class="coach-bullets">${cfg.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`
      : '';
    $coach.innerHTML = `
      <div class="coach-arrow"></div>
      <div class="coach-sq-head">
        <div class="step-seal">${cfg.seal}</div>
        <h3 class="coach-sq-title">${cfg.title}</h3>
      </div>
      ${bulletsHtml}
      ${cfg.eq ? `<div class="coach-sq-eq">${cfg.eq}</div>` : ''}
      ${fbHtml}
      <div class="coach-sq-footer">
        ${cfg.hint ? `<span class="coach-tap-hint">✦ ${cfg.hint}</span>` : '<span></span>'}
        ${cfg.btn || ''}
      </div>
    `;
    $coach.classList.remove('hidden');

    // Measure coachmark square & pick best side without clipping viewport
    const cw = $coach.offsetWidth || 318;
    const ch = $coach.offsetHeight || 180;
    const gap = 16;

    const spaceRight = vw - right;
    const spaceLeft = x;
    const spaceBottom = vh - bottom;
    const spaceTop = y - topFloor;

    const order = [cfg.preferSide || 'right', 'right', 'left', 'bottom', 'top'];
    let chosen = 'center';
    for (const side of order) {
      if (side === 'right' && spaceRight >= cw + gap + 8) { chosen = 'right'; break; }
      if (side === 'left' && spaceLeft >= cw + gap + 8) { chosen = 'left'; break; }
      if (side === 'bottom' && spaceBottom >= ch + gap + 8) { chosen = 'bottom'; break; }
      if (side === 'top' && spaceTop >= ch + gap + 8) { chosen = 'top'; break; }
    }

    let cx = 12, cy = topFloor + 12;
    if (chosen === 'right') {
      cx = right + gap;
      cy = Math.min(Math.max(topFloor + 12, y), vh - ch - 12);
    } else if (chosen === 'left') {
      cx = x - cw - gap;
      cy = Math.min(Math.max(topFloor + 12, y), vh - ch - 12);
    } else if (chosen === 'bottom') {
      cx = Math.min(Math.max(12, x + (w - cw) / 2), vw - cw - 12);
      cy = bottom + gap;
    } else if (chosen === 'top') {
      cx = Math.min(Math.max(12, x + (w - cw) / 2), vw - cw - 12);
      cy = y - ch - gap;
    } else {
      // Fallback: anchor neatly at bottom-right corner without hiding spotlight centre
      cx = Math.max(12, vw - cw - 16);
      cy = Math.max(topFloor + 12, vh - ch - 16);
    }

    $coach.setAttribute('data-side', chosen);
    $coach.style.left = Math.round(cx) + 'px';
    $coach.style.top = Math.round(cy) + 'px';
  }

  // ---- SCENE 0: Victorian Emerald-Teal & Gold Cover ----
  function renderCover() {
    const info = E.tileCountInfo(state.playerCount);
    return `
      <section class="cover-book">
        <div class="cover-emblem">${I.svgs.chameleon}</div>
        <span class="cover-eyebrow">5-Minute Interactive Onboarding · Official Rules</span>
        <h1>In the Footsteps of Darwin</h1>
        <p class="cover-tagline">
          Prepare your real table step-by-step, play 4 rapid visual rounds, then close your screen for 12 rounds on the tabletop.
        </p>

        <div class="medallion-row">
          ${[2, 3, 4, 5].map(n => `
            <button class="medallion-btn ${state.playerCount === n ? 'selected' : ''}" data-players="${n}">
              <strong>${n} Players</strong>
              <span>${n * 12} + 9 = ${n * 12 + 9} tiles</span>
            </button>
          `).join('')}
        </div>

        <div class="cover-formula-strip">
          <span class="eq-pill">${info.drawTiles} shared draw tiles</span>
          <span>+</span>
          <span class="eq-pill">9 on grid</span>
          <span style="opacity:0.85; font-size:0.78rem;">${info.unused > 0 ? `(${info.unused} stay in box)` : '(all 69 tiles on the table)'}</span>
        </div>

        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button class="btn-gold-cta" id="btnBeginVoyage">Open Notebook &amp; Set Up →</button>
        </div>
      </section>
    `;
  }

  // ---- Journey Board Renderer ----
  function renderJourneyBoard(opts) {
    const o = opts || {};
    const line = E.getFacingLine(state.beaglePos);
    const inLineMap = {};
    line.forEach(pt => { inLineMap[`${pt.r},${pt.c}`] = pt.d; });

    const canDraft = (state.scene === 'turn_loop' && state.subStep === 'r1_draft')
      || (state.scene === 'guide_power' && state.subStep === 'r2_draft' && state.guideMode !== 'sail')
      || (state.scene === 'pub_charts' && state.subStep === 'r3_pub_draft')
      || (state.scene === 'stack_lab' && state.subStep === 'r4_stack_draft');
    const mustMoveShip = ((state.scene === 'turn_loop' && state.subStep === 'r1_move')
      || (state.scene === 'guide_power' && state.subStep === 'r2_move')) && state.vacatedCell;
    const isSailMode = state.scene === 'guide_power' && state.subStep === 'r2_draft' && state.guideMode === 'sail';
    const canPickTheory = state.scene === 'stack_lab' && state.subStep === 'r4_pick_theory';

    const sailFwd = D.advanceTrack(state.beaglePos, 1);
    const sailBwd = D.advanceTrack(state.beaglePos, -1);

    const stepMap = {};
    if (mustMoveShip && state.showStepStones) {
      for (let k = 1; k <= state.vacatedCell.d; k++) {
        stepMap[D.advanceTrack(state.beaglePos, k)] = k;
      }
    }

    function stationHtml(idx) {
      const st = D.TRACK[idx];
      const hasShip = state.setupShipPlaced && state.beaglePos === idx;
      let cls = 'track-station';
      const spotAttr = (state.scene === 'setup' && state.setupStep === 0 && idx === 1) ? 'data-spot="setup-n2"' : '';
      if (hasShip) cls += ' has-ship';
      if (state.scene === 'setup' && state.setupStep === 0 && idx === 1) {
        cls += ' pulse-target';
      } else if (isSailMode && (idx === sailFwd || idx === sailBwd)) {
        cls += ' sail-target';
      } else if (mustMoveShip && !hasShip) {
        cls += stepMap[idx] ? ' move-ready step-stone' : ' move-ready';
        if (stepMap[idx] === state.vacatedCell.d) cls += ' pulse-target';
      }
      const stepChip = stepMap[idx] ? `<span class="step-num-chip">${stepMap[idx]}</span>` : '';
      const sailChip = (isSailMode && (idx === sailFwd || idx === sailBwd))
        ? `<span class="step-num-chip">${idx === sailFwd ? '+1' : '-1'}</span>` : '';
      return `<button class="${cls}" ${spotAttr} data-track="${idx}" title="Station ${st.label}">
        ${stepChip}${sailChip}
        ${hasShip ? I.svgs.beagle : st.label}
        ${hasShip ? `<span class="st-code">${st.label}</span>` : ''}
      </button>`;
    }

    function cellHtml(r, c) {
      if (state.vacatedCell && state.vacatedCell.r === r && state.vacatedCell.c === c) {
        return `<div class="specimen-card vacated">
          <div class="vacated-disc">d=${state.vacatedCell.d}</div>
          <span style="font-size:0.62rem; font-weight:800; color:#8f2026; margin-top:4px;">Sail ${state.vacatedCell.d} CW ↻</span>
        </div>`;
      }
      const tile = state.journeyGrid[r][c];
      if (!tile) {
        const isDealTarget = state.scene === 'setup' && state.setupStep === 2;
        return `<div class="specimen-card empty ${isDealTarget ? 'pulse-target' : ''}" data-grid="${r},${c}">
          ${isDealTarget ? 'Tap to Deal' : '3×3'}
        </div>`;
      }
      const d = inLineMap[`${r},${c}`];
      let cls = 'specimen-card';
      let spotAttr = '';
      if (state.setupShipPlaced) {
        if (d) {
          cls += ' in-line';
          if (canDraft) cls += ' selectable';
        } else if (canDraft) {
          cls += ' dimmed';
        }
      }
      if (state.scene === 'turn_loop' && state.subStep === 'r1_draft' && r === 2 && c === 1) {
        cls += ' pulse-target';
      }
      if (state.scene === 'pub_charts' && state.subStep === 'r3_pub_draft' && tile.id === 'toucan') {
        cls += ' pulse-target';
        spotAttr = 'data-spot="toucan-tile"';
      }
      if (state.scene === 'stack_lab' && state.subStep === 'r4_stack_draft' && tile.id === 'imperial_eagle') {
        cls += ' pulse-target';
        spotAttr = 'data-spot="eagle-tile"';
      }

      const topRow = tile.type === 'character'
        ? `<div class="card-hdr"><span class="chip-char">CHARACTER</span></div>`
        : `<div class="card-hdr">${I.classIcon(tile.animalClass)}${I.continentIcon(tile.continent)}</div>`;

      return `<div class="${cls}" ${spotAttr} data-grid="${r},${c}" style="animation-delay:${(r * 3 + c) * 30}ms">
        ${d && state.setupShipPlaced ? `<span class="dist-tag">d=${d}</span>` : ''}
        ${topRow}
        <div class="specimen-art-wrap">
          ${I.specimenArt(tile.id)}
          <span class="card-title">${tile.name}</span>
          <span class="card-latin">${tile.type === 'character' ? tile.role : tile.latin}</span>
        </div>
        <div class="card-ftr">${I.bonusChip(tile)}</div>
      </div>`;
    }

    const showPools = !o.compact;
    const isPoolStep = state.scene === 'setup' && state.setupStep === 1;
    const sharedPilesHtml = `
      <div class="shared-piles-box ${state.setupTilesDealt ? '' : 'ghost'} ${state.probeJustHappened ? 'probe-flash' : ''}" title="Communal draw piles shared by all players">
        <span class="shared-piles-label">Shared Draw Piles</span>
        <div class="pile-stacks-visual">
          <div class="mini-draw-stack">Darwin</div>
          <div class="mini-draw-stack">Darwin</div>
        </div>
        <span class="shared-piles-sub"><strong>${state.setupTilesDealt ? state.sharedPileCount : E.tileCountInfo(state.playerCount).drawTiles} tiles</strong> (${state.playerCount}×12)<br>Communal · All players</span>
        ${state.probeJustHappened ? '<span class="probe-cycle-badge">↩ 3 to bottom · 3 drawn</span>' : ''}
      </div>
    `;

    const leftColumnHtml = showPools ? `
      <div class="brass-pools" ${isPoolStep ? 'id="poolTapTarget" data-spot="setup-pools"' : ''}>
        ${sharedPilesHtml}
        <div class="brass-dish ${state.setupPoolsPlaced ? '' : 'ghost'} ${isPoolStep ? 'pulse-target' : ''}">
          <span class="dish-lbl">Guides</span>
          <div class="dish-icos">${I.svgs.guide}${I.svgs.guide}</div>
          <span class="dish-cnt">10 pool</span>
        </div>
        <div class="brass-dish ${state.setupPoolsPlaced ? '' : 'ghost'} ${isPoolStep ? 'pulse-target' : ''}">
          <span class="dish-lbl">Publications</span>
          <div class="dish-icos">${I.svgs.publication}</div>
          <span class="dish-cnt">+5 VP each</span>
        </div>
        <div class="brass-dish ${state.setupPoolsPlaced ? '' : 'ghost'} ${isPoolStep ? 'pulse-target' : ''}">
          <span class="dish-lbl">Compasses</span>
          <div class="dish-icos">${I.svgs.compass}${I.svgs.compass}</div>
          <span class="dish-cnt">15 pool</span>
        </div>
      </div>
    ` : `
      <div class="brass-pools" style="justify-content:center;">
        ${sharedPilesHtml}
      </div>
    `;

    const theoriesSpot = (state.scene === 'setup' && state.setupStep === 3)
      ? 'data-spot="setup-theories"'
      : (canPickTheory ? 'data-spot="theory-rack"' : '');

    const theoriesHtml = state.setupNotebookOpen
      ? `<div class="theory-pile-box">Theories Deck<br><small>2 shared piles</small></div>
         ${state.theoryDisplay.map((th, idx) => renderTheoryRibbon(th, canPickTheory, idx)).join('')}`
      : `<div class="brass-dish ghost ${state.scene === 'setup' && state.setupStep === 3 ? 'pulse-target' : ''}" id="theorySetupTap" style="flex:1; display:flex; align-items:center; justify-content:center; flex-direction:column;">
           <span class="dish-lbl">Theories</span>
           <span class="dish-cnt">Tap to deal 3 + 1 each</span>
         </div>`;

    const arenaSpot = (state.scene === 'setup' && state.setupStep === 2)
      ? 'data-spot="setup-grid"'
      : ((state.scene === 'turn_loop' && state.subStep === 'r1_draft') || (state.scene === 'guide_power' && state.subStep === 'r2_draft' && state.usedGuideThisTurn)
        ? 'data-spot="turn-grid"'
        : (mustMoveShip || isSailMode ? 'data-spot="turn-track"' : ''));

    return `
      <section class="journey-board-frame">
        <div class="board-banner-head">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="territory-pill shared">Shared Table · All Players</span>
            <span class="board-scroll-title">Journey Board &amp; Communal Draw Piles (↻)</span>
          </div>
          <span class="cue-eq-strip">${I.svgs.beagle} <span>${state.setupShipPlaced ? D.TRACK[state.beaglePos].label : 'Dock on N2'}</span></span>
        </div>
        <div class="journey-inner ${o.compact ? 'compact-board' : ''}">
          ${leftColumnHtml}
          <div class="track-arena" ${arenaSpot}>
            <div class="cw-corner" title="Clockwise">↱</div>
            ${stationHtml(0)} ${stationHtml(1)} ${stationHtml(2)}
            <div class="cw-corner" title="Clockwise">↴</div>

            ${stationHtml(11)} ${cellHtml(0,0)} ${cellHtml(0,1)} ${cellHtml(0,2)} ${stationHtml(3)}
            ${stationHtml(10)} ${cellHtml(1,0)} ${cellHtml(1,1)} ${cellHtml(1,2)} ${stationHtml(4)}
            ${stationHtml(9)}  ${cellHtml(2,0)} ${cellHtml(2,1)} ${cellHtml(2,2)} ${stationHtml(5)}

            <div class="cw-corner" title="Clockwise">↰</div>
            ${stationHtml(8)} ${stationHtml(7)} ${stationHtml(6)}
            <div class="cw-corner" title="Clockwise">↲</div>
          </div>
          <div class="theory-rack" ${theoriesSpot}>
            ${theoriesHtml}
          </div>
        </div>
      </section>
    `;
  }

  function renderTheoryRibbon(th, pickable, pickIdx) {
    let iconPart = '';
    if (th.targetType === 'quarter') iconPart = I.quarterMiniGrid(th.target);
    else if (th.targetType === 'class') iconPart = I.classIcon(th.target);
    else if (th.targetType === 'continent') iconPart = I.continentIcon(th.target);
    else if (th.targetType === 'visible_crown') iconPart = `<span class="ico-chip">${I.svgs.crown}</span>`;
    else if (th.targetType === 'visible_guide') iconPart = `<span class="ico-chip">${I.svgs.guide}</span>`;
    else if (th.targetType === 'publications') iconPart = `<span class="ico-chip">${I.svgs.publication}</span>`;

    const cueIcon = th.stackRule === 'count'
      ? `<span title="All eligible stacked animals count">${I.svgs.stackedAnimals}</span>`
      : (th.stackRule === 'top_only' ? `<span title="Visible elements only">${I.svgs.visibleEye}</span>` : '');

    const badge = th.stackRule === 'count'
      ? `<span class="stack-badge count">${I.svgs.stackedAnimals} Stacked count</span>`
      : (th.stackRule === 'top_only' ? `<span class="stack-badge top">${I.svgs.visibleEye} Visible only</span>` : `<span class="stack-badge na">Non-stacking</span>`);

    return `<div class="theory-ribbon ${pickable ? 'pickable' : ''}" ${pickable ? `data-pick-theory="${pickIdx}"` : ''} title="${th.ruleDetail}">
      <div class="ribbon-top"><span>Chapter ${th.numeral}</span><span>${th.vpEach} VP ×</span></div>
      <div class="ribbon-strip">
        <span>${th.condition}</span>
        <span class="ribbon-icons-pair">${iconPart}${cueIcon}</span>
      </div>
      ${badge}
    </div>`;
  }

  // ---- Naturalist's Notebook Renderer ----
  function renderNotebook() {
    const sc = E.calculateScores(state);
    const quarterCells = state.highlightQuarter ? D.getQuarterCells(state.highlightQuarter).map(([r,c]) => `${r},${c}`) : [];

    let glowCells = new Set();
    let glowPub = false, glowDarwin = false, glowMartens = false;
    if (state.scene === 'score_ledger' && state.activeScoreFocus) {
      const f = state.activeScoreFocus;
      if (f === 'discoveries') sc.discoveryCells.forEach(k => glowCells.add(k));
      else if (f === 'charts') { sc.chartCells.forEach(k => glowCells.add(k)); glowMartens = true; }
      else if (f === 'publications') { glowPub = true; for (let c = 0; c < 4; c++) if (state.completedLines['row-0']) glowCells.add(`0,${c}`); }
      else if (f === 'darwin') glowDarwin = true;
      else if (f.startsWith('theory-')) {
        const idx = Number(f.split('-')[1]);
        if (sc.theoryBreakdown[idx]) sc.theoryBreakdown[idx].matchingCells.forEach(k => glowCells.add(k));
      }
    }

    let matrixHtml = '';
    for (let r = 0; r < 4; r++) {
      const rowDone = state.completedLines['row-' + r];
      matrixHtml += `<div class="cls-hdr ${rowDone ? 'completed' : ''}" title="${D.CLASSES[r].name}">
        ${I.classIcon(D.CLASSES[r].id)}
        <span>${D.CLASSES[r].name.slice(0,4)}</span>
      </div>`;
      for (let c = 0; c < 4; c++) {
        const cont = D.CONTINENTS[c];
        const stack = state.notebook[r][c];
        const top = stack.length ? stack[stack.length - 1] : null;
        let cls = 'nb-square';
        if (top) cls += ' filled';
        if (stack.length > 1) cls += ' stacked';
        if (quarterCells.includes(`${r},${c}`)) cls += ' quarter-glow';
        if (rowDone || state.completedLines['col-' + c]) cls += ' row-glow';
        if (glowCells.has(`${r},${c}`)) cls += ' score-glow';
        if (state.scene === 'pub_charts' && state.subStep === 'r3_pub_draft' && r === 0 && c === 0) cls += ' pulse-target';

        const inner = top
          ? `${stack.length > 1 ? `<span class="stack-peel-pill">${stack.length} stacked · Peek</span>` : ''}
             <div class="specimen-art-wrap">
               ${I.specimenArt(top.id)}
               <span class="card-title" style="font-size:0.63rem;">${top.name}</span>
             </div>
             <div class="card-ftr">${I.bonusChip(top)}</div>`
          : `<span style="font-size:0.58rem; color:#9e9075; margin:auto; font-weight:700;">${D.CLASSES[r].name.slice(0,4)}·${cont.name.slice(0,3)}</span>`;

        matrixHtml += `<div class="${cls}" style="border-color:${top ? cont.border : cont.color + '88'}" ${stack.length > 1 ? `data-peek="${r},${c}"` : ''}>
          ${inner}
        </div>`;
      }
    }

    const charsHtml = [0,1,2].map(i => {
      const ch = state.characters[i];
      return ch
        ? `<div class="char-box filled ${glowMartens && ch.bonus === 'martens_char' ? 'highlight-score' : ''}" title="${ch.effectShort}">
             <div style="width:36px; height:26px;">${I.specimenArt(ch.id)}</div>
             <span>${ch.name}</span>
             <small style="font-weight:500; font-size:0.58rem;">${ch.effectShort}</small>
           </div>`
        : `<div class="char-box">Character<br>${i + 1}</div>`;
    }).join('');

    const guideSlots = [0,1].map(i => `<span class="tray-slot ${i < state.guides ? 'filled' : ''}">${i < state.guides ? I.svgs.guide : ''}</span>`).join('');
    const compassSlots = [0,1,2,3,4].map(i => `<span class="tray-slot ${i < state.compasses ? 'filled' : ''}">${i < state.compasses ? I.svgs.compass : ''}</span>`).join('');

    const nbSpot = (state.scene === 'setup' && state.setupStep === 4)
      ? 'data-spot="setup-notebook"'
      : (['r1_done', 'r2_done', 'r3_done'].includes(state.subStep) ? 'data-spot="turn-notebook"' : '');

    return `
      <div ${nbSpot}>
        <div class="notebook-wrap-head">
          <span class="territory-pill personal">Your Personal Notebook · Individual Board</span>
          <span class="cue-eq-strip">Live Score: <strong>${sc.total} VP</strong></span>
        </div>
        <section class="notebook-spread">
        <div class="nb-margin-left">
          <div class="nb-pub-crest ${glowPub ? 'highlight-score' : ''}">
            Publications<br>(${sc.pubVP} VP)
            <div class="pub-row">${state.publications > 0 ? Array.from({ length: state.publications }, () => I.svgs.publication).join('') : '<small style="opacity:0.7">0</small>'}</div>
          </div>
          <div class="nb-chars">${charsHtml}</div>
        </div>

        <div class="nb-center">
          <div class="nb-continents">
            <div></div>
            ${D.CONTINENTS.map(ct => `<div class="cont-hdr" style="background:${ct.color}">${I.svgs['map_' + ct.id]}<span>${ct.name}</span></div>`).join('')}
          </div>
          <div class="nb-matrix">${matrixHtml}</div>
          <div class="nb-footer-scroll">
            <div class="tray-group"><strong>Guides:</strong> ${guideSlots}</div>
            <div class="tray-group"><strong>Survey:</strong> ${compassSlots} <span>× ${sc.visibleCharts} Charts = <strong>${sc.chartVP} VP</strong></span></div>
          </div>
        </div>

        <div class="nb-margin-right">
          <div class="darwin-badge ${glowDarwin ? 'highlight-score' : ''}" style="${state.hasDarwinToken ? '' : 'opacity:0.45;'}">
            ${I.svgs.darwinToken}
            <span>${state.hasDarwinToken ? 'Darwin (+2 VP)' : 'Rival holds Darwin'}</span>
          </div>
          <div style="font-size:0.68rem; font-weight:800; color:var(--crimson); text-transform:uppercase;">Theories (${state.theories.length}/6)</div>
          ${state.theories.map(th => renderTheoryRibbon(th, false, -1)).join('')}
        </div>
      </section>
      </div>
    `;
  }

  // ---- Scene 3: Guide Dock ----
  function renderGuideDock() {
    if (state.subStep !== 'r2_draft' || state.usedGuideThisTurn || state.guides < 1) return '';
    return `
      <div class="guide-scroll-dock" data-spot="guide-dock">
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="width:30px; height:30px; display:inline-flex;">${I.svgs.guide}</span>
          <div>
            <strong style="font-family:var(--font-display); font-size:0.96rem; color:var(--gold-bright);">Spend Your Guide Before Drafting</strong>
            <div style="font-size:0.76rem; opacity:0.86;">Choose one special power (optional, max 1 per turn):</div>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="guide-choice-btn ${state.guideMode === 'sail' ? 'active' : 'pulse-target'}" id="btnGuideSail">⛵ SAIL (±1 space)</button>
          <button class="guide-choice-btn" id="btnGuideProbe">🔄 PROBE (Return 3 to shared pile &amp; draw 3)</button>
        </div>
      </div>
    `;
  }

  // ---- Scene 5: Visual X-Ray Stacking Microscope ----
  function renderStackMicroscope() {
    if (state.subStep === 'r4_quiz1') {
      return `
        <div class="microscope-panel" data-spot="microscope">
          <h3 style="font-family:var(--font-display); color:var(--navy); margin:0 0 4px;">X-Ray Check 1: Discovery Points</h3>
          <p style="margin:0 0 8px; font-size:0.84rem; color:var(--ink-muted);">Imperial Eagle (1 VP) just covered Japanese Crane (3 VP). How many <strong>Discovery VP</strong> does this stack score?</p>
          <div class="xray-stack">
            <div class="xray-tile top">
              <div style="display:flex; align-items:center; gap:8px;">${I.specimenArt('imperial_eagle')}<div><strong>TOP: Imperial Eagle</strong><br><small>Visible</small></div></div>
              <div>${I.vpWreath(1)}</div>
            </div>
            <div class="xray-tile covered">
              <div style="display:flex; align-items:center; gap:8px;">${I.specimenArt('japanese_crane')}<div><strong>COVERED: Japanese Crane</strong><br><small>Underneath stack</small></div></div>
              <div>${I.vpWreath(3)}</div>
            </div>
          </div>
          <div class="tap-choice-grid">
            <button class="tap-choice" data-q1="4">4 VP (1 + 3)</button>
            <button class="tap-choice" data-q1="3">3 VP (Higher)</button>
            <button class="tap-choice" data-q1="1">1 VP (Top only)</button>
          </div>
        </div>
      `;
    }
    if (state.subStep === 'r4_quiz2') {
      return `
        <div class="microscope-panel" data-spot="microscope">
          <h3 style="font-family:var(--font-display); color:var(--navy); margin:0 0 4px;">X-Ray Check 2: Theory Chapter X</h3>
          <p style="margin:0 0 8px; font-size:0.84rem; color:var(--ink-muted);">Chapter X scores <strong>1 VP per animal in the top-right quarter</strong>. How many animals does this 2-tile stack contribute?</p>
          <div class="xray-stack">
            <div class="xray-tile top">
              <div style="display:flex; align-items:center; gap:8px;">${I.specimenArt('imperial_eagle')}<div><strong>TOP: Imperial Eagle</strong><br><small>Discovery VP: 1</small></div></div>
              <span class="ribbon-icons-pair">${I.quarterMiniGrid('TR')}${I.svgs.stackedAnimals}</span>
            </div>
            <div class="xray-tile covered lit-green">
              <div style="display:flex; align-items:center; gap:8px;">${I.specimenArt('japanese_crane')}<div><strong>COVERED: Japanese Crane</strong><br><small><span class="strike-vp">3 Discovery VP</span> · Still an animal in this quarter!</small></div></div>
              <span class="stack-badge count">Underneath</span>
            </div>
          </div>
          <div class="tap-choice-grid">
            <button class="tap-choice" data-q2="1">1 animal (Top only)</button>
            <button class="tap-choice" data-q2="2">2 animals (Both count!)</button>
          </div>
        </div>
      `;
    }
    if (state.subStep === 'r4_done') {
      return `
        <div class="microscope-panel" data-spot="microscope">
          <h3 style="font-family:var(--font-display); color:var(--navy); margin:0 0 8px;">Stacking Cues — What Each Symbol Means</h3>
          <div class="signpost-trio">
            <div class="sign-card green">
              <div>${I.svgs.stackedAnimals}</div>
              <span class="stack-badge count">ALL STACKED COUNT</span>
              <strong>12 Chapters (I–XII)</strong>
              <small>Class, Continent &amp; Quarter Theories count all eligible animals, including covered tiles.</small>
            </div>
            <div class="sign-card red">
              <div>${I.svgs.visibleEye}</div>
              <span class="stack-badge top">VISIBLE ONLY</span>
              <strong>2 Chapters (XIV, XVI)</strong>
              <small>Visible Guide icons on tiles (2 VP) &amp; Crowns (1 VP) — plus Discovery VP &amp; Charts.</small>
            </div>
            <div class="sign-card">
              <div style="height:34px; display:flex; align-items:center; justify-content:center;">${I.svgs.publication}</div>
              <span class="stack-badge na">NON-STACKING</span>
              <strong>2 Chapters (XIII, XV)</strong>
              <small>1 VP per Theory owned · 2 VP per Publication written.</small>
            </div>
          </div>
          <button class="btn-navy" data-jump="score_ledger" style="width:100%;">Continue to Live Score Ledger →</button>
        </div>
      `;
    }
    return '';
  }

  // ---- Scene 6: Interactive Victorian Score Ledger ----
  function renderScoreLedger() {
    const sc = E.calculateScores(state);
    const f = state.activeScoreFocus;
    return `
      <div class="ledger-card" data-spot="ledger-box">
        <div class="ledger-title">
          <span>Expedition Score Pad</span>
          <span style="font-size:0.72rem; font-weight:600; color:var(--ink-muted);">Tap a row to spotlight tiles →</span>
        </div>

        <div class="ledger-row ${f === 'discoveries' ? 'active' : ''}" data-score-focus="discoveries">
          <div class="ledger-row-left">${I.vpWreath(sc.discoveries)}<div><strong>1. Discoveries</strong><div style="font-size:0.72rem; color:var(--ink-muted);">Visible top VP (${sc.coveredDiscIgnored} VP covered &amp; ignored)</div></div></div>
          <span class="ledger-pts">${sc.discoveries}</span>
        </div>

        <div class="ledger-row ${f === 'charts' ? 'active' : ''}" data-score-focus="charts">
          <div class="ledger-row-left">${I.svgs.chart}<div><strong>2. Charts × Compasses</strong><div style="font-size:0.72rem; color:var(--ink-muted);">${sc.visibleCharts} visible Charts × ${sc.compasses} Compasses</div></div></div>
          <span class="ledger-pts">${sc.chartVP}</span>
        </div>

        <div class="ledger-row ${f === 'publications' ? 'active' : ''}" data-score-focus="publications">
          <div class="ledger-row-left">${I.svgs.publication}<div><strong>3. Publications</strong><div style="font-size:0.72rem; color:var(--ink-muted);">${sc.publications} completed line × 5 VP</div></div></div>
          <span class="ledger-pts">${sc.pubVP}</span>
        </div>

        ${sc.theoryBreakdown.map((tb, idx) => `
          <div class="ledger-row ${f === 'theory-' + idx ? 'active' : ''}" data-score-focus="theory-${idx}">
            <div class="ledger-row-left">
              <span class="stack-badge ${tb.theory.stackRule === 'count' ? 'count' : (tb.theory.stackRule === 'top_only' ? 'top' : 'na')}">${tb.theory.stackRule === 'count' ? I.svgs.stackedAnimals : (tb.theory.stackRule === 'top_only' ? I.svgs.visibleEye : '')} Ch.${tb.theory.numeral}</span>
              <div><strong>4. Theory: ${tb.theory.condition}</strong><div style="font-size:0.72rem; color:var(--ink-muted);">${tb.count} eligible × ${tb.theory.vpEach} VP</div></div>
            </div>
            <span class="ledger-pts">${tb.vp}</span>
          </div>
        `).join('')}

        <div class="ledger-row ${f === 'darwin' ? 'active' : ''}" data-score-focus="darwin">
          <div class="ledger-row-left">${I.svgs.darwinToken}<div><strong>5. Darwin Token</strong><div style="font-size:0.72rem; color:var(--ink-muted);">Held at end of Round 12</div></div></div>
          <span class="ledger-pts">${sc.darwinVP}</span>
        </div>

        <div class="ledger-total">
          <div>
            <strong>Grand Total</strong>
            <div style="font-size:0.74rem; color:#d7e6e3;">Tie-breaker: most Theory VP</div>
          </div>
          <span class="tot-num">${sc.total} VP</span>
        </div>

        <div class="wax-handoff">
          <h3>Close Your Screen — Set Sail on the Tabletop!</h3>
          <p>Keep Rounds 1–12 100% tactile. Use the quick drawers below only if a Theory icon needs checking at final scoring.</p>
          <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
            <button class="btn-nav" data-open-modal="theories">📖 All 16 Theories</button>
            <button class="btn-nav" data-open-modal="characters">🧑🏼‍🎨 5 Characters</button>
            <button class="btn-nav" id="btnReplayTutorial">↺ Replay</button>
          </div>
        </div>
      </div>
    `;
  }

  // ---- Modals ----
  function openTheoriesModal(filter) {
    const f = filter || 'all';
    const list = D.THEORIES.filter(th => f === 'all' || th.stackRule === f);
    $modalTitle.textContent = 'All 16 Official Theory Chapters';
    $modalBody.innerHTML = `
      <div class="filter-pills">
        <button class="filter-pill ${f === 'all' ? 'active' : ''}" data-th-filter="all">All 16</button>
        <button class="filter-pill ${f === 'count' ? 'active' : ''}" data-th-filter="count">${I.svgs.stackedAnimals} All Stacked Count (12)</button>
        <button class="filter-pill ${f === 'top_only' ? 'active' : ''}" data-th-filter="top_only">${I.svgs.visibleEye} Visible Only (2)</button>
        <button class="filter-pill ${f === 'na' ? 'active' : ''}" data-th-filter="na">Non-Stacking (2)</button>
      </div>
      <table class="ref-table">
        <thead><tr><th>Chapter</th><th>Condition</th><th>Rule Cue</th></tr></thead>
        <tbody>
          ${list.map(th => `<tr>
            <td><strong>Ch. ${th.numeral}</strong><br><small style="color:#6b6356">${th.title}</small></td>
            <td><strong>${th.condition}</strong><br><small>${th.ruleDetail}</small></td>
            <td>${th.stackRule === 'count' ? `<span class="stack-badge count">${I.svgs.stackedAnimals} Stacked count</span>` : (th.stackRule === 'top_only' ? `<span class="stack-badge top">${I.svgs.visibleEye} Visible only</span>` : '<span class="stack-badge na">N/A</span>')}</td>
          </tr>`).join('')}
        </tbody>
      </table>`;
    $modal.classList.remove('hidden');
    hideSpotlight();
  }

  function openCharactersModal() {
    $modalTitle.textContent = 'All 5 Historical Characters (Max 3)';
    $modalBody.innerHTML = `<table class="ref-table">
      <thead><tr><th>Character</th><th>Role</th><th>Bonus</th></tr></thead>
      <tbody>${D.CHARACTERS.map(ch => `<tr><td><strong>${ch.name}</strong><br><small>${ch.years}</small></td><td>${ch.role}</td><td>${ch.bonus}</td></tr>`).join('')}</tbody>
    </table>`;
    $modal.classList.remove('hidden');
    hideSpotlight();
  }

  function openStackPeekModal(r, c) {
    const stack = state.notebook[r][c];
    if (!stack || stack.length < 2) return;
    $modalTitle.textContent = `Stacked Square: ${D.CONTINENTS[c].name} · ${D.CLASSES[r].name}`;
    $modalBody.innerHTML = [...stack].reverse().map((t, idx) => `
      <div class="xray-tile ${idx === 0 ? 'top' : 'covered lit-green'}" style="margin-bottom:8px;">
        <div style="display:flex; align-items:center; gap:10px;">
          ${I.specimenArt(t.id)}
          <div>
            <strong>${idx === 0 ? 'TOP (VISIBLE):' : 'COVERED:'} ${t.name}</strong>
            <div style="font-size:0.76rem; color:#5e5546;">${idx === 0 ? 'Discovery VP & icons COUNT · Counts for Ch. I–XII.' : 'Printed VP & icons IGNORED · Still COUNTS for Ch. I–XII!'}</div>
          </div>
        </div>
        <div>${I.bonusChip(t)}</div>
      </div>`).join('');
    $modal.classList.remove('hidden');
    hideSpotlight();
  }

  // ---- Master Progressive Scene Renderer (Zero Top Explanation Banner!) ----
  function render() {
    renderRail();
    if (state.scene === 'cover') {
      $app.innerHTML = renderCover();
      hideSpotlight();
      return;
    }

    let stageContent = '';
    if (state.scene === 'setup') {
      stageContent = `
        <div class="table-stage">
          ${renderJourneyBoard()}
          ${state.setupNotebookOpen ? renderNotebook() : ''}
        </div>`;
    } else if (state.scene === 'turn_loop') {
      stageContent = `
        <div class="table-stage">
          ${renderJourneyBoard({ compact: true })}
          ${renderNotebook()}
        </div>`;
    } else if (state.scene === 'guide_power') {
      stageContent = `
        <div class="table-stage">
          ${renderGuideDock()}
          ${renderJourneyBoard({ compact: true })}
          ${renderNotebook()}
        </div>`;
    } else if (state.scene === 'pub_charts') {
      stageContent = `
        <div class="table-stage">
          ${renderJourneyBoard({ compact: true })}
          ${renderNotebook()}
        </div>`;
    } else if (state.scene === 'stack_lab') {
      const showMicroscope = ['r4_quiz1', 'r4_quiz2', 'r4_done'].includes(state.subStep);
      stageContent = showMicroscope
        ? `<div class="table-stage two-col" data-spot="stack-duo">${renderStackMicroscope()}${renderNotebook()}</div>`
        : `<div class="table-stage">${renderJourneyBoard({ compact: true })}${renderNotebook()}</div>`;
    } else if (state.scene === 'score_ledger') {
      stageContent = `
        <div class="table-stage two-col">
          ${renderScoreLedger()}
          ${renderNotebook()}
        </div>`;
    }

    $app.innerHTML = stageContent;

    const cfg = getActiveCoachConfig();
    const isNewStep = cfg && cfg.key !== lastSpotlightKey;
    lastSpotlightKey = cfg ? cfg.key : null;

    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => updateSpotlight(isNewStep));
    } else {
      updateSpotlight(false);
    }
  }

  // ---- Delegated Clicks ----
  document.addEventListener('click', (ev) => {
    const target = ev.target.closest('button, [data-grid], [data-pick-theory], [data-peek], [data-score-focus], #poolTapTarget, #theorySetupTap, .spot-curtain');
    if (!target) return;

    // Clicking on the dimmed backdrop nudges the floating coachmark square gently
    if (target.classList && target.classList.contains('spot-curtain')) {
      $coach.classList.remove('nudge');
      void $coach.offsetWidth;
      $coach.classList.add('nudge');
      return;
    }

    if (target.id === 'btnBeginVoyage') { startTimer(); E.enterSetup(state); render(); return; }
    if (target.id === 'btnSetupAdvance' || target.id === 'poolTapTarget' || target.id === 'theorySetupTap') {
      E.advanceSetupStep(state); render(); return;
    }
    if (target.id === 'btnDismissSpotlight') { scoreIntroDismissed = true; hideSpotlight(); return; }
    if (target.id === 'btnGuideSail') { E.triggerGuideSail(state); render(); return; }
    if (target.id === 'btnGuideProbe') { E.triggerGuideProbe(state); render(); return; }
    if (target.id === 'btnReplayTutorial' || target.id === 'btnTopReset') { resetAll(); return; }
    if (target.id === 'btnCloseModal') { $modal.classList.add('hidden'); updateSpotlight(false); return; }
    if (target.dataset.players) { state.playerCount = Number(target.dataset.players); render(); return; }

    if (target.dataset.jump) {
      startTimer();
      const d = target.dataset.jump;
      if (d === 'cover') state.scene = 'cover';
      else if (d === 'setup') E.enterSetup(state);
      else if (d === 'turn_loop') E.enterTurnLoop(state);
      else if (d === 'guide_power') E.enterGuidePower(state);
      else if (d === 'pub_charts') E.enterPubCharts(state);
      else if (d === 'stack_lab') E.enterStackLab(state);
      else if (d === 'score_ledger') { scoreIntroDismissed = false; E.enterScoreLedger(state); }
      render();
      return;
    }

    if (target.dataset.grid) {
      const [r, c] = target.dataset.grid.split(',').map(Number);
      E.handleGridTileClick(state, r, c);
      render();
      return;
    }
    if (target.dataset.track !== undefined) { E.handleTrackClick(state, Number(target.dataset.track)); render(); return; }
    if (target.dataset.pickTheory !== undefined) { E.handleTheoryPick(state, Number(target.dataset.pickTheory)); render(); return; }
    if (target.dataset.q1) { E.answerQuiz1(state, target.dataset.q1); render(); return; }
    if (target.dataset.q2) { E.answerQuiz2(state, target.dataset.q2); render(); return; }
    if (target.dataset.scoreFocus) { state.activeScoreFocus = target.dataset.scoreFocus; scoreIntroDismissed = true; render(); return; }
    if (target.dataset.openModal === 'theories') { openTheoriesModal('all'); return; }
    if (target.dataset.openModal === 'characters') { openCharactersModal(); return; }
    if (target.dataset.thFilter) { openTheoriesModal(target.dataset.thFilter); return; }
    if (target.dataset.peek) {
      const [r, c] = target.dataset.peek.split(',').map(Number);
      openStackPeekModal(r, c);
      return;
    }
  });

  $modal.addEventListener('click', (ev) => {
    if (ev.target === $modal) { $modal.classList.add('hidden'); updateSpotlight(false); }
  });

  if (typeof window.addEventListener === 'function') {
    window.addEventListener('resize', () => updateSpotlight(false));
    window.addEventListener('scroll', () => updateSpotlight(false), { passive: true });
  }

  document.getElementById('brandShip').innerHTML = I.svgs.beagle;
  render();
})();
