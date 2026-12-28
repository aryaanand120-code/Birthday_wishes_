/**
 * main.js — Opening envelope, floating dreamy sky, hidden surprises,
 *           scroll reveal, explorer progress, and celebration confetti.
 */
(function () {
  const cfg = window.BIRTHDAY_CONFIG;
  const explored = new Set();

  // Toast helper for hidden surprises
  let toastTimer = null;
  window.showSurpriseToast = function (message) {
    const toast = document.getElementById("surprise-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4200);
  };

  // Mark a section as explored (unlocks final banner when all 8 are explored)
  window.markExplored = function (key) {
    if (!key || explored.has(key)) return;
    explored.add(key);
    const countEl = document.getElementById("explorer-count");
    if (countEl) countEl.textContent = String(explored.size);
    if (explored.size >= 8) {
      const banner = document.getElementById("explorer-unlock-banner");
      if (banner) banner.classList.remove("hidden");
      window.showSurpriseToast("✨ You explored all sections! A secret message unlocked at the bottom! ♡");
    }
  };

  // Confetti & Hearts Celebration Canvas
  window.launchCelebration = function (durationMs = 3600) {
    const canvas = document.getElementById("celebration-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#ff8fb8", "#ffc2d9", "#ffe0ec", "#d96b93", "#ffd166", "#ffffff"];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.6,
      size: 6 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.2 + Math.random() * 3.8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
      color: colors[Math.floor(Math.random() * colors.length)],
      isHeart: Math.random() > 0.55
    }));

    const start = performance.now();
    function frame(now) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.isHeart) {
          ctx.font = `${p.size * 1.6}px serif`;
          ctx.fillText("♡", -p.size / 2, p.size / 2);
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        }
        ctx.restore();
      });

      if (now - start < durationMs) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(frame);
  };

  // Fast, lag-free GPU-accelerated burst of emojis or short messages for 5 seconds
  window.launchEmojiBurst = function (items = ["💋", "😘", "💋", "💖"], durationMs = 5000, isText = false) {
    const layer = document.createElement("div");
    layer.className = "kisses-burst-layer";
    document.body.appendChild(layer);

    const interval = setInterval(() => {
      const count = isText ? 2 : 4;
      for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = isText ? "kiss-pop text-pop" : "kiss-pop";
        el.textContent = items[Math.floor(Math.random() * items.length)];
        el.style.left = `${5 + Math.random() * 82}%`;
        el.style.top = `${10 + Math.random() * 78}%`;
        if (!isText) {
          el.style.fontSize = `${1.6 + Math.random() * 1.6}rem`;
        }
        layer.appendChild(el);
        setTimeout(() => el.remove(), 950);
      }
    }, isText ? 180 : 110);

    setTimeout(() => {
      clearInterval(interval);
      setTimeout(() => layer.remove(), 1000);
    }, durationMs);
  };

  window.launchKissesBurst = function (durationMs = 5000) {
    window.launchEmojiBurst(["💋", "😘", "💋", "💖"], durationMs, false);
  };

  // Opening Screen Envelope
  function initOpeningOverlay() {
    const overlay = document.getElementById("opening-overlay");
    const envelope = document.getElementById("opening-envelope");
    const btn = document.getElementById("open-surprise-btn");
    const welcomeMsg = document.getElementById("opening-welcome-msg");
    if (!overlay || !envelope || !btn) return;

    let opened = false;
    function openSurprise() {
      if (opened) {
        overlay.classList.add("fade-out");
        return;
      }
      opened = true;
      envelope.classList.add("is-open");
      if (welcomeMsg) welcomeMsg.classList.remove("hidden");
      btn.textContent = "Enter Our World ♡";
      window.launchCelebration(2600);
      setTimeout(() => {
        overlay.classList.add("fade-out");
      }, 1700);
    }

    btn.addEventListener("click", openSurprise);
    envelope.addEventListener("click", openSurprise);
    envelope.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSurprise();
      }
    });
  }

  // Floating Hearts, Stars & Clouds (some clickable as hidden surprises!)
  function initFloatingSky() {
    const sky = document.getElementById("floating-sky");
    if (!sky) return;
    const symbols = ["🌹", "💋", "🌹", "😘", "❤️", "🌹", "💋", "🩷"];
    const secretMessages = (cfg && cfg.hiddenMessages) || [];

    for (let i = 0; i < 34; i++) {
      const el = document.createElement("span");
      el.className = "sky-floater";
      const isSurprise = i % 5 === 0 && secretMessages.length > 0;
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${(i * 2.9 + Math.random() * 3) % 97}%`;
      el.style.animationDuration = `${11 + (i % 6) * 2.1}s`;
      el.style.animationDelay = `${-(i * 0.9)}s`;
      el.style.fontSize = `${1.25 + (i % 4) * 0.3}rem`;

      if (isSurprise) {
        el.classList.add("clickable-surprise");
        el.title = "Psst! Click me for a secret note ♡";
        const msg = secretMessages[(i / 4) % secretMessages.length];
        el.addEventListener("click", () => {
          window.showSurpriseToast(msg);
        });
      }
      sky.appendChild(el);
    }
  }

  // Scroll Reveal & Section Exploration Tracker
  function initScrollObserver() {
    const sections = document.querySelectorAll(".reveal-section");
    if (!("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const exploreKey = entry.target.getAttribute("data-explore");
            if (exploreKey) window.markExplored(exploreKey);
          }
        });
      },
      { threshold: 0.12 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Global Modal Close Handlers
  function initModals() {
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        const modal = el.closest(".modal");
        if (modal) modal.classList.add("hidden");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal").forEach((m) => m.classList.add("hidden"));
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initOpeningOverlay();
    initFloatingSky();
    initScrollObserver();
    initModals();
  });
})();
