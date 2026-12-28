/**
 * letters.js — Sealed Main Letter + Hidden Paragraph, Open-When Letters,
 *              and Five-Year Time Capsule.
 */
(function () {
  const cfg = window.BIRTHDAY_CONFIG;

  function initMainLetter() {
    const envelope = document.getElementById("main-letter-envelope");
    const paper = document.getElementById("main-letter-paper");
    const secretBtn = document.getElementById("reveal-secret-para-btn");
    const secretPara = document.getElementById("secret-final-para");

    if (envelope && paper) {
      function openLetter() {
        envelope.classList.add("is-open");
        setTimeout(() => {
          envelope.classList.add("hidden");
          paper.classList.remove("hidden");
        }, 620);
      }

      envelope.addEventListener("click", openLetter);
      envelope.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLetter();
        }
      });
    }

    if (secretBtn && secretPara) {
      secretBtn.addEventListener("click", () => {
        secretPara.classList.remove("hidden");
        secretBtn.classList.add("hidden");
      });
    }
  }

  function initOpenWhenLetters() {
    const grid = document.getElementById("open-when-grid");
    const modal = document.getElementById("open-when-modal");
    const modalTitle = document.getElementById("ow-modal-title");
    const modalBody = document.getElementById("ow-modal-body");
    const letters = (cfg && cfg.openWhenLetters) || [];

    if (!grid || letters.length === 0) return;

    letters.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "ow-card";
      card.innerHTML = `
        <div class="ow-icon">${item.icon || "💌"}</div>
        <div class="ow-label">${item.label}</div>
      `;

      card.addEventListener("click", () => {
        if (!modal) return;
        modalTitle.textContent = item.title;
        modalBody.textContent = item.body;
        modal.classList.remove("hidden");
      });

      grid.appendChild(card);
    });
  }

  function initFutureCapsule() {
    const btn = document.getElementById("open-capsule-btn");
    const content = document.getElementById("capsule-content");
    if (!btn || !content) return;

    btn.addEventListener("click", () => {
      const isHidden = content.classList.contains("hidden");
      content.classList.toggle("hidden");
      btn.textContent = isHidden ? "Seal Time Capsule Again 💌" : "Open Time Capsule 💌";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMainLetter();
    initOpenWhenLetters();
    initFutureCapsule();
  });
})();
