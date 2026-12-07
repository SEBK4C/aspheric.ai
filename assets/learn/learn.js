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
      badge: 'LAB 01 · 2D WAVE TANK · RIPPLES OF LIGHT',
      cornerTL: 'CYAN = + PEAK · AMBER = − VALLEY',
      cornerBL: 'TAP ANYWHERE IN THE POND TO DROP A SPLASH',
      tag: '[01 / LIGHT AS A WAVE]',
      title: 'Light Travels Like Ripples on a Pond',
      lead: 'Light isn\u2019t just a straight laser pointer \u2014 up close, it\u2019s a tiny wave with high peaks and low valleys.',
      body: 'Imagine dropping a pebble into a still dark pond. Smooth rings race outward: bright cyan peaks (+) rise up, followed by warm amber valleys (\u2212) dipping down. Every laser beam is made of trillions of these tiny waves marching forward in step!',
      tryText: 'Tap anywhere in the pond to drop extra ripples, or switch to \u201cLaser Beam\u201d and hit Freeze to inspect one full wavelength (\u03bb).',
      ideaLabel: 'BIG IDEA #1',
      ideaText: 'Light is a marching wave of + Peaks (cyan) and \u2212 Valleys (amber).',
    },
    {
      index: 1,
      badge: 'LAB 02 · DOUBLE-SLIT EXPERIMENT · INTERFERENCE',
      cornerTL: 'YOUNG DOUBLE-SLIT WAVE LAB',
      cornerBL: 'DRAG THE PROBE ON THE RIGHT SCREEN TO INSPECT STRIPES',
      tag: '[02 / WHEN TWO WAVES MEET]',
      title: 'When Two Waves Meet (The Double-Slit Lab)',
      lead: 'Two lights can actually make DARKNESS when a peak meets a valley!',
      body: 'When a single light wave squeezes through two tiny doorways (Slit 1 and Slit 2), two new sets of ripples spread out and overlap. Where two cyan peaks meet (+ and +), they build a super-bright stripe. Where a peak meets an amber valley (+ and \u2212), they cancel out to pure darkness!',
      tryText: 'Turn Slit 2 OFF to see one smooth glow. Then turn Slit 2 BACK ON and watch dark stripes appear out of nowhere!',
      ideaLabel: 'BIG IDEA #2',
      ideaText: '+ Peak + Peak = SUPER BRIGHT  \u00b7  + Peak + \u2212 Valley = DARK!',
    },
    {
      index: 2,
      badge: 'LAB 03 · MICHELSON INTERFEROMETER · PHASE SWITCH',
      cornerTL: 'BEAM SPLITTER + PHASE-DELAY GLASS',
      cornerBL: 'DRAG THE EMERALD GLASS OR SLIDER FROM 0 TO \u00bd WAVE',
      tag: '[03 / THE SECRET SWITCH]',
      title: 'Shifting a Wave\u2019s Timing (Phase)',
      lead: 'By nudging a wave\u2019s timing (its phase), one single beam can carry BOTH positive (+) and negative (\u2212) numbers \u2014 that\u2019s how light learns to subtract!',
      body: 'A half-mirror splits one laser into two paths: Top and Right. Slide the emerald glass into the Right path to hold that wave back by just half a wavelength (\u00bd \u03bb). When the two halves recombine at the detector, every peak hits a valley \u2014 flipping the light cleanly from 100% BRIGHT (YES) to 0% DARK (NO)!',
      tryText: 'Slide the Phase-Delay Glass to exactly 0.50 \u03bb (\u00bd wave) and watch the output light drop all the way to 0% DARK!',
      ideaLabel: 'BIG IDEA #3',
      ideaText: '0 \u03bb shift = YES (+1 Bright)  \u00b7  \u00bd \u03bb shift = NO (\u22121 Cancels to Dark)',
    },
    {
      index: 3,
      badge: 'LAB 04 · CRYSTAL WEIGHT MASK · STEERING LIGHT',
      cornerTL: 'EMERALD PATCHES = SLOWER GLASS (+Δn)',
      cornerBL: 'CLICK OR DRAG INSIDE THE CRYSTAL TO PAINT SLOW-GLASS PATCHES',
      tag: '[04 / SLOWING LIGHT TO STEER IT]',
      title: 'Slowing Light Down to Steer It',
      lead: 'When we shine a pattern onto our special crystal, tiny patches slow light down just a hair \u2014 bending and steering waves right where we want. That pattern IS the AI model\u2019s memory (its weights)!',
      body: 'Picture a marching band walking straight ahead. If the kids on the top side step into thick mud and slow down, the kids on the bottom keep marching fast \u2014 and the whole line swings toward the mud! Emerald slow-glass patches bend light waves the exact same way.',
      tryText: 'Try \u201cConvex Lens\u201d to focus light into the middle, \u201cTop Prism\u201d to steer it upward, or paint your own emerald glass right on the crystal!',
      ideaLabel: 'BIG IDEA #4',
      ideaText: 'Slower glass bends waves toward it \u2014 a light pattern programs the AI weights!',
    },
    {
      index: 4,
      badge: 'LAB 05 · 4-BEAM TEAMWORK · SUPERLINEAR GAIN',
      cornerTL: 'COHERENT WAVE TEAMWORK (1 \u2192 4 BEAMS)',
      cornerBL: 'CLICK ANY ANSWER BUCKET TO REPROGRAM THE CRYSTAL LIVE',
      tag: '[05 / TEAMWORK MAKES THE ANSWER GLOW]',
      title: 'Teamwork Makes the Answer Glow',
      lead: 'Add beams 1, 2, 3, and 4: all four crests line up at the right answer (16\u00d7 brighter!) while canceling to zero everywhere else!',
      body: 'One beam alone is weak and blurry \u2014 every answer gets a tiny 6% glow. But when our crystal steers 4 waves so their peaks lock in step at the right answer, wave energy grows by the SQUARE of the beams (4\u00b2 = 16\u00d7!), while the wrong buckets cancel straight to 0%!',
      tryText: 'Slide Active Beams from 1 \u2192 4, click \u201cDog\u201d or \u201cRocket\u201d, then toggle \u201cPlain Flashlights\u201d to see why wave teamwork beats ordinary light!',
      ideaLabel: 'BIG IDEA #5',
      ideaText: '4 teamed-up waves = 4\u00b2 = 16\u00d7 brighter winner & 0% on wrong answers!',
    },
    {
      index: 5,
      badge: 'LAB 06 · ASPHERIC LIGHT SURFACE · REAL CHIP',
      cornerTL: 'THIN-FILM LITHIUM NIOBATE (LiNbO\u2083) · ~18 ps',
      cornerBL: 'CLICK ANY SUPERPOWER BELOW TO HIGHLIGHT IT ON THE CHIP',
      tag: '[06 / THE REAL ASPHERIC CHIP]',
      title: 'From Simple Waves to the Real Light Surface',
      lead: 'Everything you just discovered \u2014 waves, slits, phase shifts, slow-glass weights, and beam teamwork \u2014 happens at once inside Aspheric\u2019s lithium niobate crystal!',
      body: 'Instead of moving billions of electrons through hot copper wires, Aspheric shines an AI weight pattern onto a tiny slab of lithium niobate and flashes input lasers across it. In one 18-picosecond flash of light, the waves interfere and light up the winning answer.',
      tryText: 'Tap each of the 5 superpowers below to spot where it lives on the real chip, or switch workloads between Digit 4, 440 Hz Audio, and Next Word!',
      ideaLabel: 'YOU JUST LEARNED PHOTONIC AI',
      ideaText: 'Waves + Slits + Phase + Slow Glass + Teamwork = Aspheric Light Surface',
    },
  ];

  // Hadamard 4x4 orthogonal rows for Stage 5 exact wave cancellation
  // Row 0 = all +1 (constructive winner); Rows 1..3 = exact zero sum at k=4
  var HADAMARD_4 = [
    [1, 1, 1, 1],
    [1, -1, 1, -1],
    [1, 1, -1, -1],
    [1, -1, -1, 1],
  ];

  var BUCKETS = [
    { id: 0, name: 'Cat', color: '#38bdf8' },
    { id: 1, name: 'Dog', color: '#34d399' },
    { id: 2, name: 'Star', color: '#fbbf24' },
    { id: 3, name: 'Rocket', color: '#a78bfa' },
  ];

  var CHIP_WORKLOADS = [
    { id: 0, label: 'Image: Digit 4', winnerIdx: 4, winnerText: 'DIGIT 4 (98%)' },
    { id: 1, label: 'Sound: 440 Hz', winnerIdx: 2, winnerText: 'NOTE A4 (96%)' },
    { id: 2, label: 'AI: Next Word', winnerIdx: 6, winnerText: 'WORD "LIGHT" (97%)' },
  ];

  var CHIP_HIGHLIGHTS = [
    { id: 'all', label: 'Full Chip' },
    { id: 'waves', label: '1. Input Waves' },
    { id: 'slits', label: '2. 8 Laser Slits' },
    { id: 'phase', label: '3. Phase Mixing' },
    { id: 'weights', label: '4. Slow-Glass Weights' },
    { id: 'teamwork', label: '5. Answer Sensors' },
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

      // Stage 4: 4-beam teamwork
      s5Target: 0, // 0..3 (Cat, Dog, Star, Rocket)
      s5Beams: 4, // 1..4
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
        state.s5Target = 0;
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
        state.s5Target = 0;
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
              '<span class="dock-label">Wave Shape</span>' +
              '<button type="button" class="dock-btn' + (state.s1Mode === 'pond' ? ' is-active' : '') + '" data-s1-mode="pond">Pond Ripples</button>' +
              '<button type="button" class="dock-btn' + (state.s1Mode === 'beam' ? ' is-active' : '') + '" data-s1-mode="beam">Laser Beam</button>' +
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
        var bucketBtns = BUCKETS.map(function (bk) {
          var cls = state.s5Target === bk.id ? ' dock-btn is-violet is-active' : ' dock-btn';
          return '<button type="button" class="' + cls.trim() + '" data-s5-target="' + bk.id + '">' + bk.name + '</button>';
        }).join('');

        dockEl.innerHTML =
          '<div class="dock-row">' +
            '<div class="dock-group">' +
              '<span class="dock-label">Target Answer</span>' +
              bucketBtns +
            '</div>' +
            '<div class="dock-group">' +
              '<button type="button" class="dock-btn is-emerald' + (state.s5Animating ? ' is-active' : '') + '" data-s5-play>' + (state.s5Animating ? 'Playing 1\u21924...' : 'Play 1 \u2192 4') + '</button>' +
              '<button type="button" class="dock-btn is-amber' + (state.s5Incoherent ? ' is-on' : '') + '" data-s5-incoh><span class="dock-btn-dot"></span>Plain Flashlights</button>' +
            '</div>' +
          '</div>' +
          '<div class="dock-row">' +
            '<div class="dock-slider-wrap">' +
              '<span class="dock-label">Active Beams</span>' +
              '<input type="range" class="dock-slider is-violet" min="1" max="4" step="1" value="' + state.s5Beams + '" data-s5-beams aria-label="Number of active beams">' +
              '<span class="dock-value" data-s5-beams-val>' + state.s5Beams + ' / 4 Beams</span>' +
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
            if (out) out.textContent = state.s5Beams + ' / 4 Beams';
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
      ctx.fillText(state.s1Mode === 'pond' ? 'LIGHT DROPLET' : 'LASER SOURCE', ex, ey - 16);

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
        { k: 'WAVE SHAPE', v: state.s1Mode === 'pond' ? 'Pond Ripples (Expanding)' : 'Laser Beam (Flat Fronts)', tone: 'cyan' },
        { k: 'WAVELENGTH (\u03bb)', v: nm + ' nm (' + (nm < 520 ? 'Short & Tight' : nm > 620 ? 'Long & Wide' : 'Medium') + ')', tone: 'emerald' },
        { k: 'FLOATING BUOY', v: buoyVal > 0.25 ? 'Riding + Cyan Peak' : buoyVal < -0.25 ? 'In \u2212 Amber Valley' : 'Crossing Zero (Flat)', tone: buoyVal >= 0 ? 'cyan' : 'amber' },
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

      // Top label on crystal slab
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#34d399';
      ctx.textAlign = 'center';
      ctx.fillText('ASPHERIC CRYSTAL SLAB (TAP/DRAG TO PAINT SLOW GLASS)', g.slabX + g.slabW * 0.5, g.slabY - 9);

      if (cornerTR) cornerTR.textContent = patchCount + ' SLOW-GLASS PATCHES';
      if (cornerBR) cornerBR.textContent = 'BEAM AIMED: ' + labels[bestIdx] + ' (' + Math.round((bucketEnergy[bestIdx] / N_RAYS) * 100) + '%)';

      setTelemetry([
        { k: 'CRYSTAL WEIGHTS', v: patchCount === 0 ? 'Blank Crystal (Straight)' : patchCount + ' Emerald Slow-Glass Cells', tone: 'emerald' },
        { k: 'STRONGEST TARGET', v: labels[bestIdx] + ' Receiver (' + Math.round((bucketEnergy[bestIdx] / N_RAYS) * 100) + '% Light)', tone: 'cyan' },
        { k: 'HOW IT STEERS', v: patchCount === 0 ? 'All rows march at equal speed' : 'Slow side lags \u2192 wave bends!', tone: 'emerald' },
      ]);
    }

    // ========================================================================
    // STAGE 5 RENDERER — TEAMWORK MAKES THE ANSWER GLOW (1 -> 4 BEAMS)
    // ========================================================================
    function drawBucketIcon(id, cx, cy, r, color) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (id === 0) {
        // Cat silhouette (ears + round face)
        ctx.beginPath();
        ctx.arc(cx, cy + 2, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.52, cy - r * 0.15);
        ctx.lineTo(cx - r * 0.45, cy - r * 0.78);
        ctx.lineTo(cx - r * 0.08, cy - r * 0.42);
        ctx.moveTo(cx + r * 0.52, cy - r * 0.15);
        ctx.lineTo(cx + r * 0.45, cy - r * 0.78);
        ctx.lineTo(cx + r * 0.08, cy - r * 0.42);
        ctx.stroke();
      } else if (id === 1) {
        // Dog (floppy ears + snout)
        ctx.beginPath();
        ctx.arc(cx, cy + 1, r * 0.56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.64, cy + 2, r * 0.24, r * 0.48, 0.2, 0, Math.PI * 2);
        ctx.ellipse(cx + r * 0.64, cy + 2, r * 0.24, r * 0.48, -0.2, 0, Math.PI * 2);
        ctx.stroke();
      } else if (id === 2) {
        // 5-point Star
        ctx.beginPath();
        for (var i = 0; i < 10; i++) {
          var ang = -Math.PI / 2 + (i * Math.PI) / 5;
          var rad = i % 2 === 0 ? r * 0.82 : r * 0.36;
          var sx = cx + Math.cos(ang) * rad;
          var sy = cy + Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.stroke();
      } else {
        // Rocket
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.85);
        ctx.quadraticCurveTo(cx + r * 0.46, cy - r * 0.1, cx + r * 0.34, cy + r * 0.52);
        ctx.lineTo(cx - r * 0.34, cy + r * 0.52);
        ctx.quadraticCurveTo(cx - r * 0.46, cy - r * 0.1, cx, cy - r * 0.85);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.1, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function getStage5BucketRects() {
      var W = canvasWidth;
      var H = canvasHeight;
      var compact = W < 480;
      var topPad = compact ? H * 0.14 : H * 0.14;
      var usableH = compact ? H * 0.70 : H * 0.72;
      var gap = compact ? 8 : 10;
      var bh = (usableH - gap * 3) / 4;
      var bx = compact ? W * 0.58 : W * 0.66;
      var bw = compact ? W * 0.39 : W * 0.30;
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
      var target = state.s5Target;
      var rects = getStage5BucketRects();

      var compact5 = W < 480;
      var emitterX = compact5 ? W * 0.10 : W * 0.11;
      var crystalX = compact5 ? W * 0.21 : W * 0.24;
      var crystalW = compact5 ? W * 0.32 : W * 0.36;
      var crystalY = H * 0.13;
      var crystalH = H * 0.72;

      // Compute exact coherent vs incoherent brightness for all 4 buckets
      var brightness = [0, 0, 0, 0];
      var wrongSlot = 1;
      var bucketRows = [];
      for (var b = 0; b < 4; b++) {
        if (b === target) {
          bucketRows[b] = HADAMARD_4[0];
        } else {
          bucketRows[b] = HADAMARD_4[wrongSlot++];
        }
      }

      for (var bi = 0; bi < 4; bi++) {
        if (state.s5Incoherent) {
          // Plain flashlights: intensities add linearly (k * 6.25% equally to every bucket)
          brightness[bi] = (kBeams / 16);
        } else {
          // Coherent wave teamwork: signed amplitudes add BEFORE squaring!
          var ampSum = 0;
          for (var m = 0; m < kBeams; m++) {
            ampSum += bucketRows[bi][m];
          }
          brightness[bi] = (ampSum * ampSum) / 16; // 1/16, 4/16, 9/16, 16/16
        }
      }

      // Draw Crystal Slab
      ctx.fillStyle = 'rgba(10, 20, 38, 0.78)';
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.38)';
      ctx.lineWidth = 1.6;
      roundRect(ctx, crystalX, crystalY, crystalW, crystalH, 12);
      ctx.fill();
      ctx.stroke();

      // Subtle emerald weight mosaic inside crystal (changes per chosen target!)
      for (var wr = 0; wr < 4; wr++) {
        for (var wc = 0; wc < 4; wc++) {
          var sign = bucketRows[wr][wc];
          var wx = crystalX + 12 + wc * ((crystalW - 24) / 4);
          var wy = crystalY + 12 + wr * ((crystalH - 24) / 4);
          var ww = (crystalW - 24) / 4 - 6;
          var wh = (crystalH - 24) / 4 - 6;
          ctx.fillStyle = sign > 0 ? 'rgba(52, 211, 153, 0.12)' : 'rgba(245, 158, 11, 0.10)';
          ctx.strokeStyle = sign > 0 ? 'rgba(52, 211, 153, 0.25)' : 'rgba(245, 158, 11, 0.22)';
          ctx.lineWidth = 1;
          roundRect(ctx, wx, wy, ww, wh, 5);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Draw Animated Waves from Active Emitters -> All 4 Buckets
      var omega = 5.0;
      for (var em = 0; em < 4; em++) {
        var ey = rects[em].y + rects[em].h * 0.5;
        var active = em < kBeams;

        if (active) {
          for (var dst = 0; dst < 4; dst++) {
            var dy = rects[dst].y + rects[dst].h * 0.5;
            var isTarget = dst === target;
            var signPhase = bucketRows[dst][em] > 0 ? 0 : Math.PI;
            var alpha = isTarget ? (state.s5Incoherent ? 0.35 : 0.78) : 0.18;
            var colP = isTarget ? 'rgba(56, 189, 248, ' + alpha + ')' : 'rgba(148, 184, 224, ' + alpha + ')';
            var colM = isTarget ? 'rgba(167, 139, 250, ' + alpha + ')' : 'rgba(245, 158, 11, ' + alpha + ')';
            var phaseOffset = state.s5Incoherent ? omega * t + em * 1.7 + dst * 0.9 : omega * t + signPhase;
            drawWaveSegment(
              emitterX + 26,
              ey,
              rects[dst].x - 6,
              dy,
              phaseOffset,
              isTarget ? 5.2 : 3.0,
              0.16,
              colP,
              colM,
              isTarget ? 2.1 : 1.1
            );
          }
        }

        // Emitter badge
        ctx.fillStyle = active ? 'rgba(56, 189, 248, 0.22)' : 'rgba(15, 23, 42, 0.8)';
        ctx.strokeStyle = active ? '#38bdf8' : 'rgba(148, 184, 224, 0.2)';
        ctx.lineWidth = active ? 2 : 1.2;
        roundRect(ctx, emitterX - 24, ey - 16, 48, 32, 8);
        ctx.fill();
        ctx.stroke();

        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = active ? '#e0f2fe' : '#64748b';
        ctx.textAlign = 'center';
        ctx.fillText('B' + (em + 1), emitterX, ey + 4);
      }

      // Draw 4 Clickable Answer Buckets
      for (var k = 0; k < 4; k++) {
        var rc = rects[k];
        var bk = BUCKETS[k];
        var pct = Math.round(brightness[k] * 100);
        var isWin = k === target && !state.s5Incoherent && kBeams >= 2;

        if (isWin && pct >= 25) {
          ctx.save();
          ctx.shadowColor = bk.color;
          ctx.shadowBlur = 18 * brightness[k];
          ctx.strokeStyle = bk.color;
          ctx.lineWidth = 2.2;
          roundRect(ctx, rc.x, rc.y, rc.w, rc.h, 10);
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = k === target ? 'rgba(18, 30, 56, 0.92)' : 'rgba(10, 17, 32, 0.86)';
        ctx.strokeStyle = k === target ? bk.color : 'rgba(148, 184, 224, 0.2)';
        ctx.lineWidth = k === target ? 2 : 1.2;
        roundRect(ctx, rc.x, rc.y, rc.w, rc.h, 10);
        ctx.fill();
        ctx.stroke();

        // Glowing fill bar proportional to exact brightness
        var barPad = 6;
        var barMaxW = rc.w - barPad * 2;
        var fillW = Math.max(4, barMaxW * brightness[k]);
        ctx.fillStyle = state.s5Incoherent
          ? 'rgba(245, 158, 11, 0.34)'
          : k === target
            ? 'rgba(56, 189, 248, ' + (0.22 + 0.34 * brightness[k]).toFixed(3) + ')'
            : 'rgba(148, 184, 224, 0.18)';
        roundRect(ctx, rc.x + barPad, rc.y + barPad, fillW, rc.h - barPad * 2, 6);
        ctx.fill();

        // Icon + Name + Percentage
        var iconR = Math.min(compact5 ? 10 : 13, rc.h * 0.28);
        var iconX = rc.x + (compact5 ? 17 : 24);
        drawBucketIcon(bk.id, iconX, rc.y + rc.h * 0.5, iconR, k === target ? bk.color : '#94a3b8');

        ctx.font = (compact5 ? '600 11.5px' : '600 13px') + ' "Space Grotesk", sans-serif';
        ctx.fillStyle = k === target ? '#f8fafc' : '#9aa9c2';
        ctx.textAlign = 'left';
        ctx.fillText(bk.name, rc.x + (compact5 ? 32 : 44), rc.y + rc.h * (compact5 ? 0.58 : 0.48));

        if (!compact5) {
          ctx.font = '500 9.5px "JetBrains Mono", monospace';
          ctx.fillStyle = k === target ? '#7dd3fc' : '#64748b';
          var subNote = state.s5Incoherent
            ? 'No teamwork'
            : k === target
              ? kBeams + '\u00b2 = ' + (kBeams * kBeams) + '\u00d7 boost'
              : pct === 0
                ? 'Canceled to 0!'
                : 'Weak ripple';
          ctx.fillText(subNote, rc.x + 44, rc.y + rc.h * 0.76);
        }

        ctx.font = (compact5 ? '700 12px' : '700 15px') + ' "JetBrains Mono", monospace';
        ctx.fillStyle = pct >= 50 ? '#e0f2fe' : pct === 0 ? '#64748b' : '#cbd5e1';
        ctx.textAlign = 'right';
        ctx.fillText(pct + '%', rc.x + rc.w - (compact5 ? 8 : 12), rc.y + rc.h * 0.58);
      }

      // Label above crystal
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#34d399';
      ctx.textAlign = 'center';
      ctx.fillText('PROGRAMMED FOR: ' + BUCKETS[target].name.toUpperCase(), crystalX + crystalW * 0.5, crystalY - 9);

      var winPct = Math.round(brightness[target] * 100);
      var gainLabel = state.s5Incoherent ? kBeams + '\u00d7 (Linear)' : (kBeams * kBeams) + '\u00d7 (Superlinear!)';

      if (cornerTR) cornerTR.textContent = state.s5Incoherent ? 'PLAIN FLASHLIGHTS (LINEAR)' : 'WAVE TEAMWORK (' + kBeams + '\u00b2 = ' + (kBeams * kBeams) + '\u00d7)';
      if (cornerBR) cornerBR.textContent = BUCKETS[target].name.toUpperCase() + ': ' + winPct + '%';

      setTelemetry([
        { k: 'ACTIVE BEAMS', v: kBeams + ' of 4 Beams Firing', tone: 'cyan' },
        { k: 'WINNER MULTIPLIER', v: gainLabel, tone: state.s5Incoherent ? 'amber' : 'emerald' },
        { k: 'RIGHT VS WRONG', v: BUCKETS[target].name + ' ' + winPct + '% · Others ' + Math.round(brightness[(target + 1) % 4] * 100) + '%', tone: winPct >= 56 ? 'cyan' : 'amber' },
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

      // Subtle slow-glass emerald cells inside slab
      ctx.globalAlpha = dimAlpha('weights') * 0.9;
      for (var r = 0; r < 5; r++) {
        for (var c = 0; c < 8; c++) {
          var seed = Math.sin((r + 1) * 3.1 + (c + 1) * 2.3 + wk.id * 1.9);
          if (seed > 0.18) {
            var cw = (chipW - 24) / 8;
            var ch = (chipH - 24) / 5;
            ctx.fillStyle = 'rgba(52, 211, 153, 0.16)';
            ctx.fillRect(chipX + 12 + c * cw + 2, chipY + 12 + r * ch + 2, cw - 4, ch - 4);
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
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = '#9aa9c2';
        ctx.textAlign = 'center';
        ctx.fillText('ONE 18-PICOSECOND FLASH OF LIGHT = AN ENTIRE AI LAYER', W * 0.5, H * 0.89);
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
            showToast('Crystal reprogrammed for ' + BUCKETS[rc.id].name + '!');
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
