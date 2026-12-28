/**
 * media.js — Music Player ("Lover – Taylor Swift", no autoplay)
 *            and Personal Voice Message Player.
 */
(function () {
  const cfg = window.BIRTHDAY_CONFIG;

  function formatTime(secs) {
    if (!Number.isFinite(secs) || secs < 0) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function setupAudioPlayer({
    audioEl,
    playBtn,
    playIcon,
    containerEl,
    seekEl,
    currentEl,
    durationEl,
    statusEl,
    src,
    missingMessage,
    playSymbol = "▶",
    pauseSymbol = "⏸"
  }) {
    if (!audioEl || !playBtn) return;

    let hasError = false;
    audioEl.src = src;

    audioEl.addEventListener("error", () => {
      hasError = true;
      if (statusEl && missingMessage) {
        statusEl.textContent = missingMessage;
      }
      if (containerEl) containerEl.classList.remove("is-playing");
      if (playIcon) playIcon.textContent = playSymbol;
    });

    audioEl.addEventListener("loadedmetadata", () => {
      hasError = false;
      if (durationEl) durationEl.textContent = formatTime(audioEl.duration);
    });

    audioEl.addEventListener("timeupdate", () => {
      if (currentEl) currentEl.textContent = formatTime(audioEl.currentTime);
      if (seekEl && audioEl.duration) {
        seekEl.value = String((audioEl.currentTime / audioEl.duration) * 100);
      }
    });

    audioEl.addEventListener("ended", () => {
      if (containerEl) containerEl.classList.remove("is-playing");
      if (playIcon) playIcon.textContent = playSymbol;
    });

    playBtn.addEventListener("click", () => {
      if (hasError) {
        if (statusEl && missingMessage) statusEl.textContent = missingMessage;
        return;
      }
      if (audioEl.paused) {
        audioEl.play().then(() => {
          if (containerEl) containerEl.classList.add("is-playing");
          if (playIcon) playIcon.textContent = pauseSymbol;
        }).catch(() => {
          if (statusEl && missingMessage) statusEl.textContent = missingMessage;
        });
      } else {
        audioEl.pause();
        if (containerEl) containerEl.classList.remove("is-playing");
        if (playIcon) playIcon.textContent = playSymbol;
      }
    });

    if (seekEl) {
      seekEl.addEventListener("input", () => {
        if (!audioEl.duration) return;
        audioEl.currentTime = (Number(seekEl.value) / 100) * audioEl.duration;
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const musicCfg = (cfg && cfg.music) || {};
    const voiceCfg = (cfg && cfg.voiceMessage) || {};

    window.startBirthdaySong = function () {
      const bgAudio = document.getElementById("bg-audio");
      const playIcon = document.getElementById("music-play-icon");
      const containerEl = document.getElementById("music-player");
      if (!bgAudio || !bgAudio.paused) return;
      bgAudio.play().then(() => {
        if (containerEl) containerEl.classList.add("is-playing");
        if (playIcon) playIcon.textContent = "⏸";
      }).catch(() => {
        // No local audio file yet or browser blocked; user can use Spotify/YouTube links
      });
    };

    setupAudioPlayer({
      audioEl: document.getElementById("bg-audio"),
      playBtn: document.getElementById("music-play-btn"),
      playIcon: document.getElementById("music-play-icon"),
      containerEl: document.getElementById("music-player"),
      seekEl: document.getElementById("music-seek"),
      currentEl: document.getElementById("music-current"),
      durationEl: document.getElementById("music-duration"),
      statusEl: document.getElementById("music-status-note"),
      src: musicCfg.localAudioSrc || "assets/audio/lover.mp3",
      missingMessage:
        "No local audio file found at assets/audio/lover.mp3 — use the official Spotify or YouTube links below to listen! ♡"
    });

    window.startBirthdaySong = function () {
      const bgAudio = document.getElementById("bg-audio");
      const playIcon = document.getElementById("music-play-icon");
      const containerEl = document.getElementById("music-player");
      if (!bgAudio || !bgAudio.paused) return;
      bgAudio.play().then(() => {
        if (containerEl) containerEl.classList.add("is-playing");
        if (playIcon) playIcon.textContent = "⏸";
      }).catch(() => {
        // No local audio file yet or browser blocked; user can use Spotify/YouTube links
      });
    };

    setupAudioPlayer({
      audioEl: document.getElementById("voice-audio"),
      playBtn: document.getElementById("voice-play-btn"),
      playIcon: document.getElementById("voice-play-icon"),
      containerEl: document.getElementById("voice-message"),
      seekEl: document.getElementById("voice-seek"),
      currentEl: document.getElementById("voice-current"),
      durationEl: document.getElementById("voice-duration"),
      statusEl: document.getElementById("voice-status-note"),
      src: voiceCfg.localAudioSrc || "assets/audio/voice-message.mp3",
      missingMessage:
        voiceCfg.placeholderNote ||
        "Record your voice note and save it as assets/audio/voice-message.mp3 to play it here! ♡",
      playSymbol: "🎙️",
      pauseSymbol: "⏸"
    });
  });
})();
