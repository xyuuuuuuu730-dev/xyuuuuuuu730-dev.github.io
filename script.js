/* =============================================================
   占卜結果資料
   ============================================================
   ★ 要修改占卜主題，只需編輯下方 FORTUNES 陣列即可。
   ★ 每筆資料格式說明：
     - name:    運勢類型名稱
     - emoji:   代表 emoji
     - desc:    簡短說明
     - work:    工作運勢 (0~100)
     - study:   學業運勢 (0~100)
     - love:    愛情運勢 (0~100)
     - money:   金錢運勢 (0~100)
     - workT:   工作一句話
     - studyT:  學業一句話
     - loveT:   愛情一句話
     - moneyT:  金錢一句話
     - quote:   結語（有趣 / 鼓勵）
   ============================================================ */

const FORTUNES = [
  {
    name: "超級大吉",
    emoji: "🌟",
    desc: "恭喜你抽到超級大吉！今天做什麼都會超級順利，彷彿全世界都在幫你。",
    work: 95, study: 90, love: 95, money: 92,
    workT: "大展身手", studyT: "過目不忘", loveT: "桃花朵朵開", moneyT: "財源滾滾",
    quote: "「你就是今天的主角，去征服世界吧！」🚀"
  },
  {
    name: "大吉",
    emoji: "🎉",
    desc: "運勢大吉！各方面都相當不錯，適合做重要決定。",
    work: 85, study: 82, love: 88, money: 80,
    workT: "表現亮眼", studyT: "靈光乍現", loveT: "心動時刻", moneyT: "穩定收入",
    quote: "「好運擋不住，大膽往前衝！」💪"
  },
  {
    name: "中吉",
    emoji: "😊",
    desc: "運勢中吉，整體平穩中帶著小確幸，把握機會會有意想不到的收穫。",
    work: 72, study: 75, love: 70, money: 68,
    workT: "穩中求進", studyT: "循序漸進", loveT: "暗流湧動", moneyT: "小有收穫",
    quote: "「小確幸也是幸福，慢慢來比較快。」🌈"
  },
  {
    name: "吉",
    emoji: "🍀",
    desc: "運勢吉，雖然不是最搶眼，但處處有驚喜藏在細節裡。",
    work: 65, study: 68, love: 60, money: 62,
    workT: "按部就班", studyT: "勤能補拙", loveT: "緣份醞釀中", moneyT: "量入為出",
    quote: "「生活就像巧克力，你永遠不知道下一顆是什麼味道。」🍫"
  },
  {
    name: "末吉",
    emoji: "🌤️",
    desc: "末吉的你，前方有微光在等著。雖然現在氣氛有點平淡，但轉機就要來了。",
    work: 55, study: 58, love: 52, money: 50,
    workT: "蓄勢待發", studyT: "打好基礎", loveT: "靜待花開", moneyT: "省吃儉用",
    quote: "「黎明前最黑暗，堅持住！」🌅"
  },
  {
    name: "小吉",
    emoji: "✨",
    desc: "小吉運勢，像杯溫熱的奶茶般舒服。不用強求，順其自然就好。",
    work: 60, study: 62, love: 65, money: 55,
    workT: "平穩運行", studyT: "穩紮穩打", loveT: "淡淡甜蜜", moneyT: "細水長流",
    quote: "「平凡的日子也值得慶祝。」🧋"
  },
  {
    name: "半吉半凶",
    emoji: "🎭",
    desc: "好壞參半的一天，像在玩雲霄飛車。保持彈性，隨機應變是關鍵。",
    work: 50, study: 55, love: 45, money: 48,
    workT: "隨機應變", studyT: "時好時壞", loveT: "撲朔迷離", moneyT: "有進有出",
    quote: "「人生如戲，你是最佳主演。」🎬"
  },
  {
    name: "小凶",
    emoji: "🌧️",
    desc: "小凶不用怕，只是提醒你今天要更謹慎一些，避免衝動決定。",
    work: 42, study: 45, love: 38, money: 35,
    workT: "小心行事", studyT: "多看兩遍", loveT: "冷靜思考", moneyT: "守住荷包",
    quote: "「雨天更適合喝杯熱可可，反省一下也不錯。」☕"
  },
  {
    name: "凶",
    emoji: "💨",
    desc: "運勢不太妙，但記住——壞運氣也是暫時的。低調行事，靜待好運回歸。",
    work: 30, study: 35, love: 28, money: 25,
    workT: "韜光養晦", studyT: "重新複習", loveT: "暫時冬眠", moneyT: "小心破財",
    quote: "「就算跌倒了，也要帥氣地站起來。」🦸"
  },
  {
    name: "大凶",
    emoji: "🌀",
    desc: "大凶聽起來很嚇人，但其實是宇宙提醒你放慢腳步、好好休息。",
    work: 20, study: 22, love: 18, money: 15,
    workT: "避風頭", studyT: "回歸基礎", loveT: "獨處充電", moneyT: "勿冒險",
    quote: "「觸底之後，每一步都是向上的。加油！」🌱"
  },
  {
    name: "逆轉奇蹟",
    emoji: "🔥",
    desc: "你抽到了傳說中的逆轉奇蹟！看似平凡的開局，卻會在關鍵時刻大逆轉！",
    work: 78, study: 70, love: 85, money: 75,
    workT: "峰迴路轉", studyT: "頓悟時刻", loveT: "命中注定", moneyT: "意外之財",
    quote: "「人生最精彩的劇情，往往在最意想不到的時候上演。」🎆"
  },
  {
    name: "佛系平安",
    emoji: "🧘",
    desc: "平安就是福。今天的你被一層溫柔的保護罩包圍著，適合放鬆享受。",
    work: 60, study: 58, love: 62, money: 60,
    workT: "從容不迫", studyT: "隨遇而安", loveT: "歲月靜好", moneyT: "知足常樂",
    quote: "「不爭不搶，好運自然來。」🕊️"
  }
];

