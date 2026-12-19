/* ============================================================
   A Little Universe for You — Mobile-First Interactive Script
   ============================================================ */

(function () {
  "use strict";

  const cfg = window.BIRTHDAY_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => {
    const el = $(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  };

  function haptic(ms = 14) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (_err) {
      // Ignore unsupported devices
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(message, duration = 3200) {
    const toast = $("toast");
    if (!toast || !message) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, duration);
  }

  const ICONS = {
    sparkles:
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.4-4.7-9.6-9.1C.7 8 2.6 4.4 6.4 4.4c2 0 3.7 1.1 4.6 2.5h2c.9-1.4 2.6-2.5 4.6-2.5 3.8 0 5.7 3.6 4 7-2.2 4.4-9.6 9.1-9.6 9.1z"/></svg>',
    flower:
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.8"/><path d="M12 4.2a2.8 2.8 0 1 1 3 4.6 2.8 2.8 0 1 1 3.7 3.9 2.8 2.8 0 1 1-1.9 4.9 2.8 2.8 0 1 1-4.8 2 2.8 2.8 0 1 1-4.8-2 2.8 2.8 0 1 1-1.9-4.9 2.8 2.8 0 1 1 3.7-3.9 2.8 2.8 0 1 1 3-4.6z"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.5 6 .8-4.4 4.2 1 6L12 16.7 6.8 19.5l1-6L3.4 9.3l6-.8L12 3z"/></svg>',
    sun:
      '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M2.5 12H5M19 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></svg>',
  };

  /* ============================================================
     1. WEB AUDIO MUSIC BOX & SOUND EFFECTS (100% OFFLINE)
     ============================================================ */
  const SoundEngine = (() => {
    let ctx = null;
    let isPlaying = false;
    let loopTimer = null;

    const MELODY = [
      [392.0, 0.75], [392.0, 0.25], [440.0, 1.0], [392.0, 1.0], [523.25, 1.0], [493.88, 2.0],
      [392.0, 0.75], [392.0, 0.25], [440.0, 1.0], [392.0, 1.0], [587.33, 1.0], [523.25, 2.0],
      [392.0, 0.75], [392.0, 0.25], [783.99, 1.0], [659.25, 1.0], [523.25, 1.0], [493.88, 1.0], [440.0, 1.8],
      [698.46, 0.75], [698.46, 0.25], [659.25, 1.0], [523.25, 1.0], [587.33, 1.0], [523.25, 2.4],
    ];

    function ensureContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playChime(freq, startTime, duration, volume = 0.08) {
      const audio = ensureContext();
      if (!audio) return;

      const osc = audio.createOscillator();
      const overtone = audio.createOscillator();
      const gain = audio.createGain();
      const overGain = audio.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.8);

      overGain.gain.setValueAtTime(0.0001, startTime);
      overGain.gain.exponentialRampToValueAtTime(volume * 0.2, startTime + 0.015);
      overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.34);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);
      gain.connect(audio.destination);

      osc.start(startTime);
      overtone.start(startTime);
      osc.stop(startTime + duration + 0.85);
      overtone.stop(startTime + 0.42);
    }

    function scheduleLoop() {
      if (!isPlaying) return;
      const audio = ensureContext();
      if (!audio) return;

      const tempo = 0.56;
      let t = audio.currentTime + 0.12;
      MELODY.forEach(([freq, beats]) => {
        playChime(freq, t, beats * tempo, 0.055);
        t += beats * tempo;
      });
      loopTimer = setTimeout(scheduleLoop, Math.ceil((t - audio.currentTime + 1.4) * 1000));
    }

    function updateButton() {
      const btn = $("music-toggle");
      if (!btn) return;
      btn.classList.toggle("is-playing", isPlaying);
      btn.setAttribute("aria-pressed", String(isPlaying));
      btn.title = isPlaying ? "Pause melody" : "Play music box melody";
    }

    return {
      start() {
        if (isPlaying) return;
        if (!ensureContext()) return;
        isPlaying = true;
        updateButton();
        scheduleLoop();
      },
      stop() {
        isPlaying = false;
        clearTimeout(loopTimer);
        updateButton();
      },
      toggle() {
        if (isPlaying) this.stop();
        else this.start();
      },
      playSparkle() {
        const audio = ensureContext();
        if (!audio) return;
        const t = audio.currentTime;
        playChime(783.99, t, 0.38, 0.042);
        playChime(1046.5, t + 0.07, 0.48, 0.042);
      },
      playPuff() {
        const audio = ensureContext();
        if (!audio) return;
        const bufferSize = Math.floor(audio.sampleRate * 0.22);
        const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }
        const source = audio.createBufferSource();
        source.buffer = buffer;

        const filter = audio.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 650;
        filter.Q.value = 0.8;

        const gain = audio.createGain();
        gain.gain.setValueAtTime(0.001, audio.currentTime);
        gain.gain.linearRampToValueAtTime(0.11, audio.currentTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.21);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(audio.destination);
        source.start();
      },
      playJarTinkle() {
        const audio = ensureContext();
        if (!audio) return;
        const t = audio.currentTime;
        playChime(987.77, t, 0.25, 0.04);
        playChime(1318.51, t + 0.06, 0.34, 0.042);
        playChime(1567.98, t + 0.13, 0.48, 0.036);
      },
    };
  })();

  /* ============================================================
     2. AMBIENT FLOATING PETALS & GOLD DUST
     ============================================================ */
  function initAmbientCanvas() {
    const canvas = $("ambient-canvas");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    const particles = [];
    const COUNT = window.innerWidth < 640 ? 18 : 26;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticle(randomY = false) {
      const isPetal = Math.random() < 0.62;
      return {
        isPetal,
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20,
        size: isPetal ? 5 + Math.random() * 5.5 : 1.5 + Math.random() * 2,
        speedY: isPetal ? 0.32 + Math.random() * 0.42 : 0.14 + Math.random() * 0.2,
        speedX: (Math.random() - 0.5) * 0.32,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        driftPhase: Math.random() * Math.PI * 2,
        alpha: isPetal ? 0.32 + Math.random() * 0.28 : 0.28 + Math.random() * 0.35,
        color: isPetal
          ? ["#f4c3cf", "#fae0d8", "#dfd3ef"][Math.floor(Math.random() * 3)]
          : "#e3bc6e",
      };
    }

    resize();
    for (let i = 0; i < COUNT; i++) particles.push(createParticle(true));
    window.addEventListener("resize", resize);

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, idx) => {
        p.driftPhase += 0.012;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.driftPhase) * 0.24;
        p.angle += p.spin;
        if (p.y > height + 24 || p.x < -30 || p.x > width + 30) {
          particles[idx] = createParticle(false);
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        if (p.isPetal) {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  /* ============================================================
     3. CONFETTI & HEART BURST ENGINE
     ============================================================ */
  const Confetti = (() => {
    const canvas = $("confetti-canvas");
    if (!canvas) return { burst: () => {}, hearts: () => {}, celebrateDouble: () => {} };
    const ctx = canvas.getContext("2d");
    const PALETTE = ["#e898aa", "#cfa052", "#f6d8ae", "#b7a5d0", "#a6c1a8", "#fff0e8", "#c4667b"];

    let width = 0;
    let height = 0;
    let pieces = [];
    let running = false;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function drawHeart(c, size) {
      c.beginPath();
      c.moveTo(0, size * 0.35);
      c.bezierCurveTo(-size, -size * 0.45, -size * 0.55, -size * 1.15, 0, -size * 0.45);
      c.bezierCurveTo(size * 0.55, -size * 1.15, size, -size * 0.45, 0, size * 0.35);
      c.fill();
    }

    function frame() {
      ctx.clearRect(0, 0, width, height);
      pieces = pieces.filter((p) => p.alpha > 0.02 && p.y < height + 50 && p.y > -80);

      pieces.forEach((p) => {
        p.vy += p.gravity;
        p.vx *= 0.988;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;
        p.alpha -= p.decay;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        if (p.shape === "heart") {
          drawHeart(ctx, p.size);
        } else if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.28, p.size, p.size * 0.56);
        }
        ctx.restore();
      });

      if (pieces.length > 0) {
        requestAnimationFrame(frame);
      } else {
        running = false;
        ctx.clearRect(0, 0, width, height);
      }
    }

    function launch(list) {
      if (prefersReducedMotion) return;
      pieces.push(...list);
      if (!running) {
        running = true;
        requestAnimationFrame(frame);
      }
    }

    return {
      burst(options = {}) {
        const count = options.count || 65;
        const originX = (options.x !== undefined ? options.x : 0.5) * width;
        const originY = (options.y !== undefined ? options.y : 0.42) * height;
        const spread = options.spread || Math.PI * 1.15;
        const out = [];
        for (let i = 0; i < count; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * spread;
          const speed = 4 + Math.random() * 8;
          out.push({
            x: originX,
            y: originY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.5,
            gravity: 0.16 + Math.random() * 0.08,
            size: 6 + Math.random() * 6.5,
            rotation: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.2,
            alpha: 1,
            decay: 0.007 + Math.random() * 0.006,
            color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
            shape: Math.random() < 0.22 ? "heart" : Math.random() < 0.5 ? "circle" : "rect",
          });
        }
        launch(out);
      },
      hearts(options = {}) {
        const count = options.count || 26;
        const originX = (options.x !== undefined ? options.x : 0.5) * width;
        const originY = (options.y !== undefined ? options.y : 0.72) * height;
        const out = [];
        const colors = ["#d86b84", "#ea9ab2", "#c4536f", "#e6c687", "#f2bcc8"];
        for (let i = 0; i < count; i++) {
          out.push({
            x: originX + (Math.random() - 0.5) * width * 0.45,
            y: originY + (Math.random() - 0.5) * 30,
            vx: (Math.random() - 0.5) * 2.4,
            vy: -(2.8 + Math.random() * 4.2),
            gravity: 0.02,
            size: 7 + Math.random() * 8,
            rotation: (Math.random() - 0.5) * 0.5,
            spin: (Math.random() - 0.5) * 0.03,
            alpha: 1,
            decay: 0.0085 + Math.random() * 0.005,
            color: colors[Math.floor(Math.random() * colors.length)],
            shape: "heart",
          });
        }
        launch(out);
      },
      celebrateDouble() {
        this.burst({ count: 60, x: 0.26, y: 0.46, spread: 1.4 });
        setTimeout(() => this.burst({ count: 60, x: 0.74, y: 0.46, spread: 1.4 }), 170);
      },
    };
  })();

  /* ============================================================
     4. HYDRATE CONTENT FROM CONFIG.JS
     ============================================================ */
  function hydrateContent() {
    if (cfg.pageTitle) document.title = cfg.pageTitle;
    const friendName = cfg.friendName || "Sunshine";
    const senderName = cfg.senderName || "Your Bestie";

    // Intro
    setText("intro-eyebrow", cfg.intro?.eyebrow);
    setText("intro-title-prefix", cfg.intro?.title);
    setText("intro-name", friendName);
    setText("intro-subtitle", cfg.intro?.subtitle);
    setText("intro-btn-text", cfg.intro?.buttonText);

    // Hero
    setText("hero-eyebrow", cfg.hero?.eyebrow);
    setText("hero-greeting-prefix", cfg.hero?.greetingPrefix);
    setText("hero-friend-name", friendName);
    setText("hero-subtitle", cfg.hero?.subtitle);
    const primaryCta = $("hero-primary-cta");
    if (primaryCta && cfg.hero?.primaryCta) {
      primaryCta.firstChild.textContent = cfg.hero.primaryCta + " ";
    }
    setText("hero-confetti-label", cfg.hero?.confettiBtn);
    setText("hero-bouquet-caption", cfg.hero?.bouquetCaption);
    if (cfg.hero?.bouquetImage && $("hero-bouquet-img")) {
      $("hero-bouquet-img").src = cfg.hero.bouquetImage;
    }
    const stickers = cfg.hero?.stickers || [];
    if (stickers[0]) setText("sticker-1", stickers[0]);
    if (stickers[1]) setText("sticker-2", stickers[1]);
    if (stickers[2]) setText("sticker-3", stickers[2]);

    // Stats Ribbon
    const statsRibbon = $("stats-ribbon");
    if (statsRibbon && Array.isArray(cfg.stats)) {
      statsRibbon.innerHTML = cfg.stats
        .map(
          (stat) => `
          <div class="stat-item">
            <span class="stat-value">${escapeHtml(stat.value)}</span>
            <span class="stat-label">${escapeHtml(stat.label)}</span>
          </div>`
        )
        .join("");
    }

    // Marquee Ticker (duplicated seamlessly for infinite loop)
    const marqueeTrack = $("marquee-track");
    const marqueeItems = cfg.marqueeItems || [];
    if (marqueeTrack && marqueeItems.length) {
      const chunk = marqueeItems
        .map((txt) => `<span class="marquee-item">${escapeHtml(txt)} <i>✦</i></span>`)
        .join("");
      marqueeTrack.innerHTML = chunk + chunk;
    }

    // Compliments
    setText("compliments-eyebrow", cfg.complimentsSection?.eyebrow);
    setText("compliments-title", cfg.complimentsSection?.title);
    setText("compliments-subtitle", cfg.complimentsSection?.subtitle);

    // Memories
    setText("memories-eyebrow", cfg.memoriesSection?.eyebrow);
    setText("memories-title", cfg.memoriesSection?.title);
    setText("memories-subtitle", cfg.memoriesSection?.subtitle);
    setText("memories-swipe-hint", cfg.memoriesSection?.swipeHint);

    // Letter
    setText("letter-eyebrow", cfg.letterSection?.eyebrow);
    setText("letter-title", cfg.letterSection?.title);
    setText("letter-subtitle", cfg.letterSection?.subtitle);
    setText("seal-hint", cfg.letterSection?.sealHint);
    setText("letter-skip-btn", cfg.letterSection?.showAllLabel);
    setText("letter-salutation-prefix", cfg.letter?.salutation);
    setText("letter-friend-name", friendName);
    setText("letter-closing", cfg.letter?.closing);
    setText("letter-sender", senderName);

    // Cake
    setText("cake-eyebrow", cfg.cakeSection?.eyebrow);
    setText("cake-title", cfg.cakeSection?.title);
    setText("cake-subtitle", cfg.cakeSection?.subtitle);
    setText("blow-all-btn", cfg.cakeSection?.blowAllLabel);
    setText("mic-blow-label", cfg.cakeSection?.micLabel);
    setText("relight-btn", cfg.cakeSection?.relightLabel);
    setText("wish-unlocked-eyebrow", cfg.cakeSection?.wishUnlockedEyebrow);
    setText("wish-unlocked-title", cfg.cakeSection?.wishUnlockedTitle);
    setText("wish-unlocked-text", cfg.cakeSection?.wishUnlockedText);

    // Wish Jar
    setText("jar-eyebrow", cfg.jarSection?.eyebrow);
    setText("jar-title", cfg.jarSection?.title);
    setText("jar-subtitle", cfg.jarSection?.subtitle);
    setText("pull-note-label", cfg.jarSection?.buttonLabel);
    setText("jar-note-count", `0 of ${(cfg.jarSection?.notes || []).length} notes discovered`);

    // Secret Scratch Card
    setText("scratch-eyebrow", cfg.scratchSection?.eyebrow);
    setText("scratch-title", cfg.scratchSection?.title);
    setText("scratch-subtitle", cfg.scratchSection?.subtitle);
    setText("scratch-reveal-btn", cfg.scratchSection?.revealBtn);
    setText("scratch-badge", cfg.scratchSection?.badge);
    setText("scratch-gift-title", cfg.scratchSection?.giftTitle);
    setText("scratch-gift-text", cfg.scratchSection?.giftText);
    setText("scratch-gift-foot", cfg.scratchSection?.giftFoot);

    // Footer
    setText("footer-quote", cfg.footer?.closingQuote);
    setText("footer-text", `${cfg.footer?.madeWithPrefix || "Made with love for"} ${friendName}`);
    setText("footer-sender", senderName);
    setText("send-hearts-label", cfg.footer?.heartsText);
    setText("replay-btn", cfg.footer?.replayText);
  }

  /* ============================================================
     5. COMPLIMENT FLIP CARDS + PROGRESS BAR
     ============================================================ */
  function initCompliments() {
    const grid = $("compliments-grid");
    const counter = $("compliments-counter");
    const fill = $("compliments-progress-fill");
    const list = cfg.compliments || [];
    if (!grid || !list.length) return;

    const discovered = new Set();
    let celebratedAll = false;

    const updateProgress = () => {
      const pct = Math.round((discovered.size / list.length) * 100);
      if (counter) counter.textContent = `${discovered.size} of ${list.length} discovered`;
      if (fill) fill.style.width = `${pct}%`;

      if (discovered.size === list.length && !celebratedAll) {
        celebratedAll = true;
        Confetti.burst({ count: 65, x: 0.5, y: 0.45, spread: 1.5 });
        showToast(cfg.complimentsSection?.allDoneMessage || "You opened every single note!");
      }
    };

    updateProgress();

    grid.innerHTML = list
      .map((item, idx) => {
        const iconSvg = ICONS[item.icon] || ICONS.sparkles;
        const tintClass = `tint-${escapeHtml(item.tint || "blush")}`;
        return `
        <button type="button" class="flip-card ${tintClass} reveal" data-idx="${idx}" aria-pressed="false" aria-label="${escapeHtml(item.title)} — ${escapeHtml(item.hint || "Tap to flip")}">
          <span class="flip-card-inner">
            <span class="flip-face flip-front">
              <span class="flip-icon" aria-hidden="true">${iconSvg}</span>
              <span class="flip-front-title">${escapeHtml(item.title)}</span>
              <span class="flip-hint">${escapeHtml(item.hint || "Tap to flip")}</span>
            </span>
            <span class="flip-face flip-back">
              <span class="flip-back-title">${escapeHtml(item.title)}</span>
              <span class="flip-back-note">${escapeHtml(item.note)}</span>
            </span>
          </span>
        </button>`;
      })
      .join("");

    grid.querySelectorAll(".flip-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = card.dataset.idx;
        const isFlipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(isFlipped));
        haptic(12);
        if (isFlipped) {
          discovered.add(idx);
          SoundEngine.playSparkle();
          updateProgress();
        }
      });
    });
  }

  /* ============================================================
     6. SWIPEABLE POLAROID CAROUSEL + BOTTOM SHEET MODAL
     ============================================================ */
  function initMemories() {
    const grid = $("memories-grid");
    const dotsWrap = $("memories-dots");
    const modal = $("memory-modal");
    const closeBtn = $("modal-close-btn");
    const list = cfg.memories || [];
    if (!grid || !list.length) return;

    grid.innerHTML = list
      .map(
        (m, idx) => `
        <button type="button" class="polaroid-card reveal" data-idx="${idx}" style="--tilt: ${escapeHtml(m.tilt || "0deg")}">
          <span class="washi-tape tape-${escapeHtml(m.tape || "blush")}" aria-hidden="true"></span>
          <span class="polaroid-media">
            <img src="${escapeHtml(m.image)}" alt="${escapeHtml(m.alt || m.caption)}" loading="lazy" />
          </span>
          <span class="polaroid-caption">${escapeHtml(m.caption)}</span>
          <span class="polaroid-date">${escapeHtml(m.date || "")}</span>
        </button>`
      )
      .join("");

    const cards = Array.from(grid.querySelectorAll(".polaroid-card"));

    // Pagination dots for mobile carousel
    if (dotsWrap) {
      dotsWrap.innerHTML = list
        .map(
          (_, i) =>
            `<button type="button" class="carousel-dot ${i === 0 ? "is-active" : ""}" data-slide="${i}" aria-label="Go to memory ${i + 1}"></button>`
        )
        .join("");

      const dots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));
      dots.forEach((dot) => {
        dot.addEventListener("click", () => {
          const targetCard = cards[Number(dot.dataset.slide)];
          targetCard?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        });
      });

      const syncActiveDot = () => {
        const gridRect = grid.getBoundingClientRect();
        const centerX = gridRect.left + gridRect.width / 2;
        let closestIdx = 0;
        let minDist = Infinity;
        cards.forEach((card, i) => {
          const rect = card.getBoundingClientRect();
          const dist = Math.abs(centerX - (rect.left + rect.width / 2));
          if (dist < minDist) {
            minDist = dist;
            closestIdx = i;
          }
        });
        dots.forEach((d, i) => d.classList.toggle("is-active", i === closestIdx));
      };

      grid.addEventListener("scroll", syncActiveDot, { passive: true });
    }

    function openModal(item) {
      if (!modal) return;
      $("modal-img").src = item.image;
      $("modal-img").alt = item.alt || item.caption || "Birthday memory";
      setText("modal-date", item.date || "");
      setText("modal-caption", item.caption || "");
      setText("modal-story", item.story || "");
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    cards.forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = list[Number(btn.dataset.idx)];
        if (item) {
          haptic(12);
          SoundEngine.playSparkle();
          openModal(item);
        }
      });
    });

    closeBtn?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* ============================================================
     7. WAX-SEALED LETTER (Smooth Mobile Expand)
     ============================================================ */
  function initLetter() {
    const envelope = $("envelope");
    const sealBtn = $("wax-seal-btn");
    const bodyEl = $("letter-body");
    const skipBtn = $("letter-skip-btn");
    const paragraphs = cfg.letter?.paragraphs || [];
    if (!envelope || !sealBtn || !bodyEl) return;

    let opened = false;
    let typingTimer = null;

    function renderFullLetter() {
      clearTimeout(typingTimer);
      bodyEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
      if (skipBtn) skipBtn.hidden = true;
    }

    function typeParagraphs() {
      if (prefersReducedMotion) {
        renderFullLetter();
        return;
      }
      bodyEl.innerHTML = "";
      if (skipBtn) skipBtn.hidden = false;

      let pIndex = 0;
      let cIndex = 0;
      let currentP = null;

      function tick() {
        if (pIndex >= paragraphs.length) {
          if (skipBtn) skipBtn.hidden = true;
          return;
        }
        const text = paragraphs[pIndex];
        if (!currentP) {
          currentP = document.createElement("p");
          bodyEl.appendChild(currentP);
        }
        currentP.textContent = text.slice(0, cIndex + 1);
        cIndex++;
        if (cIndex >= text.length) {
          pIndex++;
          cIndex = 0;
          currentP = null;
          typingTimer = setTimeout(tick, 200);
        } else {
          typingTimer = setTimeout(tick, 16);
        }
      }
      typingTimer = setTimeout(tick, 620);
    }

    sealBtn.addEventListener("click", () => {
      if (opened) return;
      opened = true;
      haptic(22);
      envelope.dataset.open = "true";
      sealBtn.setAttribute("aria-expanded", "true");
      SoundEngine.playSparkle();
      typeParagraphs();
    });

    skipBtn?.addEventListener("click", renderFullLetter);
  }

  /* ============================================================
     8. CANDLELIGHT BIRTHDAY CAKE + WISH LANTERNS
     ============================================================ */
  function initCake() {
    const row = $("candles-row");
    const status = $("candle-status");
    const glow = $("cake-glow");
    const lanternsLayer = $("lanterns-layer");
    const blowAllBtn = $("blow-all-btn");
    const micBtn = $("mic-blow-btn");
    const micLabel = $("mic-blow-label");
    const relightBtn = $("relight-btn");
    const meterWrap = $("mic-meter-wrap");
    const meterFill = $("mic-meter-fill");
    const wishUnlocked = $("wish-unlocked");

    const totalCandles = Math.max(1, Math.min(8, Number(cfg.cakeSection?.candleCount || 5)));
    if (!row) return;

    let litCount = totalCandles;
    let micStream = null;
    let micCtx = null;
    let micRaf = null;
    let blowStreak = 0;
    let blowTimeouts = [];

    function spawnLanterns() {
      if (!lanternsLayer || prefersReducedMotion) return;
      lanternsLayer.innerHTML = "";
      for (let i = 0; i < 12; i++) {
        const l = document.createElement("span");
        l.className = "wish-lantern";
        const size = 12 + Math.random() * 14;
        l.style.width = `${size}px`;
        l.style.height = `${size * 1.25}px`;
        l.style.left = `${8 + Math.random() * 84}%`;
        l.style.animationDuration = `${4.5 + Math.random() * 3.5}s`;
        l.style.animationDelay = `${i * 0.28}s`;
        l.style.setProperty("--sway", `${(Math.random() - 0.5) * 60}px`);
        lanternsLayer.appendChild(l);
      }
    }

    function buildCandles() {
      row.innerHTML = Array.from({ length: totalCandles }, (_, i) => `
        <button type="button" class="candle-btn" data-index="${i}" aria-label="Blow out candle ${i + 1}">
          <span class="candle-smoke" aria-hidden="true"></span>
          <span class="candle-flame-wrap" aria-hidden="true">
            <span class="candle-flame-halo"></span>
            <span class="candle-flame"></span>
          </span>
          <span class="candle-wick" aria-hidden="true"></span>
          <span class="candle-body" aria-hidden="true"></span>
        </button>
      `).join("");

      row.querySelectorAll(".candle-btn").forEach((btn) => {
        btn.addEventListener("click", () => extinguishCandle(btn));
      });
    }

    function stopMic() {
      if (micRaf) { cancelAnimationFrame(micRaf); micRaf = null; }
      if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
      if (micCtx) { micCtx.close().catch(() => {}); micCtx = null; }
      micBtn?.classList.remove("is-listening");
      if (micLabel) micLabel.textContent = cfg.cakeSection?.micLabel || "Blow with Mic";
      if (meterWrap) meterWrap.hidden = true;
      if (meterFill) meterFill.style.width = "0%";
      blowStreak = 0;
    }

    function updateStatus() {
      if (!status) return;
      if (litCount === totalCandles) status.textContent = `${litCount} candles glowing brightly`;
      else if (litCount > 1) status.textContent = `${litCount} candles left — keep going!`;
      else if (litCount === 1) status.textContent = "Just 1 tiny flame left — make it count!";
      else status.textContent = "Wish released into the night sky ✨";
    }

    function checkAllOut() {
      if (litCount > 0) return;
      stopMic();
      glow?.classList.add("is-dimmed");
      if (blowAllBtn) blowAllBtn.hidden = true;
      if (micBtn) micBtn.hidden = true;
      if (relightBtn) relightBtn.hidden = false;
      if (wishUnlocked) wishUnlocked.hidden = false;

      haptic(40);
      spawnLanterns();
      Confetti.celebrateDouble();
      setTimeout(() => Confetti.burst({ count: 75, x: 0.5, y: 0.38, spread: 1.8 }), 420);
      SoundEngine.playSparkle();
    }

    function extinguishCandle(btn) {
      if (!btn || btn.classList.contains("is-out")) return;
      btn.classList.add("is-out");
      btn.setAttribute("aria-label", "Candle blown out");
      litCount = Math.max(0, litCount - 1);
      haptic(14);
      SoundEngine.playPuff();
      updateStatus();
      checkAllOut();
    }

    function blowOutAll() {
      const litButtons = Array.from(row.querySelectorAll(".candle-btn:not(.is-out)"));
      litButtons.forEach((btn, idx) => {
        blowTimeouts.push(setTimeout(() => extinguishCandle(btn), idx * 140));
      });
    }

    function relightCandles() {
      blowTimeouts.forEach(clearTimeout);
      blowTimeouts = [];
      stopMic();
      if (lanternsLayer) lanternsLayer.innerHTML = "";
      row.querySelectorAll(".candle-btn").forEach((btn, idx) => {
        btn.classList.remove("is-out");
        btn.setAttribute("aria-label", `Blow out candle ${idx + 1}`);
      });
      litCount = totalCandles;
      glow?.classList.remove("is-dimmed");
      if (blowAllBtn) blowAllBtn.hidden = false;
      if (micBtn) micBtn.hidden = false;
      if (relightBtn) relightBtn.hidden = true;
      if (wishUnlocked) wishUnlocked.hidden = true;
      updateStatus();
    }

    async function toggleMicBlow() {
      if (micStream) { stopMic(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast("Mic isn’t available here — just tap each flame!");
        return;
      }

      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        micCtx = new AudioCtx();
        const source = micCtx.createMediaStreamSource(micStream);
        const analyser = micCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        micBtn?.classList.add("is-listening");
        if (micLabel) micLabel.textContent = "Stop Mic";
        if (meterWrap) meterWrap.hidden = false;

        const monitor = () => {
          if (!micStream || litCount === 0) return;
          analyser.getByteTimeDomainData(data);
          let sumSq = 0;
          for (let i = 0; i < data.length; i++) {
            const norm = (data[i] - 128) / 128;
            sumSq += norm * norm;
          }
          const rms = Math.sqrt(sumSq / data.length);
          if (meterFill) meterFill.style.width = `${Math.min(100, Math.round(rms * 320))}%`;

          if (rms > 0.12) {
            blowStreak++;
            if (blowStreak >= 4) {
              blowStreak = 0;
              const nextLit = row.querySelector(".candle-btn:not(.is-out)");
              if (nextLit) extinguishCandle(nextLit);
            }
          } else {
            blowStreak = Math.max(0, blowStreak - 1);
          }
          micRaf = requestAnimationFrame(monitor);
        };

        monitor();
        showToast("Blow gently toward your phone mic!");
      } catch (_err) {
        stopMic();
        showToast("No worries! Just tap the flames or press “Blow Out All Candles”.");
      }
    }

    buildCandles();
    updateStatus();
    blowAllBtn?.addEventListener("click", blowOutAll);
    micBtn?.addEventListener("click", toggleMicBlow);
    relightBtn?.addEventListener("click", relightCandles);
  }

  /* ============================================================
     9. INTERACTIVE GLASS WISHING JAR
     ============================================================ */
  function initWishJar() {
    const jarBtn = $("glass-jar-btn");
    const pullBtn = $("pull-note-btn");
    const card = $("jar-note-card");
    const tagEl = $("jar-note-tag");
    const textEl = $("jar-note-text");
    const countEl = $("jar-note-count");
    const tipEl = $("jar-note-tip");
    const notes = cfg.jarSection?.notes || [];
    if (!notes.length || !card) return;

    const seen = new Set();
    let pool = [];
    let lastIndex = -1;

    function refillPool() {
      pool = notes.map((_, i) => i);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      if (pool.length > 1 && pool[pool.length - 1] === lastIndex) {
        [pool[0], pool[pool.length - 1]] = [pool[pool.length - 1], pool[0]];
      }
    }

    refillPool();

    function pullNote() {
      if (!pool.length) refillPool();
      const idx = pool.pop();
      lastIndex = idx;
      const note = notes[idx];

      seen.add(idx);
      haptic(18);
      SoundEngine.playJarTinkle();

      jarBtn?.classList.remove("is-shaking");
      void jarBtn?.offsetWidth;
      jarBtn?.classList.add("is-shaking");

      card.classList.remove("is-popping");
      void card.offsetWidth;
      card.classList.add("is-popping");

      if (tagEl) tagEl.textContent = note.tag || "Wish";
      if (textEl) textEl.textContent = note.text || "";
      if (tipEl) tipEl.hidden = note.tag !== "Coupon";
      if (countEl) {
        countEl.textContent =
          seen.size === notes.length
            ? `All ${notes.length} notes discovered!`
            : `${seen.size} of ${notes.length} notes discovered`;
      }

      if (seen.size === notes.length) {
        Confetti.burst({ count: 55, x: 0.5, y: 0.5, spread: 1.3 });
      }
    }

    jarBtn?.addEventListener("click", pullNote);
    pullBtn?.addEventListener("click", pullNote);
  }

  /* ============================================================
     10. ROSE-GOLD FOIL SCRATCH-TO-REVEAL GOLDEN TICKET
     ============================================================ */
  function initScratchCard() {
    const canvas = $("scratch-canvas");
    const ticket = $("scratch-ticket");
    const pctEl = $("scratch-pct");
    const revealBtn = $("scratch-reveal-btn");
    if (!canvas || !ticket) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let isDrawing = false;
    let isRevealed = false;
    let strokeCount = 0;
    let lastPoint = null;

    function paintFoil() {
      const rect = ticket.getBoundingClientRect();
      const w = Math.max(260, Math.round(rect.width));
      const h = Math.max(230, Math.round(rect.height));
      canvas.width = w;
      canvas.height = h;
      canvas.classList.remove("is-revealed");

      // Rich rose-gold metallic foil gradient
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#e7b9c3");
      grad.addColorStop(0.28, "#f3d5a5");
      grad.addColorStop(0.55, "#d89aa9");
      grad.addColorStop(0.82, "#f0cfa0");
      grad.addColorStop(1, "#cfa052");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle foil shimmer flecks
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.34)" : "rgba(159,68,92,0.12)";
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2.2 + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dashed inner border
      ctx.strokeStyle = "rgba(255, 252, 246, 0.68)";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(12, 12, w - 24, h - 24);
      ctx.setLineDash([]);

      // Prompt Text
      ctx.fillStyle = "#5d2b3e";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '700 32px "Caveat", cursive, sans-serif';
      ctx.fillText(cfg.scratchSection?.foilPrompt || "Scratch with your finger ✨", w / 2, h / 2 - 10);
      ctx.font = '600 12px "DM Sans", system-ui, sans-serif';
      ctx.fillStyle = "rgba(93, 43, 62, 0.78)";
      ctx.fillText("RUB HERE TO UNLOCK YOUR GIFT", w / 2, h / 2 + 24);
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height),
      };
    }

    function revealAll() {
      if (isRevealed) return;
      isRevealed = true;
      canvas.classList.add("is-revealed");
      if (pctEl) pctEl.textContent = "Unlocked! ✨";
      if (revealBtn) revealBtn.hidden = true;
      haptic(30);
      SoundEngine.playSparkle();
      Confetti.celebrateDouble();
    }

    function checkPercent() {
      if (isRevealed) return;
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 16; // Sample every 16th byte (4th pixel) for smooth mobile perf
      let total = 0;
      for (let i = 3; i < data.length; i += step) {
        total++;
        if (data[i] < 120) cleared++;
      }
      const pct = Math.min(100, Math.round((cleared / total) * 100));
      if (pctEl) pctEl.textContent = `${pct}% scratched`;
      if (pct >= 42) revealAll();
    }

    function scratchAt(pt) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 48;
      ctx.beginPath();
      if (lastPoint) {
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(pt.x, pt.y);
      } else {
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
      }
      ctx.stroke();
      lastPoint = pt;

      strokeCount++;
      if (strokeCount % 6 === 0) checkPercent();
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (isRevealed) return;
      isDrawing = true;
      canvas.setPointerCapture?.(e.pointerId);
      lastPoint = null;
      scratchAt(getPos(e));
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || isRevealed) return;
      e.preventDefault();
      scratchAt(getPos(e));
    });

    const stopDrawing = () => {
      if (!isDrawing) return;
      isDrawing = false;
      lastPoint = null;
      checkPercent();
    };

    canvas.addEventListener("pointerup", stopDrawing);
    canvas.addEventListener("pointercancel", stopDrawing);
    revealBtn?.addEventListener("click", revealAll);

    // Wait for layout & Google Fonts so the handwritten foil prompt renders crisply
    requestAnimationFrame(() => paintFoil());
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isRevealed) paintFoil();
      });
    }
    let lastW = window.innerWidth;
    window.addEventListener("resize", () => {
      if (!isRevealed && Math.abs(window.innerWidth - lastW) > 30) {
        lastW = window.innerWidth;
        paintFoil();
      }
    });
  }

  /* ============================================================
     11. INTRO, BOUQUET TAP, MOBILE DOCK & SCROLL POLISH
     ============================================================ */
  function initNavigationAndPolish() {
    const intro = $("intro-overlay");
    const openBtn = $("open-surprise-btn");
    const replayBtn = $("replay-btn");
    const confettiBtn = $("hero-confetti-btn");
    const heartsBtn = $("send-hearts-btn");
    const bouquet = $("bouquet-tap-area");
    const musicBtn = $("music-toggle");
    const progressFill = $("scroll-progress");
    const dockItems = Array.from(document.querySelectorAll(".dock-item"));

    openBtn?.addEventListener("click", () => {
      haptic(25);
      intro?.classList.add("is-hidden");
      document.body.classList.remove("is-intro-active");
      SoundEngine.start();
      setTimeout(() => Confetti.celebrateDouble(), 240);
    });

    replayBtn?.addEventListener("click", () => {
      haptic(18);
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => {
        intro?.classList.remove("is-hidden");
        document.body.classList.add("is-intro-active");
      }, 450);
    });

    confettiBtn?.addEventListener("click", () => {
      haptic(15);
      SoundEngine.playSparkle();
      Confetti.celebrateDouble();
    });

    heartsBtn?.addEventListener("click", () => {
      haptic(18);
      SoundEngine.playSparkle();
      Confetti.hearts({ count: 32, x: 0.5, y: 0.78 });
    });

    // Interactive Bouquet Tap Surprise
    const tapBouquet = () => {
      haptic(14);
      SoundEngine.playSparkle();
      Confetti.hearts({ count: 16, x: 0.5, y: 0.48 });
    };
    bouquet?.addEventListener("click", tapBouquet);
    bouquet?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        tapBouquet();
      }
    });

    musicBtn?.addEventListener("click", () => {
      haptic(10);
      SoundEngine.toggle();
    });

    // Scroll progress bar
    const updateProgress = () => {
      if (!progressFill) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progressFill.style.width = `${docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    // Active section highlight for Floating Mobile Dock
    if (dockItems.length && "IntersectionObserver" in window) {
      const sections = dockItems
        .map((item) => $(item.dataset.section))
        .filter(Boolean);

      const dockObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              dockItems.forEach((d) => d.classList.toggle("is-active", d.dataset.section === id));
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
      );
      sections.forEach((s) => dockObserver.observe(s));
    }

    // Scroll reveal observer
    const revealEls = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ============================================================
     INIT
     ============================================================ */
  hydrateContent();
  initCompliments();
  initMemories();
  initLetter();
  initCake();
  initWishJar();
  initScratchCard();
  initAmbientCanvas();
  initNavigationAndPolish();
})();
