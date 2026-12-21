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

  const savePassBtn = document.getElementById("save-pass-btn");
  const acceptBtn = document.getElementById("accept-btn");
  const confirmModal = document.getElementById("confirm-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");

  let ytPlayer = null;
  let ytReady = false;
  let wantPlay = false;
  let audioPlaying = false;
  let candlesBlown = false;
  let micStream = null;
  let micRaf = null;

  /* ---------------- OFFICIAL YOUTUBE AUDIO (like JENNIE) ---------------- */
  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new YT.Player("yt-player", {
      height: "1",
      width: "1",
      videoId: "JSFG-IE8n_c",
      playerVars: {
        autoplay: 0,
        controls: 0,
        loop: 1,
        playlist: "JSFG-IE8n_c",
        playsinline: 1,
        modestbranding: 1
      },
      events: {
        onReady: () => {
          ytReady = true;
          if (wantPlay) {
            playJennieTrack();
          }
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.PLAYING) {
            audioPlaying = true;
            musicToggle.classList.remove("hidden");
            musicBars.classList.add("playing");
          } else if (
            event.data === YT.PlayerState.PAUSED ||
            event.data === YT.PlayerState.ENDED
          ) {
            audioPlaying = false;
            musicBars.classList.remove("playing");
          }
        }
      }
    });
  };

  function playJennieTrack() {
    wantPlay = true;
    musicToggle.classList.remove("hidden");
    if (ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
      ytPlayer.unMute();
      ytPlayer.setVolume(75);
      ytPlayer.playVideo();
    }
  }

  musicToggle.addEventListener("click", () => {
    if (!ytReady || !ytPlayer) return;
    if (audioPlaying) {
      ytPlayer.pauseVideo();
    } else {
      ytPlayer.unMute();
      ytPlayer.playVideo();
    }
  });

  /* ---------------- SNOWFALL CANVAS ---------------- */
  const snowCanvas = document.getElementById("snow-canvas");
  const snowCtx = snowCanvas.getContext("2d");
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");
  let flakes = [];

  function resizeCanvases() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }

  function initSnow() {
    flakes = Array.from({ length: 42 }, () => ({
      x: Math.random() * snowCanvas.width,
      y: Math.random() * snowCanvas.height,
      r: Math.random() * 2 + 0.7,
      speedY: Math.random() * 0.65 + 0.25,
      speedX: Math.random() * 0.35 - 0.175,
      alpha: Math.random() * 0.48 + 0.18
    }));
  }

  function drawSnow() {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    for (const f of flakes) {
      f.y += f.speedY;
      f.x += f.speedX;
      if (f.y > snowCanvas.height) {
        f.y = -5;
        f.x = Math.random() * snowCanvas.width;
      }
      if (f.x > snowCanvas.width) f.x = 0;
      if (f.x < 0) f.x = snowCanvas.width;

      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fillStyle = `rgba(245, 240, 242, ${f.alpha})`;
      snowCtx.fill();
    }
    requestAnimationFrame(drawSnow);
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
  initSnow();
  drawSnow();
  window.addEventListener("resize", () => {
    resizeCanvases();
    initSnow();
  });

  /* ---------------- STEP 1: QUIZ ---------------- */
  quizButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.answer === "correct") {
        btn.classList.add("success");
        quizHint.textContent = "Chuẩn Rubies. Đang mở...";
        playJennieTrack();
        setTimeout(() => {
          step1.classList.remove("active");
          step2.classList.add("active");
        }, 620);
      } else {
        btn.classList.remove("shake");
        void btn.offsetWidth;
        btn.classList.add("shake");
        quizHint.textContent = "Sai nhẹ rồi, tên màu đỏ chủ đạo của trang này luôn.";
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
    micStatus.textContent = "Xong rồi...";

    candles.forEach((candle, idx) => {
      setTimeout(() => {
        candle.classList.add("out");
      }, idx * 130);
    });

    setTimeout(() => {
      launchCelebration();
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
      micStatus.textContent = "Trình duyệt này không hỗ trợ micro, bấm nút Thổi nến nhé.";
      return;
    }

    try {
      micStatus.textContent = "Đã bật micro. Thổi nhẹ vào điện thoại nha...";
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(micStream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      let blowFrames = 0;

      function detectBlow() {
        if (candlesBlown) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;

        if (avg > 42) {
          blowFrames++;
          if (blowFrames >= 6) {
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
      micStatus.textContent = "Không mở được micro, bấm nút Thổi nến bên cạnh nhé.";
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
    ctx.fillText("VŨ", 80, 492);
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
      "01 kèo cà phê và dạo chơi tại Bình Dương. Dùng bất cứ khi nào Vũ có dịp ghé qua.",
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
