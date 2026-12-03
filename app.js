// ============================================================
// 申论搭配消消乐 · 游戏逻辑
// ============================================================

(function () {
  "use strict";

  // ---------- 本地存储 ----------
  const Store = {
    get(key, def) {
      try { return JSON.parse(localStorage.getItem("slm_" + key)) ?? def; }
      catch { return def; }
    },
    set(key, val) { localStorage.setItem("slm_" + key, JSON.stringify(val)); },
  };

  // 默认状态
  const state = {
    xp: Store.get("xp", 0),
    streak: Store.get("streak", 0),
    lastPlayDate: Store.get("lastPlayDate", null),
    badges: Store.get("badges", []),
    totalCorrect: Store.get("totalCorrect", 0),
  };

  const GOAL_PER_DAY = 3; // 每天目标完成关卡数
  let todayDone = Store.get("todayDone", { date: null, count: 0 });
  if (todayDone.date !== todayStr()) todayDone = { date: todayStr(), count: 0 };

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  function persist() {
    Store.set("xp", state.xp);
    Store.set("streak", state.streak);
    Store.set("lastPlayDate", state.lastPlayDate);
    Store.set("badges", state.badges);
    Store.set("totalCorrect", state.totalCorrect);
    Store.set("todayDone", todayDone);
  }

  // ---------- 徽章体系 ----------
  const BADGE_DEFS = [
    { id: "first", name: "初来乍到", emoji: "🌱", desc: "完成第一关", check: s => s.totalCorrect >= 0 && s.xp > 0 },
    { id: "xp10", name: "笔杆新秀", emoji: "✒️", desc: "累积 10 经验值", check: s => s.xp >= 10 },
    { id: "xp50", name: "妙笔生花", emoji: "🌺", desc: "累积 50 经验值", check: s => s.xp >= 50 },
    { id: "xp100", name: "文思泉涌", emoji: "💡", desc: "累积 100 经验值", check: s => s.xp >= 100 },
    { id: "streak3", name: "三日之约", emoji: "🔥", desc: "连续打卡 3 天", check: s => s.streak >= 3 },
    { id: "streak7", name: "七日成习", emoji: "📅", desc: "连续打卡 7 天", check: s => s.streak >= 7 },
    { id: "correct50", name: "百炼成钢", emoji: "⚒️", desc: "答对 50 题", check: s => s.totalCorrect >= 50 },
    { id: "correct100", name: "炉火纯青", emoji: "🏆", desc: "答对 100 题", check: s => s.totalCorrect >= 100 },
  ];

  function checkNewBadges() {
    const newOnes = BADGE_DEFS.filter(b => !state.badges.includes(b.id) && b.check(state));
    if (newOnes.length) {
      state.badges.push(...newOnes.map(b => b.id));
      persist();
    }
    return newOnes;
  }

  // ---------- DOM ----------
  const $ = s => document.querySelector(s);
  const screens = {
    home: $("#home"), game: $("#game"), result: $("#result"),
    review: $("#review"), about: $("#about"),
  };
  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove("active"));
    screens[name].classList.add("active");
  }

  // ---------- 首页渲染 ----------
  function renderHome() {
    $("#streakNum").textContent = state.streak;
    $("#xpNum").textContent = state.xp;
    $("#badgeNum").textContent = state.badges.length;

    const remain = Math.max(0, GOAL_PER_DAY - todayDone.count);
    $("#goalDesc").textContent = remain > 0 ? `再完成 ${remain} 关即可达标` : "今日目标已达成 🎉";
    $("#goalRingNum").textContent = `${todayDone.count}/${GOAL_PER_DAY}`;

    const C = 2 * Math.PI * 26;
    const ratio = Math.min(1, todayDone.count / GOAL_PER_DAY);
    $("#goalArc").style.strokeDasharray = `${C * ratio} ${C}`;
  }

  // ---------- 游戏状态 ----------
  let round = null;
  let currentPair = { verb: null, verbEl: null, obj: null, objEl: null };
  let hearts = 3;
  let combo = 0;
  let roundCorrect = 0;
  let roundTotal = 0;
  let roundWrong = 0;
  let startTime = 0;
  let solved = 0;

  function startGame() {
    hearts = 3;
    combo = 0;
    roundCorrect = 0;
    roundTotal = 0;
    roundWrong = 0;
    solved = 0;
    currentPair = { verb: null, verbEl: null, obj: null, objEl: null };
    updateHearts();
    updateCombo();
    setFeedback(null);

    const ROUND_SIZE = 6;
    round = buildRound(ROUND_SIZE);
    renderPairArea();
    updateProgress();
    startTime = Date.now();
    showScreen("game");
  }

  function renderPairArea() {
    const verbCol = $("#verbCol");
    const objCol = $("#objCol");
    verbCol.innerHTML = "";
    objCol.innerHTML = "";

    // 动词列
    round.verbs.forEach(v => {
      const el = document.createElement("div");
      el.className = "chip verb-chip";
      el.textContent = v;
      el.dataset.type = "verb";
      el.dataset.value = v;
      el.addEventListener("click", () => onChipClick(el));
      verbCol.appendChild(el);
    });

    // 右侧宾语：与左侧动词一一对应、数量相等，无多余干扰项
    // 正确宾语全部保留并打乱顺序，每个动词都有唯一正确配对
    const mix = [...round.correctObjs].sort(() => Math.random() - 0.5);

    mix.forEach(o => {
      const el = document.createElement("div");
      el.className = "chip obj-chip";
      el.textContent = o;
      el.dataset.type = "obj";
      el.dataset.value = o;
      el.addEventListener("click", () => onChipClick(el));
      objCol.appendChild(el);
    });
  }

  function onChipClick(el) {
    const type = el.dataset.type;
    const value = el.dataset.value;

    // 已消除的不处理
    if (el.classList.contains("eliminated")) return;

    if (type === "verb") {
      // 取消之前选中
      if (currentPair.verbEl) currentPair.verbEl.classList.remove("selected");
      currentPair.verb = value;
      currentPair.verbEl = el;
      el.classList.add("selected");
    } else {
      if (currentPair.objEl) currentPair.objEl.classList.remove("selected");
      currentPair.obj = value;
      currentPair.objEl = el;
      el.classList.add("selected");
    }

    if (currentPair.verb && currentPair.obj) {
      judgePair();
    }
  }

  function judgePair() {
    const v = currentPair.verb;
    const o = currentPair.obj;
    const verbEl = currentPair.verbEl;
    const objEl = currentPair.objEl;
    roundTotal++;

    if (isValidPair(v, o)) {
      // 正确
      const full = getFull(v, o);
      roundCorrect++;
      combo++;
      solved++;
      state.totalCorrect++;
      updateCombo();
      setFeedback(`✅ 正确！「${full}」`, "good");
      verbEl.classList.add("correct-flash");
      objEl.classList.add("correct-flash");
      setTimeout(() => {
        verbEl.classList.add("eliminated");
        objEl.classList.add("eliminated");
      }, 250);

      currentPair = { verb: null, verbEl: null, obj: null, objEl: null };
      updateProgress();

      if (solved >= round.verbs.length) {
        setTimeout(finishRound, 600);
      }
    } else {
      // 错误
      combo = 0;
      hearts--;
      roundWrong++;
      updateCombo();
      updateHearts();
      setFeedback(`❌ 搭配不当，再想想～`, "bad");
      verbEl.classList.add("wrong");
      objEl.classList.add("wrong");
      setTimeout(() => {
        verbEl.classList.remove("wrong", "selected");
        objEl.classList.remove("wrong", "selected");
      }, 450);

      currentPair = { verb: null, verbEl: null, obj: null, objEl: null };

      if (hearts <= 0) {
        setTimeout(finishRound, 500);
      }
    }
  }

  function updateProgress() {
    const ratio = solved / round.verbs.length;
    $("#progressFill").style.width = `${ratio * 100}%`;
  }

  function updateHearts() {
    $("#heartCount").textContent = Math.max(0, hearts);
  }

  function updateCombo() {
    const banner = $("#comboBanner");
    if (combo >= 2) {
      banner.classList.add("show");
      $("#comboText").textContent = `连击 ×${combo}`;
    } else {
      banner.classList.remove("show");
    }
  }

  function setFeedback(html, kind) {
    const fb = $("#feedback");
    fb.innerHTML = html || "";
    fb.className = "feedback" + (kind ? " " + kind : "");
  }

  function finishRound() {
    const elapsed = Math.round((Date.now() - startTime) / 1000);
    const accuracy = roundTotal > 0 ? Math.round((roundCorrect / roundTotal) * 100) : 0;
    // 经验值：正确数 * 10 + 连击加成
    const comboBonus = Math.min(combo, 5) * 2;
    const gained = roundCorrect * 10 + comboBonus;

    state.xp += gained;
    // 打卡
    const today = todayStr();
    if (state.lastPlayDate !== today) {
      if (state.lastPlayDate === yesterdayStr()) {
        state.streak += 1;
      } else {
        state.streak = 1;
      }
      state.lastPlayDate = today;
    }
    todayDone.date = today;
    todayDone.count += 1;
    persist();

    const newBadges = checkNewBadges();

    // 渲染结算
    $("#rsAccuracy").textContent = accuracy + "%";
    $("#rsTime").textContent = elapsed + "s";
    $("#rsXp").textContent = "+" + gained;

    if (accuracy === 100 && roundWrong === 0) {
      $("#resultTitle").textContent = "完美通关！";
    } else if (accuracy >= 60) {
      $("#resultTitle").textContent = "太棒了！";
    } else {
      $("#resultTitle").textContent = "继续加油！";
    }

    // 徽章
    const nb = $("#newBadges");
    nb.innerHTML = "";
    newBadges.forEach(b => {
      const pill = document.createElement("div");
      pill.className = "badge-pill";
      pill.textContent = `${b.emoji} ${b.name}`;
      nb.appendChild(pill);
    });

    // 本轮词
    const rw = $("#resultWords");
    rw.innerHTML = "";
    round.verbs.forEach((v, i) => {
      const line = document.createElement("div");
      line.className = "word-line";
      line.innerHTML = `<span class="w-verb">${v}</span> <span class="w-obj">${round.correctObjs[i]}</span>`;
      rw.appendChild(line);
    });

    showScreen("result");

    if (accuracy >= 60) {
      launchConfetti();
    }
  }

  function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  // ---------- 彩带 ----------
  function launchConfetti() {
    const box = $("#confetti");
    box.innerHTML = "";
    const colors = ["#58cc02", "#1cb0f6", "#ffc800", "#ff4b4b", "#ce82ff", "#ff9600"];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.left = Math.random() * 100 + "%";
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.animationDuration = (1.5 + Math.random() * 2) + "s";
      p.style.animationDelay = Math.random() * 0.6 + "s";
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(p);
    }
    setTimeout(() => (box.innerHTML = ""), 3500);
  }

  // ---------- toast ----------
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  // ---------- 词库复习 ----------
  const CAT_COLORS = {
    "根基": "#58cc02", "效能": "#1cb0f6", "发展": "#ff9600", "治理": "#9b5de5",
    "生态": "#00b894", "民生": "#ff4b4b", "创新": "#00cec9", "文化": "#fd79a8",
  };

  function renderReview(filter = "全部") {
    const list = $("#reviewList");
    list.innerHTML = "";
    const cats = ["全部", ...new Set(LEXICON.map(i => i.cat))];
    const filterBox = $("#reviewFilter");
    filterBox.innerHTML = "";
    cats.forEach(c => {
      const tag = document.createElement("div");
      tag.className = "filter-tag" + (c === filter ? " active" : "");
      tag.textContent = c;
      tag.addEventListener("click", () => renderReview(c));
      filterBox.appendChild(tag);
    });

    const items = LEXICON.filter(i => filter === "全部" || i.cat === filter);
    $("#reviewCount").textContent = `共 ${items.length} 条`;

    items.forEach(it => {
      const div = document.createElement("div");
      div.className = "review-item";
      div.innerHTML = `
        <span class="rv-cat" style="background:${CAT_COLORS[it.cat] || "#999"}">${it.cat}</span>
        <span class="rv-text"><span class="v">${it.verb}</span><span class="o">${it.object}</span></span>`;
      list.appendChild(div);
    });
  }

  // ---------- 事件绑定 ----------
  $("#startBtn").addEventListener("click", startGame);
  $("#againBtn").addEventListener("click", startGame);
  $("#quitBtn").addEventListener("click", () => showScreen("home"));
  $("#homeBtn").addEventListener("click", () => showScreen("home"));
  $("#reviewBtn").addEventListener("click", () => { renderReview(); showScreen("review"); });
  $("#reviewBackBtn").addEventListener("click", () => showScreen("home"));
  $("#aboutBtn").addEventListener("click", () => showScreen("about"));
  $("#aboutBackBtn").addEventListener("click", () => showScreen("home"));

  // 键盘快捷键：数字键选动词/宾语（可选，移动端为主）
  // 页面进入时刷新首页
  function refreshAll() { renderHome(); }

  // 屏幕切换时刷新首页数据
  const origShow = showScreen;
  showScreen = function (name) {
    origShow(name);
    if (name === "home") refreshAll();
  };

  // 初始化
  refreshAll();
  showScreen("home");

  // 注册 Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
})();
