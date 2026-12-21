(() => {
  const step1 = document.getElementById("step-1");
  const step2 = document.getElementById("step-2");
  const step3 = document.getElementById("step-3");

  const blindboxPhase = document.getElementById("blindbox-phase");
  const cakePhase = document.getElementById("cake-phase");
  const blindboxBtn = document.getElementById("blindbox-btn");

  const quizButtons = document.querySelectorAll(".quiz-btn");
  const quizHint = document.getElementById("quiz-hint");

  const candles = Array.from(document.querySelectorAll(".candle"));
  const micBtn = document.getElementById("mic-btn");
  const blowBtn = document.getElementById("blow-btn");
  const micStatus = document.getElementById("mic-status");

  const musicToggle = document.getElementById("music-toggle");
  const musicBars = document.getElementById("music-bars");
  const musicLabel = document.getElementById("music-label");

  const trackListEl = document.getElementById("track-list");
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const playlistSubEl = document.getElementById("playlist-sub");

  const savePassBtn = document.getElementById("save-pass-btn");
  const acceptBtn = document.getElementById("accept-btn");
  const confirmModal = document.getElementById("confirm-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");

  const PLAYLIST_I18N = {
    en: {
      sub: "Tap any track to play.",
      tabs: { love: "Romance", power: "Bold", soul: "Reflective", all: "All (15)" }
    },
    vi: {
      sub: "Chạm vào từng bài để nghe trực tiếp nhé.",
      tabs: { love: "Tình cảm", power: "Bản lĩnh", soul: "Nội tâm", all: "Tất cả (15)" }
    }
  };

  const RUBY_TRACKS = [
    // Romance
    {
      num: "04",
      title: "Handlebars (ft. Dua Lipa)",
      shortTitle: "Handlebars",
      videoId: "seARsMwjbEU",
      start: 14,
      layer: "love",
      meaningEn: "Falling fast, all in, no brakes.",
      meaningVi: "Thích là tiến tới, không tính toán."
    },
    {
      num: "13",
      title: "Seoul City",
      shortTitle: "Seoul City",
      videoId: "Ao2GsXHMD_4",
      start: 12,
      layer: "love",
      meaningEn: "Late-night Seoul glow, moody and romantic.",
      meaningVi: "Không khí Seoul về đêm, lãng mạn và chill."
    },
    {
      num: "03",
      title: "start a war",
      shortTitle: "start a war",
      videoId: "n-KlygYrXV8",
      start: 1,
      layer: "love",
      meaningEn: "Fierce devotion, ready to stand by you.",
      meaningVi: "Hết mình bảo vệ người mình chọn."
    },
    {
      num: "08",
      title: "Love Hangover (ft. Dominic Fike)",
      shortTitle: "Love Hangover",
      videoId: "23urWKmHS6o",
      start: 18,
      layer: "love",
      meaningEn: "That dizzy pull you can't shake off.",
      meaningVi: "Cảm giác nhớ nhung, khó dứt."
    },
    {
      num: "15",
      title: "twin",
      shortTitle: "twin",
      videoId: "hYKtqanSf98",
      start: 1,
      layer: "love",
      meaningEn: "Warm nostalgia for a once-in-a-lifetime friend.",
      meaningVi: "Kỷ niệm với một người bạn rất thân."
    },
    // Bold
    {
      num: "02",
      title: "like JENNIE",
      shortTitle: "like JENNIE",
      videoId: "JSFG-IE8n_c",
      start: 16,
      layer: "power",
      meaningEn: "Unmatched energy, impossible to imitate.",
      meaningVi: "Chất riêng độc bản, không đụng hàng."
    },
    {
      num: "07",
      title: "Mantra",
      shortTitle: "Mantra",
      videoId: "bB3-CUMERIU",
      start: 10,
      layer: "power",
      meaningEn: "Self-love, confidence, and zero drama.",
      meaningVi: "Tự tin, yêu bản thân và không drama."
    },
    {
      num: "09",
      title: "ZEN",
      shortTitle: "ZEN",
      videoId: "cXmYNmQ4BuM",
      start: 14,
      layer: "power",
      meaningEn: "Calm, unbothered, and grounded under pressure.",
      meaningVi: "Điềm tĩnh, vững vàng trước mọi áp lực."
    },
    {
      num: "06",
      title: "ExtraL (ft. Doechii)",
      shortTitle: "ExtraL",
      videoId: "eWAdpUyzCkI",
      start: 12,
      layer: "power",
      meaningEn: "Fearless ambition, always doing it bigger.",
      meaningVi: "Tự chủ, mạnh mẽ và làm gì cũng tới nơi."
    },
    {
      num: "05",
      title: "with the IE (way up)",
      shortTitle: "with the IE",
      videoId: "qzE9tNcUUss",
      start: 0,
      layer: "power",
      meaningEn: "Owning the name, only going higher.",
      meaningVi: "Khẳng định tên tuổi, luôn tiến lên."
    },
    {
      num: "10",
      title: "Damn Right (ft. Childish Gambino & Kali Uchis)",
      shortTitle: "Damn Right",
      videoId: "PICpEtPHyZI",
      start: 0,
      layer: "power",
      meaningEn: "Knowing your worth, effortlessly smooth.",
      meaningVi: "Biết rõ giá trị bản thân, sống tự tin."
    },
    // Reflective
    {
      num: "01",
      title: "Intro : JANE with FKJ",
      shortTitle: "Intro : JANE",
      videoId: "K-GE4h2Fbuw",
      start: 0,
      layer: "soul",
      meaningEn: "Curtain up on the Ruby era.",
      meaningVi: "Nhạc dạo mở màn cho cả album Ruby."
    },
    {
      num: "14",
      title: "Starlight",
      shortTitle: "Starlight",
      videoId: "q5eAZCGXl5Y",
      start: 0,
      layer: "soul",
      meaningEn: "Finding quiet peace beyond the spotlight.",
      meaningVi: "Tìm lại bình yên sau những áp lực."
    },
    {
      num: "12",
      title: "Filter",
      shortTitle: "Filter",
      videoId: "eyPN3aiIgOA",
      start: 0,
      layer: "soul",
      meaningEn: "Dropping the façade, staying real.",
      meaningVi: "Sống thật, bỏ đi lớp vỏ bọc hào nhoáng."
    },
    {
      num: "11",
      title: "F.T.S.",
      shortTitle: "F.T.S.",
      videoId: "8QEBbJa4Wcs",
      start: 0,
      layer: "soul",
      meaningEn: "Tuning out the noise and judgment.",
      meaningVi: "Gạt bỏ ồn ào và những phán xét thừa thãi."
    }
  ];

  let currentTrackId = "seARsMwjbEU";
  let currentLayer = "love";
  let currentLang = "en";

  let ytPlayer = null;
  let ytReady = false;
  let wantPlay = false;
  let audioPlaying = false;
  let candlesBlown = false;
  let micStream = null;
  let micRaf = null;

  /* ---------------- OFFICIAL YOUTUBE AUDIO (like JENNIE - Ruby) ---------------- */
  const TRACK_START_SEC = 14;

  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new YT.Player("yt-player", {
      height: "1",
      width: "1",
      videoId: "seARsMwjbEU",
      playerVars: {
        autoplay: 1,
        mute: 1,
        start: TRACK_START_SEC,
        controls: 0,
        playsinline: 1,
        modestbranding: 1
      },
      events: {
        onReady: (e) => {
          ytReady = true;
          // Pre-buffer silently so it plays immediately on first tap
          e.target.mute();
          e.target.seekTo(TRACK_START_SEC, true);
          e.target.playVideo();
          if (wantPlay) {
            playJennieTrack();
          }
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.PLAYING && wantPlay) {
            audioPlaying = true;
            musicToggle.classList.remove("hidden");
            musicBars.classList.add("playing");
          } else if (event.data === YT.PlayerState.PAUSED) {
            audioPlaying = false;
            musicBars.classList.remove("playing");
          } else if (event.data === YT.PlayerState.ENDED) {
            // Auto-advance to next track in the current playlist view
            const list = getFilteredTracks(currentLayer);
            const idx = list.findIndex((t) => t.videoId === currentTrackId);
            const nextTrack = list[(idx + 1) % list.length] || RUBY_TRACKS[0];
            selectAndPlayTrack(nextTrack);
          }
        }
      }
    });
  };

  function playJennieTrack() {
    wantPlay = true;
    musicToggle.classList.remove("hidden");
    if (ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
      if (ytPlayer.getCurrentTime && ytPlayer.getCurrentTime() < TRACK_START_SEC) {
        ytPlayer.seekTo(TRACK_START_SEC, true);
      }
      ytPlayer.unMute();
      ytPlayer.setVolume(80);
      ytPlayer.playVideo();
      audioPlaying = true;
      musicBars.classList.add("playing");
    }
  }

  // Unlock audio immediately on very first tap anywhere on screen
  function unlockOnFirstTap() {
    if (!wantPlay) {
      playJennieTrack();
    }
    window.removeEventListener("pointerdown", unlockOnFirstTap);
  }
  window.addEventListener("pointerdown", unlockOnFirstTap, { passive: true });

  musicToggle.addEventListener("click", () => {
    if (!ytReady || !ytPlayer) return;
    if (audioPlaying) {
      ytPlayer.pauseVideo();
    } else {
      ytPlayer.unMute();
      ytPlayer.playVideo();
    }
  });

  /* ---------------- RUBY VELVET BOKEH & CRYSTAL GLINTS ---------------- */
  const ambientCanvas = document.getElementById("snow-canvas");
  const ambientCtx = ambientCanvas.getContext("2d");
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");

  let bokehOrbs = [];
  let rubyGlints = [];
  let rubyEmbers = [];

  function resizeCanvases() {
    ambientCanvas.width = window.innerWidth;
    ambientCanvas.height = window.innerHeight;
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }

  function initRubyAtmosphere() {
    const w = ambientCanvas.width;
    const h = ambientCanvas.height;
    const isMobile = w < 640;
    const orbCount = isMobile ? 22 : 36;
    const glintCount = isMobile ? 42 : 78;
    const emberCount = isMobile ? 38 : 70;

    bokehOrbs = Array.from({ length: orbCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 80 + 34,
      vy: -(Math.random() * 0.35 + 0.12),
      vx: (Math.random() - 0.5) * 0.22,
      hue: Math.random() > 0.3 ? "215, 20, 58" : "255, 70, 115",
      alpha: Math.random() * 0.16 + 0.11,
      phase: Math.random() * Math.PI * 2
    }));

    rubyGlints = Array.from({ length: glintCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 7.5 + 4.5,
      vy: -(Math.random() * 0.45 + 0.16),
      vx: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.032 + 0.018,
      color: Math.random() > 0.42 ? "255, 65, 105" : "255, 240, 245"
    }));

    rubyEmbers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.4 + 1.2,
      vy: -(Math.random() * 0.65 + 0.25),
      swayAmp: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.35 ? "255, 55, 95" : "255, 225, 235",
      alpha: Math.random() * 0.55 + 0.32
    }));
  }

  function drawFourPointStar(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowBlur = 12;
    ctx.shadowColor = `rgba(${color}, ${Math.min(1, alpha * 0.9)})`;
    ctx.fillStyle = `rgba(${color}, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(0, 0, size * 0.42, 0);
    ctx.quadraticCurveTo(0, 0, 0, size);
    ctx.quadraticCurveTo(0, 0, -size * 0.42, 0);
    ctx.quadraticCurveTo(0, 0, 0, -size);
    ctx.fill();
    ctx.restore();
  }

  function drawRubyAtmosphere() {
    const w = ambientCanvas.width;
    const h = ambientCanvas.height;
    ambientCtx.clearRect(0, 0, w, h);

    // 1. Rich glowing Ruby bokeh orbs
    for (const o of bokehOrbs) {
      o.y += o.vy;
      o.x += o.vx;
      o.phase += 0.012;
      if (o.y < -o.r) {
        o.y = h + o.r;
        o.x = Math.random() * w;
      }
      const pulse = o.alpha * (0.72 + 0.28 * Math.sin(o.phase));
      const grad = ambientCtx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      grad.addColorStop(0, `rgba(${o.hue}, ${pulse})`);
      grad.addColorStop(0.55, `rgba(${o.hue}, ${pulse * 0.35})`);
      grad.addColorStop(1, `rgba(${o.hue}, 0)`);
      ambientCtx.fillStyle = grad;
      ambientCtx.beginPath();
      ambientCtx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ambientCtx.fill();
    }

    // 2. Floating luminous Ruby embers
    for (const e of rubyEmbers) {
      e.y += e.vy;
      e.phase += 0.025;
      e.x += Math.sin(e.phase) * e.swayAmp;
      if (e.y < -10) {
        e.y = h + 10;
        e.x = Math.random() * w;
      }
      const flicker = e.alpha * (0.65 + 0.35 * Math.sin(e.phase * 1.4));
      ambientCtx.beginPath();
      ambientCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ambientCtx.fillStyle = `rgba(${e.color}, ${flicker})`;
      ambientCtx.fill();
    }

    // 3. Shimmering 4-point crystal stars
    for (const g of rubyGlints) {
      g.y += g.vy;
      g.x += g.vx;
      g.phase += g.speed;
      if (g.y < -16) {
        g.y = h + 16;
        g.x = Math.random() * w;
      }
      if (g.x > w + 12) g.x = -12;
      if (g.x < -12) g.x = w + 12;

      const twinkle = 0.25 + 0.75 * Math.abs(Math.sin(g.phase));
      drawFourPointStar(ambientCtx, g.x, g.y, g.size, g.color, twinkle);
    }

    requestAnimationFrame(drawRubyAtmosphere);
  }

  /* ---------------- FIREWORKS CANVAS ---------------- */
  let particles = [];
  let fxRunning = false;
  const fxColors = ["#e61c42", "#e5e5e7", "#ffffff", "#ff5c77", "#c41230"];

  function burstFireworks(cx, cy, count = 48) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.2 - 0.1);
      const speed = Math.random() * 5.2 + 2.2;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        size: Math.random() * 3.4 + 1.6,
        color: fxColors[Math.floor(Math.random() * fxColors.length)],
        life: 1,
        decay: Math.random() * 0.015 + 0.012
      });
    }
    if (!fxRunning) {
      fxRunning = true;
      requestAnimationFrame(drawFx);
    }
  }

  function launchCelebration() {
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    burstFireworks(w * 0.5, h * 0.35, 60);
    setTimeout(() => burstFireworks(w * 0.25, h * 0.28, 44), 300);
    setTimeout(() => burstFireworks(w * 0.75, h * 0.3, 44), 600);
    setTimeout(() => burstFireworks(w * 0.5, h * 0.22, 52), 1000);
  }

  function drawFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles = particles.filter((p) => p.life > 0);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.vx *= 0.985;
      p.life -= p.decay;

      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.fillStyle = p.color;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fxCtx.fill();
    }
    fxCtx.globalAlpha = 1;

    if (particles.length > 0) {
      requestAnimationFrame(drawFx);
    } else {
      fxRunning = false;
    }
  }

  resizeCanvases();
  initRubyAtmosphere();
  drawRubyAtmosphere();
  window.addEventListener("resize", () => {
    resizeCanvases();
    initRubyAtmosphere();
  });

  /* ---------------- STEP 1: QUIZ ---------------- */
  quizButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.answer === "correct") {
        btn.classList.add("success");
        quizHint.textContent = "Chính xác rồi, đang mở thiệp...";
        playJennieTrack();
        setTimeout(() => {
          step1.classList.remove("active");
          step2.classList.add("active");
        }, 620);
      } else {
        btn.classList.remove("shake");
        void btn.offsetWidth;
        btn.classList.add("shake");
        quizHint.textContent = "Chưa đúng rồi, gợi ý là tên màu đỏ chủ đạo của trang này nhé.";
      }
    });
  });

  /* ---------------- STEP 2A: BLIND BOX ---------------- */
  blindboxBtn.addEventListener("click", () => {
    if (blindboxBtn.classList.contains("tearing")) return;
    if (!audioPlaying) playJennieTrack();
    blindboxBtn.classList.add("tearing");
    const rect = blindboxBtn.getBoundingClientRect();
    burstFireworks(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);

    setTimeout(() => {
      blindboxPhase.classList.remove("active");
      cakePhase.classList.add("active");
    }, 520);
  });

  /* ---------------- STEP 2B: BLOW CANDLES ---------------- */
  function stopMic() {
    if (micRaf) cancelAnimationFrame(micRaf);
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
  }

  function extinguishAllCandles() {
    if (candlesBlown) return;
    candlesBlown = true;
    stopMic();
    micStatus.textContent = "Chúc điều ước của Vũ sớm thành hiện thực.";

    candles.forEach((candle, idx) => {
      setTimeout(() => {
        candle.classList.add("out");
      }, idx * 130);
    });

    setTimeout(() => {
      launchCelebration();
      playJennieTrack();
      step2.classList.remove("active");
      step3.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1100);
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", () => {
      candle.classList.add("out");
      if (candles.every((c) => c.classList.contains("out"))) {
        extinguishAllCandles();
      }
    });
  });

  blowBtn.addEventListener("click", extinguishAllCandles);

  micBtn.addEventListener("click", async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      micStatus.textContent = "Trình duyệt trong app không hỗ trợ micro, Vũ bấm nút Thổi nến bên cạnh nhé.";
      return;
    }

    // Create AudioContext synchronously inside user gesture for iOS Safari
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let audioCtx = null;
    try {
      audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
    } catch {
      micStatus.textContent = "Không mở được micro, Vũ bấm nút Thổi nến bên cạnh nhé.";
      return;
    }

    try {
      micStatus.textContent = "Đang xin quyền micro...";
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        }
      });

      if (audioCtx.state === "suspended") {
        await audioCtx.resume();
      }

      const source = audioCtx.createMediaStreamSource(micStream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.25;
      source.connect(analyser);

      const timeData = new Uint8Array(analyser.fftSize);
      const freqData = new Uint8Array(analyser.frequencyBinCount);
      let blowFrames = 0;

      micStatus.textContent = "Đã bật micro! Vũ thổi trực tiếp vào điện thoại nhé.";

      function detectBlow() {
        if (candlesBlown) {
          audioCtx.close().catch(() => {});
          return;
        }
        analyser.getByteTimeDomainData(timeData);
        analyser.getByteFrequencyData(freqData);

        let sumSq = 0;
        for (let i = 0; i < timeData.length; i++) {
          const norm = (timeData[i] - 128) / 128;
          sumSq += norm * norm;
        }
        const rms = Math.sqrt(sumSq / timeData.length);

        let lowSum = 0;
        const lowBins = Math.min(20, freqData.length);
        for (let i = 0; i < lowBins; i++) lowSum += freqData[i];
        const lowAvg = lowSum / lowBins;

        if (rms > 0.065 || lowAvg > 55) {
          blowFrames++;
          if (blowFrames >= 3) {
            audioCtx.close().catch(() => {});
            extinguishAllCandles();
            return;
          }
        } else {
          blowFrames = Math.max(0, blowFrames - 1);
        }
        micRaf = requestAnimationFrame(detectBlow);
      }

      detectBlow();
    } catch {
      if (audioCtx) audioCtx.close().catch(() => {});
      micStatus.textContent = "Trình duyệt chặn micro, Vũ mở bằng Safari/Chrome hoặc bấm nút Thổi nến nhé.";
    }
  });

  /* ---------------- STEP 3: SAVE VIP PASS AS PNG ---------------- */
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";
      if (ctx.measureText(testLine).width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, currentY);
        line = words[n] + " ";
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), x, currentY);
  }

  savePassBtn.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    const W = 900;
    const H = 1040;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#21070e");
    bg.addColorStop(0.55, "#0d0608");
    bg.addColorStop(1, "#1c060c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Outer Silver Frame
    ctx.strokeStyle = "rgba(229, 229, 231, 0.35)";
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    // Header
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 40px Georgia, serif";
    ctx.fillText("RUBY VIP PASS", 80, 125);

    ctx.fillStyle = "#a89ca0";
    ctx.font = "400 22px monospace";
    ctx.fillText("SECRET 1/1 · 24.12", 80, 162);

    // Badge
    ctx.fillStyle = "#c41230";
    ctx.fillRect(650, 88, 170, 48);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 21px monospace";
    ctx.fillText("BDG PASS", 682, 120);

    // Route
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 72px monospace";
    ctx.fillText("CMU", 80, 300);
    ctx.fillText("BDG", 685, 300);

    ctx.fillStyle = "#a89ca0";
    ctx.font = "500 26px sans-serif";
    ctx.fillText("Cà Mau", 80, 342);
    ctx.fillText("Bình Dương", 675, 342);

    // Dashed line + plane
    ctx.strokeStyle = "rgba(229, 229, 231, 0.38)";
    ctx.setLineDash([10, 10]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(255, 275);
    ctx.lineTo(645, 275);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#e61c42";
    ctx.font = "40px sans-serif";
    ctx.fillText("✈", 430, 289);

    // Meta
    ctx.fillStyle = "#a89ca0";
    ctx.font = "700 20px monospace";
    ctx.fillText("HOLDER", 80, 445);
    ctx.fillText("VALIDITY", 480, 445);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 34px sans-serif";
    ctx.fillText("Hạ Vũ", 80, 492);
    ctx.fillText("NO EXPIRY", 480, 492);

    // Tear divider
    ctx.strokeStyle = "rgba(229, 229, 231, 0.25)";
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(60, 565);
    ctx.lineTo(W - 60, 565);
    ctx.stroke();
    ctx.setLineDash([]);

    // Perks
    ctx.fillStyle = "#a89ca0";
    ctx.font = "700 20px monospace";
    ctx.fillText("TICKET NOTE", 80, 635);

    ctx.fillStyle = "#f2ecee";
    ctx.font = "400 30px sans-serif";
    wrapCanvasText(
      ctx,
      "Vé VIP hẹn một ngày gặp nhau tại Bình Dương. Hiệu lực bất cứ khi nào Vũ rảnh.",
      80,
      688,
      740,
      46
    );

    // Barcode bars
    let bx = 80;
    const widths = [6, 3, 10, 4, 3, 8, 5, 12, 3, 6, 4, 9, 3, 7, 5, 10, 4, 6, 8, 3];
    ctx.fillStyle = "rgba(229, 229, 231, 0.82)";
    for (let repeat = 0; repeat < 4; repeat++) {
      for (let i = 0; i < widths.length; i++) {
        if (bx > W - 90) break;
        if (i % 2 === 0) ctx.fillRect(bx, 845, widths[i], 68);
        bx += widths[i] + 4;
      }
    }

    ctx.fillStyle = "#a89ca0";
    ctx.font = "400 20px monospace";
    ctx.fillText("CMU - BDG - 2412 - RUBY - VU", 275, 952);

    const link = document.createElement("a");
    link.download = "RUBY-VIP-Pass-Vu-2412.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  function getFilteredTracks(layer) {
    if (layer === "all") {
      return [...RUBY_TRACKS].sort((a, b) => Number(a.num) - Number(b.num));
    }
    return RUBY_TRACKS.filter((t) => t.layer === layer);
  }

  function selectAndPlayTrack(track) {
    currentTrackId = track.videoId;
    wantPlay = true;
    musicToggle.classList.remove("hidden");
    if (musicLabel) {
      musicLabel.textContent = `${track.shortTitle} · JENNIE`;
    }
    if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === "function") {
      ytPlayer.loadVideoById({
        videoId: track.videoId,
        startSeconds: track.start || 0,
        suggestedQuality: "small"
      });
      ytPlayer.unMute();
      ytPlayer.setVolume(80);
      ytPlayer.playVideo();
      audioPlaying = true;
      musicBars.classList.add("playing");
    }
    renderPlaylist();
  }

  function renderPlaylist() {
    if (!trackListEl) return;
    const tracks = getFilteredTracks(currentLayer);
    trackListEl.innerHTML = "";

    tracks.forEach((track) => {
      const isPlaying = track.videoId === currentTrackId;
      const meaningText = currentLang === "vi" ? track.meaningVi : track.meaningEn;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `track-item${isPlaying ? " playing" : ""}`;
      btn.innerHTML = `
        <span class="track-icon">${isPlaying ? "❚❚" : "▶"}</span>
        <span class="track-info">
          <span class="track-name">${track.title}</span>
          <span class="track-meaning">${meaningText}</span>
        </span>
        <span class="track-num">${track.num}</span>
      `;
      btn.addEventListener("click", () => {
        if (isPlaying && audioPlaying && ytPlayer) {
          ytPlayer.pauseVideo();
          audioPlaying = false;
          musicBars.classList.remove("playing");
          btn.querySelector(".track-icon").textContent = "▶";
        } else {
          selectAndPlayTrack(track);
        }
      });
      trackListEl.appendChild(btn);
    });
  }

  function applyPlaylistLanguage(lang) {
    currentLang = lang === "vi" ? "vi" : "en";
    const dict = PLAYLIST_I18N[currentLang];
    if (playlistSubEl) playlistSubEl.textContent = dict.sub;
    tabButtons.forEach((b) => {
      const key = b.dataset.layer;
      if (dict.tabs[key]) b.textContent = dict.tabs[key];
    });
    langButtons.forEach((b) => b.classList.toggle("active", b.dataset.lang === currentLang));
    renderPlaylist();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyPlaylistLanguage(btn.dataset.lang);
    });
  });

  tabButtons.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentLayer = tab.dataset.layer || "love";
      tabButtons.forEach((b) => b.classList.toggle("active", b === tab));
      renderPlaylist();
    });
  });

  renderPlaylist();

  acceptBtn.addEventListener("click", () => {
    launchCelebration();
    confirmModal.classList.remove("hidden");
  });

  closeModalBtn.addEventListener("click", () => {
    confirmModal.classList.add("hidden");
  });

  confirmModal.addEventListener("click", (e) => {
    if (e.target === confirmModal) confirmModal.classList.add("hidden");
  });
})();