/* =============================================================
   DOM 元素參照
   ============================================================= */
const crystalBall    = document.getElementById("crystal-ball");
const crystalCanvas  = document.getElementById("crystal-canvas");
const resultSection  = document.getElementById("result-section");
const resultEmoji    = document.getElementById("result-emoji");
const resultName     = document.getElementById("result-name");
const resultDesc     = document.getElementById("result-desc");
const workBar        = document.querySelector("#aspect-work .aspect-bar");
const studyBar       = document.querySelector("#aspect-study .aspect-bar");
const loveBar        = document.querySelector("#aspect-love .aspect-bar");
const moneyBar       = document.querySelector("#aspect-money .aspect-bar");
const workText       = document.getElementById("work-text");
const studyText      = document.getElementById("study-text");
const loveText       = document.getElementById("love-text");
const moneyText      = document.getElementById("money-text");
const resultQuote    = document.getElementById("result-quote");
const retryBtn       = document.getElementById("retry-btn");

/* =============================================================
   水晶球 Canvas 繪製
   ============================================================= */
function drawCrystalBall(ctx, w, h) {
  const cx = w / 2, cy = h / 2, r = w * 0.42;

  // 底座
  ctx.fillStyle = "#3b2d6e";
  ctx.beginPath();
  ctx.ellipse(cx, cy + r + 8, r * 0.7, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // 球體漸層
  const grad = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.1, cx, cy, r);
  grad.addColorStop(0, "rgba(220, 200, 255, 0.7)");
  grad.addColorStop(0.4, "rgba(120, 80, 200, 0.5)");
  grad.addColorStop(0.8, "rgba(60, 30, 120, 0.6)");
  grad.addColorStop(1, "rgba(20, 10, 50, 0.8)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // 光暈
  const glowGrad = ctx.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 1.3);
  glowGrad.addColorStop(0, "rgba(167, 139, 250, 0)");
  glowGrad.addColorStop(1, "rgba(167, 139, 250, 0.15)");
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.3, 0, Math.PI * 2);
  ctx.fill();

  // 高光
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.2, cy - r * 0.3, r * 0.18, r * 0.12, -0.5, 0, Math.PI * 2);
  ctx.fill();
}

// 初始繪製
const cCtx = crystalCanvas.getContext("2d");
drawCrystalBall(cCtx, 200, 200);

/* =============================================================
   星空背景
   ============================================================= */
(function initStarfield() {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");
  let stars = [];
  const STAR_COUNT = 120;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        dAlpha: (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? 1 : -1)
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.dAlpha;
      if (s.alpha <= 0.1 || s.alpha >= 1) s.dAlpha *= -1;
      ctx.fillStyle = `rgba(200, 190, 255, ${s.alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();

/* =============================================================
   占卜邏輯
   ============================================================= */
let lastIndex = -1;

function getRandomFortune() {
  let idx;
  do {
    idx = Math.floor(Math.random() * FORTUNES.length);
  } while (idx === lastIndex && FORTUNES.length > 1);
  lastIndex = idx;
  return FORTUNES[idx];
}

function showResult(fortune) {
  resultEmoji.textContent = fortune.emoji;
  resultName.textContent  = fortune.name;
  resultDesc.textContent  = fortune.desc;
  resultQuote.textContent = fortune.quote;

  // 先歸零
  workBar.style.width  = "0%";
  studyBar.style.width = "0%";
  loveBar.style.width  = "0%";
  moneyBar.style.width = "0%";

  workText.textContent  = fortune.workT;
  studyText.textContent = fortune.studyT;
  loveText.textContent  = fortune.loveT;
  moneyText.textContent = fortune.moneyT;

  resultSection.classList.remove("hidden");

  // 動態長條動畫（延遲啟動）
  requestAnimationFrame(() => {
    setTimeout(() => {
      workBar.style.width  = fortune.work + "%";
      studyBar.style.width = fortune.study + "%";
      loveBar.style.width  = fortune.love + "%";
      moneyBar.style.width = fortune.money + "%";
    }, 100);
  });

  // 捲動到結果區
  setTimeout(() => {
    resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 200);
}

function doDivination() {
  // 加旋轉動畫
  crystalBall.classList.add("spinning");

  setTimeout(() => {
    crystalBall.classList.remove("spinning");
    const fortune = getRandomFortune();
    showResult(fortune);
  }, 1000);
}

/* =============================================================
   事件綁定
   ============================================================= */
crystalBall.addEventListener("click", doDivination);
crystalBall.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    doDivination();
  }
});

retryBtn.addEventListener("click", () => {
  resultSection.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(doDivination, 500);
});
