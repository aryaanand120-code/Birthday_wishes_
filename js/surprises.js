/**
 * surprises.js — Reasons Why I Love You, Appu Corner, Scratch Cards,
 *                Virtual Jar, Mystery Gifts, Quiz, and Birthday Cake Finale.
 */
(function () {
  const cfg = window.BIRTHDAY_CONFIG;

  // 1. Reasons Why I Love You
  function initReasons() {
    const grid = document.getElementById("reasons-grid");
    const reasons = (cfg && cfg.reasonsILoveYou) || [];
    if (!grid) return;

    reasons.forEach((r, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "reason-card";
      card.innerHTML = `
        <div class="reason-heart">🩷</div>
        <h3 class="reason-title">Reason #${idx + 1}</h3>
        <p class="reason-body">Click to reveal ♡</p>
      `;

      let revealed = false;
      card.addEventListener("click", () => {
        revealed = !revealed;
        card.classList.toggle("revealed", revealed);
        if (revealed) {
          card.innerHTML = `
            <div class="reason-heart">💖</div>
            <h3 class="reason-title">${r.title}</h3>
            <p class="reason-body">${r.text}</p>
          `;
        } else {
          card.innerHTML = `
            <div class="reason-heart">🩷</div>
            <h3 class="reason-title">Reason #${idx + 1}</h3>
            <p class="reason-body">Click to reveal ♡</p>
          `;
        }
      });

      grid.appendChild(card);
    });
  }

  // 2. Appu Corner Interactions
  function initAppuCorner() {
    const boopBtn = document.getElementById("appu-boop-btn");
    const secretBtn = document.getElementById("appu-secret-btn");
    const hugBtn = document.getElementById("appu-hug-btn");
    const output = document.getElementById("appu-output");
    if (!output) return;

    let kissCount = 0;
    if (boopBtn) {
      boopBtn.addEventListener("click", () => {
        kissCount++;
        output.textContent = `😘 Kiss #${kissCount} delivered straight to Appu's cheek! ♡`;
        if (window.launchKissesBurst) window.launchKissesBurst(5000);
      });
    }
    if (secretBtn) {
      secretBtn.addEventListener("click", () => {
        output.textContent = "💌 Secret Appu Note: Even when you're sleepy or silly, you are still the cutest human alive to me.";
        if (window.launchEmojiBurst) {
          window.launchEmojiBurst(["I Love You ♡", "Love You Appu 💖", "I Love You Darling 💌"], 5000, true);
        }
      });
    }
    if (hugBtn) {
      hugBtn.addEventListener("click", () => {
        output.textContent = "🤍 *Squeezes Appu tight!* Emergency hug activated — valid for unlimited refills!";
        if (window.launchEmojiBurst) {
          window.launchEmojiBurst(["🤗", "🫂", "🤍", "💕"], 5000, false);
        }
      });
    }
  }

  // 3. Scratch-to-Reveal Cards (Mouse & Touch)
  function initScratchCards() {
    const grid = document.getElementById("scratch-grid");
    const cards = (cfg && cfg.scratchCards) || [];
    if (!grid) return;

    cards.forEach((item) => {
      const card = document.createElement("div");
      card.className = "scratch-card";

      const underlay = document.createElement("div");
      underlay.className = "scratch-underlay";
      if (item.type === "image" && item.image) {
        underlay.innerHTML = `
          <img src="${item.image}" alt="${item.title}" />
          <h4>${item.title}</h4>
          <p>${item.message}</p>
        `;
      } else {
        underlay.innerHTML = `
          <h4>${item.title}</h4>
          <p>${item.message}</p>
        `;
      }

      const canvas = document.createElement("canvas");
      canvas.className = "scratch-canvas";
      canvas.width = 300;
      canvas.height = 220;
      const ctx = canvas.getContext("2d");

      // Paint pastel pink scratch coating
      const grad = ctx.createLinearGradient(0, 0, 300, 220);
      grad.addColorStop(0, "#ffb8d2");
      grad.addColorStop(1, "#f28ab2");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 300, 220);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 18px Quicksand, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`✨ ${item.label} ✨`, 150, 102);
      ctx.font = "14px Quicksand, sans-serif";
      ctx.fillText("Scratch here with mouse or finger", 150, 128);

      let scratching = false;
      function scratchAt(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * canvas.width;
        const y = ((clientY - rect.top) / rect.height) * canvas.height;
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
      }

      canvas.addEventListener("mousedown", (e) => {
        scratching = true;
        scratchAt(e.clientX, e.clientY);
      });
      window.addEventListener("mouseup", () => {
        scratching = false;
      });
      canvas.addEventListener("mousemove", (e) => {
        if (scratching) scratchAt(e.clientX, e.clientY);
      });

      canvas.addEventListener("touchstart", (e) => {
        scratching = true;
        const t = e.touches[0];
        if (t) scratchAt(t.clientX, t.clientY);
      }, { passive: true });
      canvas.addEventListener("touchend", () => {
        scratching = false;
      });
      canvas.addEventListener("touchmove", (e) => {
        if (!scratching) return;
        const t = e.touches[0];
        if (t) scratchAt(t.clientX, t.clientY);
      }, { passive: true });

      card.append(underlay, canvas);
      grid.appendChild(card);
    });
  }

  // 4. Virtual Jar of Love Notes
  function initLoveJar() {
    const notes = (cfg && cfg.reasonsILoveYou) || [];
    const jarVisual = document.getElementById("jar-visual");
    const pullBtn = document.getElementById("pull-note-btn");
    const resetBtn = document.getElementById("reset-jar-btn");
    const counterEl = document.getElementById("jar-counter");
    const noteBox = document.getElementById("jar-revealed-note");
    const noteTitle = document.getElementById("jar-note-title");
    const noteText = document.getElementById("jar-note-text");
    if (!pullBtn || notes.length === 0) return;

    let remaining = [...notes];
    let discovered = 0;

    function updateCounter() {
      if (counterEl) counterEl.textContent = `${discovered} of ${notes.length} notes discovered`;
    }

    function pullNote() {
      if (remaining.length === 0) {
        noteTitle.textContent = "You discovered every single note! ♡";
        noteText.textContent = "And there are still a million more reasons why I love you, Midhun.";
        noteBox.classList.remove("hidden");
        if (resetBtn) resetBtn.classList.remove("hidden");
        return;
      }

      const idx = Math.floor(Math.random() * remaining.length);
      const picked = remaining.splice(idx, 1)[0];
      discovered++;
      updateCounter();

      noteTitle.textContent = picked.title;
      noteText.textContent = picked.text;
      noteBox.classList.remove("hidden");

      if (remaining.length === 0 && resetBtn) {
        resetBtn.classList.remove("hidden");
      }
    }

    pullBtn.addEventListener("click", pullNote);
    if (jarVisual) {
      jarVisual.addEventListener("click", pullNote);
      jarVisual.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pullNote();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        remaining = [...notes];
        discovered = 0;
        updateCounter();
        noteBox.classList.add("hidden");
        resetBtn.classList.add("hidden");
      });
    }

    updateCounter();
  }

  // 5. Three Mystery Gifts
  function initMysteryGifts() {
    const grid = document.getElementById("gifts-grid");
    const gifts = (cfg && cfg.mysteryGifts) || [];
    if (!grid) return;

    gifts.forEach((g, idx) => {
      const card = document.createElement("div");
      card.className = "gift-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open Mystery Gift ${idx + 1}`);

      card.innerHTML = `
        <div class="gift-closed">
          <div class="gift-box-icon">🎁</div>
          <h3>Mystery Gift #${idx + 1}</h3>
          <p class="muted-small">Click to unwrap!</p>
        </div>
        <div class="gift-reveal hidden">
          ${g.image ? `<img src="${g.image}" alt="${g.title}" />` : ""}
          <h3 class="handwritten">${g.title}</h3>
          <p>${g.content}</p>
        </div>
      `;

      let opened = false;
      function unwrap() {
        if (opened) return;
        opened = true;
        card.querySelector(".gift-closed").classList.add("hidden");
        card.querySelector(".gift-reveal").classList.remove("hidden");
      }

      card.addEventListener("click", unwrap);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          unwrap();
        }
      });

      grid.appendChild(card);
    });
  }

  // 6. How Well Do You Know Us? Quiz
  function initQuiz() {
    const questions = (cfg && cfg.quizQuestions) || [];
    const quizBox = document.getElementById("quiz-box");
    const resultBox = document.getElementById("quiz-result");
    const progressEl = document.getElementById("quiz-progress");
    const questionEl = document.getElementById("quiz-question");
    const optionsEl = document.getElementById("quiz-options");
    const feedbackEl = document.getElementById("quiz-feedback");
    const nextBtn = document.getElementById("quiz-next-btn");
    const scoreHeading = document.getElementById("quiz-score-heading");
    const scoreMsg = document.getElementById("quiz-score-msg");
    const retryBtn = document.getElementById("quiz-retry-btn");

    if (!quizBox || questions.length === 0) return;

    let idx = 0;
    let score = 0;

    function renderQuestion() {
      const q = questions[idx];
      progressEl.textContent = `Question ${idx + 1} of ${questions.length}`;
      questionEl.textContent = q.question;
      optionsEl.innerHTML = "";
      feedbackEl.classList.add("hidden");
      nextBtn.classList.add("hidden");

      q.options.forEach((optText, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option-btn";
        btn.textContent = optText;
        btn.addEventListener("click", () => handleAnswer(optIdx, btn));
        optionsEl.appendChild(btn);
      });
    }

    function handleAnswer(selectedIdx, selectedBtn) {
      const q = questions[idx];
      const buttons = optionsEl.querySelectorAll(".quiz-option-btn");
      buttons.forEach((b, i) => {
        b.disabled = true;
        if (i === q.correctIndex) b.classList.add("correct");
      });

      if (selectedIdx === q.correctIndex) {
        score++;
        feedbackEl.textContent = `💖 Correct! ${q.note}`;
      } else {
        selectedBtn.classList.add("wrong");
        feedbackEl.textContent = `🌸 Close! ${q.note}`;
      }

      feedbackEl.classList.remove("hidden");
      nextBtn.textContent = idx === questions.length - 1 ? "See Your Result ♡" : "Next Question →";
      nextBtn.classList.remove("hidden");
    }

    nextBtn.addEventListener("click", () => {
      idx++;
      if (idx < questions.length) {
        renderQuestion();
      } else {
        quizBox.classList.add("hidden");
        resultBox.classList.remove("hidden");
        scoreHeading.textContent = `You scored ${score} out of ${questions.length}, Darling! ♡`;
        scoreMsg.textContent =
          score >= questions.length - 1
            ? "You know our story by heart — just like I know yours! 💖"
            : "Whether you got 1 or 100, you are still my favourite person in the whole world! 🌸";
      }
    });

    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        idx = 0;
        score = 0;
        resultBox.classList.add("hidden");
        quizBox.classList.remove("hidden");
        renderQuestion();
      });
    }

    renderQuestion();
  }

  // 7. Interactive Birthday Cake & Grand Finale
  function initBirthdayCake() {
    const cake = document.getElementById("birthday-cake");
    const blowBtn = document.getElementById("blow-candles-btn");
    const finaleReveal = document.getElementById("finale-reveal");
    const replayBtn = document.getElementById("replay-confetti-btn");
    if (!cake || !blowBtn) return;

    let blown = false;
    function blowCandles() {
      if (!blown) {
        blown = true;
        cake.classList.add("blown-out");
        blowBtn.textContent = "Wish Made! Happy Birthday, Darling ♡";
        blowBtn.disabled = true;
        if (finaleReveal) finaleReveal.classList.remove("hidden");
        if (window.launchCelebration) window.launchCelebration(4800);
      }
    }

    cake.addEventListener("click", blowCandles);
    cake.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        blowCandles();
      }
    });
    blowBtn.addEventListener("click", blowCandles);

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        if (window.launchCelebration) window.launchCelebration(3800);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initReasons();
    initAppuCorner();
    initScratchCards();
    initLoveJar();
    initMysteryGifts();
    initQuiz();
    initBirthdayCake();
  });
})();
