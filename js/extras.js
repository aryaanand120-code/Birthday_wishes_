/**
 * extras.js — Passcode Lock Screen, Love Coupons, TVM Memory Map,
 *             Spin-the-Wheel Date Picker, and Wish Box Keepsake.
 */
(function () {
  // 1. Passcode Lock Screen (18092024)
  function initPasscode() {
    const overlay = document.getElementById("passcode-overlay");
    const input = document.getElementById("passcode-input");
    const btn = document.getElementById("passcode-submit");
    const err = document.getElementById("passcode-error");
    if (!overlay || !input || !btn) return;

    const VALID = "18092024";
    function tryUnlock() {
      if (input.value.trim() === VALID) {
        overlay.classList.add("fade-out");
        if (window.startBirthdaySong) window.startBirthdaySong();
      } else {
        if (err) err.classList.remove("hidden");
      }
    }

    btn.addEventListener("click", tryUnlock);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") tryUnlock();
    });
  }

  // 2. Love Coupons
  function initCoupons() {
    const grid = document.getElementById("coupons-grid");
    if (!grid) return;
    const coupons = [
      { title: "🚗 One Long Drive", desc: "Windows down, music up, just us." },
      { title: "🤗 Unlimited Hugs", desc: "Redeemable anytime, no expiry date." },
      { title: "🍰 Your Favourite Treat", desc: "You pick the food, I'll happily join!" },
      { title: "🎬 Movie Night", desc: "You get 100% control of the movie pick." }
    ];

    coupons.forEach((c) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "coupon-card";
      card.innerHTML = `<strong>${c.title}</strong><span>${c.desc}</span><em>Click to Redeem ♡</em>`;
      card.addEventListener("click", () => {
        card.classList.add("redeemed");
        card.querySelector("em").textContent = "✓ Redeemed! Screenshot & send to me 😘";
      });
      grid.appendChild(card);
    });
  }

  // 3. Thiruvananthapuram Memory Map
  function initTvmMap() {
    const map = document.getElementById("tvm-map");
    const detail = document.getElementById("map-pin-detail");
    if (!map || !detail) return;
    const notes = [
      "🚗 Maruti 800 Spot: Where an ordinary drop in Thiruvananthapuram quietly started our whole love story.",
      "☕ Favourite Hangout: Hours of talking, laughing, and falling for your innocent smile. (Edit this!)",
      "🌅 Evening Drives: My favourite place to be is right next to you, Darling. (Edit this!)"
    ];

    map.querySelectorAll(".map-pin").forEach((pin) => {
      pin.addEventListener("click", () => {
        const idx = Number(pin.getAttribute("data-pin"));
        detail.textContent = notes[idx] || "";
      });
    });
  }

  // 4. Spin-the-Wheel Date Picker
  function initSpinWheel() {
    const canvas = document.getElementById("spin-wheel-canvas");
    const btn = document.getElementById("spin-wheel-btn");
    const resultEl = document.getElementById("wheel-result");
    if (!canvas || !btn) return;

    const ctx = canvas.getContext("2d");
    const slices = ["Long Drive 🚗", "Ice Cream 🍨", "Tight Hugs 🤍", "Movie Date 🎬", "Cake Time 🎂", "Photo Walk 📸"];
    const colors = ["#ffd1e3", "#ffb6d2", "#ffe4ef", "#f79ec1", "#ffc7dd", "#ffdfec"];
    let angle = 0;
    let spinning = false;

    function drawWheel() {
      const cx = 130, cy = 130, r = 122;
      const arc = (Math.PI * 2) / slices.length;
      ctx.clearRect(0, 0, 260, 260);
      slices.forEach((label, i) => {
        const start = angle + i * arc;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, start, start + arc);
        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(start + arc / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#4a2b37";
        ctx.font = "bold 12px Quicksand, sans-serif";
        ctx.fillText(label, r - 12, 4);
        ctx.restore();
      });
    }

    drawWheel();

    btn.addEventListener("click", () => {
      if (spinning) return;
      spinning = true;
      const extra = Math.PI * 6 + Math.random() * Math.PI * 4;
      const startAngle = angle;
      const startTime = performance.now();
      const duration = 2600;

      function animate(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        angle = startAngle + extra * ease;
        drawWheel();
        if (t < 1) {
          requestAnimationFrame(animate);
        } else {
          spinning = false;
          const arc = (Math.PI * 2) / slices.length;
          const norm = ((-angle - Math.PI / 2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          const idx = Math.floor(norm / arc) % slices.length;
          if (resultEl) resultEl.textContent = `🎉 Today's pick: ${slices[idx]}!`;
        }
      }
      requestAnimationFrame(animate);
    });
  }

  // 5. Wish Box Keepsake Download
  function initWishBox() {
    const textarea = document.getElementById("wish-textarea");
    const btn = document.getElementById("save-wish-btn");
    const msg = document.getElementById("wish-saved-msg");
    if (!textarea || !btn) return;

    btn.addEventListener("click", () => {
      const text = textarea.value.trim() || "Happy Birthday to us! ♡";
      const blob = new Blob([`Midhun's Birthday Note (9 February 2027)\n\n${text}\n`], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "midhun-birthday-wish.txt";
      a.click();
      URL.revokeObjectURL(a.href);
      if (msg) msg.classList.remove("hidden");
    });
  }

  // 6. Protect Our Love Mini-Game (10 points = Bundle of Roses)
  function initLoveGame() {
    const startBtn = document.getElementById("love-game-start");
    const arena = document.getElementById("love-game-arena");
    const scoreEl = document.getElementById("love-game-score");
    const rewardEl = document.getElementById("love-game-reward");
    if (!startBtn || !arena || !scoreEl) return;

    let score = 0;
    let spawnTimer = null;
    const foes = ["😈", "💔", "👻", "🌧️"];

    function spawnTarget() {
      const target = document.createElement("button");
      target.type = "button";
      target.className = "game-target";
      target.textContent = foes[Math.floor(Math.random() * foes.length)];
      target.style.left = `${6 + Math.random() * 82}%`;
      target.style.top = `${8 + Math.random() * 72}%`;

      target.addEventListener("click", () => {
        target.textContent = "💘";
        target.disabled = true;
        score++;
        scoreEl.textContent = String(score);
        setTimeout(() => target.remove(), 180);

        if (score >= 10) {
          clearInterval(spawnTimer);
          arena.innerHTML = `<p class="game-placeholder-msg">🎉 10/10! You protected our love, Appu! ♡</p>`;
          if (rewardEl) rewardEl.classList.remove("hidden");
          if (window.launchEmojiBurst) window.launchEmojiBurst(["🌹", "💐", "💖"], 4000, false);
          startBtn.textContent = "Play Again 🎯";
        }
      });

      arena.appendChild(target);
      setTimeout(() => {
        if (target.parentNode) target.remove();
      }, 1700);
    }

    startBtn.addEventListener("click", () => {
      clearInterval(spawnTimer);
      score = 0;
      scoreEl.textContent = "0";
      arena.innerHTML = "";
      if (rewardEl) rewardEl.classList.add("hidden");
      startBtn.textContent = "Restart 🎯";
      spawnTarget();
      spawnTimer = setInterval(spawnTarget, 750);
    });
  }

  // 7. Our Bucket List Together (add, check off, delete, saved in localStorage)
  function initBucketList() {
    const input = document.getElementById("bucket-input");
    const addBtn = document.getElementById("bucket-add-btn");
    const listEl = document.getElementById("bucket-list");
    if (!input || !addBtn || !listEl) return;

    const STORAGE_KEY = "midhun_bucket_list_v1";
    const defaults = [
      { text: "Late night ice cream 🍨", done: false },
      { text: "Long drive to Mookambika 🚗", done: false }
    ];

    let items;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      items = saved ? JSON.parse(saved) : defaults;
    } catch {
      items = defaults;
    }

    function save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {}
    }

    function render() {
      listEl.innerHTML = "";
      items.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = item.done ? "bucket-item done" : "bucket-item";

        const label = document.createElement("label");
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = !!item.done;
        cb.addEventListener("change", () => {
          items[idx].done = cb.checked;
          save();
          render();
        });

        const span = document.createElement("span");
        span.textContent = item.text;
        label.append(cb, span);

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "bucket-del-btn";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => {
          items.splice(idx, 1);
          save();
          render();
        });

        li.append(label, delBtn);
        listEl.appendChild(li);
      });
    }

    function addItem() {
      const val = input.value.trim();
      if (!val) return;
      items.push({ text: val, done: false });
      input.value = "";
      save();
      render();
    }

    addBtn.addEventListener("click", addItem);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") addItem();
    });

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPasscode();
    initCoupons();
    initTvmMap();
    initSpinWheel();
    initWishBox();
    initLoveGame();
    initBucketList();
  });
})();
