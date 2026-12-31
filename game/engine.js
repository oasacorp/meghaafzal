/* game loop, controls, and state */
(function (W) {
  "use strict";

  const SAVE_KEY = "meghaAfzalGame2_save_v1";

  function $(id) { return document.getElementById(id); }

  // shuffled quiz decks (persisted so questions never repeat until the whole category is played)
  const QUIZ_DECK_KEY = "meghaAfzalGame2_quizDecks_v2";

  function cryptoRandInt(max) {
    if (window.crypto && window.crypto.getRandomValues && max > 0) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = cryptoRandInt(i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function loadQuizDecks() {
    try {
      const raw = localStorage.getItem(QUIZ_DECK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (e) {}
    return {};
  }

  function saveQuizDecks() {
    try {
      localStorage.setItem(QUIZ_DECK_KEY, JSON.stringify(state.quizDecks));
    } catch (e) {}
  }

  function questionStem(text) {
    const t = (text || "").toLowerCase();
    if (t.indexOf("district?") !== -1) return "district";
    if (t.indexOf("capital of") === 0) return "capital";
    if (t.indexOf("currency of") === 0) return "currency";
    if (t.indexOf("chemical symbol") === 0) return "symbol";
    if (t.indexOf("sport?") !== -1) return "sport";
    if (t.indexOf("home city?") !== -1) return "homecity";
    if (t.indexOf("antidote?") !== -1) return "antidote";
    return "";
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          bestScore: parsed.bestScore || 0,
          stars: Array.isArray(parsed.stars) ? parsed.stars : [0, 0, 0, 0, 0],
          quizTopic: parsed.quizTopic || "Medico",
          player: parsed.player || "Megha",
          guestName: typeof parsed.guestName === "string" ? parsed.guestName : "",
          leaderboard: Array.isArray(parsed.leaderboard) ? parsed.leaderboard : []
        };
      }
    } catch (e) {}
    return { bestScore: 0, stars: [0, 0, 0, 0, 0], quizTopic: "Medico", player: "Megha", guestName: "", leaderboard: [] };
  }

  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        bestScore: save.bestScore,
        stars: save.stars,
        quizTopic: state.quizTopic,
        player: state.player,
        guestName: save.guestName,
        leaderboard: save.leaderboard
      }));
    } catch (e) {}
  }

  function recordHighScore(rawName, completedAll) {
    const cleanName = (rawName || "").trim().slice(0, 22) || "Wedding Guest";
    save.guestName = cleanName;
    const totalStars = save.stars.reduce(function (a, b) { return a + b; }, 0);
    const entry = {
      name: cleanName,
      score: state.score,
      player: state.player,
      level: completedAll ? 6 : (state.level + 1),
      stars: totalStars,
      date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" })
    };
    save.leaderboard.push(entry);
    save.leaderboard.sort(function (a, b) { return b.score - a.score; });
    save.leaderboard = save.leaderboard.slice(0, 10);
    if (state.score > save.bestScore) save.bestScore = state.score;
    writeSave();
    const rank = save.leaderboard.indexOf(entry) + 1;
    return { rank: rank, entry: entry };
  }

  const save = loadSave();

  const state = {
    mode: "menu", // menu | prologue | interlude | run | paused | quiz | levelDone | gameOver | epilogue
    player: save.player,
    quizTopic: save.quizTopic,
    level: 0,
    prologueIdx: 0,
    interludeLevel: 1,
    interludeStep: 0,
    seenInterludes: {},
    time: 0,
    sceneTime: 0,
    worldX: 0,
    dist: 0,
    timeLeft: 34, // seconds
    money: 300,
    score: 0,
    levelStartScore: 0,
    levelCoins: 0,
    levelQuizzesOk: 0,
    levelHits: 0,
    combo: 0,
    comboTimer: 0,
    pxPos: 86,
    py: 0,
    vy: 0,
    jumps: 0,
    coyote: 0,
    jumpBuffer: 0,
    doubleSpin: 0,
    duck: false,
    duckAutoTimer: 0,
    squashX: 1,
    squashY: 1,
    invuln: 0,
    hitType: null,
    hitTimer: 0,
    shake: 0,
    boost: 0,
    boostTime: 0,
    boostMaxTime: 1,
    boostName: "",
    shield: 0,
    items: [],
    obs: [],
    parts: [],
    floats: [],
    banner: null,
    distSinceObs: 0,
    distSinceVehicle: 0,
    distSinceQuiz: 0,
    obsCount: 0,
    quizDecks: loadQuizDecks(),
    lastQuizStem: "",
    activeQuiz: null,
    epilogueDone: false
  };

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let lastTs = 0;

  // ui & particle helpers
  function burst(x, y, count, color, shape) {
    for (let i = 0; i < count; i++) {
      state.parts.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 6.5,
        vy: -Math.random() * 5 - 1,
        l: 22 + Math.random() * 14,
        maxL: 36,
        c: color,
        size: 4 + Math.random() * 4,
        rot: Math.random() * 6,
        shape: shape || (i % 2 ? "circle" : "rect")
      });
    }
  }

  function floatText(x, y, text, color) {
    state.floats.push({ x: x, y: y, t: text, l: 48, color: color || "#5e101c" });
  }

  function showBanner(icon, text, tone) {
    state.banner = { icon: icon, text: text, tone: tone || "gold", timer: 95, maxTimer: 95 };
  }

  function showOverlay(html) {
    const ov = $("stageOverlay");
    if (!html) {
      ov.innerHTML = "";
      ov.classList.add("is-hidden");
    } else {
      ov.innerHTML = html;
      ov.classList.remove("is-hidden");
    }
  }

  function setStatus(html) {
    const bar = $("statusStrip");
    if (bar) bar.innerHTML = html || "";
  }

  function syncControlsVisibility() {
    const ctrls = $("touchControls");
    const pauseBtn = $("pauseBtn");
    const playing = state.mode === "run" || state.mode === "paused";
    document.body.classList.toggle("is-running", state.mode === "run");
    if (ctrls) ctrls.classList.toggle("is-active", state.mode === "run");
    if (pauseBtn) {
      pauseBtn.disabled = !playing;
      pauseBtn.textContent = state.mode === "paused" ? "▶" : "⏸";
      pauseBtn.setAttribute("aria-label", state.mode === "paused" ? "Resume game" : "Pause game");
    }
  }

  function updateHUD() {
    const L = W.LEVELS[state.level] || W.LEVELS[0];
    const timerEl = $("hudTimer");
    const comboEl = $("hudCombo");
    const boostEl = $("hudBoost");

    $("hudMoney").textContent = "₹" + state.money;
    $("hudScore").textContent = "★ " + state.score;

    if (state.mode === "epilogue") {
      $("hudLevel").textContent = "🚆 Grand Epilogue";
      timerEl.classList.add("is-hidden");
      comboEl.classList.add("is-hidden");
      boostEl.classList.add("is-hidden");
      const pct = Math.max(0, Math.min(100, (state.sceneTime / W.Scenes.EPILOGUE_END_T) * 100));
      $("progressFill").style.width = pct.toFixed(1) + "%";
      $("progressRunner").style.left = pct.toFixed(1) + "%";
      $("routeFrom").textContent = "Palakkad Junction";
      $("routeTo").textContent = "Trivandrum · Al Saj Reception";
      return;
    }

    if (state.mode === "prologue") {
      $("hudLevel").textContent = "📖 Our Story";
      timerEl.classList.add("is-hidden");
      comboEl.classList.add("is-hidden");
      boostEl.classList.add("is-hidden");
      const pct = ((state.prologueIdx + 1) / W.PROLOGUE.length) * 100;
      $("progressFill").style.width = pct.toFixed(1) + "%";
      $("progressRunner").style.left = pct.toFixed(1) + "%";
      $("routeFrom").textContent = "MES Medical College";
      $("routeTo").textContent = "Malampuzha Dam";
      return;
    }

    if (state.mode === "interlude") {
      $("hudLevel").textContent = "✨ Story Interlude";
      timerEl.classList.add("is-hidden");
      comboEl.classList.add("is-hidden");
      boostEl.classList.add("is-hidden");
      $("progressFill").style.width = "0%";
      $("progressRunner").style.left = "0%";
      $("routeFrom").textContent = L.from;
      $("routeTo").textContent = L.to;
      return;
    }

    $("hudLevel").textContent = "Lv " + (state.level + 1) + "/5 · " + L.shortName;
    timerEl.classList.remove("is-hidden");

    const secs = Math.max(0, Math.ceil(state.timeLeft));
    timerEl.textContent = "⏰ " + secs + "s";
    timerEl.classList.toggle("is-urgent", state.mode === "run" && secs <= 10);

    if (state.mode === "run" && state.combo >= 3) {
      const mult = 1 + Math.min(3, Math.floor(state.combo / 3));
      comboEl.textContent = "🔥 x" + mult;
      comboEl.classList.remove("is-hidden");
    } else {
      comboEl.classList.add("is-hidden");
    }

    if (state.mode === "run" && state.boost > 0 && state.boostTime > 0) {
      const v = W.VEHICLES[state.boostName];
      const shieldTxt = state.shield > 0 ? " · 🛡️" + state.shield : "";
      boostEl.textContent = (v ? v.icon : "⚡") + " " + Math.ceil(state.boostTime) + "s" + shieldTxt;
      boostEl.classList.remove("is-hidden");
    } else {
      boostEl.classList.add("is-hidden");
    }

    const pct = Math.max(0, Math.min(100, (state.dist / L.goal) * 100));
    $("progressFill").style.width = pct.toFixed(1) + "%";
    $("progressRunner").style.left = pct.toFixed(1) + "%";
    $("routeFrom").textContent = L.from;
    $("routeTo").textContent = L.to;
  }

  // screens
  function openMenu() {
    state.mode = "menu";
    W.Audio.stopMusic();
    W.Audio.setUrgent(false);
    syncControlsVisibility();
    updateHUD();

    const totalStars = save.stars.reduce(function (a, b) { return a + b; }, 0);
    const topEntry = save.leaderboard[0];
    const topics = [
      { id: "Medico", label: "🩺 Medico" },
      { id: "Non-Medico", label: "🌴 Kerala & GK" },
      { id: "Wedding", label: "💍 Wedding" },
      { id: "All", label: "🎲 All Mix" }
    ];

    showOverlay(
      '<div class="modal-card menu-card">' +
        '<div class="menu-hero">' +
          '<img class="menu-couple" src="game/assets/couple.png" alt="Dr. Megha Aisha and Dr. Mohammed Afzal A">' +
          '<div class="menu-hero-text">' +
            '<span class="pill-gold">Wedding Week Dash · 5 Levels</span>' +
            '<h2>Late for the Wedding</h2>' +
            '<p class="muted">They’re running late for their own wedding week — can you save their functions before time runs out?</p>' +
            (topEntry
              ? '<div class="best-badge">🏆 #1 <b>' + escapeHtml(topEntry.name) + '</b> · ' + topEntry.score + ' pts</div>'
              : (save.bestScore > 0 ? '<div class="best-badge">🏆 Best: <b>' + save.bestScore + '</b> · ⭐ ' + totalStars + '/15</div>' : '')) +
          '</div>' +
        '</div>' +
        '<div class="menu-section">' +
          '<label class="section-label" for="guestNameInput">Your Name (for High Scores)</label>' +
          '<div class="name-input-row">' +
            '<input id="guestNameInput" class="name-input" type="text" maxlength="22" placeholder="Enter your name..." value="' + escapeHtml(save.guestName) + '" autocomplete="name" />' +
          '</div>' +
        '</div>' +
        '<div class="menu-section">' +
          '<label class="section-label">1. Pick Your Quiz Topic</label>' +
          '<div class="chip-row">' +
            topics.map(function (tp) {
              return '<button type="button" class="chip' + (state.quizTopic === tp.id ? ' is-selected' : '') + '" data-topic="' + tp.id + '">' + tp.label + '</button>';
            }).join("") +
          '</div>' +
        '</div>' +
        '<div class="menu-section">' +
          '<label class="section-label">2. Who Is Running Late Today?</label>' +
          '<div class="char-grid">' +
            '<button type="button" class="char-btn' + (state.player === "Megha" ? ' is-selected' : '') + '" data-player="Megha">' +
              '<img src="game/assets/megha-avatar.png" alt="Megha">' +
              '<span><b>Dr. Megha</b><small>Play as Bride</small></span>' +
            '</button>' +
            '<button type="button" class="char-btn' + (state.player === "Afzal" ? ' is-selected' : '') + '" data-player="Afzal">' +
              '<img src="game/assets/afzal-avatar.png" alt="Afzal">' +
              '<span><b>Dr. Afzal</b><small>Play as Groom</small></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="action-row">' +
          '<button type="button" class="btn-primary" id="btnStartStory">▶ Play Story</button>' +
          '<button type="button" class="btn-gold" id="btnQuickRun">⚡ Jump Straight In</button>' +
        '</div>' +
        '<div class="action-row secondary-row">' +
          '<button type="button" class="btn-ghost btn-sm" id="btnOpenScores">🏆 High Scores</button>' +
          '<button type="button" class="btn-ghost btn-sm" id="btnOpenGuide">📖 Guide</button>' +
          '<button type="button" class="btn-ghost btn-sm" id="btnOpenChapters">🗺️ Chapters</button>' +
        '</div>' +
      '</div>'
    );

    setStatus("Enter your name, pick a quiz topic & character to begin!");

    const nameInput = $("guestNameInput");
    if (nameInput) {
      nameInput.addEventListener("input", function () {
        save.guestName = nameInput.value.trim().slice(0, 22);
        writeSave();
      });
    }

    // menu buttons
    document.querySelectorAll("[data-topic]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        W.Audio.sfxClick();
        state.quizTopic = btn.getAttribute("data-topic");
        writeSave();
        openMenu();
      });
    });
    document.querySelectorAll("[data-player]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        W.Audio.sfxClick();
        state.player = btn.getAttribute("data-player");
        writeSave();
        openMenu();
      });
    });
    $("btnStartStory").addEventListener("click", function () {
      W.Audio.unlock();
      W.Audio.sfxClick();
      resetCampaign();
      startPrologue(0);
    });
    $("btnQuickRun").addEventListener("click", function () {
      W.Audio.unlock();
      W.Audio.sfxClick();
      resetCampaign();
      startLevel(0, true);
    });
    $("btnOpenScores").addEventListener("click", function () {
      W.Audio.sfxClick();
      openLeaderboardModal();
    });
    $("btnOpenGuide").addEventListener("click", function () {
      W.Audio.sfxClick();
      openGuideModal();
    });
    $("btnOpenChapters").addEventListener("click", function () {
      W.Audio.sfxClick();
      openChaptersModal();
    });
  }

  function openLeaderboardModal() {
    const prevMode = state.mode;
    if (state.mode === "run") state.mode = "paused";
    syncControlsVisibility();

    const medals = ["🥇", "🥈", "🥉"];
    const rowsHtml = save.leaderboard.length
      ? save.leaderboard.map(function (item, idx) {
          const rank = medals[idx] || ("#" + (idx + 1));
          const progress = item.level >= 6 ? "Finished All 5 💍" : ("Reached Lv " + item.level);
          return '<div class="lb-row' + (idx === 0 ? ' is-top' : '') + '">' +
            '<span class="lb-rank">' + rank + '</span>' +
            '<span class="lb-info"><b>' + escapeHtml(item.name) + '</b><small>Dr. ' + escapeHtml(item.player) + ' · ' + progress + ' · ' + escapeHtml(item.date || "") + '</small></span>' +
            '<span class="lb-score">★ ' + item.score + '</span>' +
          '</div>';
        }).join("")
      : '<div class="lb-empty">No high scores saved yet!<br>Play a run and save your name to claim 🥇 #1 on the wedding hall of fame.</div>';

    showOverlay(
      '<div class="modal-card">' +
        '<div class="modal-head"><h3>🏆 Wedding High Scores</h3><button type="button" class="icon-close" id="btnCloseLb" aria-label="Close">✕</button></div>' +
        '<div class="lb-list">' + rowsHtml + '</div>' +
        '<div class="action-row">' +
          '<button type="button" class="btn-primary btn-sm" id="btnCloseLbBottom">' + (prevMode === "run" ? "Resume Run" : "Close") + '</button>' +
          (save.leaderboard.length ? '<button type="button" class="btn-ghost btn-sm" id="btnClearLb">Clear Board</button>' : '') +
        '</div>' +
      '</div>'
    );

    function close() {
      W.Audio.sfxClick();
      if (prevMode === "menu") openMenu();
      else if (prevMode === "run") { state.mode = "run"; showOverlay(""); syncControlsVisibility(); }
      else { showOverlay(""); state.mode = prevMode; syncControlsVisibility(); }
    }
    $("btnCloseLb").addEventListener("click", close);
    $("btnCloseLbBottom").addEventListener("click", close);
    if ($("btnClearLb")) {
      $("btnClearLb").addEventListener("click", function () {
        save.leaderboard = [];
        save.bestScore = 0;
        writeSave();
        W.Audio.sfxClick();
        openLeaderboardModal();
      });
    }
  }

  function bindSaveScoreBox(containerId, completedAll) {
    const btn = $(containerId + "Btn");
    const inp = $(containerId + "Input");
    const status = $(containerId + "Status");
    if (!btn || !inp || !status) return;
    btn.addEventListener("click", function () {
      const res = recordHighScore(inp.value, completedAll);
      W.Audio.sfxQuizCorrect();
      btn.disabled = true;
      btn.textContent = "Saved ✓";
      inp.disabled = true;
      const rankTxt = res.rank > 0 ? "Rank #" + res.rank + " on High Scores!" : "Saved!";
      status.innerHTML = '🏆 ' + escapeHtml(res.entry.name) + ' saved — <b>' + rankTxt + '</b>';
    });
  }

  function resetCampaign() {
    state.level = 0;
    state.score = 0;
    state.money = 300;
    state.seenInterludes = {};
  }

  function openGuideModal() {
    const prevMode = state.mode;
    if (state.mode === "run") state.mode = "paused";
    syncControlsVisibility();

    const vehiclesHtml = Object.keys(W.VEHICLES).map(function (k) {
      const v = W.VEHICLES[k];
      const costTag = v.cost === 0 ? '<span class="tag-free">FREE</span>' : '<span class="tag-cost">₹' + v.cost + '</span>';
      const shTag = v.shield > 0 ? '<span class="tag-shield">🛡️×' + v.shield + '</span>' : "";
      return '<div class="guide-item"><span class="g-ico">' + v.icon + '</span><div><b>' + v.name + '</b> ' + costTag + ' ' + shTag + '<small>⚡' + v.mult + '× for ' + v.duration + 's · ' + v.desc + '</small></div></div>';
    }).join("");

    const obsHtml = Object.keys(W.OBSTACLES).map(function (k) {
      const o = W.OBSTACLES[k];
      return '<div class="guide-item"><span class="g-ico">' + o.icon + '</span><div><b>' + o.name + '</b> <span class="tag-pen">-' + o.pen + 's</span><small>' + o.action + ' · ' + o.msg + '</small></div></div>';
    }).join("");

    showOverlay(
      '<div class="modal-card guide-card">' +
        '<div class="modal-head"><h3>📖 How to Play</h3><button type="button" class="icon-close" id="btnCloseGuide" aria-label="Close">✕</button></div>' +
        '<div class="guide-scroll">' +
          '<div class="guide-controls-box">' +
            '<b>Controls:</b> Tap <b>▲ Jump</b> (tap twice to <b>Double Jump!</b>) · Hold <b>▼ Duck</b> (fast-falls in midair &amp; opens an ☂️ umbrella in rain!).<br>' +
            '<b>Keyboard:</b> <code>Space</code> / <code>↑</code> / <code>W</code> Jump · <code>↓</code> / <code>S</code> Duck · <code>P</code> Pause · <code>1-4</code> Quiz.<br>' +
            '<b>Touch Swipe:</b> Swipe ↑ or tap right to jump · Swipe ↓ or tap left to duck.' +
          '</div>' +
          '<h4>Collectibles &amp; Patient Calls</h4>' +
          '<div class="guide-grid">' +
            '<div class="guide-item"><span class="g-ico">🪙</span><div><b>Wedding Coin</b><small>+₹20 cash &amp; builds score combo</small></div></div>' +
            '<div class="guide-item"><span class="g-ico">💍</span><div><b>Sky Ring (▲×2)</b><small>Double-jump only! +₹80, +2s &amp; +120 pts</small></div></div>' +
            '<div class="guide-item"><span class="g-ico">☕</span><div><b>Sulaimani Chai</b><small>+1s extra time &amp; +40 pts</small></div></div>' +
            '<div class="guide-item"><span class="g-ico">🩺</span><div><b>Patient Call Quiz</b><small>Correct: +₹150, +3s, +100 pts · Wrong: -3s</small></div></div>' +
          '</div>' +
          '<h4>Vehicles (Paid rides include Bumper Shields!)</h4>' +
          '<div class="guide-grid">' + vehiclesHtml + '</div>' +
          '<h4>Road Obstacles</h4>' +
          '<div class="guide-grid">' + obsHtml + '</div>' +
        '</div>' +
        '<div class="action-row"><button type="button" class="btn-primary" id="btnCloseGuideBottom">' + (prevMode === "run" ? "Resume Run" : "Got It!") + '</button></div>' +
      '</div>'
    );

    function close() {
      W.Audio.sfxClick();
      if (prevMode === "run") {
        state.mode = "run";
        showOverlay("");
        syncControlsVisibility();
      } else if (prevMode === "menu") {
        openMenu();
      } else {
        showOverlay("");
        state.mode = prevMode;
        syncControlsVisibility();
      }
    }
    $("btnCloseGuide").addEventListener("click", close);
    $("btnCloseGuideBottom").addEventListener("click", close);
  }

  function openChaptersModal() {
    const prevMode = state.mode;
    if (state.mode === "run") state.mode = "paused";
    syncControlsVisibility();

    const rows = W.LEVELS.map(function (L, idx) {
      const st = save.stars[idx] || 0;
      const starStr = "★".repeat(st) + "☆".repeat(3 - st);
      return '<button type="button" class="chapter-row" data-jump-level="' + idx + '">' +
        '<span class="ch-num">' + (idx + 1) + '</span>' +
        '<span class="ch-info"><b>' + L.name + '</b><small>' + L.from + ' → ' + L.to + '</small></span>' +
        '<span class="ch-stars" aria-label="' + st + ' of 3 stars">' + starStr + '</span>' +
      '</button>';
    }).join("");

    showOverlay(
      '<div class="modal-card chapters-card">' +
        '<div class="modal-head"><h3>🗺️ Chapters &amp; Levels</h3><button type="button" class="icon-close" id="btnCloseCh" aria-label="Close">✕</button></div>' +
        '<div class="chapters-list">' +
          '<button type="button" class="chapter-row special" id="chPrologue"><span class="ch-num">📖</span><span class="ch-info"><b>Prologue: How They Met</b><small>MES College · Ward Rounds · Ponnani Beach · Malampuzha</small></span><span class="ch-go">Play →</span></button>' +
          rows +
          '<button type="button" class="chapter-row special" id="chEpilogue"><span class="ch-num">🚆</span><span class="ch-info"><b>Grand Epilogue: Palakkad → Trivandrum</b><small>Nikkah signing, Mehr, Ring &amp; 17-station Kerala Train Ride</small></span><span class="ch-go">Watch →</span></button>' +
        '</div>' +
      '</div>'
    );

    $("btnCloseCh").addEventListener("click", function () {
      W.Audio.sfxClick();
      if (prevMode === "menu") openMenu();
      else if (prevMode === "run") { state.mode = "run"; showOverlay(""); syncControlsVisibility(); }
      else { showOverlay(""); state.mode = prevMode; syncControlsVisibility(); }
    });
    $("chPrologue").addEventListener("click", function () {
      W.Audio.unlock(); W.Audio.sfxClick();
      resetCampaign();
      startPrologue(0);
    });
    $("chEpilogue").addEventListener("click", function () {
      W.Audio.unlock(); W.Audio.sfxClick();
      startEpilogue();
    });
    document.querySelectorAll("[data-jump-level]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        W.Audio.unlock(); W.Audio.sfxClick();
        const idx = parseInt(btn.getAttribute("data-jump-level"), 10);
        state.money = Math.max(300, state.money);
        if (idx > 0) {
          startInterlude(idx);
        } else {
          startLevel(0, true);
        }
      });
    });
  }

  // prologue
  function startPrologue(idx) {
    state.mode = "prologue";
    state.prologueIdx = idx;
    state.sceneTime = 0;
    showOverlay("");
    syncControlsVisibility();
    updateHUD();
    W.Audio.startMusic();
    renderPrologueCaption();
  }

  function renderPrologueCaption() {
    const ch = W.PROLOGUE[state.prologueIdx];
    const isLast = state.prologueIdx >= W.PROLOGUE.length - 1;
    setStatus(
      '<div class="story-box">' +
        '<div class="story-meta"><span>Prologue ' + (state.prologueIdx + 1) + ' / ' + W.PROLOGUE.length + '</span><button type="button" class="link-skip" id="btnSkipPrologue">Skip →</button></div>' +
        '<p class="story-text">' + ch.text + '</p>' +
        '<div class="story-actions">' +
          (state.prologueIdx > 0 ? '<button type="button" class="btn-ghost btn-sm" id="btnPrevPrologue">← Back</button>' : '<span></span>') +
          '<button type="button" class="btn-primary btn-sm" id="btnNextPrologue">' + (isLast ? "Start Level 1 →" : "Next →") + '</button>' +
        '</div>' +
      '</div>'
    );
    $("btnSkipPrologue").addEventListener("click", function () { W.Audio.sfxClick(); startLevel(0, true); });
    if ($("btnPrevPrologue")) {
      $("btnPrevPrologue").addEventListener("click", function () { W.Audio.sfxClick(); startPrologue(state.prologueIdx - 1); });
    }
    $("btnNextPrologue").addEventListener("click", function () {
      W.Audio.sfxClick();
      if (isLast) startLevel(0, true);
      else startPrologue(state.prologueIdx + 1);
    });
  }

  // interludes
  function startInterlude(levelIdx, stepIdx) {
    const data = W.INTERLUDES[levelIdx];
    if (!data) { startLevel(levelIdx, true); return; }
    state.mode = "interlude";
    state.level = levelIdx;
    state.interludeLevel = levelIdx;
    state.interludeStep = stepIdx || 0;
    state.sceneTime = 0;
    state.seenInterludes[levelIdx] = true;
    showOverlay("");
    syncControlsVisibility();
    updateHUD();
    renderInterludeCaption();
  }

  function renderInterludeCaption() {
    const data = W.INTERLUDES[state.interludeLevel];
    const step = data.steps[state.interludeStep];
    const isLast = state.interludeStep >= data.steps.length - 1;
    const L = W.LEVELS[state.interludeLevel];
    setStatus(
      '<div class="story-box">' +
        '<div class="story-meta"><span>' + data.badge + ' · ' + data.title + '</span><button type="button" class="link-skip" id="btnSkipInt">Skip →</button></div>' +
        '<p class="story-text">' + step.text + '</p>' +
        '<div class="story-actions">' +
          '<span></span>' +
          '<button type="button" class="btn-primary btn-sm" id="btnNextInt">' + (isLast ? "Run Level " + (state.interludeLevel + 1) + ": " + L.shortName + " →" : "Next →") + '</button>' +
        '</div>' +
      '</div>'
    );
    $("btnSkipInt").addEventListener("click", function () { W.Audio.sfxClick(); startLevel(state.interludeLevel, true); });
    $("btnNextInt").addEventListener("click", function () {
      W.Audio.sfxClick();
      if (isLast) startLevel(state.interludeLevel, true);
      else startInterlude(state.interludeLevel, state.interludeStep + 1);
    });
  }

  // start level
  function startLevel(levelIdx, skipInterlude) {
    if (levelIdx >= 1 && !skipInterlude && !state.seenInterludes[levelIdx]) {
      startInterlude(levelIdx, 0);
      return;
    }
    const L = W.LEVELS[levelIdx];
    state.level = levelIdx;
    state.mode = "run";
    state.time = 0;
    state.worldX = 0;
    state.dist = 0;
    state.timeLeft = L.time;
    state.levelStartScore = state.score;
    state.levelCoins = 0;
    state.levelQuizzesOk = 0;
    state.levelHits = 0;
    state.combo = 0;
    state.comboTimer = 0;
    state.py = 0;
    state.vy = 0;
    state.jumps = 0;
    state.coyote = 0;
    state.jumpBuffer = 0;
    state.doubleSpin = 0;
    state.duck = false;
    state.duckAutoTimer = 0;
    state.squashX = 1;
    state.squashY = 1;
    state.invuln = 0;
    state.hitType = null;
    state.hitTimer = 0;
    state.shake = 0;
    state.boost = 0;
    state.boostTime = 0;
    state.boostName = "";
    state.shield = 0;
    state.items = [];
    state.obs = [];
    state.parts = [];
    state.floats = [];
    state.distSinceObs = 150;
    state.distSinceVehicle = 0;
    state.distSinceQuiz = 60;
    state.obsCount = 0;

    showOverlay("");
    showBanner("🏁", "Level " + (levelIdx + 1) + ": " + L.name, "gold");
    setStatus(
      '<div class="run-tip"><b>' + L.name + '</b> · Dress code: <i>' + L.dressCode + '</i> · Grab 🪙 coins, ☕ chai &amp; 🩺 quizzes!</div>'
    );
    syncControlsVisibility();
    updateHUD();
    W.Audio.setUrgent(false);
    W.Audio.startMusic();
  }

  // controls
  function triggerJump() {
    if (state.mode !== "run") return;
    W.Audio.unlock();
    state.duck = false;
    state.duckAutoTimer = 0;

    const canFirstJump = state.py <= 2 || state.coyote > 0;
    if (canFirstJump) {
      state.vy = -13.4;
      state.jumps = 1;
      state.coyote = 0;
      state.jumpBuffer = 0;
      state.squashX = 0.84;
      state.squashY = 1.18;
      W.Audio.sfxJump(false);
      burst(state.pxPos, W.DIMS.G + 2, 7, "#fef3c7", "circle");
    } else if (state.jumps < 2) {
      state.vy = -11.3;
      state.jumps = 2;
      state.jumpBuffer = 0;
      state.doubleSpin = 1;
      state.squashX = 0.82;
      state.squashY = 1.22;
      W.Audio.sfxJump(true);
      burst(state.pxPos, W.DIMS.G - state.py, 10, "#facc15", "circle");
    } else {
      // buffer jump before landing
      state.jumpBuffer = 9;
    }
  }

  function setDuck(active, autoMs) {
    if (state.mode !== "run") return;
    W.Audio.unlock();
    state.duck = active;
    if (active && autoMs) {
      state.duckAutoTimer = autoMs / 1000;
    } else if (!active) {
      state.duckAutoTimer = 0;
    }
  }

  function togglePause() {
    if (state.mode === "run") {
      state.mode = "paused";
      W.Audio.stopMusic();
      syncControlsVisibility();
      showOverlay(
        '<div class="modal-card small-card">' +
          '<h3>⏸ Game Paused</h3>' +
          '<p class="muted">Catch your breath before the next ceremony!</p>' +
          '<div class="action-row">' +
            '<button type="button" class="btn-primary" id="btnResume">▶ Resume</button>' +
            '<button type="button" class="btn-gold" id="btnRestartLv">↺ Restart Level</button>' +
          '</div>' +
          '<div class="action-row secondary-row">' +
            '<button type="button" class="btn-ghost" id="btnPauseGuide">📖 Guide</button>' +
            '<button type="button" class="btn-ghost" id="btnPauseMenu">🏠 Menu</button>' +
          '</div>' +
        '</div>'
      );
      $("btnResume").addEventListener("click", function () { W.Audio.sfxClick(); togglePause(); });
      $("btnRestartLv").addEventListener("click", function () { W.Audio.sfxClick(); startLevel(state.level, true); });
      $("btnPauseGuide").addEventListener("click", function () { W.Audio.sfxClick(); openGuideModal(); });
      $("btnPauseMenu").addEventListener("click", function () { W.Audio.sfxClick(); openMenu(); });
    } else if (state.mode === "paused") {
      state.mode = "run";
      showOverlay("");
      W.Audio.startMusic();
      syncControlsVisibility();
    }
  }

  // quiz modal (Fisher-Yates shuffled deck + shuffled options + anti-repeat stem check)
  function pickQuiz() {
    let topic = state.quizTopic;
    if (topic === "Non-Medico") {
      const pool = ["Kerala", "Sports", "General Knowledge"];
      topic = pool[cryptoRandInt(pool.length)];
    } else if (topic === "All") {
      const pool = ["Medico", "Kerala", "Sports", "General Knowledge", "Wedding"];
      topic = pool[cryptoRandInt(pool.length)];
    }
    const bank = W.QUIZ_BANK[topic] || W.QUIZ_BANK.Kerala;
    let deck = Array.isArray(state.quizDecks[topic])
      ? state.quizDecks[topic].filter(function (idx) { return Number.isInteger(idx) && idx >= 0 && idx < bank.length; })
      : [];
    if (!deck.length) {
      deck = [];
      for (let i = 0; i < bank.length; i++) deck.push(i);
      shuffleArray(deck);
    }
    state.quizDecks[topic] = deck;

    // avoid back-to-back questions with the exact same template stem (e.g. two "district?" in a row)
    let pickPos = deck.length - 1;
    if (state.lastQuizStem && deck.length > 1) {
      for (let k = deck.length - 1; k >= Math.max(0, deck.length - 12); k--) {
        const cand = bank[deck[k]];
        if (cand && questionStem(cand.q) !== state.lastQuizStem) {
          pickPos = k;
          break;
        }
      }
    }
    const qIdx = deck.splice(pickPos, 1)[0];
    saveQuizDecks();

    const rawQ = bank[qIdx] || bank[0];
    state.lastQuizStem = questionStem(rawQ.q);

    // shuffle answer option positions so the correct answer is evenly spread across A/B/C/D
    const tagged = rawQ.o.map(function (text, idx) { return { text: text, ok: idx === rawQ.a }; });
    shuffleArray(tagged);
    const shuffledQ = {
      q: rawQ.q,
      o: tagged.map(function (item) { return item.text; }),
      a: tagged.findIndex(function (item) { return item.ok; })
    };
    return { topic: topic, q: shuffledQ };
  }

  function openQuiz() {
    state.mode = "quiz";
    state.duck = false;
    syncControlsVisibility();
    W.Audio.sfxQuizOpen();

    const picked = pickQuiz();
    state.activeQuiz = picked;
    const q = picked.q;
    const labels = ["A", "B", "C", "D"];

    showOverlay(
      '<div class="modal-card quiz-card">' +
        '<div class="quiz-head"><span class="pill-maroon">🩺 Patient Call</span><span class="pill-gold">' + picked.topic + '</span></div>' +
        '<h3 class="quiz-q">' + escapeHtml(q.q) + '</h3>' +
        '<p class="quiz-stakes">Correct: <b>+₹150 · +3s · +100 pts</b> &nbsp;|&nbsp; Wrong: <b>-3s</b></p>' +
        '<div class="quiz-opts">' +
          q.o.map(function (opt, idx) {
            return '<button type="button" class="quiz-opt" data-ans="' + idx + '"><span class="opt-key">' + labels[idx] + '</span><span>' + escapeHtml(opt) + '</span></button>';
          }).join("") +
        '</div>' +
        '<div class="quiz-feedback" id="quizFeedback"></div>' +
      '</div>'
    );

    document.querySelectorAll("[data-ans]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        answerQuiz(parseInt(btn.getAttribute("data-ans"), 10));
      });
    });
  }

  function answerQuiz(choiceIdx) {
    if (state.mode !== "quiz" || !state.activeQuiz) return;
    const q = state.activeQuiz.q;
    const ok = choiceIdx === q.a;
    state.activeQuiz = null;

    document.querySelectorAll(".quiz-opt").forEach(function (btn, idx) {
      btn.disabled = true;
      if (idx === q.a) btn.classList.add("is-correct");
      else if (idx === choiceIdx && !ok) btn.classList.add("is-wrong");
    });

    const fb = $("quizFeedback");
    if (ok) {
      state.money += 150;
      state.timeLeft += 3;
      state.score += 100;
      state.levelQuizzesOk++;
      state.combo++;
      state.comboTimer = 4.5;
      W.Audio.sfxQuizCorrect();
      fb.innerHTML = '<span class="fb-ok">✓ Spot on, Doctor! +₹150 · +3s · +100 pts</span>';
    } else {
      state.timeLeft = Math.max(1, state.timeLeft - 3);
      state.combo = 0;
      W.Audio.sfxQuizWrong();
      fb.innerHTML = '<span class="fb-bad">✗ Not quite! Correct: <b>' + escapeHtml(q.o[q.a]) + '</b> (-3s)</span>';
    }
    updateHUD();

    setTimeout(function () {
      if (state.mode !== "quiz") return;
      state.mode = "run";
      state.invuln = 60; // brief grace period
      showOverlay("");
      syncControlsVisibility();
      if (ok) burst(state.pxPos, W.DIMS.G - 60, 18, "#22c55e", "circle");
    }, 1250);
  }

  // spawners
  function spawnObstacleAndArc() {
    const CW = W.DIMS.W;
    const r = Math.random();
    let type = "hole";
    if (r < 0.24) type = "hole";
    else if (r < 0.48) type = "sign";
    else if (r < 0.66) type = "light";
    else if (r < 0.84) type = "cow";
    else type = "rain";

    state.obsCount++;
    const showHint = state.level === 0 && state.obsCount <= 6;
    const o = {
      x: CW + 46,
      type: type,
      w: type === "hole" ? 56 + Math.random() * 16 : 54,
      cleared: false,
      hit: false,
      hitTimer: 0,
      hint: showHint
    };
    state.obs.push(o);

    // coin arc
    const isDuck = type === "sign" || type === "rain";
    if (Math.random() < 0.78) {
      const collectPool = ["coin", "coin", "coin", "jasmine", "laddu"];
      const kind = Math.random() < 0.14 ? "chai" : collectPool[Math.floor(Math.random() * collectPool.length)];
      const cfg = W.COLLECTIBLES[kind];
      if (isDuck) {
        // low coins for ducking
        for (let i = 0; i < 3; i++) {
          state.items.push({
            x: o.x - 10 + i * 32,
            offsetY: 22,
            icon: i === 1 ? cfg.icon : W.COLLECTIBLES.coin.icon,
            kind: i === 1 ? kind : "coin",
            category: "collect"
          });
        }
      } else {
        // jump arc coins (or high double-jump sky treasure!)
        if (Math.random() < 0.38) {
          // double-jump-only high sky reward (offsetY 230..238 is unreachable on a single jump)
          state.items.push({ x: o.x - 22, offsetY: 165, icon: W.COLLECTIBLES.coin.icon, kind: "coin", category: "collect" });
          state.items.push({ x: o.x + 18, offsetY: 234, icon: W.COLLECTIBLES.skyring.icon, kind: "skyring", category: "collect", skyOnly: true });
          state.items.push({ x: o.x + 56, offsetY: 165, icon: W.COLLECTIBLES.coin.icon, kind: "coin", category: "collect" });
        } else {
          const arcHeights = [72, 118, 72];
          for (let i = 0; i < 3; i++) {
            state.items.push({
              x: o.x - 14 + i * 34,
              offsetY: arcHeights[i],
              icon: i === 1 ? cfg.icon : W.COLLECTIBLES.coin.icon,
              kind: i === 1 ? kind : "coin",
              category: "collect"
            });
          }
        }
      }
    }
  }

  function spawnVehicle() {
    const CW = W.DIMS.W;
    const pool = ["Cycle", "Skateboard", "Bus", "Bus", "Auto", "Taxi"];
    const name = pool[Math.floor(Math.random() * pool.length)];
    const v = W.VEHICLES[name];
    state.items.push({
      x: CW + 44,
      offsetY: Math.random() < 0.55 ? 44 : 134,
      icon: v.icon,
      kind: name,
      cost: v.cost,
      category: "vehicle"
    });
  }

  function spawnQuizPickup() {
    const CW = W.DIMS.W;
    const isSky = Math.random() < 0.35;
    state.items.push({
      x: CW + 44,
      offsetY: isSky ? 228 : (Math.random() < 0.55 ? 128 : 48),
      icon: "🩺",
      kind: "Patient",
      category: "quiz",
      skyOnly: isSky
    });
  }

  // physics tick
  function updateRun(dt) {
    const L = W.LEVELS[state.level];
    const G = W.DIMS.G;

    state.time += dt;
    state.timeLeft -= dt / 60;

    // speed
    if (state.boost > 0) {
      state.boostTime -= dt / 60;
      if (state.boostTime <= 0) {
        state.boost = 0;
        state.boostTime = 0;
        state.boostName = "";
        state.shield = 0;
      }
    }

    const eff = L.baseSpeed * (state.boost > 0 ? state.boost : 1);
    state.worldX += eff * dt;
    state.dist += (eff * dt) / 7.2;

    // boost trail
    if (state.boost > 0 && Math.random() < 0.35 * dt) {
      state.parts.push({
        x: state.pxPos - 36,
        y: G - state.py - 8,
        vx: -3 - Math.random() * 2.5,
        vy: (Math.random() - 0.5) * 1.6,
        l: 18,
        maxL: 18,
        c: state.boostName === "Taxi" ? "#93c5fd" : "#facc15",
        size: 5,
        shape: "circle"
      });
    }

    // swipe duck timer
    if (state.duckAutoTimer > 0) {
      state.duckAutoTimer -= dt / 60;
      if (state.duckAutoTimer <= 0) {
        state.duck = false;
        state.duckAutoTimer = 0;
      }
    }

    // combo timer
    if (state.comboTimer > 0) {
      state.comboTimer -= dt / 60;
      if (state.comboTimer <= 0) state.combo = 0;
    }

    // banner timer
    if (state.banner && state.banner.timer > 0) {
      state.banner.timer -= dt;
    }

    // jump physics
    const wasAir = state.py > 0;
    const grav = (state.duck && state.py > 0) ? 1.75 : 0.68;
    state.vy += grav * dt;
    state.py -= state.vy * dt;

    if (state.py <= 0) {
      if (wasAir && state.vy > 4) {
        state.squashX = 1.2;
        state.squashY = 0.82;
        burst(state.pxPos, G + 4, 5, "#e7d8b7", "circle");
      }
      state.py = 0;
      state.vy = 0;
      state.jumps = 0;
      state.coyote = 6;
      if (state.jumpBuffer > 0) {
        triggerJump();
      }
    } else if (state.coyote > 0) {
      state.coyote -= dt;
    }

    if (state.jumpBuffer > 0) state.jumpBuffer -= dt;

    // ease squash
    state.squashX += (1 - state.squashX) * Math.min(1, 0.18 * dt);
    state.squashY += (1 - state.squashY) * Math.min(1, 0.18 * dt);

    if (state.invuln > 0) state.invuln = Math.max(0, state.invuln - dt);
    if (state.hitTimer > 0) {
      state.hitTimer = Math.max(0, state.hitTimer - dt);
      if (state.hitTimer <= 0) state.hitType = null;
    }
    if (state.doubleSpin > 0) state.doubleSpin = Math.max(0, state.doubleSpin - dt * 0.065);
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 0.8);

    // spawn obstacles and items
    const prog = state.dist / L.goal;
    if (prog < 0.87) {
      state.distSinceObs += eff * dt;
      state.distSinceVehicle += eff * dt;
      state.distSinceQuiz += eff * dt;

      const minGap = Math.max(295, eff * 64) - state.level * 9;
      if (state.distSinceObs >= minGap) {
        state.distSinceObs = -Math.random() * 90;
        spawnObstacleAndArc();
      }
      if (state.distSinceVehicle >= 1140) {
        state.distSinceVehicle = -Math.random() * 220;
        spawnVehicle();
      }
      if (state.distSinceQuiz >= 920) {
        state.distSinceQuiz = -Math.random() * 180;
        spawnQuizPickup();
      }
    }

    // items
    const playerCenterY = G - state.py - (state.duck && state.py === 0 ? 28 : 44);
    state.items = state.items.filter(function (it) {
      it.x -= eff * dt;
      const itemY = G - it.offsetY;
      const dx = Math.abs(it.x - state.pxPos);
      const dy = Math.abs(itemY - playerCenterY);
      const hitW = state.boost > 0 ? 44 : 32;
      const hitH = it.category === "collect" ? 36 : 42;

      if (dx < hitW && dy < hitH) {
        if (it.category === "collect") {
          const cfg = W.COLLECTIBLES[it.kind];
          state.combo++;
          state.comboTimer = 4.5;
          const mult = 1 + Math.min(3, Math.floor(state.combo / 3));
          const pts = cfg.points * mult;
          state.score += pts;
          if (cfg.cash) {
            state.money += cfg.cash;
            state.levelCoins++;
          }
          if (cfg.time) {
            state.timeLeft += cfg.time;
            W.Audio.sfxChai();
          } else {
            W.Audio.sfxCoin(state.combo);
          }
          const pop = it.kind === "skyring"
            ? "+₹80 · +2s! 💍"
            : (cfg.cash ? "+₹" + cfg.cash : (cfg.time ? "+1s Chai!" : "+" + pts));
          floatText(it.x, itemY - 16, pop, cfg.color);
          burst(it.x, itemY, it.skyOnly ? 16 : 7, cfg.color, "circle");
        } else if (it.category === "quiz") {
          burst(it.x, itemY, 16, "#ef4444", "circle");
          openQuiz();
        } else if (it.category === "vehicle") {
          const v = W.VEHICLES[it.kind];
          if (state.money < v.cost) {
            W.Audio.sfxNoCash();
            floatText(it.x, itemY - 20, "Need ₹" + v.cost + "!", "#dc2626");
            showBanner("💸", "Need ₹" + v.cost + " for " + v.name + " — collect coins or 🩺!", "warn");
          } else {
            state.money -= v.cost;
            state.boost = v.mult;
            state.boostTime = v.duration;
            state.boostMaxTime = v.duration;
            state.boostName = it.kind;
            state.shield = v.shield;
            state.score += 60;
            W.Audio.sfxVehicle(it.kind);
            burst(it.x, itemY, 24, "#facc15", "rect");
            const shText = v.shield > 0 ? " + " + v.shield + " Shield!" : "";
            showBanner(v.icon, v.name + " x" + v.mult + shText, "gold");
            floatText(state.pxPos, G - state.py - 88, v.name + "!", "#a87b24");
          }
        }
        return false;
      }
      return it.x > -60;
    });

    // obstacles
    state.obs = state.obs.filter(function (o) {
      o.x -= eff * dt;
      if (o.hitTimer > 0) o.hitTimer = Math.max(0, o.hitTimer - dt);

      // pass bonus
      if (!o.cleared && !o.hit && o.x + o.w < state.pxPos - 24) {
        o.cleared = true;
        state.score += 20;
        if (state.level === 0 || Math.random() < 0.45) {
          floatText(state.pxPos + 16, G - state.py - 74, "+20", "#046a4a");
        }
      }

      if (!o.hit && o.x > 14 && o.x < W.DIMS.W - 10) {
        let hit = false;
        const p = state.pxPos;
        if (o.type === "hole") {
          hit = o.x + 8 < p + 12 && o.x + o.w - 8 > p - 12 && state.py < 12;
        } else if (o.type === "rain") {
          // duck with umbrella underneath, or double-jump cleanly over the cloud (py >= 158)
          hit = Math.abs(o.x + 28 - p) < 24 && !(state.duck && state.py <= 10) && state.py < 158;
        } else if (o.type === "sign") {
          // duck under the low branch, or double-jump cleanly over the treetop (py >= 154)
          hit = Math.abs(o.x + 28 - p) < 24 && !(state.duck && state.py <= 10) && state.py < 154;
        } else if (o.type === "light") {
          hit = Math.abs(o.x + 26 - p) < 22 && state.py < 52;
        } else if (o.type === "cow") {
          hit = Math.abs(o.x + 28 - p) < 24 && state.py < 42;
        }

        if (hit && state.invuln <= 0) {
          o.hit = true;
          o.hitTimer = 28;
          if (state.shield > 0) {
            // shield hit
            state.shield--;
            state.invuln = 60;
            state.shake = 7;
            W.Audio.sfxShieldBreak();
            burst(state.pxPos + 24, G - state.py - 34, 22, "#38bdf8", "rect");
            showBanner("🛡️", "Bumper Shield absorbed the hit!", "gold");
            floatText(state.pxPos, G - state.py - 92, "SHIELD SAVED!", "#0284c7");
          } else {
            const cfg = W.OBSTACLES[o.type];
            state.invuln = 62;
            state.hitType = o.type;
            state.hitTimer = 34;
            state.shake = 12;
            state.timeLeft -= cfg.pen;
            state.boost = 0;
            state.boostTime = 0;
            state.boostName = "";
            state.combo = 0;
            state.levelHits++;
            W.Audio.sfxHit();

            // hit particles
            if (o.type === "sign") {
              burst(state.pxPos + 10, G - 76, 16, "#16a34a", "leaf");
              burst(state.pxPos + 6, G - 76, 8, "#facc15", "circle");
            } else if (o.type === "hole") {
              burst(state.pxPos, G + 4, 14, "#78350f", "circle");
              burst(state.pxPos, G + 2, 10, "#38bdf8", "circle");
            } else if (o.type === "rain") {
              burst(state.pxPos, G - 60, 18, "#38bdf8", "circle");
            } else if (o.type === "light") {
              burst(state.pxPos - 10, G, 14, "#e2e8f0", "circle");
            } else {
              burst(state.pxPos, G - state.py - 40, 16, "#5e101c", "rect");
            }

            showBanner(cfg.icon, cfg.msg + " (-" + cfg.pen + "s)", "warn");
            floatText(state.pxPos, G - state.py - 104, "-" + cfg.pen + "s", "#dc2626");
          }
        }
      }
      return o.x > -110;
    });

    // particles & popups
    state.parts = state.parts.filter(function (p) {
      p.x += (p.vx - eff * 0.35) * dt;
      p.y += p.vy * dt;
      p.vy += 0.2 * dt;
      p.l -= dt;
      return p.l > 0;
    });
    state.floats = state.floats.filter(function (f) {
      f.y -= 0.9 * dt;
      f.l -= dt;
      return f.l > 0;
    });

    W.Audio.setUrgent(state.timeLeft <= 10);
    updateHUD();

    if (state.dist >= L.goal) {
      handleLevelDone();
    } else if (state.timeLeft <= 0) {
      handleGameOver();
    }
  }

  // level complete
  function handleLevelDone() {
    state.mode = "levelDone";
    state.sceneTime = 0;
    W.Audio.setUrgent(false);
    W.Audio.sfxLevelWin();
    syncControlsVisibility();

    const leftSec = Math.max(0, Math.ceil(state.timeLeft));
    const timeBonus = leftSec * 25;
    const perfectBonus = state.levelHits === 0 ? 150 : 0;
    state.score += timeBonus + perfectBonus;

    // star rating
    let stars = 1;
    if (leftSec >= 8 || state.levelHits <= 1) stars = 2;
    if (leftSec >= 14 && state.levelHits <= 1) stars = 3;
    if (state.levelHits === 0 && leftSec >= 8) stars = 3;

    if (stars > (save.stars[state.level] || 0)) save.stars[state.level] = stars;
    if (state.score > save.bestScore) save.bestScore = state.score;
    writeSave();
    updateHUD();

    const isFinalLevel = state.level >= W.LEVELS.length - 1;
    const starRow = "⭐".repeat(stars) + "☆".repeat(3 - stars);
    const L = W.LEVELS[state.level];
    const saveBoxHtml = isFinalLevel
      ? '<div class="save-score-box">' +
          '<label class="section-label" for="winSaveInput">🏆 Save Your Final Score</label>' +
          '<div class="name-input-row">' +
            '<input id="winSaveInput" class="name-input" type="text" maxlength="22" placeholder="Your name..." value="' + escapeHtml(save.guestName) + '" />' +
            '<button type="button" class="btn-gold btn-sm" id="winSaveBtn">Save 🏆</button>' +
          '</div>' +
          '<div class="save-status" id="winSaveStatus"></div>' +
        '</div>'
      : "";

    showOverlay(
      '<div class="modal-card win-card">' +
        '<span class="pill-gold">Venue Reached!</span>' +
        '<h3>' + L.shortName + ' Complete!</h3>' +
        '<div class="star-display">' + starRow + '</div>' +
        '<div class="stats-grid">' +
          '<div><small>Time Left</small><b>' + leftSec + 's (+' + timeBonus + ')</b></div>' +
          '<div><small>Cash</small><b>₹' + state.money + '</b></div>' +
          '<div><small>Score</small><b>' + state.score + '</b></div>' +
        '</div>' +
        (perfectBonus > 0 ? '<p class="perfect-line">✨ Flawless Run! Zero obstacles hit (+150 pts)</p>' : '') +
        saveBoxHtml +
        '<div class="action-row">' +
          (isFinalLevel
            ? '<button type="button" class="btn-primary" id="btnWatchEpilogue">💍 Watch Nikkah &amp; Train Epilogue →</button>'
            : '<button type="button" class="btn-primary" id="btnNextLevel">Next: ' + W.LEVELS[state.level + 1].shortName + ' →</button>') +
          '<button type="button" class="btn-ghost" id="btnReplayLv">↺ Replay</button>' +
        '</div>' +
      '</div>'
    );

    if (isFinalLevel) {
      bindSaveScoreBox("winSave", true);
      $("btnWatchEpilogue").addEventListener("click", function () {
        W.Audio.sfxClick();
        startEpilogue();
      });
    } else {
      $("btnNextLevel").addEventListener("click", function () {
        W.Audio.sfxClick();
        startLevel(state.level + 1, false);
      });
    }
    $("btnReplayLv").addEventListener("click", function () {
      W.Audio.sfxClick();
      startLevel(state.level, true);
    });
  }

  function handleGameOver() {
    state.mode = "gameOver";
    W.Audio.setUrgent(false);
    W.Audio.sfxGameOver();
    syncControlsVisibility();

    if (state.score > save.bestScore) {
      save.bestScore = state.score;
      writeSave();
    }

    const L = W.LEVELS[state.level];
    const pct = Math.round((state.dist / L.goal) * 100);
    const saveBoxHtml = state.score > 0
      ? '<div class="save-score-box">' +
          '<label class="section-label" for="loseSaveInput">🏆 Save Score (★ ' + state.score + ')</label>' +
          '<div class="name-input-row">' +
            '<input id="loseSaveInput" class="name-input" type="text" maxlength="22" placeholder="Your name..." value="' + escapeHtml(save.guestName) + '" />' +
            '<button type="button" class="btn-gold btn-sm" id="loseSaveBtn">Save 🏆</button>' +
          '</div>' +
          '<div class="save-status" id="loseSaveStatus"></div>' +
        '</div>'
      : "";

    showOverlay(
      '<div class="modal-card lose-card">' +
        '<span class="pill-maroon">⏰ Out of Time!</span>' +
        '<h3>' + L.shortName + ' Started Without ' + state.player + '!</h3>' +
        '<p class="muted">You made it <b>' + pct + '%</b> of the way to ' + L.to + '.<br>Tip: Grab <b>🚲/🛹/🚌</b> for speed bursts, ☕ Chai for +1s, and answer <b>🩺 Patient Calls</b> for +3s &amp; ₹150!</p>' +
        saveBoxHtml +
        '<div class="action-row">' +
          '<button type="button" class="btn-primary" id="btnRetryLv">↺ Try Again</button>' +
          '<button type="button" class="btn-ghost" id="btnLoseScores">🏆 High Scores</button>' +
          '<button type="button" class="btn-gold" id="btnBackMenu">🏠 Menu</button>' +
        '</div>' +
      '</div>'
    );
    if (state.score > 0) bindSaveScoreBox("loseSave", false);
    $("btnRetryLv").addEventListener("click", function () { W.Audio.sfxClick(); startLevel(state.level, true); });
    $("btnLoseScores").addEventListener("click", function () { W.Audio.sfxClick(); openLeaderboardModal(); });
    $("btnBackMenu").addEventListener("click", function () { W.Audio.sfxClick(); openMenu(); });
  }

  // epilogue
  function startEpilogue() {
    state.mode = "epilogue";
    state.sceneTime = 0;
    state.epilogueDone = false;
    showOverlay("");
    syncControlsVisibility();
    W.Audio.setUrgent(false);
    W.Audio.startMusic();
    renderEpilogueBar();
  }

  function renderEpilogueBar() {
    const caption = W.Scenes.getEpilogueCaption(state.sceneTime);
    if (!state.epilogueDone) {
      setStatus(
        '<div class="story-box">' +
          '<div class="story-meta"><span>🚆 Grand Epilogue · Palakkad → Trivandrum</span><button type="button" class="link-skip" id="btnSkipEpi">Skip to Finale →</button></div>' +
          '<p class="story-text" id="epiCaption">' + caption + '</p>' +
        '</div>'
      );
      $("btnSkipEpi").addEventListener("click", function () {
        W.Audio.sfxClick();
        state.sceneTime = W.Scenes.EPILOGUE_END_T;
        finishEpilogue();
      });
    }
  }

  function finishEpilogue() {
    if (state.epilogueDone) return;
    state.epilogueDone = true;
    W.Audio.sfxLevelWin();
    const totalStars = save.stars.reduce(function (a, b) { return a + b; }, 0);
    setStatus(
      '<div class="story-box finale-box">' +
        '<p class="story-text">🎉 <b>Patient Discharged to Married Life!</b> ' + state.player + ' reached every venue on time · Score: <b>' + state.score + '</b> · Stars: <b>' + totalStars + '/15</b></p>' +
        '<div class="action-row">' +
          '<button type="button" class="btn-primary btn-sm" id="btnShareFinal">📲 Share</button>' +
          '<button type="button" class="btn-gold btn-sm" id="btnScoresFinal">🏆 High Scores</button>' +
          '<button type="button" class="btn-ghost btn-sm" id="btnPlayAgainFinal">▶ Play Again</button>' +
          '<a class="btn-ghost btn-sm" href="index.html">💌 Invite</a>' +
        '</div>' +
      '</div>'
    );
    $("btnShareFinal").addEventListener("click", shareScore);
    $("btnScoresFinal").addEventListener("click", function () { W.Audio.sfxClick(); openLeaderboardModal(); });
    $("btnPlayAgainFinal").addEventListener("click", function () { W.Audio.sfxClick(); openMenu(); });
  }

  function shareScore() {
    const totalStars = save.stars.reduce(function (a, b) { return a + b; }, 0);
    const text = "I played Late for the Wedding as Dr. " + state.player + " and scored " + state.score + " pts (" + totalStars + "/15 ⭐)! Dr. Megha Aisha weds Dr. Mohammed Afzal A · 21–26 Jan 2027.";
    if (navigator.share) {
      navigator.share({ title: "Megha & Afzal: Late for the Wedding", text: text, url: location.href }).catch(function () {});
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + location.href), "_blank", "noopener");
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  // main loop
  function tick(ts) {
    rafId = requestAnimationFrame(tick);
    if (!lastTs) lastTs = ts;
    const rawDt = (ts - lastTs) / 16.6667;
    lastTs = ts;
    const dt = Math.max(0.25, Math.min(rawDt, 2.2));

    ctx = W.Renderer.setupHiDPI(canvas);

    if (state.mode === "run") {
      updateRun(dt);
      W.Renderer.renderRunFrame(ctx, state);
    } else if (state.mode === "paused" || state.mode === "quiz" || state.mode === "gameOver") {
      W.Renderer.renderRunFrame(ctx, state);
    } else if (state.mode === "menu") {
      state.time += dt * 0.6;
      state.worldX += 1.4 * dt;
      W.Renderer.drawBackground(ctx, { level: 0, time: state.time, worldX: state.worldX, dist: 0, storyBg: true });
    } else if (state.mode === "prologue") {
      state.sceneTime += dt;
      const ch = W.PROLOGUE[state.prologueIdx] || W.PROLOGUE[0];
      W.Scenes.drawPrologueScene(ctx, ch.scene, state.sceneTime);
    } else if (state.mode === "interlude") {
      state.sceneTime += dt;
      const data = W.INTERLUDES[state.interludeLevel];
      const step = data.steps[state.interludeStep];
      W.Scenes.drawInterludeScene(ctx, step.scene, state.sceneTime);
    } else if (state.mode === "levelDone") {
      state.sceneTime += dt;
      W.Scenes.drawVenueStage(ctx, state.level, state.sceneTime);
    } else if (state.mode === "epilogue") {
      state.sceneTime += dt;
      W.Scenes.drawEpilogue(ctx, state.sceneTime);
      updateHUD();
      const capEl = $("epiCaption");
      if (capEl && !state.epilogueDone) {
        const nextCap = W.Scenes.getEpilogueCaption(state.sceneTime);
        if (capEl.innerHTML !== nextCap) capEl.innerHTML = nextCap;
      }
      if (!state.epilogueDone && state.sceneTime >= W.Scenes.EPILOGUE_END_T) {
        finishEpilogue();
      }
    }
  }

  // init & input
  function init() {
    canvas = $("gameCanvas");
    ctx = W.Renderer.setupHiDPI(canvas);

    // sound toggle
    const soundBtn = $("soundBtn");
    function syncSoundBtn() {
      const on = W.Audio.isEnabled();
      soundBtn.textContent = on ? "🔊" : "🔇";
      soundBtn.setAttribute("aria-label", on ? "Mute sound" : "Unmute sound");
    }
    syncSoundBtn();
    soundBtn.addEventListener("click", function () {
      W.Audio.toggle();
      syncSoundBtn();
    });

    $("scoresBtn").addEventListener("click", function () { W.Audio.sfxClick(); openLeaderboardModal(); });
    $("chaptersBtn").addEventListener("click", function () { W.Audio.sfxClick(); openChaptersModal(); });
    $("guideBtn").addEventListener("click", function () { W.Audio.sfxClick(); openGuideModal(); });
    $("pauseBtn").addEventListener("click", function () { W.Audio.sfxClick(); togglePause(); });
    // fullscreen toggle + auto-fullscreen on mobile tap
    let userExitedFullscreen = false;
    function getFullscreenEl() {
      return document.fullscreenElement || document.webkitFullscreenElement || null;
    }
    function requestGameFullscreen() {
      const el = document.documentElement;
      const fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!fn || getFullscreenEl()) return;
      try {
        const res = fn.call(el, { navigationUI: "hide" });
        if (res && typeof res.catch === "function") res.catch(function () {});
      } catch (e) {
        try {
          const res2 = fn.call(el);
          if (res2 && typeof res2.catch === "function") res2.catch(function () {});
        } catch (e2) {}
      }
    }
    function exitGameFullscreen() {
      const fn = document.exitFullscreen || document.webkitExitFullscreen;
      if (!fn || !getFullscreenEl()) return;
      try {
        const res = fn.call(document);
        if (res && typeof res.catch === "function") res.catch(function () {});
      } catch (e) {}
    }
    function syncFsBtn() {
      const active = !!getFullscreenEl();
      const btn = $("fsBtn");
      if (!btn) return;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-label", active ? "Exit fullscreen" : "Enter fullscreen");
      btn.title = active ? "Exit fullscreen" : "Fullscreen";
    }
    document.addEventListener("fullscreenchange", syncFsBtn);
    document.addEventListener("webkitfullscreenchange", syncFsBtn);
    syncFsBtn();

    $("fsBtn").addEventListener("click", function () {
      W.Audio.sfxClick();
      if (!getFullscreenEl()) {
        userExitedFullscreen = false;
        requestGameFullscreen();
      } else {
        userExitedFullscreen = true;
        exitGameFullscreen();
      }
    });

    function maybeAutoFullscreen(e) {
      if (userExitedFullscreen || getFullscreenEl()) return;
      const isMobile = window.innerWidth < 900 || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
      if (!isMobile) return;
      const target = e && e.target;
      if (target && target.closest && target.closest("input, textarea, select, a, #fsBtn")) return;
      requestGameFullscreen();
    }
    window.addEventListener("pointerdown", maybeAutoFullscreen);
    window.addEventListener("click", maybeAutoFullscreen);

    // touch buttons
    const jumpBtn = $("jumpBtn");
    const duckBtn = $("duckBtn");
    jumpBtn.addEventListener("pointerdown", function (e) { e.preventDefault(); triggerJump(); });
    duckBtn.addEventListener("pointerdown", function (e) { e.preventDefault(); setDuck(true, 0); });
    duckBtn.addEventListener("pointerup", function () { setDuck(false); });
    duckBtn.addEventListener("pointercancel", function () { setDuck(false); });
    duckBtn.addEventListener("pointerleave", function () { setDuck(false); });

    // tap & swipe gestures
    let touchStartY = null;
    let touchStartX = null;
    let swiped = false;

    canvas.addEventListener("pointerdown", function (e) {
      if (state.mode !== "run") return;
      e.preventDefault();
      touchStartY = e.clientY;
      touchStartX = e.clientX;
      swiped = false;
    });

    canvas.addEventListener("pointermove", function (e) {
      if (state.mode !== "run" || touchStartY === null || swiped) return;
      const dy = e.clientY - touchStartY;
      if (dy < -24) {
        swiped = true;
        triggerJump();
      } else if (dy > 24) {
        swiped = true;
        setDuck(true, 460);
      }
    });

    canvas.addEventListener("pointerup", function (e) {
      if (state.mode !== "run" || touchStartX === null) return;
      if (!swiped) {
        const rect = canvas.getBoundingClientRect();
        if (e.clientX - rect.left < rect.width * 0.42) setDuck(true, 460);
        else triggerJump();
      }
      touchStartY = null;
      touchStartX = null;
    });

    // keyboard controls
    window.addEventListener("keydown", function (e) {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (state.mode === "quiz") {
        const idx = ["1", "2", "3", "4"].indexOf(e.key);
        if (idx !== -1) { e.preventDefault(); answerQuiz(idx); }
        return;
      }
      if (e.code === "KeyP" || e.code === "Escape") {
        if (state.mode === "run" || state.mode === "paused") {
          e.preventDefault();
          togglePause();
        }
        return;
      }
      if (e.code === "KeyM") {
        W.Audio.toggle();
        syncSoundBtn();
        return;
      }
      if (state.mode !== "run") return;
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        if (!e.repeat) triggerJump();
      } else if (e.code === "ArrowDown" || e.code === "KeyS") {
        e.preventDefault();
        setDuck(true, 0);
      }
    });

    window.addEventListener("keyup", function (e) {
      if (e.code === "ArrowDown" || e.code === "KeyS") {
        setDuck(false);
      }
    });

    // pause on tab switch
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && state.mode === "run") {
        togglePause();
      }
    });

    openMenu();
    rafId = requestAnimationFrame(tick);
  }

  W.Engine = { init: init, openMenu: openMenu };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window.WeddingGame = window.WeddingGame || {});
