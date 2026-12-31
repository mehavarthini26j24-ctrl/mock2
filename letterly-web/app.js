(() => {
  "use strict";

  const CATEGORIES = [
    { id: "all", name: "Mixed Fun", emoji: "🌈", color: "#ff6b6b" },
    { id: "animals", name: "Animals", emoji: "🦁", color: "#ff9f1c" },
    { id: "food", name: "Fruits & Food", emoji: "🍎", color: "#2ec4b6" },
    { id: "nature", name: "Nature", emoji: "🌳", color: "#38b000" },
    { id: "school", name: "School", emoji: "📚", color: "#3a86ff" },
    { id: "home", name: "Everyday", emoji: "🏠", color: "#8338ec" },
  ];

  const WORDS = [
    // Animals
    { word: "CAT", emoji: "🐱", category: "animals", hint: "A furry pet that says meow." },
    { word: "DOG", emoji: "🐶", category: "animals", hint: "A friendly pet that loves to fetch." },
    { word: "DUCK", emoji: "🦆", category: "animals", hint: "A water bird that says quack." },
    { word: "FROG", emoji: "🐸", category: "animals", hint: "A green hopper that lives near ponds." },
    { word: "LION", emoji: "🦁", category: "animals", hint: "The big cat with a golden mane." },
    { word: "BEAR", emoji: "🐻", category: "animals", hint: "A big fuzzy animal that loves honey." },
    { word: "ZEBRA", emoji: "🦓", category: "animals", hint: "An animal with black and white stripes." },
    { word: "PANDA", emoji: "🐼", category: "animals", hint: "A cuddly bear that eats bamboo." },
    { word: "TIGER", emoji: "🐯", category: "animals", hint: "A striped orange big cat." },
    { word: "WHALE", emoji: "🐳", category: "animals", hint: "The largest mammal in the ocean." },

    // Fruits & Food
    { word: "CAKE", emoji: "🎂", category: "food", hint: "A sweet treat for birthdays." },
    { word: "MILK", emoji: "🥛", category: "food", hint: "A white drink from cows." },
    { word: "PEAR", emoji: "🍐", category: "food", hint: "A sweet green fruit shaped like a bell." },
    { word: "APPLE", emoji: "🍎", category: "food", hint: "A crunchy red or green fruit." },
    { word: "MANGO", emoji: "🥭", category: "food", hint: "A juicy tropical yellow fruit." },
    { word: "PIZZA", emoji: "🍕", category: "food", hint: "A cheesy slice with yummy toppings." },
    { word: "BREAD", emoji: "🍞", category: "food", hint: "You use slices of this for sandwiches." },
    { word: "GRAPE", emoji: "🍇", category: "food", hint: "A small purple or green fruit in bunches." },
    { word: "LEMON", emoji: "🍋", category: "food", hint: "A bright yellow sour fruit." },
    { word: "BERRY", emoji: "🍓", category: "food", hint: "A tiny sweet fruit like a strawberry." },

    // Nature
    { word: "SUN", emoji: "☀️", category: "nature", hint: "Shines brightly in the daytime sky." },
    { word: "STAR", emoji: "⭐", category: "nature", hint: "Twinkles in the night sky." },
    { word: "MOON", emoji: "🌙", category: "nature", hint: "Glows softly at night." },
    { word: "TREE", emoji: "🌳", category: "nature", hint: "Has a trunk, branches, and green leaves." },
    { word: "RAIN", emoji: "🌧️", category: "nature", hint: "Water drops that fall from clouds." },
    { word: "CLOUD", emoji: "☁️", category: "nature", hint: "Fluffy white shapes floating in the sky." },
    { word: "PLANT", emoji: "🌱", category: "nature", hint: "Grows from a seed with water and sun." },
    { word: "RIVER", emoji: "🏞️", category: "nature", hint: "Moving water that flows to the sea." },
    { word: "STONE", emoji: "🪨", category: "nature", hint: "A smooth hard piece of rock." },
    { word: "OCEAN", emoji: "🌊", category: "nature", hint: "A huge body of salty blue water." },

    // School
    { word: "PEN", emoji: "🖊️", category: "school", hint: "You write with ink using this." },
    { word: "BOOK", emoji: "📘", category: "school", hint: "Full of pages and fun stories to read." },
    { word: "DESK", emoji: "🪑", category: "school", hint: "A table where you sit and study." },
    { word: "GLOBE", emoji: "🌍", category: "school", hint: "A round map of our planet Earth." },
    { word: "RULER", emoji: "📏", category: "school", hint: "Helps you draw straight lines and measure." },
    { word: "PAINT", emoji: "🎨", category: "school", hint: "Colorful liquid used with a brush." },
    { word: "CLOCK", emoji: "🕒", category: "school", hint: "Tells you what time it is." },
    { word: "PAPER", emoji: "📄", category: "school", hint: "Flat sheets for drawing and writing." },
    { word: "MUSIC", emoji: "🎵", category: "school", hint: "Songs, melodies, and fun rhythms." },
    { word: "MATH", emoji: "➕", category: "school", hint: "Learning with numbers and counting." },

    // Everyday
    { word: "HAT", emoji: "🎩", category: "home", hint: "You wear this on your head." },
    { word: "CUP", emoji: "☕", category: "home", hint: "Holds water, juice, or cocoa." },
    { word: "SHOE", emoji: "👟", category: "home", hint: "You wear a pair on your feet." },
    { word: "LAMP", emoji: "💡", category: "home", hint: "Lights up a room when it gets dark." },
    { word: "CHAIR", emoji: "🪑", category: "home", hint: "You sit on this at the table." },
    { word: "HOUSE", emoji: "🏠", category: "home", hint: "A cozy place where people live." },
    { word: "TRAIN", emoji: "🚂", category: "home", hint: "Rides along metal tracks." },
    { word: "PLANE", emoji: "✈️", category: "home", hint: "Flies high through the clouds." },
    { word: "ROBOT", emoji: "🤖", category: "home", hint: "A clever machine helper." },
    { word: "SMILE", emoji: "😊", category: "home", hint: "What your face does when you are happy." },
  ];

  const STICKERS = [
    { id: "first", name: "First Word", emoji: "🌟", req: "Solve 1 word", check: (s) => s.solved >= 1 },
    { id: "five", name: "Rising Star", emoji: "⭐", req: "Solve 5 words", check: (s) => s.solved >= 5 },
    { id: "fifteen", name: "Word Wizard", emoji: "🧙", req: "Solve 15 words", check: (s) => s.solved >= 15 },
    { id: "streak3", name: "Hot Streak", emoji: "🔥", req: "Streak of 3", check: (s) => s.bestStreak >= 3 },
    { id: "streak7", name: "Unstoppable", emoji: "🚀", req: "Streak of 7", check: (s) => s.bestStreak >= 7 },
    { id: "stars20", name: "Star Collector", emoji: "👑", req: "Earn 20 stars", check: (s) => s.stars >= 20 },
  ];

  const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const VOWELS = "AEIOU";
  const STORAGE_KEY = "letterly_missing_letters_v1";

  const defaultProgress = {
    stars: 0,
    solved: 0,
    bestStreak: 0,
    unlockedStickers: [],
    soundOn: true,
  };

  let progress = loadProgress();

  // Session state
  const state = {
    difficulty: "easy",
    roundCount: 8,
    category: "all",
    deck: [],
    index: 0,
    score: 0,
    roundStreak: 0,
    roundBestStreak: 0,
    roundStars: 0,
    results: [],
    // Current word
    current: null,
    blankIndices: [],
    filled: {},      // slotIndex -> { letter, tileId }
    selectedSlot: null,
    tiles: [],       // { id, letter, used }
    checked: false,
    hintsUsed: 0,
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...defaultProgress, ...JSON.parse(raw) };
    } catch (_) {}
    return { ...defaultProgress };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  // Audio (Web Audio API)
  let audioCtx = null;
  function playTone(freq, duration = 0.12, type = "sine", delay = 0) {
    if (!progress.soundOn) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (_) {}
  }

  const sfx = {
    tap: () => playTone(520, 0.08, "triangle"),
    remove: () => playTone(340, 0.08, "sine"),
    wrong: () => {
      playTone(260, 0.14, "sawtooth", 0);
      playTone(210, 0.18, "sawtooth", 0.1);
    },
    win: () => {
      playTone(523.25, 0.12, "triangle", 0);
      playTone(659.25, 0.12, "triangle", 0.09);
      playTone(783.99, 0.18, "triangle", 0.18);
      playTone(1046.5, 0.25, "triangle", 0.28);
    },
    hint: () => playTone(680, 0.14, "sine"),
  };

  function speakWord(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text.toLowerCase());
      utter.rate = 0.85;
      utter.pitch = 1.05;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  // Confetti
  const confettiCanvas = $("confetti-canvas");
  const ctx = confettiCanvas.getContext("2d");
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function burstConfetti(count = 65) {
    const colors = ["#ff6b6b", "#ffbe0b", "#2ec4b6", "#3a86ff", "#8338ec", "#ff9f1c"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 180,
        y: window.innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 11,
        vy: Math.random() * -11 - 3,
        size: Math.random() * 8 + 5,
        color: colors[i % colors.length],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 10,
        life: 90 + Math.random() * 30,
      });
    }
    if (!animId) animateConfetti();
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter((p) => p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rot += p.vRot;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life / 90);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }
    if (particles.length > 0) {
      animId = requestAnimationFrame(animateConfetti);
    } else {
      animId = null;
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // Utilities
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showScreen(name) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(`screen-${name}`).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateHeaderStats() {
    $("total-stars").textContent = progress.stars;
    $("current-streak").textContent = state.roundStreak;
    $("sound-btn").textContent = progress.soundOn ? "🔊" : "🔇";
    $("sound-btn").setAttribute("aria-pressed", String(progress.soundOn));
    $("sound-btn").title = progress.soundOn ? "Sound On" : "Sound Off";

    // Progress overview card
    const ovSolved = $("ov-solved");
    if (ovSolved) {
      ovSolved.textContent = progress.solved;
      $("ov-stars").textContent = progress.stars;
      $("ov-best").textContent = progress.bestStreak;
      const dailyTarget = 5;
      const dailyDone = Math.min(dailyTarget, progress.solved % (dailyTarget + 1));
      const pct = Math.round((dailyDone / dailyTarget) * 100);
      $("daily-goal-label").textContent = `${dailyDone} / ${dailyTarget} words`;
      $("daily-goal-fill").style.width = `${pct}%`;
    }
  }

  // Render categories on home
  function renderCategories() {
    const grid = $("category-grid");
    grid.innerHTML = "";
    for (const cat of CATEGORIES) {
      const count = cat.id === "all"
        ? WORDS.length
        : WORDS.filter((w) => w.category === cat.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-card${state.category === cat.id ? " active" : ""}`;
      btn.innerHTML = `
        <span class="cat-emoji" aria-hidden="true">${cat.emoji}</span>
        <span class="cat-name">${cat.name}</span>
        <span class="cat-count">${count} words</span>
      `;
      btn.addEventListener("click", () => {
        sfx.tap();
        state.category = cat.id;
        renderCategories();
      });
      grid.appendChild(btn);
    }
  }

  // Pick blanks for a word
  function pickBlanks(word, difficulty) {
    const len = word.length;
    const targetCount = difficulty === "easy" ? 1 : difficulty === "medium" ? 2 : 3;
    const count = Math.min(targetCount, Math.max(1, len - 1));

    const indices = Array.from({ length: len }, (_, i) => i);
    const vowelIndices = indices.filter((i) => VOWELS.includes(word[i]));
    const consonantIndices = indices.filter((i) => !VOWELS.includes(word[i]));

    const pool = [...shuffle(vowelIndices), ...shuffle(consonantIndices)];
    return pool.slice(0, count).sort((a, b) => a - b);
  }

  function buildLetterBank(word, blankIndices, difficulty) {
    const needed = blankIndices.map((i) => word[i]);
    const distractorCount = difficulty === "easy" ? 4 : difficulty === "medium" ? 5 : 6;
    const extras = [];
    let guard = 0;
    while (extras.length < distractorCount && guard < 100) {
      guard++;
      const ch = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
      if (!needed.includes(ch) && !extras.includes(ch)) extras.push(ch);
    }
    return shuffle([...needed, ...extras]).map((letter, idx) => ({
      id: `t-${idx}-${letter}`,
      letter,
      used: false,
    }));
  }

  // Start a round
  function startRound() {
    sfx.tap();
    const pool = state.category === "all"
      ? WORDS
      : WORDS.filter((w) => w.category === state.category);
    const count = Math.min(state.roundCount, pool.length);

    state.deck = shuffle(pool).slice(0, count);
    state.index = 0;
    state.score = 0;
    state.roundStreak = 0;
    state.roundBestStreak = 0;
    state.roundStars = 0;
    state.results = [];

    showScreen("game");
    loadWord();
  }

  function loadWord() {
    const item = state.deck[state.index];
    state.current = item;
    state.blankIndices = pickBlanks(item.word, state.difficulty);
    state.filled = {};
    state.selectedSlot = state.blankIndices[0];
    state.tiles = buildLetterBank(item.word, state.blankIndices, state.difficulty);
    state.checked = false;
    state.hintsUsed = 0;

    const cat = CATEGORIES.find((c) => c.id === item.category);
    $("category-pill").textContent = cat ? `${cat.emoji} ${cat.name}` : "Words";
    $("round-counter").textContent = `Word ${state.index + 1} of ${state.deck.length}`;
    $("round-score").textContent = `${state.score} solved`;
    const pct = Math.round((state.index / state.deck.length) * 100);
    $("progress-fill").style.width = `${pct}%`;

    $("word-emoji").textContent = item.emoji;
    $("word-hint").textContent = item.hint;
    $("helper-text").textContent = "Tap a letter below or type on your keyboard!";
    hideFeedback();

    $("check-btn").hidden = false;
    $("skip-btn").hidden = false;
    $("clear-btn").hidden = false;
    $("next-btn").hidden = true;

    renderSlots();
    renderTiles();
    updateHeaderStats();
  }

  function renderSlots(status = "") {
    const wrap = $("word-slots");
    wrap.innerHTML = "";
    const word = state.current.word;

    for (let i = 0; i < word.length; i++) {
      const isBlank = state.blankIndices.includes(i);
      const el = document.createElement(isBlank ? "button" : "div");
      if (isBlank) el.type = "button";

      let cls = "slot " + (isBlank ? "blank" : "fixed");
      if (isBlank && state.filled[i]) cls += " filled";
      if (isBlank && !state.checked && state.selectedSlot === i) cls += " selected";
      if (status && isBlank) cls += ` ${status}`;

      el.className = cls;
      el.textContent = isBlank ? (state.filled[i] ? state.filled[i].letter : "?") : word[i];

      if (isBlank) {
        el.setAttribute("aria-label", `Missing letter position ${i + 1}`);
        el.addEventListener("dragover", (e) => {
          if (state.checked) return;
          e.preventDefault();
          el.classList.add("drag-over");
        });
        el.addEventListener("dragleave", () => {
          el.classList.remove("drag-over");
        });
        el.addEventListener("drop", (e) => {
          e.preventDefault();
          el.classList.remove("drag-over");
          if (state.checked) return;
          const tileId = e.dataTransfer.getData("text/plain");
          const tile = state.tiles.find((t) => t.id === tileId && !t.used);
          if (!tile) return;
          // If this slot already had a tile, release it back to the bank
          if (state.filled[i] && state.filled[i].tileId) {
            const prev = state.tiles.find((t) => t.id === state.filled[i].tileId);
            if (prev) prev.used = false;
          }
          tile.used = true;
          state.filled[i] = { letter: tile.letter, tileId: tile.id };
          state.selectedSlot = nextEmptySlot();
          sfx.tap();
          hideFeedback();
          renderSlots();
          renderTiles();
        });
        el.addEventListener("click", () => {
          if (state.checked) return;
          if (state.filled[i]) {
            const tile = state.tiles.find((t) => t.id === state.filled[i].tileId);
            if (tile) tile.used = false;
            delete state.filled[i];
            sfx.remove();
          } else {
            sfx.tap();
          }
          state.selectedSlot = i;
          renderSlots();
          renderTiles();
        });
      }
      wrap.appendChild(el);
    }
  }

  function renderTiles() {
    const bank = $("letter-bank");
    bank.innerHTML = "";
    for (const tile of state.tiles) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `letter-tile${tile.used ? " used" : ""}`;
      btn.textContent = tile.letter;
      btn.disabled = tile.used || state.checked;
      btn.draggable = !btn.disabled;
      btn.addEventListener("dragstart", (e) => {
        if (btn.disabled) return;
        e.dataTransfer.setData("text/plain", tile.id);
        e.dataTransfer.effectAllowed = "move";
      });
      btn.addEventListener("click", () => placeLetterFromTile(tile));
      bank.appendChild(btn);
    }
  }

  function nextEmptySlot() {
    return state.blankIndices.find((i) => !state.filled[i]) ?? null;
  }

  function placeLetterFromTile(tile) {
    if (state.checked || tile.used) return;
    let target = state.selectedSlot;
    if (target === null || !state.blankIndices.includes(target) || state.filled[target]) {
      target = nextEmptySlot();
    }
    if (target === null) return;

    tile.used = true;
    state.filled[target] = { letter: tile.letter, tileId: tile.id };
    state.selectedSlot = nextEmptySlot();
    sfx.tap();
    hideFeedback();
    renderSlots();
    renderTiles();
  }

  function placeLetterFromKey(ch) {
    if (state.checked) return;
    const tile = state.tiles.find((t) => !t.used && t.letter === ch);
    if (tile) {
      placeLetterFromTile(tile);
    } else {
      let target = state.selectedSlot;
      if (target === null || !state.blankIndices.includes(target) || state.filled[target]) {
        target = nextEmptySlot();
      }
      if (target === null) return;
      state.filled[target] = { letter: ch, tileId: null };
      state.selectedSlot = nextEmptySlot();
      sfx.tap();
      hideFeedback();
      renderSlots();
    }
  }

  function clearBlanks() {
    if (state.checked) return;
    sfx.remove();
    state.filled = {};
    state.tiles.forEach((t) => (t.used = false));
    state.selectedSlot = state.blankIndices[0];
    hideFeedback();
    renderSlots();
    renderTiles();
  }

  function revealHint() {
    if (state.checked) return;
    const target = nextEmptySlot();
    if (target === null) {
      showFeedback("info", "💡", "All blanks are filled! Press Check Word.");
      return;
    }
    const correctLetter = state.current.word[target];
    const tile = state.tiles.find((t) => !t.used && t.letter === correctLetter);
    if (tile) tile.used = true;
    state.filled[target] = { letter: correctLetter, tileId: tile ? tile.id : null };
    state.selectedSlot = nextEmptySlot();
    state.hintsUsed += 1;
    sfx.hint();
    showFeedback("info", "💡", `Hint: Letter ${target + 1} is "${correctLetter}"!`);
    renderSlots();
    renderTiles();
  }

  function checkWord() {
    if (state.checked) return;
    const missing = nextEmptySlot();
    if (missing !== null) {
      showFeedback("info", "✨", "Fill in all missing letters first!");
      return;
    }

    const built = state.current.word
      .split("")
      .map((ch, i) => (state.blankIndices.includes(i) ? state.filled[i].letter : ch))
      .join("");

    if (built === state.current.word) {
      state.checked = true;
      state.score += 1;
      state.roundStreak += 1;
      state.roundBestStreak = Math.max(state.roundBestStreak, state.roundStreak);
      const earned = state.hintsUsed === 0 ? 2 : 1;
      state.roundStars += earned;

      progress.solved += 1;
      progress.stars += earned;
      progress.bestStreak = Math.max(progress.bestStreak, state.roundStreak);
      saveProgress();

      state.results.push({ ...state.current, status: "ok" });
      sfx.win();
      burstConfetti(55);
      renderSlots("correct");
      renderTiles();
      speakWord(state.current.word);

      $("round-score").textContent = `${state.score} solved`;
      $("progress-fill").style.width = `${Math.round(((state.index + 1) / state.deck.length) * 100)}%`;
      showFeedback("good", "🎉", `Awesome! "${state.current.word}" is right! +${earned} star${earned > 1 ? "s" : ""}`);

      $("check-btn").hidden = true;
      $("skip-btn").hidden = true;
      $("clear-btn").hidden = true;
      $("next-btn").hidden = false;
      $("next-btn").textContent = state.index + 1 === state.deck.length ? "See Results 🏆" : "Next Word →";
      updateHeaderStats();
    } else {
      state.roundStreak = 0;
      sfx.wrong();
      renderSlots("wrong");
      showFeedback("bad", "💪", "Almost! Try tapping a filled letter to swap it.");
      updateHeaderStats();
    }
  }

  function skipWord() {
    if (state.checked) return;
    sfx.remove();
    state.roundStreak = 0;
    state.results.push({ ...state.current, status: "skip" });
    updateHeaderStats();
    advance();
  }

  function advance() {
    if (state.index + 1 < state.deck.length) {
      state.index += 1;
      loadWord();
    } else {
      finishRound();
    }
  }

  function showFeedback(type, icon, text) {
    const banner = $("feedback-banner");
    banner.hidden = false;
    banner.className = `feedback-banner ${type}`;
    $("feedback-icon").textContent = icon;
    $("feedback-text").textContent = text;
  }

  function hideFeedback() {
    $("feedback-banner").hidden = true;
  }

  function checkNewStickers() {
    const newlyUnlocked = [];
    for (const st of STICKERS) {
      if (!progress.unlockedStickers.includes(st.id) && st.check(progress)) {
        progress.unlockedStickers.push(st.id);
        newlyUnlocked.push(st);
      }
    }
    if (newlyUnlocked.length > 0) saveProgress();
    return newlyUnlocked;
  }

  function finishRound() {
    const total = state.deck.length;
    const acc = Math.round((state.score / total) * 100);
    $("res-score").textContent = `${state.score}/${total}`;
    $("res-accuracy").textContent = `${acc}%`;
    $("res-stars").textContent = `+${state.roundStars}`;
    $("res-streak").textContent = state.roundBestStreak;

    if (acc === 100) {
      $("results-title").textContent = "Perfect Score!";
      $("results-subtitle").textContent = "You spelled every single word like a champion!";
    } else if (acc >= 60) {
      $("results-title").textContent = "Great Job!";
      $("results-subtitle").textContent = "You are getting super strong at spelling!";
    } else {
      $("results-title").textContent = "Nice Practice!";
      $("results-subtitle").textContent = "Every word you try helps your brain grow!";
    }

    const newOnes = checkNewStickers();
    const nb = $("new-badges");
    if (newOnes.length > 0) {
      nb.hidden = false;
      $("new-badges-list").innerHTML = newOnes
        .map((s) => `<span class="badge-chip">${s.emoji} ${s.name}</span>`)
        .join("");
    } else {
      nb.hidden = true;
    }

    $("review-list").innerHTML = state.results
      .map(
        (r) => `
        <div class="review-item ${r.status}">
          <span>${r.emoji}</span>
          <span>${r.word}</span>
          <span style="margin-left:auto">${r.status === "ok" ? "✅" : "⏭️"}</span>
        </div>`
      )
      .join("");

    burstConfetti(90);
    sfx.win();
    showScreen("results");
    updateHeaderStats();
  }

  // Modal
  function openModal() {
    sfx.tap();
    $("m-solved").textContent = progress.solved;
    $("m-stars").textContent = progress.stars;
    $("m-best").textContent = progress.bestStreak;
    $("sticker-grid").innerHTML = STICKERS.map((s) => {
      const unlocked = progress.unlockedStickers.includes(s.id);
      return `
        <div class="sticker ${unlocked ? "" : "locked"}">
          <span class="sticker-emoji">${s.emoji}</span>
          <span class="sticker-name">${s.name}</span>
          <span class="sticker-req">${unlocked ? "Unlocked!" : s.req}</span>
        </div>`;
    }).join("");
    $("stats-modal").hidden = false;
  }

  function closeModal() {
    $("stats-modal").hidden = true;
  }

  // Wire events
  document.querySelectorAll("[data-difficulty]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.tap();
      state.difficulty = btn.dataset.difficulty;
      document.querySelectorAll("[data-difficulty]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-checked", String(active));
      });
    });
  });

  document.querySelectorAll("[data-count]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.tap();
      state.roundCount = Number(btn.dataset.count);
      document.querySelectorAll("[data-count]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-checked", String(active));
      });
    });
  });

  $("start-btn").addEventListener("click", startRound);
  $("brand-btn").addEventListener("click", () => { sfx.tap(); showScreen("home"); });
  $("back-home-btn").addEventListener("click", () => { sfx.tap(); showScreen("home"); });
  $("choose-topic-btn").addEventListener("click", () => { sfx.tap(); showScreen("home"); });
  $("play-again-btn").addEventListener("click", startRound);

  $("speak-btn").addEventListener("click", () => state.current && speakWord(state.current.word));
  $("hint-btn").addEventListener("click", revealHint);
  $("clear-btn").addEventListener("click", clearBlanks);
  $("skip-btn").addEventListener("click", skipWord);
  $("check-btn").addEventListener("click", checkWord);
  $("next-btn").addEventListener("click", () => { sfx.tap(); advance(); });

  // Fill-in-the-blanks text input
  function applyTextInput() {
    const input = $("blank-text-input");
    if (!input || state.checked) return;
    const val = input.value.trim().toUpperCase();
    if (!/^[A-Z]$/.test(val)) {
      showFeedback("info", "✏️", "Please type a single letter (A–Z).");
      return;
    }
    placeLetterFromKey(val);
    input.value = "";
    input.focus();
  }

  $("fill-apply-btn")?.addEventListener("click", applyTextInput);
  $("blank-text-input")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if ($("blank-text-input").value.trim()) applyTextInput();
      else checkWord();
    }
  });

  $("sound-btn").addEventListener("click", () => {
    progress.soundOn = !progress.soundOn;
    saveProgress();
    updateHeaderStats();
    if (progress.soundOn) sfx.tap();
  });

  $("stats-btn").addEventListener("click", openModal);
  $("stickers-open-btn").addEventListener("click", openModal);
  $("close-modal-btn").addEventListener("click", closeModal);
  $("done-modal-btn").addEventListener("click", closeModal);

  const ALPHABET_CARDS = [
    { letter: "A", word: "Apple", emoji: "🍎" },
    { letter: "B", word: "Ball", emoji: "⚽" },
    { letter: "C", word: "Cat", emoji: "🐱" },
    { letter: "D", word: "Dog", emoji: "🐶" },
    { letter: "E", word: "Elephant", emoji: "🐘" },
    { letter: "F", word: "Fish", emoji: "🐟" },
    { letter: "G", word: "Grape", emoji: "🍇" },
    { letter: "H", word: "Hat", emoji: "🎩" },
    { letter: "I", word: "Ice Cream", emoji: "🍦" },
    { letter: "J", word: "Juice", emoji: "🧃" },
    { letter: "K", word: "Kite", emoji: "🪁" },
    { letter: "L", word: "Lion", emoji: "🦁" },
    { letter: "M", word: "Mango", emoji: "🥭" },
    { letter: "N", word: "Nest", emoji: "🪺" },
    { letter: "O", word: "Orange", emoji: "🍊" },
    { letter: "P", word: "Panda", emoji: "🐼" },
    { letter: "Q", word: "Queen", emoji: "👑" },
    { letter: "R", word: "Robot", emoji: "🤖" },
    { letter: "S", word: "Star", emoji: "⭐" },
    { letter: "T", word: "Tiger", emoji: "🐯" },
    { letter: "U", word: "Umbrella", emoji: "☂️" },
    { letter: "V", word: "Violin", emoji: "🎻" },
    { letter: "W", word: "Whale", emoji: "🐳" },
    { letter: "X", word: "Xylophone", emoji: "🎼" },
    { letter: "Y", word: "Yoyo", emoji: "🪀" },
    { letter: "Z", word: "Zebra", emoji: "🦓" },
  ];

  function renderAlphabetGrid() {
    const grid = $("alphabet-grid");
    if (!grid) return;
    grid.innerHTML = "";
    for (const item of ALPHABET_CARDS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "alpha-card";
      btn.innerHTML = `
        <span class="alpha-letter"><span class="alpha-upper">${item.letter}</span> <span class="alpha-lower">${item.letter.toLowerCase()}</span></span>
        <span class="alpha-emoji" aria-hidden="true">${item.emoji}</span>
        <span class="alpha-word">${item.word}</span>
      `;
      btn.addEventListener("click", () => {
        sfx.tap();
        speakWord(`${item.letter} for ${item.word}`);
      });
      grid.appendChild(btn);
    }
  }

  // Learn Screen
  let learnCategory = "all";

  function renderLearnFilters() {
    const bar = $("learn-filter-bar");
    if (!bar) return;
    bar.innerHTML = "";
    for (const cat of CATEGORIES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `learn-filter-btn${learnCategory === cat.id ? " active" : ""}`;
      btn.textContent = `${cat.emoji} ${cat.name}`;
      btn.addEventListener("click", () => {
        sfx.tap();
        learnCategory = cat.id;
        renderLearnFilters();
        renderLearnGrid();
      });
      bar.appendChild(btn);
    }
  }

  function renderLearnGrid() {
    const grid = $("learn-grid");
    if (!grid) return;
    const list = learnCategory === "all" ? WORDS : WORDS.filter((w) => w.category === learnCategory);
    grid.innerHTML = "";
    for (const item of list) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "learn-card";
      card.innerHTML = `
        <span class="learn-emoji" aria-hidden="true">${item.emoji}</span>
        <span class="learn-word">${item.word}</span>
        <span class="learn-hint">${item.hint}</span>
        <span class="learn-speak">🔈 Tap to hear</span>
      `;
      card.addEventListener("click", () => {
        sfx.tap();
        speakWord(item.word);
      });
      grid.appendChild(card);
    }
  }

  // Missing Middle Letters Practice
  const MIDDLE_LETTER_WORDS = [
    { word: "CAT", emoji: "🐱", category: "animals", hint: "A furry pet that says meow." },
    { word: "DOG", emoji: "🐶", category: "animals", hint: "A friendly pet that loves to fetch." },
    { word: "PEN", emoji: "🖊️", category: "school", hint: "You write with ink using this." },
    { word: "HOT", emoji: "🔥", category: "nature", hint: "Warm like the summer sun." },
    { word: "SUN", emoji: "☀️", category: "nature", hint: "Shines brightly in the daytime sky." },
  ];

  $("practice-middle-btn")?.addEventListener("click", () => {
    sfx.tap();
    state.difficulty = "easy";
    state.deck = shuffle(MIDDLE_LETTER_WORDS);
    state.index = 0;
    state.score = 0;
    state.roundStreak = 0;
    state.roundBestStreak = 0;
    state.roundStars = 0;
    state.results = [];
    showScreen("game");
    loadWord();
    // Force the middle letter (index 1) to be the blank for this lesson
    if (state.current && state.current.word.length === 3) {
      state.blankIndices = [1];
      state.filled = {};
      state.selectedSlot = 1;
      state.tiles = buildLetterBank(state.current.word, [1], "easy");
      renderSlots();
      renderTiles();
    }
  });

  // Navigation bar
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.tap();
      const target = btn.dataset.nav;
      document.querySelectorAll("[data-nav]").forEach((b) => b.classList.toggle("active", b === btn));
      if (target === "home") {
        showScreen("home");
      } else if (target === "learn") {
        renderAlphabetGrid();
        renderLearnFilters();
        renderLearnGrid();
        showScreen("learn");
      } else if (target === "practice") {
        state.difficulty = "easy";
        state.roundCount = 5;
        state.category = "all";
        startRound();
      } else if (target === "quiz") {
        startMcqQuiz();
      } else if (target === "progress") {
        openModal();
      }
    });
  });

  // Daily Learning Challenge
  $("daily-start-btn")?.addEventListener("click", () => {
    state.category = "animals";
    state.difficulty = "easy";
    state.roundCount = 5;
    startRound();
  });

  // Picture-based missing-letter questions for children
  const PICTURE_WORDS = [
    { word: "CAT", emoji: "🐱", category: "animals", hint: "Look at the picture! What pet is this?" },
    { word: "DOG", emoji: "🐶", category: "animals", hint: "Look at the picture! Who says woof?" },
    { word: "SUN", emoji: "☀️", category: "nature", hint: "Look at the picture! Shines in the sky." },
    { word: "CAR", emoji: "🚗", category: "home", hint: "Look at the picture! Drives on the road." },
    { word: "BUS", emoji: "🚌", category: "home", hint: "Look at the picture! Takes kids to school." },
    { word: "HAT", emoji: "🎩", category: "home", hint: "Look at the picture! Worn on your head." },
    { word: "CUP", emoji: "☕", category: "home", hint: "Look at the picture! Holds juice or milk." },
    { word: "FISH", emoji: "🐟", category: "animals", hint: "Look at the picture! Swims in water." },
    { word: "STAR", emoji: "⭐", category: "nature", hint: "Look at the picture! Twinkles at night." },
    { word: "CAKE", emoji: "🎂", category: "food", hint: "Look at the picture! Yummy birthday treat." },
  ];

  // Featured Activities
  document.querySelectorAll("[data-activity]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.activity;
      if (act === "pictures") {
        sfx.tap();
        state.difficulty = "easy";
        state.deck = shuffle(PICTURE_WORDS);
        state.index = 0;
        state.score = 0;
        state.roundStreak = 0;
        state.roundBestStreak = 0;
        state.roundStars = 0;
        state.results = [];
        showScreen("game");
        loadWord();
      } else if (act === "quick") {
        state.category = "all";
        state.roundCount = 5;
        startRound();
      } else if (act === "animals") {
        state.category = "animals";
        state.roundCount = 8;
        startRound();
      } else if (act === "medium") {
        state.category = "all";
        state.difficulty = "medium";
        state.roundCount = 8;
        startRound();
      } else if (act === "stickers") {
        openModal();
      }
    });
  });
  $("stats-modal").addEventListener("click", (e) => {
    if (e.target === $("stats-modal")) closeModal();
  });

  $("reset-progress-btn").addEventListener("click", () => {
    progress = { ...defaultProgress };
    saveProgress();
    updateHeaderStats();
    openModal();
  });

  // Keyboard support
  window.addEventListener("keydown", (e) => {
    if (!$("screen-game").classList.contains("active")) return;
    if (!$("stats-modal").hidden) return;
    const key = e.key;
    if (key.length === 1 && /^[a-zA-Z]$/.test(key)) {
      placeLetterFromKey(key.toUpperCase());
    } else if (key === "Backspace" && !state.checked) {
      const filledIndices = state.blankIndices.filter((i) => state.filled[i]);
      if (filledIndices.length > 0) {
        const last = filledIndices[filledIndices.length - 1];
        const tile = state.tiles.find((t) => t.id === state.filled[last].tileId);
        if (tile) tile.used = false;
        delete state.filled[last];
        state.selectedSlot = last;
        sfx.remove();
        renderSlots();
        renderTiles();
      }
    } else if (key === "Enter") {
      if (state.checked) advance();
      else checkWord();
    }
  });

  // Student Auth (localStorage)
  const USERS_KEY = "letterly_students_v1";
  const SESSION_KEY = "letterly_current_student_v1";
  let selectedAvatar = "🦁";

  function getStudents() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function getCurrentStudent() {
    try {
      const uname = localStorage.getItem(SESSION_KEY);
      if (!uname) return null;
      return getStudents()[uname] || null;
    } catch (_) {
      return null;
    }
  }

  function setAuthMessage(text, type = "error") {
    const el = $("auth-message");
    if (!text) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.className = `auth-message ${type}`;
    el.textContent = text;
  }

  function updateStudentUI() {
    const student = getCurrentStudent();
    if (student) {
      $("student-avatar-pill").textContent = student.avatar || "🎒";
      $("student-name-pill").textContent = student.name;
    } else {
      $("student-avatar-pill").textContent = "🎒";
      $("student-name-pill").textContent = "Log In";
    }
  }

  function openAuthScreen(mode = "login") {
    sfx.tap();
    const student = getCurrentStudent();
    showScreen("auth");
    setAuthMessage("");

    if (student) {
      $("login-form").hidden = true;
      $("register-form").hidden = true;
      $("profile-panel").hidden = false;
      $("auth-title").textContent = "Student Profile";
      $("auth-subtitle").textContent = "You are signed in and ready to learn!";
      $("profile-avatar").textContent = student.avatar || "🦁";
      $("profile-name").textContent = student.name;
      $("profile-meta").textContent = `${student.grade} • @${student.username}`;
      return;
    }

    $("profile-panel").hidden = true;
    const isReg = mode === "register";
    $("login-form").hidden = isReg;
    $("register-form").hidden = !isReg;
    $("tab-login").classList.toggle("active", !isReg);
    $("tab-register").classList.toggle("active", isReg);
    $("tab-login").setAttribute("aria-selected", String(!isReg));
    $("tab-register").setAttribute("aria-selected", String(isReg));
    $("auth-title").textContent = isReg ? "Student Registration" : "Student Login";
    $("auth-subtitle").textContent = isReg
      ? "Create your free Letterly student account!"
      : "Sign in to save your stars, streaks, and stickers!";
  }

  $("student-btn")?.addEventListener("click", () => openAuthScreen("login"));
  $("auth-back-btn")?.addEventListener("click", () => { sfx.tap(); showScreen("home"); });
  $("profile-home-btn")?.addEventListener("click", () => { sfx.tap(); showScreen("home"); });
  $("tab-login")?.addEventListener("click", () => openAuthScreen("login"));
  $("tab-register")?.addEventListener("click", () => openAuthScreen("register"));
  $("go-register-btn")?.addEventListener("click", () => openAuthScreen("register"));
  $("go-login-btn")?.addEventListener("click", () => openAuthScreen("login"));

  document.querySelectorAll(".avatar-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.tap();
      selectedAvatar = btn.dataset.avatar;
      document.querySelectorAll(".avatar-opt").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  $("register-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("reg-name").value.trim();
    const username = $("reg-username").value.trim().toLowerCase();
    const grade = $("reg-grade").value;
    const password = $("reg-password").value;

    if (!name || !username || password.length < 4) {
      setAuthMessage("Please fill all fields (password min 4 characters).", "error");
      return;
    }

    const students = getStudents();
    if (students[username]) {
      setAuthMessage("That username is already taken. Try another one!", "error");
      return;
    }

    students[username] = { name, username, grade, password, avatar: selectedAvatar };
    localStorage.setItem(USERS_KEY, JSON.stringify(students));
    localStorage.setItem(SESSION_KEY, username);
    sfx.win();
    updateStudentUI();
    $("register-form").reset();
    showScreen("home");
  });

  $("login-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = $("login-username").value.trim().toLowerCase();
    const password = $("login-password").value;
    const students = getStudents();
    const user = students[username];

    if (!user || user.password !== password) {
      sfx.wrong();
      setAuthMessage("Incorrect username or password. Please try again!", "error");
      return;
    }

    localStorage.setItem(SESSION_KEY, username);
    sfx.win();
    updateStudentUI();
    $("login-form").reset();
    showScreen("home");
  });

  $("logout-btn")?.addEventListener("click", () => {
    sfx.remove();
    localStorage.removeItem(SESSION_KEY);
    updateStudentUI();
    openAuthScreen("login");
  });

  // Multiple-Choice Quiz (20 missing-letter questions)
  const MCQ_BANK = [
    { pattern: "C _ T", word: "CAT", answer: "A", emoji: "🐱", hint: "A furry pet that says meow.", options: ["A", "E", "I", "O"] },
    { pattern: "D _ G", word: "DOG", answer: "O", emoji: "🐶", hint: "A friendly pet that barks.", options: ["A", "O", "U", "E"] },
    { pattern: "P _ N", word: "PEN", answer: "E", emoji: "🖊️", hint: "You write with ink using this.", options: ["I", "E", "A", "U"] },
    { pattern: "H _ T", word: "HOT", answer: "O", emoji: "🔥", hint: "Warm like summer.", options: ["O", "A", "I", "U"] },
    { pattern: "S _ N", word: "SUN", answer: "U", emoji: "☀️", hint: "Shines brightly in the sky.", options: ["O", "E", "U", "A"] },
    { pattern: "B _ O K", word: "BOOK", answer: "O", emoji: "📘", hint: "Full of pages to read.", options: ["A", "O", "E", "U"] },
    { pattern: "T _ E E", word: "TREE", answer: "R", emoji: "🌳", hint: "Has branches and green leaves.", options: ["R", "L", "T", "P"] },
    { pattern: "S T _ R", word: "STAR", answer: "A", emoji: "⭐", hint: "Twinkles at night.", options: ["E", "A", "O", "I"] },
    { pattern: "M _ O N", word: "MOON", answer: "O", emoji: "🌙", hint: "Glows softly at night.", options: ["A", "O", "I", "E"] },
    { pattern: "F _ S H", word: "FISH", answer: "I", emoji: "🐟", hint: "Swims in water.", options: ["E", "A", "I", "O"] },
    { pattern: "C _ K E", word: "CAKE", answer: "A", emoji: "🎂", hint: "A sweet birthday treat.", options: ["A", "O", "U", "E"] },
    { pattern: "M _ L K", word: "MILK", answer: "I", emoji: "🥛", hint: "A healthy white drink.", options: ["A", "I", "O", "U"] },
    { pattern: "L _ O N", word: "LION", answer: "I", emoji: "🦁", hint: "Big cat with a golden mane.", options: ["I", "E", "A", "O"] },
    { pattern: "B _ A R", word: "BEAR", answer: "E", emoji: "🐻", hint: "A fuzzy animal that loves honey.", options: ["E", "I", "O", "U"] },
    { pattern: "D _ C K", word: "DUCK", answer: "U", emoji: "🦆", hint: "A water bird that says quack.", options: ["A", "E", "U", "O"] },
    { pattern: "F R _ G", word: "FROG", answer: "O", emoji: "🐸", hint: "Green hopper near ponds.", options: ["A", "I", "O", "U"] },
    { pattern: "R _ I N", word: "RAIN", answer: "A", emoji: "🌧️", hint: "Water drops from clouds.", options: ["A", "E", "O", "U"] },
    { pattern: "D _ S K", word: "DESK", answer: "E", emoji: "🪑", hint: "A table for studying.", options: ["A", "E", "I", "O"] },
    { pattern: "S H _ E", word: "SHOE", answer: "O", emoji: "👟", hint: "You wear a pair on your feet.", options: ["O", "A", "E", "U"] },
    { pattern: "L _ M P", word: "LAMP", answer: "A", emoji: "💡", hint: "Lights up a room.", options: ["E", "I", "A", "U"] },
  ];

  const mcq = { idx: 0, score: 0, answered: false, deck: [], results: [] };

  function startMcqQuiz() {
    sfx.tap();
    mcq.idx = 0;
    mcq.score = 0;
    mcq.answered = false;
    mcq.results = [];
    mcq.deck = shuffle(MCQ_BANK);
    showScreen("mcq");
    loadMcqQuestion();
  }

  function loadMcqQuestion() {
    const q = mcq.deck[mcq.idx];
    mcq.answered = false;
    $("mcq-counter").textContent = `Question ${mcq.idx + 1} of ${mcq.deck.length}`;
    $("mcq-score").textContent = `${mcq.score} correct`;
    $("mcq-progress-fill").style.width = `${Math.round((mcq.idx / mcq.deck.length) * 100)}%`;
    $("mcq-emoji").textContent = q.emoji;
    $("mcq-hint").textContent = q.hint;
    $("mcq-pattern").textContent = q.pattern;
    $("mcq-feedback").hidden = true;
    $("mcq-next-btn").hidden = true;

    const optsWrap = $("mcq-options");
    optsWrap.innerHTML = "";
    shuffle(q.options).forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mcq-opt";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleMcqAnswer(btn, opt, q));
      optsWrap.appendChild(btn);
    });
  }

  function handleMcqAnswer(clickedBtn, selected, q) {
    if (mcq.answered) return;
    mcq.answered = true;

    const allBtns = Array.from($("mcq-options").querySelectorAll(".mcq-opt"));
    allBtns.forEach((b) => (b.disabled = true));

    const fb = $("mcq-feedback");
    fb.hidden = false;

    if (selected === q.answer) {
      clickedBtn.classList.add("correct");
      mcq.score += 1;
      progress.solved += 1;
      progress.stars += 1;
      saveProgress();
      updateHeaderStats();
      mcq.results.push({ ...q, status: "ok" });
      sfx.win();
      burstConfetti(35);
      fb.className = "feedback-banner good";
      $("mcq-feedback-icon").textContent = "🎉";
      $("mcq-feedback-text").textContent = `Correct! The word is ${q.word}!`;
    } else {
      clickedBtn.classList.add("wrong");
      allBtns.forEach((b) => {
        if (b.textContent === q.answer) b.classList.add("correct");
      });
      mcq.results.push({ ...q, status: "skip" });
      sfx.wrong();
      fb.className = "feedback-banner bad";
      $("mcq-feedback-icon").textContent = "💡";
      $("mcq-feedback-text").textContent = `Not quite! The missing letter is "${q.answer}" (${q.word}).`;
    }

    $("mcq-score").textContent = `${mcq.score} correct`;
    $("mcq-progress-fill").style.width = `${Math.round(((mcq.idx + 1) / mcq.deck.length) * 100)}%`;
    $("mcq-next-btn").hidden = false;
    $("mcq-next-btn").textContent =
      mcq.idx + 1 === mcq.deck.length ? "See Quiz Results 🏆" : "Next Question →";
  }

  $("mcq-home-btn")?.addEventListener("click", () => { sfx.tap(); showScreen("home"); });
  $("mcq-speak-btn")?.addEventListener("click", () => {
    const q = mcq.deck[mcq.idx];
    if (q) speakWord(q.word);
  });
  $("mcq-next-btn")?.addEventListener("click", () => {
    sfx.tap();
    if (mcq.idx + 1 < mcq.deck.length) {
      mcq.idx += 1;
      loadMcqQuestion();
    } else {
      state.deck = mcq.deck;
      state.score = mcq.score;
      state.roundStars = mcq.score;
      state.roundBestStreak = mcq.score;
      state.results = mcq.results;
      finishRound();
    }
  });

  // Init
  updateStudentUI();
  renderCategories();
  updateHeaderStats();
})();
