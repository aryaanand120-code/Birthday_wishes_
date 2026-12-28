/**
 * countdown.js — Live countdown to 9 February 2027 (Asia/Kolkata / IST)
 */
(function () {
  function initCountdown() {
    const cfg = window.BIRTHDAY_CONFIG;
    const targetIso = (cfg && cfg.birthdayDateISO) || "2027-02-09T00:00:00+05:30";
    const targetTime = new Date(targetIso).getTime();

    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");
    const gridEl = document.getElementById("countdown-grid");
    const celebEl = document.getElementById("countdown-celebration");
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    function pad(n) {
      return String(Math.max(0, n)).padStart(2, "0");
    }

    function tick() {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        if (gridEl) gridEl.classList.add("hidden");
        if (celebEl) celebEl.classList.remove("hidden");
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(minutes);
      secsEl.textContent = pad(seconds);
    }

    tick();
    setInterval(tick, 1000);
  }

  document.addEventListener("DOMContentLoaded", initCountdown);
})();
