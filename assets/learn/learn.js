/* ============================================================================
   ASPHERIC AI — FIRST-PRINCIPLES INTERACTIVE PHOTONIC WAVE ENGINE
   Six 60fps Canvas2D Physics Labs + Sticky Scrollytelling + Auto-Tour
   Zero external dependencies · Runs smoothly on Chromebooks, iPads, and phones
   ============================================================================ */
(function () {
  'use strict';

  var STAGE_COUNT = 6;
  var AUTO_TOUR_STAGE_S = 7.4;

  var STAGE_META = [
    {
      index: 0,
      badge: 'LAB 01 · 2D WAVE TANK · ELECTROMAGNETIC WAVES',
      cornerTL: 'CYAN = + CREST (+1) · AMBER = − TROUGH (−1)',
      cornerBL: 'CLICK ANYWHERE IN THE TANK TO EMIT A RIPPLE',
      tag: '[01 / LIGHT AS A WAVE]',
      title: 'Light Travels as an Oscillating Wave',
      lead: 'A laser beam isn\u2019t just a static ray \u2014 it is a coherent electromagnetic wave oscillating between positive crests (+) and negative troughs (\u2212).',
      body: 'Think of ripples across a dark tank. Bright cyan crests (+) represent positive electric-field amplitude, while warm amber troughs (\u2212) represent negative amplitude. The distance between consecutive crests is one wavelength (\u03bb). Because wave fields carry both + and \u2212 signs naturally, light can encode signed numbers directly.',
      tryText: 'Click in the tank to trigger secondary ripples, switch between \u201cPoint Source\u201d and \u201cPlane Wave\u201d, or hit Freeze to measure one wavelength (\u03bb).',
      ideaLabel: 'KEY PRINCIPLE #1',
      ideaText: 'Light oscillates between + Crests (cyan) and \u2212 Troughs (amber) every wavelength \u03bb.',
    },
    {
      index: 1,
      badge: 'LAB 02 · YOUNG DOUBLE-SLIT · INTERFERENCE',
      cornerTL: 'COHERENT SUPERPOSITION · 2 SLITS',
      cornerBL: 'DRAG THE PROBE ON THE DETECTOR SCREEN TO INSPECT FRINGES',
      tag: '[02 / SUPERPOSITION & INTERFERENCE]',
      title: 'Adding & Subtracting Light (Double-Slit Lab)',
      lead: 'When two coherent light waves overlap, their signed amplitudes add before producing brightness \u2014 so two beams can cancel into pure darkness.',
      body: 'Passing a laser through two narrow slits creates two overlapping wavefields. Where crests meet crests (+ and +), amplitudes double and intensity jumps 4\u00d7 (constructive interference). Where a crest meets a trough (+ and \u2212), the fields sum to zero and leave a dark nodal fringe (destructive interference).',
      tryText: 'Turn Slit 2 OFF to see a single smooth diffraction pattern. Turn Slit 2 BACK ON and watch dark cancellation fringes carve straight through the glow.',
      ideaLabel: 'KEY PRINCIPLE #2',
      ideaText: 'Constructive (+ + = 4\u00d7 bright)  \u00b7  Destructive (+ \u2212 = 0 dark)',
    },
    {
      index: 2,
      badge: 'LAB 03 · MICHELSON INTERFEROMETER · PHASE ENCODING',
      cornerTL: 'BEAM SPLITTER + PHASE-DELAY PLATE',
      cornerBL: 'DRAG THE PHASE-DELAY BLOCK OR SLIDER FROM 0 TO \u00bd \u03bb',
      tag: '[03 / PHASE AS A SIGN BIT]',
      title: 'Controlling Sign with Timing (Phase Shift)',
      lead: 'Delaying a wave by half a wavelength (\u00bd \u03bb = 180\u00b0) multiplies its amplitude by \u22121 \u2014 letting a photonic chip perform exact signed subtraction.',
      body: 'A 50/50 beam splitter sends one laser down two arms: a fixed reference arm (Top) and a phase-shifted arm (Right). Increasing the emerald glass delay from 0 to \u00bd \u03bb shifts Arm B\u2019s crests onto Arm A\u2019s troughs, smoothly modulating detector intensity I = cos\u00b2(\u03c0\u0394\u03c6) from 100% BRIGHT (+1) to 0% DARK (\u22121 cancels +1).',
      tryText: 'Slide the Phase-Delay Plate to 0.50 \u03bb (180\u00b0) and watch the Arm A + Arm B output waveform flatten to zero at the detector.',
      ideaLabel: 'KEY PRINCIPLE #3',
      ideaText: '0 \u03bb shift = +1 weight (in-phase)  \u00b7  \u00bd \u03bb shift = \u22121 weight (phase flip)',
    },
    {
      index: 3,
      badge: 'LAB 04 · REFRACTIVE INDEX MASK · WAVE STEERING',
      cornerTL: 'DARK = BASE CRYSTAL (n\u2080) · EMERALD = SLOW GLASS (+\u0394n)',
      cornerBL: 'CLICK OR DRAG CELLS TO PAINT EMERALD SLOW-GLASS REGIONS',
      tag: '[04 / REFRACTIVE INDEX & WEIGHTS]',
      title: 'Steering Waves with Refractive Index (+\u0394n)',
      lead: 'Dark cells are ordinary fast crystal (n\u2080); emerald blocks have a slightly higher refractive index (n\u2080 + \u0394n) that slows light and bends wavefronts toward them.',
      body: 'Just like a car axle or marching row turning when one side hits slower pavement, the portion of a wavefront inside an emerald slow-glass block lags behind the fast side \u2014 pivoting the entire beam (Snell\u2019s Law). Projecting a pattern of +\u0394n blocks onto lithium niobate physically writes the neural network\u2019s weights into the crystal.',
      tryText: 'Switch between Convex Lens (focuses 90% to Center) and Steer Up, or paint emerald slow-glass blocks directly across the dark crystal cells.',
      ideaLabel: 'KEY PRINCIPLE #4',
      ideaText: 'Dark cell = fast crystal (n\u2080)  \u00b7  Emerald block = slow glass (+\u0394n) that bends light',
    },
    {
      index: 4,
      badge: 'LAB 05 · OPTICAL DIGIT CLASSIFIER · 4\u00d74 WEIGHT MATRIX',
      cornerTL: 'INPUT HANDWRITING \u2192 FIXED 4\u00d74 PHASE WEIGHTS \u2192 DIGIT DETECTORS',
      cornerBL: 'PICK A HANDWRITTEN DIGIT BELOW \u2014 WATCH THE SAME FIXED WEIGHTS RECOGNIZE IT',
      tag: '[05 / HANDWRITING RECOGNITION WITH LIGHT]',
      title: 'Recognizing Handwritten Digits via Coherent Interference',
      lead: 'Feed a real handwritten digit (8, 4, 7, or 1) into 4 stroke lasers: a single fixed 4\u00d74 optical weight matrix routes all 4 waves in-phase onto the matching digit detector (16\u00d7 gain) while canceling the other three to 0%.',
      body: 'Each input laser encodes one visual stroke of the handwritten digit: Right stem (|), Top bar (\u203e), Middle bar (\u2014), and Base (_) as +1 (cyan, 0 \u03bb) if ink is present or \u22121 (amber, \u00bd \u03bb) if blank. Inside the crystal, each row holds the fixed trained weights for one digit: Emerald [+] blocks pass phase unchanged (+1), while Amber [\u2212] blocks flip phase by \u00bd \u03bb (\u22121). Because \u22121 \u00d7 \u22121 = +1, only the matching digit\u2019s row aligns all 4 waves constructively (4\u00b2 = 16\u00d7 brightness)!',
      tryText: 'Switch the handwritten input between 8, 4, 7, and 1 (notice the crystal weights stay fixed!), scrub Active Strokes 1 \u2192 4, then toggle \u201cIncoherent (No Phase)\u201d to see why interference is essential.',
      ideaLabel: 'KEY PRINCIPLE #5',
      ideaText: 'Output I_j = |\u03a3 w_ji \u00b7 x_i|\u00b2  \u00b7  Matching digit = 4\u00b2 (100%)  \u00b7  Wrong digits = 0\u00b2 (0%)',
    },
    {
      index: 5,
      badge: 'LAB 06 · ASPHERIC LIGHT SURFACE · LiNbO\u2083 CHIP',
      cornerTL: 'THIN-FILM LITHIUM NIOBATE (LiNbO\u2083) · ~18 ps PASS',
      cornerBL: 'CLICK ANY SUBSYSTEM BELOW TO HIGHLIGHT IT ON THE CHIP',
      tag: '[06 / THE REAL ASPHERIC CHIP]',
      title: 'From 4-Stroke Digits to the Real Aspheric Light Surface',
      lead: 'Every mechanism from Labs 1\u20135 \u2014 coherent waves, diffraction slits, phase-flip subtraction, projected +\u0394n/\u2212\u0394n weights, and k\u00b2 detector gain \u2014 runs simultaneously in thin-film lithium niobate.',
      body: 'Instead of shuttling electrons through resistive copper interconnects, Aspheric projects trained neural weights optically onto a LiNbO\u2083 slab via the electro-optic Pockels effect and flashes coherent input beams across it. One ~18-picosecond pass executes the full optical matrix multiply for image recognition, audio classification, or LLM inference.',
      tryText: 'Highlight each physical subsystem on the chip below, or switch live workloads between Handwritten Digit 4, 440 Hz Audio, and LLM Next-Token prediction.',
      ideaLabel: 'READY FOR THE 3D WAVEGUIDE ENGINE?',
      ideaText: 'Inspect exact 8-slit Green\u2019s superposition & 3D Poynting flow on the Pro Light Surface.',
    },
  ];

  // Fixed trained 4x4 optical weight matrix W for recognizing handwritten digits 8, 4, 7, 1
  // Features (columns): x1 = Right stem (|), x2 = Top bar (‾), x3 = Mid bar (—), x4 = Base (_)
  // Exact Hadamard-4 orthogonality: self dot-product = +4 (I = 16/16 = 100%), cross = 0 (I = 0%)
  var STROKE_FEATURES = [
    { id: 0, code: 'x\u2081', short: 'Right |', label: 'Right Stem' },
    { id: 1, code: 'x\u2082', short: 'Top \u203e', label: 'Top Bar' },
    { id: 2, code: 'x\u2083', short: 'Mid \u2014', label: 'Mid Bar' },
    { id: 3, code: 'x\u2084', short: 'Base _', label: 'Base Bar' },
  ];

  var DIGIT_CLASSES = [
    { id: 0, digit: '8', name: 'Digit 8', color: '#38bdf8', vec: [1, 1, 1, 1] },
    { id: 1, digit: '4', name: 'Digit 4', color: '#34d399', vec: [1, -1, 1, -1] },
    { id: 2, digit: '7', name: 'Digit 7', color: '#fbbf24', vec: [1, 1, -1, -1] },
    { id: 3, digit: '1', name: 'Digit 1', color: '#a78bfa', vec: [1, -1, -1, 1] },
  ];

  var CHIP_WORKLOADS = [
    { id: 0, label: 'Image: Digit 4', winnerIdx: 4, winnerText: 'DIGIT 4 (98%)' },
    { id: 1, label: 'Sound: 440 Hz', winnerIdx: 2, winnerText: 'NOTE A4 (96%)' },
    { id: 2, label: 'LLM: Next Token', winnerIdx: 6, winnerText: 'TOKEN "LIGHT" (97%)' },
  ];

  var CHIP_HIGHLIGHTS = [
    { id: 'all', label: 'Full Chip' },
    { id: 'waves', label: '1. Input Waves' },
    { id: 'slits', label: '2. 8 Laser Slits' },
    { id: 'phase', label: '3. Phase Mixing' },
    { id: 'weights', label: '4. +\u0394n/\u2212\u0394n Weights' },
    { id: 'teamwork', label: '5. Output Photodiodes' },
  ];

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  // Paint a signed wave value [-1..1] into RGBA bytes (cyan + / obsidian 0 / amber -)
  function writeWavePixel(data, idx, val, boost) {
    var v = clamp(val * (boost || 1), -1.15, 1.15);
    var r = 6;
    var g = 11;
    var b = 22;
    if (v > 0) {
      var p = Math.min(1, v);
      var p2 = p * p;
      r = Math.round(6 + 52 * p + 166 * p2 * p);
      g = Math.round(11 + 178 * p + 56 * p2);
      b = Math.round(22 + 226 * p + 7 * p2);
    } else if (v < 0) {
      var n = Math.min(1, -v);
      var n2 = n * n;
      r = Math.round(6 + 239 * n + 10 * n2);
      g = Math.round(11 + 148 * n + 52 * n2 * n);
      b = Math.round(22 - 11 * n + 78 * n2 * n);
    }
    data[idx] = r;
    data[idx + 1] = g;
    data[idx + 2] = b;
    data[idx + 3] = 255;
  }

  // Create preset 10x7 crystal slow-glass masks for Stage 4
  var S4_COLS = 10;
  var S4_ROWS = 7;

  function makeCrystalPreset(name) {
    var grid = new Uint8Array(S4_COLS * S4_ROWS);
    var c, r;
    if (name === 'empty') {
      return grid;
    }
    if (name === 'lens') {
      // Convex lens: thickest slow-glass in center rows, tapers at top & bottom
      for (r = 0; r < S4_ROWS; r++) {
        var distFromMid = Math.abs(r - 3);
        var halfWidth = distFromMid === 0 ? 3 : distFromMid === 1 ? 2 : distFromMid === 2 ? 1 : 0;
        for (c = 4 - halfWidth; c <= 4 + halfWidth; c++) {
          if (c >= 0 && c < S4_COLS && halfWidth > 0) {
            grid[r * S4_COLS + c] = 1;
          }
        }
      }
      return grid;
    }
    if (name === 'top') {
      // Wedge thickest at top -> slows top -> bends beam UP toward Top target
      for (r = 0; r < S4_ROWS; r++) {
        var width = Math.max(0, 6 - r);
        for (c = 2; c < 2 + width && c < S4_COLS; c++) {
          grid[r * S4_COLS + c] = 1;
        }
      }
      return grid;
    }
    if (name === 'bottom') {
      // Wedge thickest at bottom -> slows bottom -> bends beam DOWN toward Bottom target
      for (r = 0; r < S4_ROWS; r++) {
        var widthB = Math.max(0, r);
        for (c = 2; c < 2 + widthB && c < S4_COLS; c++) {
          grid[r * S4_COLS + c] = 1;
        }
      }
      return grid;
    }
    if (name === 'ai') {
      // Reprogrammable AI weight pattern: twin focusing lenses + prism
      var coords = [
        [1, 2], [1, 3], [1, 4],
        [2, 1], [2, 2], [2, 3], [2, 4], [2, 5],
        [3, 2], [3, 3], [3, 4], [3, 5],
        [4, 3], [4, 4],
        [5, 6], [5, 7],
        [3, 7], [3, 8],
        [2, 7], [2, 8],
      ];
      for (var i = 0; i < coords.length; i++) {
        var rr = coords[i][0];
        var cc = coords[i][1];
        grid[rr * S4_COLS + cc] = 1;
      }
      return grid;
    }
    return grid;
  }

  function initLearnApp() {
    var root = document.getElementById('learn-lab');
    if (!root) return;

    var canvas = document.getElementById('learn-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var badgeEl = root.querySelector('[data-el="stage-badge"]');
    var cornerTL = root.querySelector('[data-el="corner-tl"]');
    var cornerTR = root.querySelector('[data-el="corner-tr"]');
    var cornerBL = root.querySelector('[data-el="corner-bl"]');
    var cornerBR = root.querySelector('[data-el="corner-br"]');
    var toastEl = root.querySelector('[data-el="toast"]');
    var dockEl = root.querySelector('[data-el="dock"]');
    var telemetryEl = root.querySelector('[data-el="telemetry"]');
    var tourBtn = root.querySelector('[data-el="auto-tour"]');
    var resetBtn = root.querySelector('[data-el="reset-lab"]');
    var tourFill = root.querySelector('[data-el="tour-progress"]');
    var stepBtns = Array.prototype.slice.call(root.querySelectorAll('[data-step-btn]'));
    var cards = Array.prototype.slice.call(root.querySelectorAll('.learn-card[data-stage]'));
    var mobileCard = root.querySelector('[data-el="mobile-narrative"]');

    var reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Offscreen low-res wavefield buffer for ultra-fast 60fps 2D physics
    var bufW = 216;
    var bufH = 135;
    var offCanvas = document.createElement('canvas');
    offCanvas.width = bufW;
    offCanvas.height = bufH;
    var offCtx = offCanvas.getContext('2d');
    var imgData = offCtx.createImageData(bufW, bufH);

    // Master simulation state
    var state = {
      activeStage: 0,
      time: 0,
      autoTour: false,
      tourElapsed: 0,
      tourStageTime: 0,

      // Stage 0: Pond ripples & beam
      s1Mode: 'pond', // 'pond' | 'beam'
      s1Wavelength: 0.52, // 0..1
      s1Speed: 1.0, // 0 (freeze), 0.35 (slow), 1.0 (normal)
      s1Splashes: [], // [{x, y, t0}]

      // Stage 1: Double-slit
      s2Slit1: true,
      s2Slit2: true,
      s2Spacing: 0.30, // 0.16..0.46
      s2ProbeY: 0.50, // 0.12..0.88

      // Stage 2: Michelson phase switch
      s3Phase: 0.0, // 0.0..1.0 wavelengths
      s3Dragging: false,

      // Stage 3: Slow-glass crystal steering
      s4Preset: 'lens',
      s4Grid: makeCrystalPreset('lens'),
      s4ShowDots: true,
      s4PaintValue: 1,
      s4Painting: false,

      // Stage 4: Optical handwritten digit classifier (8, 4, 7, 1)
      s5Target: 1, // default to handwritten Digit 4!
      s5Beams: 4, // 1..4 active stroke features
      s5Incoherent: false,
      s5Animating: false,
      s5AnimClock: 0,

      // Stage 5: Real Aspheric Chip bridge
      s6Workload: 0, // 0..2
      s6Highlight: 'all', // 'all' | 'waves' | 'slits' | 'phase' | 'weights' | 'teamwork'
    };

    var programmaticScrollUntil = 0;
    var manualScrollLockUntil = 0;
    var toastTimer = 0;
    var canvasWidth = 800;
    var canvasHeight = 500;
    var dpr = 1;
    var inView = true;

    function isDesktopScrolly() {
      return window.innerWidth >= 1024;
    }

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('is-visible');
      if (toastTimer) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function () {
        toastEl.classList.remove('is-visible');
      }, 2200);
    }

    function stopAutoTour(reason) {
      if (!state.autoTour) return;
      state.autoTour = false;
      if (tourBtn) {
        tourBtn.classList.remove('is-active');
        tourBtn.setAttribute('aria-pressed', 'false');
        var lbl = tourBtn.querySelector('[data-el="tour-label"]');
        if (lbl) lbl.textContent = 'Auto-Tour';
      }
      if (tourFill) tourFill.style.width = '0%';
      if (reason) showToast(reason);
    }

    function scrollStageCardIntoView(stageIdx, smooth) {
      if (!isDesktopScrolly()) return;
      var card = cards[stageIdx];
      if (!card) return;
      var rect = card.getBoundingClientRect();
      var targetY = window.scrollY + rect.top - window.innerHeight * 0.28 + rect.height * 0.14;
      programmaticScrollUntil = performance.now() + 950;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: smooth && !reducedMotion ? 'smooth' : 'auto',
      });
    }

    function startAutoTour() {
      state.autoTour = true;
      state.tourStageTime = 0;
      if (tourBtn) {
        tourBtn.classList.add('is-active');
        tourBtn.setAttribute('aria-pressed', 'true');
        var lbl = tourBtn.querySelector('[data-el="tour-label"]');
        if (lbl) lbl.textContent = 'Tour: On';
      }
      applyStageTourStartState(state.activeStage);
      scrollStageCardIntoView(state.activeStage, true);
      showToast('Auto-Tour started \u2014 scroll or tap anytime to take control');
    }

    function applyStageTourStartState(stageIdx) {
      if (stageIdx === 0) {
        state.s1Mode = 'pond';
        state.s1Speed = 1.0;
        state.s1Wavelength = 0.52;
        state.s1Splashes = [];
      } else if (stageIdx === 1) {
        state.s2Slit1 = true;
        state.s2Slit2 = false;
        state.s2Spacing = 0.30;
        state.s2ProbeY = 0.50;
      } else if (stageIdx === 2) {
        state.s3Phase = 0.0;
      } else if (stageIdx === 3) {
        state.s4Preset = 'empty';
        state.s4Grid = makeCrystalPreset('empty');
        state.s4ShowDots = true;
      } else if (stageIdx === 4) {
        state.s5Target = 1; // Digit 4
        state.s5Beams = 1;
        state.s5Incoherent = false;
        state.s5Animating = false;
      } else if (stageIdx === 5) {
        state.s6Workload = 0;
        state.s6Highlight = 'all';
      }
      renderControlsDock();
    }

    function resetCurrentStage() {
      stopAutoTour();
      var idx = state.activeStage;
      if (idx === 0) {
        state.s1Mode = 'pond';
        state.s1Wavelength = 0.52;
        state.s1Speed = 1.0;
        state.s1Splashes = [];
      } else if (idx === 1) {
        state.s2Slit1 = true;
        state.s2Slit2 = true;
        state.s2Spacing = 0.30;
        state.s2ProbeY = 0.50;
      } else if (idx === 2) {
        state.s3Phase = 0.0;
      } else if (idx === 3) {
        state.s4Preset = 'lens';
        state.s4Grid = makeCrystalPreset('lens');
        state.s4ShowDots = true;
      } else if (idx === 4) {
        state.s5Target = 1;
        state.s5Beams = 4;
        state.s5Incoherent = false;
        state.s5Animating = false;
      } else if (idx === 5) {
        state.s6Workload = 0;
        state.s6Highlight = 'all';
      }
      renderControlsDock();
      showToast('Lab ' + (idx + 1) + ' reset');
    }

    function setActiveStage(stageIdx, opts) {
      var clamped = clamp(Math.round(stageIdx), 0, STAGE_COUNT - 1);
      var options = opts || {};
      var changed = clamped !== state.activeStage || options.force;

      if (options.userInitiated) {
        stopAutoTour();
      }

      state.activeStage = clamped;
      var meta = STAGE_META[clamped];

      if (badgeEl) badgeEl.textContent = meta.badge;
      if (cornerTL) cornerTL.textContent = meta.cornerTL;
      if (cornerBL) cornerBL.textContent = meta.cornerBL;

      canvas.classList.toggle('is-paintable', clamped === 2 || clamped === 3);

      cards.forEach(function (card, i) {
        card.classList.toggle('is-active', i === clamped);
      });
      stepBtns.forEach(function (btn, i) {
        var on = i === clamped;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      updateMobileNarrative(clamped);

      if (changed) {
        renderControlsDock();
      }

      if (options.scrollCard && isDesktopScrolly()) {
        manualScrollLockUntil = performance.now() + 950;
        scrollStageCardIntoView(clamped, true);
      }
    }

    function updateMobileNarrative(idx) {
      if (!mobileCard) return;
      var m = STAGE_META[idx];
      var stage6Cta =
        idx === 5
          ? '<a href="../#light-surface" class="cta-button emerald card-stage6-cta">Explore the Full 3D Pro Light Surface &rarr;</a>'
          : '';
      mobileCard.innerHTML =
        '<div class="card-tag">' + m.tag + '</div>' +
        '<h3 class="card-title">' + m.title + '</h3>' +
        '<p class="card-lead">' + m.lead + '</p>' +
        '<p class="card-body">' + m.body + '</p>' +
        '<div class="card-try"><span class="card-try-label">Try This!</span><p>' + m.tryText + '</p></div>' +
        '<div class="card-idea"><span>' + m.ideaLabel + '</span><strong>' + m.ideaText + '</strong></div>' +
        stage6Cta +
        '<div class="mobile-nav-row">' +
          '<button type="button" class="mobile-step-nav-btn" data-mobile-prev ' + (idx === 0 ? 'disabled' : '') + '>&larr; Prev Lesson</button>' +
          '<button type="button" class="mobile-step-nav-btn primary" data-mobile-next ' + (idx === STAGE_COUNT - 1 ? 'disabled' : '') + '>' +
            (idx === STAGE_COUNT - 1 ? 'Done! \u2713' : 'Next Lesson &rarr;') +
          '</button>' +
        '</div>';

      var prevBtn = mobileCard.querySelector('[data-mobile-prev]');
      var nextBtn = mobileCard.querySelector('[data-mobile-next]');
      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          setActiveStage(state.activeStage - 1, { userInitiated: true });
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          setActiveStage(state.activeStage + 1, { userInitiated: true });
        });
      }
    }

    // ========================================================================
    // DYNAMIC PER-STAGE CONTROLS DOCK
    // ========================================================================
    function renderControlsDock() {
      if (!dockEl) return;
      var idx = state.activeStage;

      if (idx === 0) {
        dockEl.innerHTML =
          '<div class="dock-row">' +
            '<div class="dock-group">' +
              '<span class="dock-label">Wavefront</span>' +
              '<button type="button" class="dock-btn' + (state.s1Mode === 'pond' ? ' is-active' : '') + '" data-s1-mode="pond">Point Source</button>' +
              '<button type="button" class="dock-btn' + (state.s1Mode === 'beam' ? ' is-active' : '') + '" data-s1-mode="beam">Plane Wave</button>' +
            '</div>' +
            '<div class="dock-group">' +
              '<span class="dock-label">Motion</span>' +
              '<button type="button" class="dock-btn' + (state.s1Speed === 1.0 ? ' is-emerald is-active' : '') + '" data-s1-speed="1">Play</button>' +
              '<button type="button" class="dock-btn' + (state.s1Speed === 0.35 ? ' is-amber is-active' : '') + '" data-s1-speed="0.35">Slow-Mo</button>' +
              '<button type="button" class="dock-btn' + (state.s1Speed === 0 ? ' is-active' : '') + '" data-s1-speed="0">Freeze</button>' +
            '</div>' +
          '</div>' +
          '<div class="dock-row">' +
            '<div class="dock-slider-wrap">' +
              '<span class="dock-label">Wavelength (&lambda;)</span>' +
              '<input type="range" class="dock-slider" min="0.15" max="1" step="0.01" value="' + state.s1Wavelength.toFixed(2) + '" data-s1-wl aria-label="Wavelength">' +
              '<span class="dock-value" data-s1-wl-val>' + Math.round(lerp(420, 740, state.s1Wavelength)) + ' nm</span>' +
            '</div>' +
          '</div>';

        dockEl.querySelectorAll('[data-s1-mode]').forEach(function (b) {
          b.addEventListener('click', function () {
            stopAutoTour();
            state.s1Mode = b.getAttribute('data-s1-mode') || 'pond';
            renderControlsDock();
          });
        });
        dockEl.querySelectorAll('[data-s1-speed]').forEach(function (b) {
          b.addEventListener('click', function () {
            stopAutoTour();
            state.s1Speed = parseFloat(b.getAttribute('data-s1-speed') || '1');
            renderControlsDock();
          });
        });
        var wlInput = dockEl.querySelector('[data-s1-wl]');
        if (wlInput) {
          wlInput.addEventListener('input', function () {
            stopAutoTour();
            state.s1Wavelength = parseFloat(wlInput.value);
            var out = dockEl.querySelector('[data-s1-wl-val]');
            if (out) out.textContent = Math.round(lerp(420, 740, state.s1Wavelength)) + ' nm';
          });
        }
      } else if (idx === 1) {
        dockEl.innerHTML =
          '<div class="dock-row">' +
            '<div class="dock-group">' +
              '<span class="dock-label">Doorways</span>' +
              '<button type="button" class="dock-btn' + (state.s2Slit1 ? ' is-on' : '') + '" data-s2-slit="1"><span class="dock-btn-dot"></span>Slit 1: ' + (state.s2Slit1 ? 'ON' : 'OFF') + '</button>' +
              '<button type="button" class="dock-btn is-amber' + (state.s2Slit2 ? ' is-on' : '') + '" data-s2-slit="2"><span class="dock-btn-dot"></span>Slit 2: ' + (state.s2Slit2 ? 'ON' : 'OFF') + '</button>' +
            '</div>' +
            '<div class="dock-slider-wrap">' +
              '<span class="dock-label">Slit Spacing</span>' +
              '<input type="range" class="dock-slider" min="0.16" max="0.46" step="0.01" value="' + state.s2Spacing.toFixed(2) + '" data-s2-space aria-label="Slit spacing">' +
              '<span class="dock-value" data-s2-space-val>' + Math.round(state.s2Spacing * 100) + ' \u00b5m</span>' +
            '</div>' +
          '</div>';

        dockEl.querySelectorAll('[data-s2-slit]').forEach(function (b) {
          b.addEventListener('click', function () {
            stopAutoTour();
            if (b.getAttribute('data-s2-slit') === '1') {
              state.s2Slit1 = !state.s2Slit1;
              if (!state.s2Slit1 && !state.s2Slit2) state.s2Slit2 = true;
            } else {
              state.s2Slit2 = !state.s2Slit2;
              if (!state.s2Slit1 && !state.s2Slit2) state.s2Slit1 = true;
            }
            renderControlsDock();
          });
        });
        var spInput = dockEl.querySelector('[data-s2-space]');
        if (spInput) {
          spInput.addEventListener('input', function () {
            stopAutoTour();
            state.s2Spacing = parseFloat(spInput.value);
            var out = dockEl.querySelector('[data-s2-space-val]');
            if (out) out.textContent = Math.round(state.s2Spacing * 100) + ' \u00b5m';
          });
        }
      } else if (idx === 2) {
        dockEl.innerHTML =
          '<div class="dock-row">' +
            '<div class="dock-slider-wrap">' +
              '<span class="dock-label">Phase-Delay Glass</span>' +
              '<input type="range" class="dock-slider is-amber" min="0" max="1" step="0.01" value="' + state.s3Phase.toFixed(2) + '" data-s3-phase aria-label="Phase delay in wavelengths">' +
              '<span class="dock-value" data-s3-phase-val>' + state.s3Phase.toFixed(2) + ' \u03bb</span>' +
            '</div>' +
          '</div>' +
          '<div class="dock-row">' +
            '<div class="dock-group">' +
              '<span class="dock-label">Quick Snap</span>' +
              '<button type="button" class="dock-btn' + (Math.abs(state.s3Phase - 0) < 0.04 ? ' is-active' : '') + '" data-s3-snap="0">0 \u03bb · Bright (YES)</button>' +
              '<button type="button" class="dock-btn' + (Math.abs(state.s3Phase - 0.25) < 0.04 ? ' is-active' : '') + '" data-s3-snap="0.25">\u00bc \u03bb · Half</button>' +
              '<button type="button" class="dock-btn is-amber' + (Math.abs(state.s3Phase - 0.5) < 0.04 ? ' is-active' : '') + '" data-s3-snap="0.5">\u00bd \u03bb · DARK (NO!)</button>' +
              '<button type="button" class="dock-btn' + (Math.abs(state.s3Phase - 1.0) < 0.04 ? ' is-active' : '') + '" data-s3-snap="1">1 \u03bb · Bright (YES)</button>' +
            '</div>' +
          '</div>';

        var phInput = dockEl.querySelector('[data-s3-phase]');
        if (phInput) {
          phInput.addEventListener('input', function () {
            stopAutoTour();
            state.s3Phase = parseFloat(phInput.value);
            var out = dockEl.querySelector('[data-s3-phase-val]');
            if (out) out.textContent = state.s3Phase.toFixed(2) + ' \u03bb';
          });
        }
        dockEl.querySelectorAll('[data-s3-snap]').forEach(function (b) {
          b.addEventListener('click', function () {
            stopAutoTour();
            state.s3Phase = parseFloat(b.getAttribute('data-s3-snap') || '0');
            renderControlsDock();
          });
        });
      } else if (idx === 3) {
        dockEl.innerHTML =
          '<div class="dock-row">' +
            '<div class="dock-group">' +
              '<span class="dock-label">Glass Pattern</span>' +
              '<button type="button" class="dock-btn is-emerald' + (state.s4Preset === 'empty' ? ' is-active' : '') + '" data-s4-preset="empty">Empty</button>' +
              '<button type="button" class="dock-btn is-emerald' + (state.s4Preset === 'lens' ? ' is-active' : '') + '" data-s4-preset="lens">Convex Lens</button>' +
              '<button type="button" class="dock-btn is-emerald' + (state.s4Preset === 'top' ? ' is-active' : '') + '" data-s4-preset="top">Steer Up</button>' +
              '<button type="button" class="dock-btn is-emerald' + (state.s4Preset === 'bottom' ? ' is-active' : '') + '" data-s4-preset="bottom">Steer Down</button>' +
              '<button type="button" class="dock-btn is-emerald' + (state.s4Preset === 'ai' ? ' is-active' : '') + '" data-s4-preset="ai">AI Weights</button>' +
            '</div>' +
            '<div class="dock-group">' +
              '<button type="button" class="dock-btn' + (state.s4ShowDots ? ' is-on' : '') + '" data-s4-dots><span class="dock-btn-dot"></span>Marching Dots</button>' +
            '</div>' +
          '</div>';

        dockEl.querySelectorAll('[data-s4-preset]').forEach(function (b) {
          b.addEventListener('click', function () {
            stopAutoTour();
            var p = b.getAttribute('data-s4-preset') || 'lens';
            state.s4Preset = p;
            state.s4Grid = makeCrystalPreset(p);
            renderControlsDock();
          });
        });
        var dotsBtn = dockEl.querySelector('[data-s4-dots]');
        if (dotsBtn) {
          dotsBtn.addEventListener('click', function () {
            stopAutoTour();
            state.s4ShowDots = !state.s4ShowDots;
            renderControlsDock();
          });
        }
      } else if (idx === 4) {
        var digitBtns = DIGIT_CLASSES.map(function (dc) {
          var cls = state.s5Target === dc.id ? ' dock-btn is-violet is-active' : ' dock-btn';
          return '<button type="button" class="' + cls.trim() + '" data-s5-target="' + dc.id + '">' + dc.name + '</button>';
        }).join('');

        dockEl.innerHTML =
          '<div class="dock-row">' +
            '<div class="dock-group">' +
              '<span class="dock-label">Handwritten Input</span>' +
              digitBtns +
            '</div>' +
            '<div class="dock-group">' +
              '<button type="button" class="dock-btn is-emerald' + (state.s5Animating ? ' is-active' : '') + '" data-s5-play>' + (state.s5Animating ? 'Stepping 1\u21924...' : 'Step 1 \u2192 4') + '</button>' +
              '<button type="button" class="dock-btn is-amber' + (state.s5Incoherent ? ' is-on' : '') + '" data-s5-incoh><span class="dock-btn-dot"></span>Incoherent (No Phase)</button>' +
            '</div>' +
          '</div>' +
          '<div class="dock-row">' +
            '<div class="dock-slider-wrap">' +
              '<span class="dock-label">Active Strokes</span>' +
              '<input type="range" class="dock-slider is-violet" min="1" max="4" step="1" value="' + state.s5Beams + '" data-s5-beams aria-label="Number of active stroke laser inputs">' +
              '<span class="dock-value" data-s5-beams-val>' + state.s5Beams + ' / 4</span>' +
            '</div>' +
          '</div>';

        dockEl.querySelectorAll('[data-s5-target]').forEach(function (b) {
          b.addEventListener('click', function () {
            stopAutoTour();
            state.s5Target = parseInt(b.getAttribute('data-s5-target') || '0', 10);
            renderControlsDock();
          });
        });
        var bmInput = dockEl.querySelector('[data-s5-beams]');
        if (bmInput) {
          bmInput.addEventListener('input', function () {
            stopAutoTour();
            state.s5Animating = false;
            state.s5Beams = parseInt(bmInput.value, 10);
            var out = dockEl.querySelector('[data-s5-beams-val]');
            if (out) out.textContent = state.s5Beams + ' / 4';
          });
        }
        var playBtn = dockEl.querySelector('[data-s5-play]');
        if (playBtn) {
          playBtn.addEventListener('click', function () {
            stopAutoTour();
            state.s5Animating = true;
            state.s5AnimClock = 0;
            state.s5Beams = 1;
            renderControlsDock();
          });
        }
        var incBtn = dockEl.querySelector('[data-s5-incoh]');
        if (incBtn) {
          incBtn.addEventListener('click', function () {
            stopAutoTour();
            state.s5Incoherent = !state.s5Incoherent;
            renderControlsDock();
          });
        }
      } else if (idx === 5) {
        var wkBtns = CHIP_WORKLOADS.map(function (w) {
          return '<button type="button" class="dock-btn' + (state.s6Workload === w.id ? ' is-active' : '') + '" data-s6-wk="' + w.id + '">' + w.label + '</button>';
        }).join('');
        var hlBtns = CHIP_HIGHLIGHTS.map(function (h) {
          return '<button type="button" class="dock-btn is-emerald' + (state.s6Highlight === h.id ? ' is-active' : '') + '" data-s6-hl="' + h.id + '">' + h.label + '</button>';
        }).join('');

        dockEl.innerHTML =
          '<div class="dock-row">' +
            '<div class="dock-group"><span class="dock-label">Workload</span>' + wkBtns + '</div>' +
          '</div>' +
          '<div class="dock-row">' +
            '<div class="dock-group"><span class="dock-label">Spot on Chip</span>' + hlBtns + '</div>' +
          '</div>';

        dockEl.querySelectorAll('[data-s6-wk]').forEach(function (b) {
          b.addEventListener('click', function () {
            stopAutoTour();
            state.s6Workload = parseInt(b.getAttribute('data-s6-wk') || '0', 10);
            renderControlsDock();
          });
        });
        dockEl.querySelectorAll('[data-s6-hl]').forEach(function (b) {
          b.addEventListener('click', function () {
            stopAutoTour();
            state.s6Highlight = b.getAttribute('data-s6-hl') || 'all';
            renderControlsDock();
          });
        });
      }
    }

    function setTelemetry(items) {
      if (!telemetryEl) return;
      var html = '';
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var cls = it.tone ? 'tel-v is-' + it.tone : 'tel-v';
        html += '<div class="tel-cell"><span class="tel-k">' + it.k + '</span><span class="' + cls + '">' + it.v + '</span></div>';
      }
      telemetryEl.innerHTML = html;
    }

    // ========================================================================
    // STAGE 1 RENDERER — LIGHT TRAVELS LIKE RIPPLES ON A POND
    // ========================================================================
    function drawStage1(t) {
      var W = canvasWidth;
      var H = canvasHeight;
      var wlPx = lerp(14, 30, state.s1Wavelength); // in buffer pixels
      var k = (Math.PI * 2) / wlPx;
      var omega = 4.6;
      var srcX = state.s1Mode === 'pond' ? bufW * 0.36 : bufW * 0.11;
      var srcY = bufH * 0.42;

      var data = imgData.data;
      var x, y, idx, val;

      // Prune expired user splashes
      for (var s = state.s1Splashes.length - 1; s >= 0; s--) {
        if (t - state.s1Splashes[s].t0 > 7.0) {
          state.s1Splashes.splice(s, 1);
        }
      }

      for (y = 0; y < bufH; y++) {
        for (x = 0; x < bufW; x++) {
          idx = (y * bufW + x) * 4;
          if (state.s1Mode === 'pond') {
            var dx = x - srcX;
            var dy = y - srcY;
            var r = Math.sqrt(dx * dx + dy * dy);
            var env = 1 / (1 + r * 0.015);
            val = Math.sin(k * r - omega * t) * env;
          } else {
            var bx = x - srcX;
            var by = y - srcY;
            var beamEnv = Math.exp(-(by * by) / (2 * 26 * 26));
            var maskX = bx < 0 ? Math.exp((bx * bx) / -18) : 1;
            val = Math.sin(k * bx - omega * t) * beamEnv * maskX;
          }

          // Add any user-tapped splash ripples
          for (var u = 0; u < state.s1Splashes.length; u++) {
            var sp = state.s1Splashes[u];
            var age = Math.max(0, t - sp.t0);
            var sdx = x - sp.x * bufW;
            var sdy = y - sp.y * bufH;
            var sr = Math.sqrt(sdx * sdx + sdy * sdy);
            var front = age * 36;
            var packet = Math.exp(-Math.pow((sr - front) / 14, 2)) * Math.exp(-age * 0.42);
            val += Math.sin(k * 1.15 * sr - omega * 1.15 * t) * packet * 0.85;
          }

          writeWavePixel(data, idx, val, 1.05);
        }
      }

      offCtx.putImageData(imgData, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(offCanvas, 0, 0, W, H);

      // Emitter hardware glow
      var ex = (srcX / bufW) * W;
      var ey = (srcY / bufH) * H;
      var grad = ctx.createRadialGradient(ex, ey, 2, ex, ey, 28);
      grad.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
      grad.addColorStop(0.35, 'rgba(56, 189, 248, 0.55)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ex, ey, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Label emitter
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#e0f2fe';
      ctx.textAlign = 'center';
      ctx.fillText(state.s1Mode === 'pond' ? 'POINT SOURCE' : 'PLANE-WAVE LASER', ex, ey - 16);

      // Embedded Side-View 1D Wave Cutaway Card at bottom of viewport
      var cardW = Math.min(W - 28, 490);
      var cardH = Math.min(92, H * 0.25);
      var cardX = (W - cardW) * 0.5;
      var cardY = H - cardH - 34;

      ctx.save();
      ctx.fillStyle = 'rgba(5, 10, 22, 0.86)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.34)';
      ctx.lineWidth = 1.2;
      roundRect(ctx, cardX, cardY, cardW, cardH, 11);
      ctx.fill();
      ctx.stroke();

      // Header inside cutaway
      var compact = W < 460;
      ctx.font = (compact ? '600 9px' : '600 10px') + ' "JetBrains Mono", monospace';
      ctx.fillStyle = '#7dd3fc';
      ctx.textAlign = 'left';
      ctx.fillText(compact ? 'SIDE VIEW' : 'SIDE VIEW: HEIGHT OF THE WAVE', cardX + 10, cardY + 16);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#9aa9c2';
      ctx.fillText(compact ? '+ PEAK / \u2212 VALLEY' : '+ PEAK (CYAN)   /   \u2212 VALLEY (AMBER)', cardX + cardW - 10, cardY + 16);

      var midY = cardY + cardH * 0.58;
      var amp = cardH * 0.27;
      var leftX = cardX + 16;
      var rightX = cardX + cardW - 16;
      var spanX = rightX - leftX;
      var wlScreen = lerp(52, 118, state.s1Wavelength);
      var kScreen = (Math.PI * 2) / wlScreen;

      // Zero line
      ctx.strokeStyle = 'rgba(148, 184, 224, 0.22)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(leftX, midY);
      ctx.lineTo(rightX, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw colored sine curve (cyan above zero, amber below zero)
      for (var px = 0; px < spanX; px += 2) {
        var x1 = leftX + px;
        var x2 = leftX + px + 2;
        var v1 = Math.sin(kScreen * px - omega * t);
        var v2 = Math.sin(kScreen * (px + 2) - omega * t);
        var y1 = midY - v1 * amp;
        var y2 = midY - v2 * amp;
        ctx.strokeStyle = (v1 + v2) >= 0 ? '#38bdf8' : '#f59e0b';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Floating Buoy riding up and down at x = 35% of card
      var buoyPx = spanX * 0.32;
      var buoyVal = Math.sin(kScreen * buoyPx - omega * t);
      var buoyX = leftX + buoyPx;
      var buoyY = midY - buoyVal * amp;

      ctx.fillStyle = buoyVal >= 0 ? '#e0f2fe' : '#fef3c7';
      ctx.strokeStyle = buoyVal >= 0 ? '#38bdf8' : '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(buoyX, buoyY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Wavelength bracket between two peaks on right half
      var phaseShiftPx = (((omega * t) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      var peak0 = ((Math.PI * 0.5 + phaseShiftPx) / kScreen) % wlScreen;
      var pA = leftX + spanX * 0.5 + peak0 * 0.5;
      if (pA + wlScreen < rightX - 8) {
        var brY = cardY + cardH - 11;
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.72)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(pA, brY);
        ctx.lineTo(pA + wlScreen, brY);
        ctx.moveTo(pA, brY - 4);
        ctx.lineTo(pA, brY + 4);
        ctx.moveTo(pA + wlScreen, brY - 4);
        ctx.lineTo(pA + wlScreen, brY + 4);
        ctx.stroke();
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.fillStyle = '#e0f2fe';
        ctx.textAlign = 'center';
        ctx.fillText('1 WAVE (\u03bb)', pA + wlScreen * 0.5, brY - 3);
      }

      ctx.restore();

      if (cornerTR) {
        cornerTR.textContent = state.s1Speed === 0 ? 'FROZEN FRAME' : state.s1Mode === 'pond' ? 'RADIAL RIPPLES' : 'PLANE WAVEFRONT';
      }
      if (cornerBR) {
        cornerBR.textContent = buoyVal >= 0 ? 'BUOY: + PEAK' : 'BUOY: \u2212 VALLEY';
      }

      var nm = Math.round(lerp(420, 740, state.s1Wavelength));
      setTelemetry([
        { k: 'WAVEFRONT', v: state.s1Mode === 'pond' ? 'Point Source (Radial)' : 'Plane Wave (Collimated)', tone: 'cyan' },
        { k: 'WAVELENGTH (\u03bb)', v: nm + ' nm (' + (nm < 520 ? 'High Freq / Blue' : nm > 620 ? 'Lower Freq / Red' : 'Mid Visible') + ')', tone: 'emerald' },
        { k: 'FIELD AMPLITUDE', v: buoyVal > 0.25 ? '+ Crest (Positive Field)' : buoyVal < -0.25 ? '\u2212 Trough (Negative Field)' : 'Zero Crossing (Node)', tone: buoyVal >= 0 ? 'cyan' : 'amber' },
      ]);
    }

    // ========================================================================
    // STAGE 2 RENDERER — DOUBLE-SLIT EXPERIMENT
    // ========================================================================
    function drawStage2(t) {
      var W = canvasWidth;
      var H = canvasHeight;
      var barrierCol = Math.round(bufW * 0.20);
      var screenCol = Math.round(bufW * 0.80);
      var cy = bufH * 0.5;
      var halfSep = state.s2Spacing * bufH * 0.5;
      var s1Y = cy - halfSep;
      var s2Y = cy + halfSep;
      var k = (Math.PI * 2) / 14.5;
      var omega = 4.8;
      var a1 = state.s2Slit1 ? 1 : 0;
      var a2 = state.s2Slit2 ? 1 : 0;
      var norm = a1 + a2 > 1 ? 0.68 : 0.92;

      var data = imgData.data;
      var x, y, idx;

      for (y = 0; y < bufH; y++) {
        for (x = 0; x < bufW; x++) {
          idx = (y * bufW + x) * 4;
          if (x < barrierCol - 1) {
            // Incoming plane waves
            var inc = Math.sin(k * x - omega * t) * 0.72;
            writeWavePixel(data, idx, inc, 1.0);
          } else if (x <= barrierCol + 1) {
            // Barrier wall with two glowing slits
            var near1 = Math.abs(y - s1Y) < 3.6 && a1 > 0;
            var near2 = Math.abs(y - s2Y) < 3.6 && a2 > 0;
            if (near1 || near2) {
              data[idx] = 186;
              data[idx + 1] = 230;
              data[idx + 2] = 253;
              data[idx + 3] = 255;
            } else {
              data[idx] = 18;
              data[idx + 1] = 28;
              data[idx + 2] = 46;
              data[idx + 3] = 255;
            }
          } else if (x <= screenCol) {
            var dx = x - barrierCol;
            var val = 0;
            if (a1) {
              var r1 = Math.sqrt(dx * dx + (y - s1Y) * (y - s1Y));
              val += (Math.sin(k * r1 - omega * t) / (1 + r1 * 0.011)) * a1;
            }
            if (a2) {
              var r2 = Math.sqrt(dx * dx + (y - s2Y) * (y - s2Y));
              val += (Math.sin(k * r2 - omega * t) / (1 + r2 * 0.011)) * a2;
            }
            writeWavePixel(data, idx, val * norm, 1.12);
          } else {
            data[idx] = 6;
            data[idx + 1] = 11;
            data[idx + 2] = 22;
            data[idx + 3] = 255;
          }
        }
      }

      offCtx.putImageData(imgData, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(offCanvas, 0, 0, W, H);

      var bx = (barrierCol / bufW) * W;
      var sx = (screenCol / bufW) * W;
      var s1ScreenY = (s1Y / bufH) * H;
      var s2ScreenY = (s2Y / bufH) * H;

      // Crisp barrier wall & glowing slits
      ctx.fillStyle = '#142038';
      ctx.fillRect(bx - 4, 0, 8, H);
      ctx.strokeStyle = 'rgba(148, 184, 224, 0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx - 4, 0, 8, H);

      function drawSlitAperture(sy, on, label, col) {
        ctx.fillStyle = on ? col : '#0b1222';
        ctx.fillRect(bx - 5, sy - 9, 10, 18);
        if (on) {
          ctx.shadowColor = col;
          ctx.shadowBlur = 14;
          ctx.fillStyle = '#e0f2fe';
          ctx.fillRect(bx - 3, sy - 6, 6, 12);
          ctx.shadowBlur = 0;
        }
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = on ? '#e0f2fe' : '#64748b';
        ctx.textAlign = 'right';
        ctx.fillText(label, bx - 10, sy + 4);
      }
      drawSlitAperture(s1ScreenY, state.s2Slit1, 'S1', '#38bdf8');
      drawSlitAperture(s2ScreenY, state.s2Slit2, 'S2', '#f59e0b');

      // Right-hand Detector Screen + Live Intensity Graph
      var screenW = 14;
      var graphX = sx + screenW + 8;
      var graphMaxW = W - graphX - 14;
      var dxScr = screenCol - barrierCol;

      ctx.fillStyle = 'rgba(7, 12, 24, 0.92)';
      ctx.fillRect(sx, 0, W - sx, H);

      ctx.strokeStyle = 'rgba(148, 184, 224, 0.25)';
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, H);
      ctx.stroke();

      // Compute exact time-averaged intensity I(y) = |E1 + E2|^2 along screen
      var firstDarkY = -1;
      var bestBrightY = H * 0.5;
      ctx.beginPath();
      for (var py = 6; py < H - 6; py += 2) {
        var byBuf = (py / H) * bufH;
        var r1s = Math.sqrt(dxScr * dxScr + (byBuf - s1Y) * (byBuf - s1Y));
        var r2s = Math.sqrt(dxScr * dxScr + (byBuf - s2Y) * (byBuf - s2Y));
        var c1r = a1 ? Math.cos(k * r1s) : 0;
        var c1i = a1 ? Math.sin(k * r1s) : 0;
        var c2r = a2 ? Math.cos(k * r2s) : 0;
        var c2i = a2 ? Math.sin(k * r2s) : 0;
        var re = c1r + c2r;
        var im = c1i + c2i;
        var inten = (re * re + im * im) / 4; // 0..1 when both on; 0.25 when one on
        var edgeFalloff = Math.exp(-Math.pow((py - H * 0.5) / (H * 0.52), 2));
        var shown = inten * (0.4 + 0.6 * edgeFalloff);

        // Glowing stripe pixel on detector strip
        var alpha = clamp(shown * 1.1, 0.02, 1);
        ctx.fillStyle = 'rgba(56, 189, 248, ' + alpha.toFixed(3) + ')';
        ctx.fillRect(sx + 2, py, screenW - 4, 2.5);
        if (shown > 0.65) {
          ctx.fillStyle = 'rgba(224, 242, 254, ' + ((shown - 0.55) * 1.5).toFixed(3) + ')';
          ctx.fillRect(sx + 4, py, screenW - 8, 2.5);
        }

        // Track first dark stripe above center for callout
        if (a1 && a2 && firstDarkY < 0 && py < H * 0.48 && py > H * 0.22 && inten < 0.05) {
          firstDarkY = py;
        }

        var gx = graphX + shown * graphMaxW;
        if (py === 6) ctx.moveTo(gx, py);
        else ctx.lineTo(gx, py);
      }
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Callout labels on screen
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      if (a1 && a2) {
        ctx.fillStyle = '#e0f2fe';
        ctx.fillText('BRIGHT (+ +)', graphX + 4, bestBrightY - 6);
        if (firstDarkY > 0) {
          ctx.fillStyle = '#fbbf24';
          ctx.fillText('DARK (+ \u2212)', graphX + 4, firstDarkY + 3);
        }
      } else {
        ctx.fillStyle = '#9aa9c2';
        ctx.fillText('1 SLIT = SMOOTH', graphX + 4, H * 0.5 - 6);
        ctx.fillText('NO DARK STRIPES', graphX + 4, H * 0.5 + 10);
      }

      // Interactive Probe on Detector Screen
      var probeY = clamp(state.s2ProbeY, 0.12, 0.88) * H;
      var probeBufY = (probeY / H) * bufH;
      var pr1 = Math.sqrt(dxScr * dxScr + (probeBufY - s1Y) * (probeBufY - s1Y));
      var pr2 = Math.sqrt(dxScr * dxScr + (probeBufY - s2Y) * (probeBufY - s2Y));
      var dPhi = Math.abs(k * (pr1 - pr2)) % (Math.PI * 2);
      var match = Math.cos(dPhi); // +1 adding, -1 canceling
      var probeInten = a1 && a2 ? Math.pow(Math.cos(dPhi * 0.5), 2) : 0.25;

      // Dashed sightlines from slits to probe
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      if (a1) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.beginPath();
        ctx.moveTo(bx + 4, s1ScreenY);
        ctx.lineTo(sx, probeY);
        ctx.stroke();
      }
      if (a2) {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
        ctx.beginPath();
        ctx.moveTo(bx + 4, s2ScreenY);
        ctx.lineTo(sx, probeY);
        ctx.stroke();
      }
      ctx.restore();

      // Probe reticle circle
      ctx.strokeStyle = probeInten > 0.55 ? '#38bdf8' : probeInten < 0.2 ? '#fbbf24' : '#e0f2fe';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx + screenW * 0.5, probeY, 7, 0, Math.PI * 2);
      ctx.stroke();

      if (cornerTR) {
        cornerTR.textContent = a1 && a2 ? '2 SLITS · INTERFERENCE STRIPES' : '1 SLIT · NO INTERFERENCE';
      }
      if (cornerBR) {
        if (a1 && a2) {
          cornerBR.textContent =
            probeInten > 0.72
              ? 'PROBE: + & + ADDING (' + Math.round(probeInten * 100) + '%)'
              : probeInten < 0.22
                ? 'PROBE: + & \u2212 CANCELING (' + Math.round(probeInten * 100) + '%)'
                : 'PROBE: PARTIAL (' + Math.round(probeInten * 100) + '%)';
        } else {
          cornerBR.textContent = 'TURN BOTH SLITS ON!';
        }
      }

      setTelemetry([
        { k: 'ACTIVE SLITS', v: a1 && a2 ? 'Slit 1 + Slit 2 (Overlapping)' : a1 ? 'Slit 1 Only (Smooth Glow)' : 'Slit 2 Only (Smooth Glow)', tone: a1 && a2 ? 'cyan' : 'amber' },
        { k: 'PROBE RESULT', v: a1 && a2 ? (match > 0.4 ? 'Waves Adding Together (+ +)' : match < -0.4 ? 'Waves Canceling to Dark (+ \u2212)' : 'Half-Matched Waves') : 'Only 1 Wave Present', tone: match > 0.4 ? 'emerald' : match < -0.4 ? 'amber' : 'cyan' },
        { k: 'STRIPE BRIGHTNESS', v: Math.round(probeInten * 100) + '% Light at Probe', tone: probeInten > 0.6 ? 'cyan' : 'amber' },
      ]);
    }

    // ========================================================================
    // STAGE 3 RENDERER — MICHELSON INTERFEROMETER (PHASE SWITCH)
    // ========================================================================
    function drawWaveSegment(x0, y0, x1, y1, phaseOffset, amp, freq, colorPlus, colorMinus, lineW) {
      var dx = x1 - x0;
      var dy = y1 - y0;
      var len = Math.sqrt(dx * dx + dy * dy);
      if (len < 2) return;
      var ux = dx / len;
      var uy = dy / len;
      var nx = -uy;
      var ny = ux;
      var steps = Math.max(16, Math.round(len / 2.2));
      ctx.lineWidth = lineW || 2.3;
      for (var i = 0; i < steps; i++) {
        var d1 = (i / steps) * len;
        var d2 = ((i + 1) / steps) * len;
        var v1 = Math.sin(d1 * freq - phaseOffset);
        var v2 = Math.sin(d2 * freq - phaseOffset);
        var px1 = x0 + ux * d1 + nx * v1 * amp;
        var py1 = y0 + uy * d1 + ny * v1 * amp;
        var px2 = x0 + ux * d2 + nx * v2 * amp;
        var py2 = y0 + uy * d2 + ny * v2 * amp;
        ctx.strokeStyle = (v1 + v2) >= 0 ? colorPlus : colorMinus;
        ctx.beginPath();
        ctx.moveTo(px1, py1);
        ctx.lineTo(px2, py2);
        ctx.stroke();
      }
    }

    function drawStage3(t) {
      var W = canvasWidth;
      var H = canvasHeight;

      // Subtle optical bench background
      ctx.fillStyle = '#050a16';
      ctx.fillRect(0, 0, W, H);

      // Bench dot grid
      ctx.fillStyle = 'rgba(148, 184, 224, 0.08)';
      for (var gx = 20; gx < W; gx += 28) {
        for (var gy = 20; gy < H; gy += 28) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      var splitX = W < 480 ? W * 0.42 : W * 0.37;
      var splitY = H * 0.46;
      var laserX = W * 0.10;
      var mirrorAY = W < 480 ? H * 0.17 : H * 0.14;
      var mirrorBX = (W < 480 ? W * 0.78 : W * 0.67) + state.s3Phase * 12;
      var detectorY = H * 0.82;

      var phaseRad = state.s3Phase * Math.PI * 2;
      var omega = 4.6;
      var freq = 0.20;
      var outputAmp = Math.abs(Math.cos(phaseRad * 0.5)); // 1 at 0, 0 at 0.5, 1 at 1.0
      var outputIntensity = outputAmp * outputAmp;

      // Subtle guide tubes
      ctx.strokeStyle = 'rgba(148, 184, 224, 0.14)';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(laserX, splitY);
      ctx.lineTo(mirrorBX, splitY);
      ctx.moveTo(splitX, mirrorAY);
      ctx.lineTo(splitX, detectorY);
      ctx.stroke();

      // Incoming laser wave (Left -> Beam Splitter)
      drawWaveSegment(laserX + 26, splitY, splitX - 14, splitY, omega * t, 7, freq, '#38bdf8', '#f59e0b', 2.4);

      // Arm A (Up to Mirror A and back)
      drawWaveSegment(splitX - 4, splitY - 14, splitX - 4, mirrorAY + 10, omega * t, 6, freq, '#38bdf8', '#f59e0b', 2.0);
      drawWaveSegment(splitX + 4, mirrorAY + 10, splitX + 4, splitY - 14, omega * t, 6, freq, 'rgba(56,189,248,0.65)', 'rgba(245,158,11,0.65)', 1.8);

      // Arm B (Right through Emerald Phase-Delay Glass to Mirror B and back)
      var glassCenterX = lerp(splitX, mirrorBX, 0.48);
      var glassW = 24 + state.s3Phase * 42;
      var glassH = 56;

      drawWaveSegment(splitX + 14, splitY - 4, mirrorBX - 10, splitY - 4, omega * t, 6, freq, '#38bdf8', '#f59e0b', 2.0);
      // Returning Arm B wave carries phase delay!
      drawWaveSegment(mirrorBX - 10, splitY + 4, splitX + 14, splitY + 4, omega * t - phaseRad, 6, freq, '#34d399', '#fbbf24', 2.2);

      // Emerald Phase-Delay Glass Block
      ctx.save();
      ctx.fillStyle = 'rgba(52, 211, 153, ' + (0.14 + state.s3Phase * 0.22).toFixed(3) + ')';
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.78)';
      ctx.lineWidth = 2;
      roundRect(ctx, glassCenterX - glassW * 0.5, splitY - glassH * 0.5, glassW, glassH, 7);
      ctx.fill();
      ctx.stroke();
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#a7f3d0';
      ctx.textAlign = 'center';
      ctx.fillText('DELAY GLASS', glassCenterX, splitY - glassH * 0.5 - 8);
      ctx.fillText('+' + state.s3Phase.toFixed(2) + ' \u03bb', glassCenterX, splitY + glassH * 0.5 + 14);
      ctx.restore();

      // Output Arm (Splitter -> Detector Bulb): Combined Wave!
      var outWaveAmp = Math.max(0.5, outputAmp * 9.5);
      if (outputAmp > 0.05) {
        drawWaveSegment(splitX, splitY + 14, splitX, detectorY - 24, omega * t - phaseRad * 0.5, outWaveAmp, freq, '#38bdf8', '#f59e0b', 2.8);
      } else {
        // Flat canceled zero line!
        ctx.strokeStyle = 'rgba(148, 184, 224, 0.42)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(splitX, splitY + 14);
        ctx.lineTo(splitX, detectorY - 24);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Laser Housing
      ctx.fillStyle = '#14223d';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6;
      roundRect(ctx, laserX - 18, splitY - 16, 44, 32, 7);
      ctx.fill();
      ctx.stroke();
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#e0f2fe';
      ctx.textAlign = 'center';
      ctx.fillText('LASER', laserX + 4, splitY + 4);

      // 45-degree Beam Splitter
      ctx.save();
      ctx.translate(splitX, splitY);
      ctx.rotate(-Math.PI / 4);
      ctx.fillStyle = 'rgba(125, 211, 252, 0.25)';
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2.4;
      ctx.fillRect(-20, -3, 40, 6);
      ctx.strokeRect(-20, -3, 40, 6);
      ctx.restore();
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#7dd3fc';
      ctx.textAlign = 'right';
      ctx.fillText('HALF-MIRROR', splitX - 20, splitY + 26);

      // Mirror A (Top)
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(splitX - 28, mirrorAY - 5, 56, 8);
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(splitX - 28, mirrorAY + 1, 56, 3);
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = 'center';
      ctx.fillText('MIRROR A (FIXED)', splitX, mirrorAY - 11);

      // Mirror B (Right)
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(mirrorBX - 2, splitY - 28, 8, 56);
      ctx.fillStyle = '#a7f3d0';
      ctx.fillRect(mirrorBX - 4, splitY - 28, 3, 56);
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#a7f3d0';
      ctx.textAlign = 'center';
      ctx.fillText('MIRROR B', mirrorBX, splitY - 35);

      // Photonic Detector Bulb (Bottom)
      var bulbR = 22;
      if (outputIntensity > 0.03) {
        var bGrad = ctx.createRadialGradient(splitX, detectorY, 3, splitX, detectorY, 54 * (0.4 + 0.6 * outputIntensity));
        bGrad.addColorStop(0, 'rgba(224, 242, 254, ' + (0.95 * outputIntensity).toFixed(3) + ')');
        bGrad.addColorStop(0.45, 'rgba(56, 189, 248, ' + (0.62 * outputIntensity).toFixed(3) + ')');
        bGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.arc(splitX, detectorY, 54, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = outputIntensity > 0.12 ? 'rgba(56, 189, 248, ' + (0.2 + 0.78 * outputIntensity).toFixed(3) + ')' : '#0c1324';
      ctx.strokeStyle = outputIntensity > 0.5 ? '#bae6fd' : outputIntensity < 0.08 ? '#f59e0b' : '#475569';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(splitX, detectorY, bulbR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      var pct = Math.round(outputIntensity * 100);
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = outputIntensity > 0.5 ? '#041224' : '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(pct + '%', splitX, detectorY + 4);

      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      var statusLabel = pct >= 85 ? 'BRIGHT (YES · +)' : pct <= 8 ? 'DARK! (NO · CANCELED)' : 'PARTIAL LIGHT';
      ctx.fillStyle = pct >= 85 ? '#7dd3fc' : pct <= 8 ? '#fbbf24' : '#cbd5e1';
      ctx.fillText(statusLabel, splitX + bulbR + 12, detectorY + 4);

      // Right-Side Mini Wave-Alignment Scope (if width allows)
      var scopeW = Math.min(205, W * 0.25);
      var scopeH = H * 0.62;
      var scopeX = W - scopeW - 12;
      var scopeY = H * 0.20;

      if (W >= 460) {
        ctx.save();
        ctx.fillStyle = 'rgba(7, 13, 26, 0.9)';
        ctx.strokeStyle = 'rgba(148, 184, 224, 0.22)';
        ctx.lineWidth = 1.2;
        roundRect(ctx, scopeX, scopeY, scopeW, scopeH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.fillStyle = '#e0f2fe';
        ctx.textAlign = 'left';
        ctx.fillText('WAVE ALIGNMENT', scopeX + 10, scopeY + 18);

        var rows = [
          { lbl: 'Arm A (Fixed)', y: scopeY + scopeH * 0.30, fn: function (ph) { return Math.sin(ph); }, col: '#38bdf8' },
          { lbl: 'Arm B (Delayed)', y: scopeY + scopeH * 0.57, fn: function (ph) { return Math.sin(ph - phaseRad); }, col: '#34d399' },
          { lbl: 'A + B Output', y: scopeY + scopeH * 0.84, fn: function (ph) { return 0.5 * (Math.sin(ph) + Math.sin(ph - phaseRad)); }, col: pct <= 8 ? '#fbbf24' : '#7dd3fc' },
        ];

        for (var r = 0; r < rows.length; r++) {
          var row = rows[r];
          ctx.font = '500 9px "JetBrains Mono", monospace';
          ctx.fillStyle = '#9aa9c2';
          ctx.fillText(row.lbl, scopeX + 10, row.y - 18);

          ctx.strokeStyle = 'rgba(148, 184, 224, 0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(scopeX + 10, row.y);
          ctx.lineTo(scopeX + scopeW - 10, row.y);
          ctx.stroke();

          ctx.strokeStyle = row.col;
          ctx.lineWidth = r === 2 ? 2.4 : 1.8;
          ctx.beginPath();
          for (var sxp = 0; sxp <= scopeW - 20; sxp += 2) {
            var ph = (sxp / (scopeW - 20)) * Math.PI * 4 - omega * t * 0.8;
            var yv = row.y - row.fn(ph) * 14;
            if (sxp === 0) ctx.moveTo(scopeX + 10 + sxp, yv);
            else ctx.lineTo(scopeX + 10 + sxp, yv);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      if (cornerTR) cornerTR.textContent = 'DELAY: ' + state.s3Phase.toFixed(2) + ' \u03bb';
      if (cornerBR) cornerBR.textContent = 'OUTPUT: ' + pct + '% ' + (pct <= 8 ? 'DARK' : pct >= 85 ? 'BRIGHT' : '');

      setTelemetry([
        { k: 'PHASE DELAY', v: state.s3Phase.toFixed(2) + ' \u03bb (' + Math.round(state.s3Phase * 360) + '\u00b0)', tone: 'amber' },
        { k: 'WAVE MATCH', v: pct >= 85 ? 'Peaks Aligned (+ +)' : pct <= 8 ? 'Opposite (+ meets \u2212!)' : 'Partially Shifted', tone: pct <= 8 ? 'amber' : 'emerald' },
        { k: 'DETECTOR OUTPUT', v: pct + '% ' + (pct >= 85 ? 'BRIGHT (YES)' : pct <= 8 ? 'DARK (NO!)' : 'DIM'), tone: pct >= 85 ? 'cyan' : 'amber' },
      ]);
    }

    // ========================================================================
    // STAGE 4 RENDERER — SLOWING LIGHT DOWN TO STEER IT (CRYSTAL WEIGHT MASK)
    // ========================================================================
    function getStage4Geometry() {
      return {
        slabX: canvasWidth * 0.20,
        slabY: canvasHeight * 0.13,
        slabW: canvasWidth * 0.54,
        slabH: canvasHeight * 0.74,
      };
    }

    function drawStage4(t) {
      var W = canvasWidth;
      var H = canvasHeight;
      var g = getStage4Geometry();
      var cellW = g.slabW / S4_COLS;
      var cellH = g.slabH / S4_ROWS;

      ctx.fillStyle = '#050a16';
      ctx.fillRect(0, 0, W, H);

      // Compute refractive-index column profiles & wavefront optical path delay
      // Each horizontal ray i (0..N_RAYS-1) bends toward slower (higher n) neighbors!
      var N_RAYS = 21;
      var N_STEPS = 28;
      var rayPathsX = [];
      var rayPathsY = [];
      var rayPhase = [];
      var bucketEnergy = [0, 0, 0]; // Top, Center, Bottom

      function sampleN(nx, ny) {
        // nx, ny in [0..1] inside slab
        if (nx < 0 || nx >= 1 || ny < 0 || ny >= 1) return 1.0;
        // Smooth bilinear sample over crystal grid so lens bends gracefully
        var fx = nx * S4_COLS - 0.5;
        var fy = ny * S4_ROWS - 0.5;
        var c0 = clamp(Math.floor(fx), 0, S4_COLS - 1);
        var r0 = clamp(Math.floor(fy), 0, S4_ROWS - 1);
        var c1 = clamp(c0 + 1, 0, S4_COLS - 1);
        var r1 = clamp(r0 + 1, 0, S4_ROWS - 1);
        var tx = clamp(fx - c0, 0, 1);
        var ty = clamp(fy - r0, 0, 1);
        var v00 = state.s4Grid[r0 * S4_COLS + c0];
        var v10 = state.s4Grid[r0 * S4_COLS + c1];
        var v01 = state.s4Grid[r1 * S4_COLS + c0];
        var v11 = state.s4Grid[r1 * S4_COLS + c1];
        var v = lerp(lerp(v00, v10, tx), lerp(v01, v11, tx), ty);
        return 1.0 + 0.55 * v;
      }

      var startX = W * 0.06;
      var endX = W * 0.82;
      var stepDx = (endX - startX) / N_STEPS;

      for (var ri = 0; ri < N_RAYS; ri++) {
        var fracY = (ri + 0.5) / N_RAYS;
        var py = g.slabY + fracY * g.slabH;
        var slope = 0; // dy/dx
        var optPath = 0;
        var xs = new Float32Array(N_STEPS + 1);
        var ys = new Float32Array(N_STEPS + 1);
        var phs = new Float32Array(N_STEPS + 1);

        for (var st = 0; st <= N_STEPS; st++) {
          var px = startX + st * stepDx;
          xs[st] = px;
          ys[st] = py;
          phs[st] = optPath;

          var nx = (px - g.slabX) / g.slabW;
          var ny = (py - g.slabY) / g.slabH;
          var nHere = sampleN(nx, ny);
          optPath += nHere * stepDx * 0.095;

          // Snell/Eikonal gradient: ray bends smoothly TOWARD higher n (+dn/dy)
          if (nx >= -0.02 && nx <= 1.02 && ny >= 0 && ny <= 1) {
            var eps = 0.12;
            var nDown = sampleN(nx, clamp(ny + eps, 0, 0.999));
            var nUp = sampleN(nx, clamp(ny - eps, 0, 0.999));
            var dndy = (nDown - nUp) / (2 * eps);
            slope += dndy * 0.036;
            slope = clamp(slope, -0.34, 0.34);
          }
          py = clamp(py + slope * stepDx, H * 0.09, H * 0.91);
        }

        rayPathsX.push(xs);
        rayPathsY.push(ys);
        rayPhase.push(phs);

        // Accumulate arriving energy into Top / Center / Bottom targets
        var endFrac = (ys[N_STEPS] - g.slabY) / g.slabH;
        if (endFrac < 0.34) bucketEnergy[0] += 1;
        else if (endFrac <= 0.66) bucketEnergy[1] += 1;
        else bucketEnergy[2] += 1;
      }

      // Draw Crystal Slab Frame & Paintable Emerald Slow-Glass Grid
      ctx.fillStyle = 'rgba(11, 20, 38, 0.72)';
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
      ctx.lineWidth = 1.6;
      roundRect(ctx, g.slabX, g.slabY, g.slabW, g.slabH, 10);
      ctx.fill();
      ctx.stroke();

      var patchCount = 0;
      for (var r = 0; r < S4_ROWS; r++) {
        for (var c = 0; c < S4_COLS; c++) {
          var cx = g.slabX + c * cellW;
          var cy = g.slabY + r * cellH;
          var active = state.s4Grid[r * S4_COLS + c] === 1;
          if (active) {
            patchCount++;
            ctx.fillStyle = 'rgba(16, 185, 129, 0.34)';
            ctx.fillRect(cx + 1.5, cy + 1.5, cellW - 3, cellH - 3);
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.72)';
            ctx.lineWidth = 1.2;
            ctx.strokeRect(cx + 1.5, cy + 1.5, cellW - 3, cellH - 3);
          } else {
            ctx.strokeStyle = 'rgba(148, 184, 224, 0.08)';
            ctx.lineWidth = 1;
            ctx.strokeRect(cx + 1, cy + 1, cellW - 2, cellH - 2);
          }
        }
      }

      // Draw Faint Streamlines (light rays bending)
      for (var rj = 0; rj < N_RAYS; rj++) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (var s = 0; s <= N_STEPS; s++) {
          if (s === 0) ctx.moveTo(rayPathsX[rj][s], rayPathsY[rj][s]);
          else ctx.lineTo(rayPathsX[rj][s], rayPathsY[rj][s]);
        }
        ctx.stroke();
      }

      // Draw Animated Marching Wavefronts (equal-optical-path contours!)
      // Because slow emerald glass increases optical path faster, crests lag inside emerald glass and visibly pivot!
      var omega = 4.2;
      var maxOpt = 0;
      for (var rm = 0; rm < N_RAYS; rm++) {
        if (rayPhase[rm][N_STEPS] > maxOpt) maxOpt = rayPhase[rm][N_STEPS];
      }
      var waveSpacing = 4.2;
      var shift = (t * omega) % waveSpacing;

      for (var targetPhi = shift; targetPhi < maxOpt + waveSpacing; targetPhi += waveSpacing) {
        var ptsX = [];
        var ptsY = [];
        for (var rk = 0; rk < N_RAYS; rk++) {
          var phArr = rayPhase[rk];
          if (targetPhi < phArr[0] || targetPhi > phArr[N_STEPS]) continue;
          // Find segment containing targetPhi
          for (var seg = 0; seg < N_STEPS; seg++) {
            if (phArr[seg] <= targetPhi && phArr[seg + 1] >= targetPhi) {
              var frac = (targetPhi - phArr[seg]) / Math.max(1e-5, phArr[seg + 1] - phArr[seg]);
              ptsX.push(lerp(rayPathsX[rk][seg], rayPathsX[rk][seg + 1], frac));
              ptsY.push(lerp(rayPathsY[rk][seg], rayPathsY[rk][seg + 1], frac));
              break;
            }
          }
        }
        if (ptsX.length >= 2) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.88)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (var p = 0; p < ptsX.length; p++) {
            var breakStroke = p === 0 || ptsY[p] < ptsY[p - 1] - 2 || Math.abs(ptsX[p] - ptsX[p - 1]) > 28;
            if (breakStroke) ctx.moveTo(ptsX[p], ptsY[p]);
            else ctx.lineTo(ptsX[p], ptsY[p]);
          }
          ctx.stroke();

          // Optional Marching Band Dots so kids literally see the slowed rows fall behind & pivot!
          if (state.s4ShowDots) {
            for (var d = 0; d < ptsX.length; d += 2) {
              ctx.fillStyle = '#e0f2fe';
              ctx.beginPath();
              ctx.arc(ptsX[d], ptsY[d], 3.0, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // Left Laser Array Bar
      ctx.fillStyle = '#14223d';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      roundRect(ctx, W * 0.03, g.slabY, W * 0.045, g.slabH, 6);
      ctx.fill();
      ctx.stroke();
      ctx.save();
      ctx.translate(W * 0.052, g.slabY + g.slabH * 0.5);
      ctx.rotate(-Math.PI / 2);
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#7dd3fc';
      ctx.textAlign = 'center';
      ctx.fillText('INCOMING LIGHT', 0, 3);
      ctx.restore();

      // Right-Edge 3 Target Receivers (TOP / CENTER / BOTTOM)
      var labels = ['TOP', 'CENTER', 'BOTTOM'];
      var rx = W * 0.835;
      var rw = W * 0.14;
      var rh = (g.slabH - 20) / 3;
      var bestIdx = 0;
      for (var bi = 1; bi < 3; bi++) {
        if (bucketEnergy[bi] > bucketEnergy[bestIdx]) bestIdx = bi;
      }

      for (var b = 0; b < 3; b++) {
        var by = g.slabY + b * (rh + 10);
        var pct = Math.round((bucketEnergy[b] / N_RAYS) * 100);
        var isWinner = b === bestIdx && pct >= 44;

        ctx.fillStyle = isWinner ? 'rgba(52, 211, 153, 0.22)' : 'rgba(13, 21, 38, 0.85)';
        ctx.strokeStyle = isWinner ? '#34d399' : 'rgba(148, 184, 224, 0.24)';
        ctx.lineWidth = isWinner ? 2 : 1.2;
        roundRect(ctx, rx, by, rw, rh, 8);
        ctx.fill();
        ctx.stroke();

        // Fill bar inside receiver
        var barH = rh - 10;
        var barW = (rw - 12) * clamp(pct / 100, 0.04, 1);
        ctx.fillStyle = isWinner ? 'rgba(52, 211, 153, 0.35)' : 'rgba(56, 189, 248, 0.2)';
        roundRect(ctx, rx + 6, by + 5, barW, barH, 5);
        ctx.fill();

        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = isWinner ? '#d1fae5' : '#cbd5e1';
        ctx.textAlign = 'center';
        ctx.fillText(labels[b], rx + rw * 0.5, by + rh * 0.44);
        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.fillStyle = isWinner ? '#34d399' : '#7dd3fc';
        ctx.fillText(pct + '%', rx + rw * 0.5, by + rh * 0.72);
      }

      // Top label on crystal slab (explicitly explains dark vs emerald cells!)
      ctx.font = (W < 480 ? '600 8.5px' : '600 9.8px') + ' "JetBrains Mono", monospace';
      ctx.fillStyle = '#34d399';
      ctx.textAlign = 'center';
      ctx.fillText(
        W < 480 ? 'DARK = FAST (n\u2080) · EMERALD = SLOW (+\u0394n)' : 'DARK CELL = BASE CRYSTAL (n\u2080)  ·  EMERALD BLOCK = SLOW GLASS (+\u0394n)  ·  TAP TO PAINT',
        g.slabX + g.slabW * 0.5,
        g.slabY - 9
      );

      if (cornerTR) cornerTR.textContent = patchCount + ' SLOW-GLASS PATCHES';
      if (cornerBR) cornerBR.textContent = 'BEAM AIMED: ' + labels[bestIdx] + ' (' + Math.round((bucketEnergy[bestIdx] / N_RAYS) * 100) + '%)';

      setTelemetry([
        { k: 'CRYSTAL WEIGHTS', v: patchCount === 0 ? 'Blank Crystal (Straight)' : patchCount + ' Emerald Slow-Glass Cells', tone: 'emerald' },
        { k: 'STRONGEST TARGET', v: labels[bestIdx] + ' Receiver (' + Math.round((bucketEnergy[bestIdx] / N_RAYS) * 100) + '% Light)', tone: 'cyan' },
        { k: 'HOW IT STEERS', v: patchCount === 0 ? 'All rows march at equal speed' : 'Slow side lags \u2192 wave bends!', tone: 'emerald' },
      ]);
    }

    // ========================================================================
    // STAGE 5 RENDERER — HANDWRITTEN DIGIT RECOGNITION (4x4 OPTICAL MATRIX)
    // ========================================================================
    function drawHandwrittenDigitPreview(digitClass, x, y, w, h) {
      // Draw a crisp glowing handwritten digit (8, 4, 7, 1) with subtle 4-stroke guides
      var vec = digitClass.vec; // [Right |, Top ‾, Mid —, Base _]
      ctx.save();
      ctx.fillStyle = 'rgba(8, 16, 32, 0.94)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
      ctx.lineWidth = 1.4;
      roundRect(ctx, x, y, w, h, 9);
      ctx.fill();
      ctx.stroke();

      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#7dd3fc';
      ctx.textAlign = 'center';
      ctx.fillText('INPUT IMAGE', x + w * 0.5, y + 13);

      // Digit drawing box inside preview
      var gx = x + w * 0.24;
      var gy = y + 21;
      var gw = w * 0.52;
      var gh = h - 30;
      var midY = gy + gh * 0.48;

      // Subtle dashed ghost guides for all 4 measurable strokes
      ctx.strokeStyle = 'rgba(148, 184, 224, 0.14)';
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(gx + gw, gy); ctx.lineTo(gx + gw, gy + gh); // Right |
      ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy);           // Top ‾
      ctx.moveTo(gx, midY); ctx.lineTo(gx + gw, midY);       // Mid —
      ctx.moveTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); // Base _
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw actual handwritten strokes for the selected digit
      ctx.strokeStyle = '#38bdf8';
      ctx.shadowColor = 'rgba(56, 189, 248, 0.72)';
      ctx.shadowBlur = 10;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      if (digitClass.digit === '8') {
        // Full 8 (all 4 strokes present!)
        ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy);
        ctx.lineTo(gx + gw, gy + gh); ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx, gy);
        ctx.moveTo(gx, midY); ctx.lineTo(gx + gw, midY);
      } else if (digitClass.digit === '4') {
        // Handwritten 4: upper-left stem + mid bar + full right stem
        ctx.moveTo(gx + 1, gy + 1); ctx.lineTo(gx + 1, midY);
        ctx.lineTo(gx + gw, midY);
        ctx.moveTo(gx + gw, gy); ctx.lineTo(gx + gw, gy + gh);
      } else if (digitClass.digit === '7') {
        // Handwritten 7: top bar + full right stem
        ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy);
        ctx.lineTo(gx + gw - 3, gy + gh);
      } else {
        // Serif handwritten 1: slight top hook + right/center stem + flat base
        ctx.moveTo(gx + gw * 0.65, gy + 5); ctx.lineTo(gx + gw, gy);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.moveTo(gx + 2, gy + gh); ctx.lineTo(gx + gw + 2, gy + gh);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Tiny stroke indicator dots (+ cyan / - amber) along bottom edge
      for (var s = 0; s < 4; s++) {
        var dotX = x + w * (0.20 + s * 0.20);
        ctx.fillStyle = vec[s] > 0 ? '#38bdf8' : '#f59e0b';
        ctx.beginPath();
        ctx.arc(dotX, y + h - 5, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function getStage5BucketRects() {
      var W = canvasWidth;
      var H = canvasHeight;
      var compact = W < 540;
      var topPad = compact ? H * 0.16 : H * 0.18;
      var usableH = compact ? H * 0.66 : H * 0.64;
      var gap = compact ? 7 : 9;
      var bh = (usableH - gap * 3) / 4;
      var bx = compact ? W * 0.65 : W * 0.70;
      var bw = compact ? W * 0.32 : W * 0.27;
      var rects = [];
      for (var i = 0; i < 4; i++) {
        rects.push({ x: bx, y: topPad + i * (bh + gap), w: bw, h: bh, id: i });
      }
      return rects;
    }

    function drawStage5(t) {
      var W = canvasWidth;
      var H = canvasHeight;
      ctx.fillStyle = '#050a16';
      ctx.fillRect(0, 0, W, H);

      var kBeams = state.s5Beams;
      var inputDigit = DIGIT_CLASSES[state.s5Target];
      var xVec = inputDigit.vec; // [+1 or -1] for 4 visual strokes
      var rects = getStage5BucketRects();
      var compact5 = W < 540;

      // Layout columns: Left (Handwritten Input + 4 Stroke Lasers) | Center (Fixed 4x4 Weight Matrix) | Right (4 Digit Detectors)
      var inputCardW = compact5 ? 0 : Math.min(82, W * 0.098);
      var inputCardX = W * 0.022;
      var emitterX = compact5 ? W * 0.025 : inputCardX + inputCardW + 10;
      var emitterW = compact5 ? W * 0.22 : Math.min(108, W * 0.135);
      var crystalX = compact5 ? W * 0.275 : emitterX + emitterW + 22;
      var crystalW = rects[0].x - crystalX - (compact5 ? 14 : 26);
      var crystalY = rects[0].y;
      var crystalH = rects[3].y + rects[3].h - rects[0].y;

      // Compute exact coherent amplitude sum & optical intensity for every output digit detector
      // FIXED trained weights: row r = DIGIT_CLASSES[r].vec!
      var ampSums = [0, 0, 0, 0];
      var brightness = [0, 0, 0, 0];
      for (var r = 0; r < 4; r++) {
        var wRow = DIGIT_CLASSES[r].vec;
        var sum = 0;
        for (var m = 0; m < kBeams; m++) {
          sum += wRow[m] * xVec[m];
        }
        ampSums[r] = sum;
        if (state.s5Incoherent) {
          // Incoherent: phase signs lost -> every detector receives identical linear sum k / 16
          brightness[r] = kBeams / 16;
        } else {
          // Coherent: signed wave amplitudes sum BEFORE squaring -> |sum|^2 / 16
          brightness[r] = (sum * sum) / 16;
        }
      }

      // 1. Desktop Handwritten Input Image Card (left edge)
      if (!compact5) {
        var imgH = Math.min(118, crystalH * 0.44);
        var imgY = crystalY + (crystalH - imgH) * 0.5;
        drawHandwrittenDigitPreview(inputDigit, inputCardX, imgY, inputCardW, imgH);

        // Connector fan from Input Image -> 4 Stroke Feature Lasers
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
        ctx.lineWidth = 1.2;
        for (var cf = 0; cf < 4; cf++) {
          var cfy = rects[cf].y + rects[cf].h * 0.5;
          ctx.beginPath();
          ctx.moveTo(inputCardX + inputCardW, imgY + imgH * 0.5);
          ctx.lineTo(emitterX, cfy);
          ctx.stroke();
        }
      }

      // 2. Center Fixed 4x4 Optical Weight Matrix Crystal
      ctx.fillStyle = 'rgba(10, 19, 36, 0.88)';
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.42)';
      ctx.lineWidth = 1.6;
      roundRect(ctx, crystalX, crystalY, crystalW, crystalH, 11);
      ctx.fill();
      ctx.stroke();

      // Column headers above crystal (x1..x4 stroke features)
      var padX = compact5 ? 6 : 10;
      var padY = compact5 ? 6 : 9;
      var cellStepX = (crystalW - padX * 2) / 4;
      var cellStepY = (crystalH - padY * 2) / 4;

      ctx.font = (compact5 ? '600 8px' : '600 9px') + ' "JetBrains Mono", monospace';
      ctx.fillStyle = '#9aa9c2';
      ctx.textAlign = 'center';
      ctx.fillText(
        compact5 ? 'FIXED 4\u00d74 WEIGHTS' : 'FIXED TRAINED WEIGHTS W (4\u00d74 PHASE MATRIX)',
        crystalX + crystalW * 0.5,
        crystalY - (compact5 ? 8 : 22)
      );

      if (!compact5) {
        for (var ch = 0; ch < 4; ch++) {
          var chx = crystalX + padX + (ch + 0.5) * cellStepX;
          ctx.fillStyle = ch < kBeams ? (xVec[ch] > 0 ? '#7dd3fc' : '#fbbf24') : '#475569';
          ctx.fillText(STROKE_FEATURES[ch].code + ' ' + STROKE_FEATURES[ch].short.split(' ')[1], chx, crystalY - 7);
        }
      }

      // Draw all 16 explicitly labeled phase weight blocks (+1 Emerald / -1 Amber)
      for (var wr = 0; wr < 4; wr++) {
        var rowW = DIGIT_CLASSES[wr].vec;
        for (var wc = 0; wc < 4; wc++) {
          var wSign = rowW[wc];
          var isColActive = wc < kBeams;
          var product = wSign * xVec[wc]; // +1 constructive, -1 destructive
          var wx = crystalX + padX + wc * cellStepX + 2.5;
          var wy = crystalY + padY + wr * cellStepY + 2.5;
          var ww = cellStepX - 5;
          var wh = cellStepY - 5;

          var fillAlpha = isColActive ? (wr === state.s5Target ? 0.28 : 0.16) : 0.06;
          var strokeAlpha = isColActive ? (wr === state.s5Target ? 0.78 : 0.36) : 0.14;
          ctx.fillStyle = wSign > 0
            ? 'rgba(52, 211, 153, ' + fillAlpha.toFixed(2) + ')'
            : 'rgba(245, 158, 11, ' + fillAlpha.toFixed(2) + ')';
          ctx.strokeStyle = wSign > 0
            ? 'rgba(52, 211, 153, ' + strokeAlpha.toFixed(2) + ')'
            : 'rgba(245, 158, 11, ' + strokeAlpha.toFixed(2) + ')';
          ctx.lineWidth = wr === state.s5Target && isColActive ? 1.5 : 1;
          roundRect(ctx, wx, wy, ww, wh, 5);
          ctx.fill();
          ctx.stroke();

          // Explicit '+' or '−' weight symbol inside every crystal block!
          ctx.font = (compact5 ? '700 11px' : '700 13px') + ' "JetBrains Mono", monospace';
          ctx.fillStyle = isColActive
            ? (wSign > 0 ? '#6ee7b7' : '#fcd34d')
            : 'rgba(148, 184, 224, 0.28)';
          ctx.textAlign = 'center';
          ctx.fillText(wSign > 0 ? '+' : '\u2212', wx + ww * 0.5, wy + wh * 0.5 + (compact5 ? 4 : 3));

          // Small phase-product indicator dot in corner when active (cyan = +1 in-phase, amber = -1 out-of-phase)
          if (isColActive && !compact5 && !state.s5Incoherent) {
            ctx.fillStyle = product > 0 ? '#38bdf8' : '#f59e0b';
            ctx.beginPath();
            ctx.arc(wx + ww - 6, wy + 6, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Explicit Weight Legend right underneath the crystal slab (answers "what are the light and dark blocks?")
      if (!compact5) {
        var legY = crystalY + crystalH + 17;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#6ee7b7';
        ctx.fillText('EMERALD [+] = +1 WEIGHT (0 \u03bb)    \u00b7    AMBER [\u2212] = \u22121 WEIGHT (\u00bd \u03bb FLIP)', crystalX + crystalW * 0.5, legY);
      }

      // 3. Animated Coherent Waves from Active Input Strokes -> Crystal -> Output Detectors
      var omega = 5.0;
      for (var em = 0; em < 4; em++) {
        var ey = rects[em].y + rects[em].h * 0.5;
        var active = em < kBeams;
        var xSign = xVec[em];

        if (active) {
          for (var dst = 0; dst < 4; dst++) {
            var dy = rects[dst].y + rects[dst].h * 0.5;
            var isMatch = dst === state.s5Target;
            var prod = DIGIT_CLASSES[dst].vec[em] * xSign;
            var signPhase = prod > 0 ? 0 : Math.PI;
            var alpha = isMatch ? (state.s5Incoherent ? 0.34 : 0.72) : 0.14;
            var colP = prod > 0 ? 'rgba(56, 189, 248, ' + alpha + ')' : 'rgba(245, 158, 11, ' + alpha + ')';
            var colM = isMatch ? 'rgba(125, 211, 252, ' + alpha + ')' : 'rgba(245, 158, 11, ' + (alpha * 0.85) + ')';
            var phaseOffset = state.s5Incoherent ? omega * t + em * 1.9 + dst * 1.1 : omega * t + signPhase;
            drawWaveSegment(
              emitterX + emitterW + 3,
              ey,
              rects[dst].x - 5,
              dy,
              phaseOffset,
              isMatch ? 4.4 : 2.5,
              0.17,
              colP,
              colM,
              isMatch ? 2.0 : 1.0
            );
          }
        }

        // Input Stroke Laser Pill (shows exact feature name + signed phase!)
        var emBg = active
          ? (xSign > 0 ? 'rgba(56, 189, 248, 0.18)' : 'rgba(245, 158, 11, 0.16)')
          : 'rgba(13, 21, 38, 0.75)';
        var emStroke = active
          ? (xSign > 0 ? '#38bdf8' : '#f59e0b')
          : 'rgba(148, 184, 224, 0.18)';
        var pillH = Math.min(44, rects[em].h - 4);
        ctx.fillStyle = emBg;
        ctx.strokeStyle = emStroke;
        ctx.lineWidth = active ? 1.8 : 1.1;
        roundRect(ctx, emitterX, ey - pillH * 0.5, emitterW, pillH, 7);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.font = (compact5 ? '600 8.5px' : '600 9.5px') + ' "JetBrains Mono", monospace';
        ctx.fillStyle = active ? '#f1f5f9' : '#64748b';
        ctx.fillText(
          compact5 ? STROKE_FEATURES[em].code + ' ' + STROKE_FEATURES[em].short.split(' ')[1] : STROKE_FEATURES[em].code + ' ' + STROKE_FEATURES[em].short,
          emitterX + (compact5 ? 6 : 8),
          ey - (compact5 ? 0 : 4)
        );

        if (!compact5) {
          ctx.font = '500 8.5px "JetBrains Mono", monospace';
          ctx.fillStyle = active ? (xSign > 0 ? '#7dd3fc' : '#fcd34d') : '#475569';
          ctx.fillText(xSign > 0 ? '+1 (ink · 0\u03bb)' : '\u22121 (blank · \u00bd\u03bb)', emitterX + 8, ey + 11);
        } else {
          ctx.textAlign = 'right';
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          ctx.fillStyle = active ? (xSign > 0 ? '#38bdf8' : '#fbbf24') : '#475569';
          ctx.fillText(xSign > 0 ? '+' : '\u2212', emitterX + emitterW - 6, ey + 3);
        }
      }

      // Column header above inputs & outputs
      if (!compact5) {
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillStyle = '#7dd3fc';
        ctx.textAlign = 'center';
        ctx.fillText('4 STROKE LASERS', emitterX + emitterW * 0.5, crystalY - 12);
        ctx.fillText('OUTPUT DIGIT DETECTORS', rects[0].x + rects[0].w * 0.5, crystalY - 12);
      }

      // 4. Right Column: 4 Digit Recognition Photodiode Detectors (8, 4, 7, 1)
      for (var k = 0; k < 4; k++) {
        var rc = rects[k];
        var dc = DIGIT_CLASSES[k];
        var pct = Math.round(brightness[k] * 100);
        var isMatchDet = k === state.s5Target;
        var isWin = isMatchDet && !state.s5Incoherent && kBeams >= 2;

        if (isWin && pct >= 25) {
          ctx.save();
          ctx.shadowColor = dc.color;
          ctx.shadowBlur = 18 * brightness[k];
          ctx.strokeStyle = dc.color;
          ctx.lineWidth = 2.2;
          roundRect(ctx, rc.x, rc.y, rc.w, rc.h, 10);
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = isMatchDet ? 'rgba(18, 30, 56, 0.94)' : 'rgba(10, 17, 32, 0.88)';
        ctx.strokeStyle = isMatchDet ? dc.color : 'rgba(148, 184, 224, 0.2)';
        ctx.lineWidth = isMatchDet ? 2 : 1.2;
        roundRect(ctx, rc.x, rc.y, rc.w, rc.h, 10);
        ctx.fill();
        ctx.stroke();

        // Fill bar proportional to exact optical intensity
        var barPad = 5;
        var barMaxW = rc.w - barPad * 2;
        var fillW = Math.max(4, barMaxW * brightness[k]);
        ctx.fillStyle = state.s5Incoherent
          ? 'rgba(245, 158, 11, 0.32)'
          : isMatchDet
            ? 'rgba(56, 189, 248, ' + (0.20 + 0.36 * brightness[k]).toFixed(3) + ')'
            : 'rgba(148, 184, 224, 0.16)';
        roundRect(ctx, rc.x + barPad, rc.y + barPad, fillW, rc.h - barPad * 2, 6);
        ctx.fill();

        // Crisp Digit Badge on left of detector card
        var badgeSize = Math.min(compact5 ? 22 : 30, rc.h - 12);
        var bx = rc.x + (compact5 ? 7 : 10);
        var by = rc.y + (rc.h - badgeSize) * 0.5;
        ctx.fillStyle = isMatchDet ? 'rgba(56, 189, 248, 0.24)' : 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = isMatchDet ? dc.color : 'rgba(148, 184, 224, 0.25)';
        ctx.lineWidth = 1.4;
        roundRect(ctx, bx, by, badgeSize, badgeSize, 6);
        ctx.fill();
        ctx.stroke();

        ctx.font = (compact5 ? '700 13px' : '700 16px') + ' "Space Grotesk", sans-serif';
        ctx.fillStyle = isMatchDet ? '#ffffff' : '#94a3b8';
        ctx.textAlign = 'center';
        ctx.fillText(dc.digit, bx + badgeSize * 0.5, by + badgeSize * 0.5 + (compact5 ? 5 : 6));

        // Detector label & live interference equation
        var textX = bx + badgeSize + (compact5 ? 6 : 10);
        ctx.textAlign = 'left';
        ctx.font = (compact5 ? '600 10.5px' : '600 12.5px') + ' "Space Grotesk", sans-serif';
        ctx.fillStyle = isMatchDet ? '#f8fafc' : '#9aa9c2';
        ctx.fillText(compact5 ? 'D' + dc.digit : dc.name, textX, rc.y + rc.h * (compact5 ? 0.57 : 0.45));

        if (!compact5) {
          ctx.font = '500 9px "JetBrains Mono", monospace';
          ctx.fillStyle = isMatchDet ? '#7dd3fc' : '#64748b';
          var sumVal = ampSums[k];
          var sumStr = (sumVal > 0 ? '+' : '') + sumVal;
          var subNote = state.s5Incoherent
            ? 'No phase \u2192 flat tie'
            : pct === 0
              ? '\u03a3 = 0 \u2192 canceled'
              : '\u03a3 = ' + sumStr + ' \u2192 ' + (sumVal * sumVal) + '\u00d7 gain';
          ctx.fillText(subNote, textX, rc.y + rc.h * 0.74);
        }

        ctx.font = (compact5 ? '700 11.5px' : '700 14.5px') + ' "JetBrains Mono", monospace';
        ctx.fillStyle = pct >= 50 ? '#e0f2fe' : pct === 0 ? '#64748b' : '#cbd5e1';
        ctx.textAlign = 'right';
        ctx.fillText(pct + '%', rc.x + rc.w - (compact5 ? 7 : 11), rc.y + rc.h * 0.57);
      }

      var winPct = Math.round(brightness[state.s5Target] * 100);
      var gainLabel = state.s5Incoherent ? kBeams + '\u00d7 (Flat Tie \u2014 Fails!)' : (kBeams * kBeams) + '\u00d7 (Coherent k\u00b2)';

      if (cornerTR) cornerTR.textContent = state.s5Incoherent ? 'INCOHERENT (CANNOT CLASSIFY)' : 'COHERENT MVM (' + kBeams + '\u00b2 = ' + (kBeams * kBeams) + '\u00d7)';
      if (cornerBR) cornerBR.textContent = 'INPUT "' + inputDigit.digit + '" \u2192 ' + (state.s5Incoherent ? 'TIE 25%' : 'DETECTED ' + inputDigit.digit + ' (' + winPct + '%)');

      setTelemetry([
        { k: 'HANDWRITTEN INPUT', v: inputDigit.name + ' (' + kBeams + '/4 Strokes On)', tone: 'cyan' },
        { k: 'SIGNAL GAIN', v: gainLabel, tone: state.s5Incoherent ? 'amber' : 'emerald' },
        { k: 'CLASSIFICATION', v: state.s5Incoherent ? 'All 4 Digits Tied at ' + winPct + '%' : inputDigit.name + ' ' + winPct + '% · Others ' + Math.round(brightness[(state.s5Target + 1) % 4] * 100) + '%', tone: !state.s5Incoherent && winPct >= 56 ? 'emerald' : 'amber' },
      ]);
    }

    // ========================================================================
    // STAGE 6 RENDERER — REAL ASPHERIC LIGHT SURFACE CHIP BRIDGE
    // ========================================================================
    function drawStage6(t) {
      var W = canvasWidth;
      var H = canvasHeight;
      var wk = CHIP_WORKLOADS[state.s6Workload];
      var hl = state.s6Highlight;

      ctx.fillStyle = '#050914';
      ctx.fillRect(0, 0, W, H);

      // Subtle radial glow behind chip
      var bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.54, 16, W * 0.5, H * 0.54, W * 0.45);
      bgGrad.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
      bgGrad.addColorStop(0.55, 'rgba(52, 211, 153, 0.06)');
      bgGrad.addColorStop(1, 'rgba(5, 9, 20, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      var compact6 = W < 480;
      var chipX = compact6 ? W * 0.18 : W * 0.20;
      var chipY = compact6 ? H * 0.28 : H * 0.27;
      var chipW = compact6 ? W * 0.54 : W * 0.60;
      var chipH = compact6 ? H * 0.52 : H * 0.54;

      function dimAlpha(section) {
        if (hl === 'all' || hl === section) return 1.0;
        return 0.25;
      }

      // 1. Overhead Weight Projector (Stage 4: Slow-Glass Weights)
      ctx.save();
      ctx.globalAlpha = dimAlpha('weights');
      var projW = compact6 ? chipW * 0.86 : chipW * 0.46;
      var projX = chipX + (chipW - projW) * 0.5;
      var projY = compact6 ? H * 0.09 : H * 0.08;
      var projH = 24;

      // Emerald projection cone down onto crystal
      var coneGrad = ctx.createLinearGradient(0, projY + projH, 0, chipY + chipH * 0.45);
      coneGrad.addColorStop(0, 'rgba(52, 211, 153, 0.34)');
      coneGrad.addColorStop(1, 'rgba(52, 211, 153, 0.03)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(projX + 12, projY + projH);
      ctx.lineTo(projX + projW - 12, projY + projH);
      ctx.lineTo(chipX + chipW - 14, chipY + 10);
      ctx.lineTo(chipX + 14, chipY + 10);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#0e1d34';
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = hl === 'weights' ? 2.4 : 1.5;
      roundRect(ctx, projX, projY, projW, projH, 7);
      ctx.fill();
      ctx.stroke();

      ctx.font = (compact6 ? '600 8.5px' : '600 9.5px') + ' "JetBrains Mono", monospace';
      ctx.fillStyle = '#a7f3d0';
      ctx.textAlign = 'center';
      ctx.fillText(compact6 ? 'AI WEIGHT PROJECTOR' : 'AI WEIGHT PROJECTOR (SLOW-GLASS PATTERN)', projX + projW * 0.5, projY + 15);
      ctx.restore();

      // 2. Thin-Film Lithium Niobate Slab
      ctx.save();
      ctx.fillStyle = 'rgba(11, 22, 42, 0.9)';
      ctx.strokeStyle = hl === 'phase' || hl === 'weights' ? '#38bdf8' : 'rgba(125, 211, 252, 0.42)';
      ctx.lineWidth = 2;
      roundRect(ctx, chipX, chipY, chipW, chipH, 12);
      ctx.fill();
      ctx.stroke();

      // Subtle +Δn (emerald) and -Δn (amber) Pockels weight blocks inside slab
      ctx.globalAlpha = dimAlpha('weights') * 0.92;
      for (var r = 0; r < 5; r++) {
        for (var c = 0; c < 8; c++) {
          var seed = Math.sin((r + 1) * 3.1 + (c + 1) * 2.3 + wk.id * 1.9);
          var cw = (chipW - 24) / 8;
          var ch = (chipH - 24) / 5;
          var bx6 = chipX + 12 + c * cw + 2;
          var by6 = chipY + 12 + r * ch + 2;
          if (seed > 0.22) {
            ctx.fillStyle = 'rgba(52, 211, 153, 0.20)';
            ctx.fillRect(bx6, by6, cw - 4, ch - 4);
          } else if (seed < -0.28) {
            ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
            ctx.fillRect(bx6, by6, cw - 4, ch - 4);
          }
        }
      }
      ctx.restore();

      // 3. Living Coherent Interference Mesh inside Chip (Stages 1, 2, 3)
      var winY = chipY + ((wk.winnerIdx + 0.5) / 8) * chipH;
      ctx.save();
      ctx.globalAlpha = Math.max(dimAlpha('waves'), dimAlpha('phase'));
      for (var s = 0; s < 8; s++) {
        var sy = chipY + ((s + 0.5) / 8) * chipH;
        // Curved waveguide stream converging toward winning sensor!
        var steps = 36;
        ctx.beginPath();
        for (var st = 0; st <= steps; st++) {
          var u = st / steps;
          var x = chipX + 6 + u * (chipW - 12);
          var ease = u * u * (3 - 2 * u);
          var baseY = lerp(sy, winY, ease);
          var ripple = Math.sin(u * 22 - t * 6.0 + s * 0.4) * (1 - u * 0.55) * 4.5;
          var y = baseY + ripple;
          if (st === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = s % 2 === 0 ? 'rgba(56, 189, 248, 0.72)' : 'rgba(125, 211, 252, 0.48)';
        ctx.lineWidth = hl === 'phase' || hl === 'waves' ? 2.4 : 1.7;
        ctx.stroke();

        // Bright traveling light pulse along each path
        var pulseU = ((t * 0.65 + s * 0.11) % 1);
        var pEase = pulseU * pulseU * (3 - 2 * pulseU);
        var px = chipX + 6 + pulseU * (chipW - 12);
        var py = lerp(sy, winY, pEase);
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 4. Left 8 Input Laser Slits (Stages 1 & 2)
      ctx.save();
      ctx.globalAlpha = Math.max(dimAlpha('waves'), dimAlpha('slits'));
      for (var sl = 0; sl < 8; sl++) {
        var sly = chipY + ((sl + 0.5) / 8) * chipH;
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(chipX - 14, sly - 5, 14, 10);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(chipX - 4, sly - 3, 5, 6);
      }
      ctx.font = (compact6 ? '600 8.5px' : '600 9.5px') + ' "JetBrains Mono", monospace';
      ctx.fillStyle = '#7dd3fc';
      ctx.textAlign = 'right';
      if (compact6) {
        ctx.fillText('8', chipX - 18, chipY + chipH * 0.46);
        ctx.fillText('SLITS', chipX - 18, chipY + chipH * 0.46 + 11);
      } else {
        ctx.fillText('8 INPUT', chipX - 20, chipY + chipH * 0.46);
        ctx.fillText('LASER SLITS', chipX - 20, chipY + chipH * 0.46 + 13);
      }
      ctx.restore();

      // 5. Right 8 Photodiode Output Sensors (Stage 5: Beam Teamwork)
      ctx.save();
      ctx.globalAlpha = dimAlpha('teamwork');
      for (var det = 0; det < 8; det++) {
        var detY = chipY + ((det + 0.5) / 8) * chipH;
        var isWinner = det === wk.winnerIdx;
        if (isWinner) {
          var wg = ctx.createRadialGradient(chipX + chipW + 10, detY, 2, chipX + chipW + 10, detY, 26);
          wg.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
          wg.addColorStop(0.45, 'rgba(56, 189, 248, 0.72)');
          wg.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = wg;
          ctx.beginPath();
          ctx.arc(chipX + chipW + 10, detY, 26, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = isWinner ? '#38bdf8' : '#162238';
        ctx.strokeStyle = isWinner ? '#e0f2fe' : 'rgba(148, 184, 224, 0.25)';
        ctx.lineWidth = isWinner ? 2 : 1;
        roundRect(ctx, chipX + chipW + 3, detY - 6, 16, 12, 3);
        ctx.fill();
        ctx.stroke();

        // Tiny output bar
        var barLen = isWinner ? W * 0.12 : W * 0.015;
        ctx.fillStyle = isWinner ? '#34d399' : 'rgba(148, 184, 224, 0.24)';
        roundRect(ctx, chipX + chipW + 24, detY - 4, barLen, 8, 3);
        ctx.fill();
      }
      ctx.font = (compact6 ? '700 8.5px' : '700 10px') + ' "JetBrains Mono", monospace';
      ctx.fillStyle = '#34d399';
      ctx.textAlign = 'left';
      ctx.fillText(compact6 ? wk.winnerText.split(' (')[0] : wk.winnerText, chipX + chipW + 22, winY - 12);
      ctx.restore();

      // Bottom Caption Strip
      if (!compact6) {
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.fillStyle = '#9aa9c2';
        ctx.textAlign = 'center';
        ctx.fillText('EMERALD = +\u0394n WEIGHT  \u00b7  AMBER = \u2212\u0394n WEIGHT  \u00b7  ~18 ps OPTICAL MATRIX MULTIPLY', W * 0.5, H * 0.89);
      }

      if (cornerTR) cornerTR.textContent = wk.label.toUpperCase();
      if (cornerBR) cornerBR.textContent = 'WINNER: ' + wk.winnerText;

      setTelemetry([
        { k: 'CRYSTAL CHIP', v: 'Thin-Film Lithium Niobate (LiNbO\u2083)', tone: 'cyan' },
        { k: 'COMPUTE TIME', v: '~18 Picoseconds (Speed of Light)', tone: 'emerald' },
        { k: 'LIVE PREDICTION', v: wk.winnerText, tone: 'emerald' },
      ]);
    }

    function roundRect(c, x, y, w, h, r) {
      var rad = Math.min(r, w * 0.5, h * 0.5);
      c.beginPath();
      c.moveTo(x + rad, y);
      c.arcTo(x + w, y, x + w, y + h, rad);
      c.arcTo(x + w, y + h, x, y + h, rad);
      c.arcTo(x, y + h, x, y, rad);
      c.arcTo(x, y, x + w, y, rad);
      c.closePath();
    }

    // ========================================================================
    // DIRECT CANVAS INTERACTION (Tap ripples, drag probe, drag glass, paint crystal, click buckets)
    // ========================================================================
    function getCanvasPos(e) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        nx: clamp((e.clientX - rect.left) / Math.max(1, rect.width), 0, 1),
        ny: clamp((e.clientY - rect.top) / Math.max(1, rect.height), 0, 1),
      };
    }

    function paintStage4At(pos, isDown) {
      var g = getStage4Geometry();
      if (pos.x < g.slabX || pos.x > g.slabX + g.slabW || pos.y < g.slabY || pos.y > g.slabY + g.slabH) {
        return;
      }
      var c = clamp(Math.floor(((pos.x - g.slabX) / g.slabW) * S4_COLS), 0, S4_COLS - 1);
      var r = clamp(Math.floor(((pos.y - g.slabY) / g.slabH) * S4_ROWS), 0, S4_ROWS - 1);
      var idx = r * S4_COLS + c;
      if (isDown) {
        state.s4PaintValue = state.s4Grid[idx] ? 0 : 1;
      }
      state.s4Grid[idx] = state.s4PaintValue;
      state.s4Preset = 'custom';
    }

    canvas.addEventListener('pointerdown', function (e) {
      var pos = getCanvasPos(e);
      stopAutoTour();

      if (state.activeStage === 0) {
        state.s1Splashes.push({ x: pos.nx, y: pos.ny, t0: state.time });
        if (state.s1Splashes.length > 4) state.s1Splashes.shift();
        if (state.s1Speed === 0) {
          state.s1Speed = 1.0;
          renderControlsDock();
        }
      } else if (state.activeStage === 1) {
        state.s2ProbeY = clamp(pos.ny, 0.12, 0.88);
      } else if (state.activeStage === 2) {
        if (pos.nx > 0.42 && pos.nx < 0.78) {
          state.s3Dragging = true;
          state.s3Phase = clamp((pos.nx - 0.45) / 0.28, 0, 1);
          renderControlsDock();
        }
      } else if (state.activeStage === 3) {
        state.s4Painting = true;
        paintStage4At(pos, true);
        renderControlsDock();
      } else if (state.activeStage === 4) {
        var rects = getStage5BucketRects();
        for (var i = 0; i < rects.length; i++) {
          var rc = rects[i];
          if (pos.x >= rc.x && pos.x <= rc.x + rc.w && pos.y >= rc.y && pos.y <= rc.y + rc.h) {
            state.s5Target = rc.id;
            renderControlsDock();
            showToast('Handwritten input switched to ' + DIGIT_CLASSES[rc.id].name + '!');
            break;
          }
        }
      }
    });

    canvas.addEventListener('pointermove', function (e) {
      if (e.buttons === 0 && e.pointerType === 'mouse') return;
      var pos = getCanvasPos(e);
      if (state.activeStage === 1 && e.buttons > 0) {
        state.s2ProbeY = clamp(pos.ny, 0.12, 0.88);
      } else if (state.activeStage === 2 && state.s3Dragging) {
        state.s3Phase = clamp((pos.nx - 0.45) / 0.28, 0, 1);
        var phSlider = dockEl && dockEl.querySelector('[data-s3-phase]');
        var phVal = dockEl && dockEl.querySelector('[data-s3-phase-val]');
        if (phSlider) phSlider.value = state.s3Phase.toFixed(2);
        if (phVal) phVal.textContent = state.s3Phase.toFixed(2) + ' \u03bb';
      } else if (state.activeStage === 3 && state.s4Painting) {
        paintStage4At(pos, false);
      }
    });

    window.addEventListener('pointerup', function () {
      state.s3Dragging = false;
      state.s4Painting = false;
    });

    // ========================================================================
    // SCROLLYTELLING & AUTO-TOUR CONTROLLER
    // ========================================================================
    function syncStageFromScroll() {
      if (!isDesktopScrolly()) return;
      var now = performance.now();
      if (state.autoTour || now < programmaticScrollUntil || now < manualScrollLockUntil) return;

      var anchorY = window.innerHeight * 0.42;
      var bestIdx = state.activeStage;
      var bestDist = Infinity;

      for (var i = 0; i < cards.length; i++) {
        var r = cards[i].getBoundingClientRect();
        var center = r.top + r.height * 0.5;
        var dist = Math.abs(center - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }

      if (bestIdx !== state.activeStage) {
        setActiveStage(bestIdx, { userInitiated: false });
      }
    }

    // Pause Auto-Tour cleanly on manual user scroll gestures
    function onUserScrollIntent() {
      if (state.autoTour && performance.now() > programmaticScrollUntil + 80) {
        stopAutoTour('Auto-Tour paused \u2014 manual control');
      }
    }

    window.addEventListener('wheel', onUserScrollIntent, { passive: true });
    window.addEventListener('touchmove', onUserScrollIntent, { passive: true });
    window.addEventListener('keydown', function (e) {
      if (
        state.autoTour &&
        (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'PageDown' || e.key === 'PageUp' || e.key === ' ')
      ) {
        stopAutoTour('Auto-Tour paused \u2014 manual control');
      }
    });
    window.addEventListener('scroll', function () {
      if (state.autoTour && performance.now() > programmaticScrollUntil + 120) {
        stopAutoTour('Auto-Tour paused \u2014 manual scroll');
      }
      syncStageFromScroll();
    }, { passive: true });

    // Wire narrative cards, header step pills, Auto-Tour, Reset
    cards.forEach(function (card, idx) {
      card.addEventListener('click', function () {
        setActiveStage(idx, { userInitiated: true, scrollCard: true });
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveStage(idx, { userInitiated: true, scrollCard: true });
        }
      });
    });

    stepBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        setActiveStage(idx, { userInitiated: true, scrollCard: true });
      });
    });

    if (tourBtn) {
      tourBtn.addEventListener('click', function () {
        if (state.autoTour) {
          stopAutoTour('Auto-Tour paused');
        } else {
          startAutoTour();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', resetCurrentStage);
    }

    // Hero "Start Guided Tour" button hook
    var heroTourBtn = document.getElementById('hero-start-tour');
    if (heroTourBtn) {
      heroTourBtn.addEventListener('click', function (e) {
        e.preventDefault();
        setActiveStage(0, { userInitiated: false });
        var labSection = document.getElementById('lab');
        if (labSection) {
          programmaticScrollUntil = performance.now() + 950;
          labSection.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
        window.setTimeout(function () {
          startAutoTour();
        }, 380);
      });
    }

    // Resize observer for crisp HiDPI Canvas2D
    function resizeCanvas() {
      var rect = canvas.parentElement.getBoundingClientRect();
      canvasWidth = Math.max(280, Math.round(rect.width));
      canvasHeight = Math.max(220, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvasWidth * dpr);
      canvas.height = Math.round(canvasHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('resize', resizeCanvas, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(resizeCanvas);
      ro.observe(canvas.parentElement);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      var io = new IntersectionObserver(
        function (entries) {
          inView = entries[0] ? entries[0].isIntersecting : true;
        },
        { threshold: 0.01 }
      );
      io.observe(root);
    }

    // Auto-Tour per-stage live physics choreography
    function stepAutoTour(dt) {
      if (!state.autoTour) return;
      state.tourStageTime += dt;
      var frac = clamp(state.tourStageTime / AUTO_TOUR_STAGE_S, 0, 1);

      if (tourFill) {
        var totalPct = ((state.activeStage + frac) / STAGE_COUNT) * 100;
        tourFill.style.width = totalPct.toFixed(1) + '%';
      }

      if (state.activeStage === 0) {
        if (frac > 0.56 && state.s1Mode !== 'beam') {
          state.s1Mode = 'beam';
          renderControlsDock();
        }
      } else if (state.activeStage === 1) {
        if (frac > 0.28 && !state.s2Slit2) {
          state.s2Slit2 = true;
          renderControlsDock();
        }
        if (frac > 0.48) {
          var sFrac = (frac - 0.48) / 0.52;
          state.s2Spacing = 0.20 + 0.22 * (0.5 - 0.5 * Math.cos(sFrac * Math.PI * 2));
        }
      } else if (state.activeStage === 2) {
        // Sweep 0 -> 0.50 (hold at DARK!) -> 1.0
        if (frac < 0.42) {
          state.s3Phase = (frac / 0.42) * 0.5;
        } else if (frac < 0.66) {
          state.s3Phase = 0.5;
        } else {
          state.s3Phase = 0.5 + ((frac - 0.66) / 0.34) * 0.5;
        }
        var phS = dockEl && dockEl.querySelector('[data-s3-phase]');
        var phV = dockEl && dockEl.querySelector('[data-s3-phase-val]');
        if (phS) phS.value = state.s3Phase.toFixed(2);
        if (phV) phV.textContent = state.s3Phase.toFixed(2) + ' \u03bb';
      } else if (state.activeStage === 3) {
        if (frac > 0.25 && frac <= 0.62 && state.s4Preset !== 'lens') {
          state.s4Preset = 'lens';
          state.s4Grid = makeCrystalPreset('lens');
          renderControlsDock();
        } else if (frac > 0.62 && state.s4Preset !== 'top') {
          state.s4Preset = 'top';
          state.s4Grid = makeCrystalPreset('top');
          renderControlsDock();
        }
      } else if (state.activeStage === 4) {
        var desiredBeams = clamp(Math.floor(frac * 4) + 1, 1, 4);
        if (desiredBeams !== state.s5Beams) {
          state.s5Beams = desiredBeams;
          renderControlsDock();
        }
      } else if (state.activeStage === 5) {
        var wkIdx = Math.min(2, Math.floor(frac * 3));
        if (wkIdx !== state.s6Workload) {
          state.s6Workload = wkIdx;
          renderControlsDock();
        }
      }

      if (state.tourStageTime >= AUTO_TOUR_STAGE_S) {
        state.tourStageTime = 0;
        var nextStage = (state.activeStage + 1) % STAGE_COUNT;
        setActiveStage(nextStage, { userInitiated: false });
        applyStageTourStartState(nextStage);
        scrollStageCardIntoView(nextStage, true);
      }
    }

    // Main 60fps Loop
    var lastMs = performance.now();
    function frame(nowMs) {
      var dt = Math.min(0.05, Math.max(0.001, (nowMs - lastMs) / 1000));
      lastMs = nowMs;

      if (inView) {
        var speedMult = state.activeStage === 0 ? state.s1Speed : 1.0;
        if (!reducedMotion) {
          state.time += dt * speedMult;
        }

        // Stage 5 "Play 1 -> 4" mini-animation
        if (state.activeStage === 4 && state.s5Animating) {
          state.s5AnimClock += dt;
          var nextB = clamp(Math.floor(state.s5AnimClock / 1.15) + 1, 1, 4);
          if (nextB !== state.s5Beams) {
            state.s5Beams = nextB;
            renderControlsDock();
          }
          if (state.s5AnimClock >= 4.7) {
            state.s5Animating = false;
            renderControlsDock();
          }
        }

        stepAutoTour(dt);

        if (state.activeStage === 0) drawStage1(state.time);
        else if (state.activeStage === 1) drawStage2(state.time);
        else if (state.activeStage === 2) drawStage3(state.time);
        else if (state.activeStage === 3) drawStage4(state.time);
        else if (state.activeStage === 4) drawStage5(state.time);
        else drawStage6(state.time);
      }

      window.requestAnimationFrame(frame);
    }

    // Boot
    resizeCanvas();
    setActiveStage(0, { force: true });
    window.requestAnimationFrame(frame);

    // Expose clean API for programmatic verification & debugging
    window.AsphericLearn = {
      setStage: function (idx) {
        setActiveStage(idx, { userInitiated: true, scrollCard: false });
      },
      startAutoTour: startAutoTour,
      stopAutoTour: function () {
        stopAutoTour();
      },
      getState: function () {
        return {
          activeStage: state.activeStage,
          autoTour: state.autoTour,
          s3Phase: state.s3Phase,
          s4Preset: state.s4Preset,
          s5Beams: state.s5Beams,
          s5Target: state.s5Target,
          s6Workload: state.s6Workload,
        };
      },
      setPhase: function (v) {
        state.s3Phase = clamp(v, 0, 1);
        renderControlsDock();
      },
      setBeams: function (n) {
        state.s5Beams = clamp(Math.round(n), 1, 4);
        renderControlsDock();
      },
    };
  }

  // Global Nav, Mobile Drawer & Scroll Progress (matches autonomous/index.html)
  function initPageChrome() {
    var bar = document.getElementById('scroll-progress');
    var nav = document.getElementById('site-nav');
    var ticking = false;
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var y = window.scrollY || window.pageYOffset;
          var max = document.documentElement.scrollHeight - window.innerHeight;
          if (bar && max > 0) {
            bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / max)) + ')';
          }
          if (nav) {
            nav.classList.toggle('scrolled', y > 24);
          }
          ticking = false;
        });
        ticking = true;
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('mobile-menu');
    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          menu.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initPageChrome();
      initLearnApp();
    });
  } else {
    initPageChrome();
    initLearnApp();
  }
})();
