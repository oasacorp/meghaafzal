/* web audio synth & sfx */
(function (W) {
  "use strict";

  const STORAGE_KEY = "meghaAfzalGame2_sound";
  let ctx = null;
  let enabled = true;
  let musicTimer = null;
  let stepIndex = 0;
  let urgentMode = false;
  let musicActive = false;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "off") enabled = false;
  } catch (e) {}

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function tone(freq, duration, type, gainVal, delay, slideTo) {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal || 0.05, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // pentatonic melody
  const MELODY = [
    523.25, 587.33, 659.25, 783.99, 659.25, 783.99, 880.00, 783.99,
    659.25, 587.33, 523.25, 440.00, 523.25, 587.33, 659.25, 0,
    783.99, 880.00, 1046.5, 880.00, 783.99, 659.25, 587.33, 659.25,
    523.25, 440.00, 392.00, 440.00, 523.25, 0, 523.25, 0
  ];
  const BASS = [
    261.63, 0, 196.00, 0, 261.63, 0, 220.00, 0,
    196.00, 0, 220.00, 0, 261.63, 0, 196.00, 0
  ];

  function playStep() {
    if (!enabled || !musicActive) return;
    const m = MELODY[stepIndex % MELODY.length];
    const b = BASS[stepIndex % BASS.length];
    if (m) tone(m, urgentMode ? 0.16 : 0.24, "triangle", 0.022);
    if (b) tone(b, 0.28, "sine", 0.018);
    // light beat
    if (stepIndex % 2 === 1) {
      tone(stepIndex % 4 === 1 ? 150 : 195, 0.045, "sine", 0.012, 0, 70);
    }
    stepIndex++;
  }

  function restartInterval() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (musicActive && enabled) {
      const interval = urgentMode ? 175 : 270;
      musicTimer = setInterval(playStep, interval);
    }
  }

  const Audio = {
    isEnabled: function () { return enabled; },
    unlock: function () {
      ensureContext();
    },
    startMusic: function () {
      musicActive = true;
      if (!enabled) return;
      ensureContext();
      if (!musicTimer) {
        playStep();
        restartInterval();
      }
    },
    stopMusic: function () {
      musicActive = false;
      if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
      }
    },
    setUrgent: function (isUrgent) {
      if (urgentMode === isUrgent) return;
      urgentMode = isUrgent;
      if (musicActive && enabled) restartInterval();
    },
    toggle: function () {
      enabled = !enabled;
      try { localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off"); } catch (e) {}
      if (enabled) {
        ensureContext();
        if (musicActive) restartInterval();
        Audio.sfxClick();
      } else if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
      }
      return enabled;
    },
    sfxClick: function () {
      tone(660, 0.055, "triangle", 0.035);
    },
    sfxJump: function (isDouble) {
      if (isDouble) {
        tone(580, 0.11, "triangle", 0.05, 0, 960);
        tone(880, 0.09, "sine", 0.03, 0.04, 1180);
      } else {
        tone(380, 0.11, "triangle", 0.05, 0, 680);
      }
    },
    sfxCoin: function (combo) {
      const pitch = Math.min(1320, 740 + (combo || 0) * 55);
      tone(pitch, 0.08, "sine", 0.045);
      tone(pitch * 1.25, 0.12, "triangle", 0.035, 0.045);
    },
    sfxChai: function () {
      tone(523, 0.09, "sine", 0.045);
      tone(659, 0.09, "sine", 0.045, 0.07);
      tone(784, 0.14, "triangle", 0.05, 0.14);
    },
    sfxVehicle: function (kind) {
      if (kind === "Auto") {
        // auto horn
        tone(680, 0.09, "square", 0.03);
        tone(840, 0.11, "square", 0.03, 0.12);
      } else if (kind === "Bus") {
        // bus horn
        tone(310, 0.16, "sawtooth", 0.035);
        tone(392, 0.18, "sawtooth", 0.03, 0.05);
      } else if (kind === "Taxi") {
        tone(520, 0.09, "sawtooth", 0.03);
        tone(650, 0.14, "sawtooth", 0.03, 0.1);
      } else {
        // bell chime
        tone(980, 0.07, "sine", 0.045);
        tone(1320, 0.12, "sine", 0.045, 0.06);
      }
    },
    sfxNoCash: function () {
      tone(240, 0.1, "sawtooth", 0.035);
      tone(190, 0.14, "sawtooth", 0.035, 0.09);
    },
    sfxShieldBreak: function () {
      tone(440, 0.12, "triangle", 0.05, 0, 200);
      tone(620, 0.10, "sine", 0.035, 0.04, 300);
    },
    sfxHit: function () {
      tone(190, 0.22, "sawtooth", 0.06, 0, 85);
      tone(130, 0.18, "square", 0.035, 0.04, 65);
    },
    sfxQuizOpen: function () {
      tone(587, 0.09, "sine", 0.045);
      tone(880, 0.14, "sine", 0.045, 0.09);
    },
    sfxQuizCorrect: function () {
      tone(523, 0.1, "triangle", 0.05);
      tone(659, 0.1, "triangle", 0.05, 0.08);
      tone(784, 0.12, "triangle", 0.05, 0.16);
      tone(1046, 0.24, "triangle", 0.055, 0.24);
    },
    sfxQuizWrong: function () {
      tone(280, 0.15, "sawtooth", 0.045);
      tone(210, 0.24, "sawtooth", 0.045, 0.13);
    },
    sfxLevelWin: function () {
      const notes = [523, 659, 784, 1046, 784, 1046];
      const delays = [0, 0.1, 0.2, 0.3, 0.44, 0.56];
      notes.forEach(function (f, i) {
        tone(f, i === notes.length - 1 ? 0.4 : 0.14, "triangle", 0.055, delays[i]);
      });
    },
    sfxGameOver: function () {
      tone(392, 0.18, "sawtooth", 0.045);
      tone(349, 0.18, "sawtooth", 0.045, 0.18);
      tone(293, 0.34, "sawtooth", 0.045, 0.36);
    },
    sfxNearMiss: function () {
      tone(880, 0.06, "sine", 0.03, 0, 1175);
    }
  };

  W.Audio = Audio;
})(window.WeddingGame = window.WeddingGame || {});
