/**
 * memories.js — Chronological Polaroid Scrapbook + Lightbox,
 *               Memory Flipbook, and Our Little Timeline Calendar.
 */
(function () {
  const cfg = window.BIRTHDAY_CONFIG;

  // 1. Scrapbook + Lightbox
  function initScrapbook() {
    const grid = document.getElementById("scrapbook-grid");
    const modal = document.getElementById("lightbox-modal");
    const modalImg = document.getElementById("lightbox-img");
    const modalDate = document.getElementById("lightbox-date");
    const modalCaption = document.getElementById("lightbox-caption");
    if (!grid || !cfg || !cfg.scrapbookPhotos) return;

    cfg.scrapbookPhotos.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "polaroid-card";
      card.style.transform = `rotate(${item.rotation || 0}deg)`;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View memory ${idx + 1}: ${item.caption}`);

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.caption;
      img.loading = "lazy";
      img.onerror = () => {
        img.src = "assets/images/hero-demo.png";
      };

      const dateSpan = document.createElement("span");
      dateSpan.className = "polaroid-date";
      dateSpan.textContent = item.date;

      const cap = document.createElement("p");
      cap.className = "polaroid-text";
      cap.textContent = item.caption;

      card.append(img, dateSpan, cap);

      function openLightbox() {
        if (!modal) return;
        modalImg.src = img.src;
        modalDate.textContent = item.date;
        modalCaption.textContent = item.caption;
        modal.classList.remove("hidden");
      }

      card.addEventListener("click", openLightbox);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox();
        }
      });

      grid.appendChild(card);
    });
  }

  // 2. Memory Flipbook
  function initFlipbook() {
    const pages = (cfg && cfg.flipbookPages) || [];
    const pageEl = document.getElementById("flipbook-page");
    const imgEl = document.getElementById("fb-img");
    const dateEl = document.getElementById("fb-date");
    const titleEl = document.getElementById("fb-title");
    const textEl = document.getElementById("fb-text");
    const indicatorEl = document.getElementById("fb-indicator");
    const prevBtn = document.getElementById("fb-prev");
    const nextBtn = document.getElementById("fb-next");

    if (!pageEl || pages.length === 0) return;

    let current = 0;

    function renderPage(index, animate = true) {
      const p = pages[index];
      if (animate) {
        pageEl.classList.add("turning");
        setTimeout(() => {
          updateContent(p, index);
          pageEl.classList.remove("turning");
        }, 180);
      } else {
        updateContent(p, index);
      }
    }

    function updateContent(p, index) {
      imgEl.src = p.image;
      imgEl.onerror = () => {
        imgEl.src = "assets/images/hero-demo.png";
      };
      dateEl.textContent = p.date;
      titleEl.textContent = p.title;
      textEl.textContent = p.text;
      indicatorEl.textContent = `Page ${index + 1} / ${pages.length}`;
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === pages.length - 1;
    }

    prevBtn.addEventListener("click", () => {
      if (current > 0) {
        current--;
        renderPage(current);
      }
    });

    nextBtn.addEventListener("click", () => {
      if (current < pages.length - 1) {
        current++;
        renderPage(current);
      }
    });

    renderPage(0, false);
  }

  // 3. Special Dates Calendar ("Our Little Timeline ♡")
  function initSpecialDatesCalendar() {
    const listEl = document.getElementById("calendar-dates-list");
    const dateBadge = document.getElementById("cal-date-badge");
    const titleEl = document.getElementById("cal-title");
    const descEl = document.getElementById("cal-desc");
    const imgEl = document.getElementById("cal-img");
    const dates = (cfg && cfg.specialDates) || [];

    if (!listEl || dates.length === 0) return;

    function selectDate(index) {
      const item = dates[index];
      listEl.querySelectorAll(".cal-date-btn").forEach((b, i) => {
        b.classList.toggle("active", i === index);
      });
      dateBadge.textContent = item.date;
      titleEl.textContent = item.title;
      descEl.textContent = item.description;
      if (item.image) {
        imgEl.src = item.image;
        imgEl.classList.remove("hidden");
      } else {
        imgEl.classList.add("hidden");
      }
    }

    dates.forEach((d, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-date-btn";
      btn.innerHTML = `<span>💗 ${d.date}</span><span>${d.title}</span>`;
      btn.addEventListener("click", () => selectDate(idx));
      listEl.appendChild(btn);
    });

    selectDate(0);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initScrapbook();
    initFlipbook();
    initSpecialDatesCalendar();
  });
})();
