
// ======================================
// 💜 THE CHAOS MACHINE - FIXED VERSION
// ======================================

console.log("CHAOS MACHINE ONLINE 💜");

// החלטות
const decisions = [
    "לכי לשתות מים. זו פקודה!",
    "את הולכת להיות כוכבת רוק היום.",
    "תעשי ריקוד ניצחון באמצע החדר.",
    "תכריזי שאת מלכת הבית.",
    "תני שם חדש לחפץ לידך.",
    "תאכלי משהו טעים. המדע דורש זאת.",
    "תעשי פרצוף דרמטי במשך 10 שניות.",
    "היום את גיבורת על. אין ויכוח."
];

// תירוצים
const excuses = [
    "החתול השתלט לי על לוח הזמנים.",
    "הייתה לי פגישה עם המקרר.",
    "היקום ביקש ממני הפסקה.",
    "המוח שלי עשה עדכון תוכנה.",
    "נחטפתי על ידי ערימת כביסה.",
    "הייתי במשימה סודית של ממשלת הכריות.",
    "השעון החליט לחיות באזור זמן אחר."
];

// 1. הפעלת הכאוס
function startChaos() {
    const messages = [
        "המערכת הופעלה! אין דרך חזרה 💜",
        "ברוכה הבאה לממלכת הכאוס!",
        "אזהרה: רמות השטויות עולות!",
        "מתחברת ליקום... החיבור לא הגיוני."
    ];

    const el = document.getElementById("welcome-message");
    if (el) {
        el.textContent =
            messages[Math.floor(Math.random() * messages.length)];
    }

    earnXP();
}

// 2. מכונת החלטות
function makeDecision() {
    const el = document.getElementById("decision-result");
    if (!el) return;

    el.textContent =
        "🎲 " + decisions[Math.floor(Math.random() * decisions.length)];

    earnXP();
}

// 3. מד הדרמה
let drama = Number(localStorage.getItem("chaosDrama")) || 0;

function updateDrama() {
    const number = document.getElementById("drama-number");
    const bar = document.getElementById("drama-bar");

    if (number) number.textContent = drama + "%";
    if (bar) bar.style.width = drama + "%";

    localStorage.setItem("chaosDrama", drama);
}

function increaseDrama() {
    drama = Math.min(100, drama + Math.floor(Math.random() * 16) + 5);

    updateDrama();

    if (drama === 100) {
        alert("🚨 הדרמה הגיעה למקסימום! הצילו!");
    }

    earnXP();
}

// 4. מחולל תירוצים
function generateExcuse() {
    const el = document.getElementById("excuse-result");
    if (!el) return;

    el.textContent =
        "🤡 " + excuses[Math.floor(Math.random() * excuses.length)];

    earnXP();
}

// 5. חדר סודי
function secretRoom() {
    const password = prompt("🔐 מה הסיסמה הסודית?");

    const el = document.getElementById("secret-result");
    if (!el) return;

    if (password === null) {
        el.textContent = "הכניסה בוטלה. חשוד מאוד...";
    } else if (password.toUpperCase() === "CHAOS2026") {
        el.textContent = "🎉 ברוכה הבאה, סוכנת הכאוס!";
        earnXP();
    } else {
        el.textContent = "⛔ סיסמה שגויה! נסי שוב.";
    }
}

// 6. גלגל המזל
const wheelTasks = [
    "🎤 שירי כאילו את בהופעה!",
    "🍕 בדקי אם יש משהו טעים במקרר.",
    "🕺 ריקוד ניצחון של 20 שניות!",
    "👑 הכריזי על עצמך כמלכת הבית.",
    "🐸 דברי כמו צפרדע במשך דקה.",
    "🚀 את יוצאת למשימה בחלל!"
];

let wheelRotation = 0;
let wheelBusy = false;

function spinWheel() {
    if (wheelBusy) return;

    const wheel = document.getElementById("wheel");
    const result = document.getElementById("wheel-result");

    if (!wheel || !result) return;

    wheelBusy = true;
    result.textContent = "הגורל חושב... 🎲";

    const chosen = Math.floor(Math.random() * wheelTasks.length);

    wheelRotation += 1800 + Math.random() * 720;
    wheel.style.transform = `rotate(${wheelRotation}deg)`;

    setTimeout(() => {
        result.textContent = wheelTasks[chosen];
        wheelBusy = false;
        earnXP();
    }, 4100);
}

// 7. נקודות XP
let xp = Number(localStorage.getItem("chaosXP")) || 0;

function updateXP() {
    const number = document.getElementById("xp-number");
    const bar = document.getElementById("xp-bar");
    const levelName = document.getElementById("level-name");

    const level = Math.floor(xp / 100) + 1;
    const progress = xp % 100;

    if (number) number.textContent = xp + " XP";
    if (bar) bar.style.width = progress + "%";

    if (levelName) {
        let title = "מתחילה בכאוס";

        if (level === 2) title = "מתלמדת כאוס";
        if (level === 3) title = "מומחית לשטויות";
        if (level >= 4 && level < 6) title = "אגדת הכאוס";
        if (level >= 6) title = "אלילת הכאוס 👑";

        levelName.textContent = "דרגה " + level + " – " + title;
    }

    localStorage.setItem("chaosXP", xp);
}

function earnXP() {
    xp += 10;
    updateXP();
}

// 8. CHAOS BOT
const botReplies = [
    "אני חושב שהמקרר מסתיר ממך משהו. 🧐",
    "ניסית לכבות ולהדליק את החיים?",
    "החישובים שלי אומרים שאת צריכה פיצה.",
    "אני רובוט, אבל גם אני צריך חופשה.",
    "היקום שלח לי הודעה. היא הייתה רק אימוג'י.",
    "אני מאשר את ההחלטה שלך. אין לי מושג מה היא.",
    "נא להישאר רגועה. או שלא.",
    "מחשבת... שכחתי מה שאלת."
];

function talkToBot() {
    const el = document.getElementById("bot-message");
    if (!el) return;

    el.textContent =
        "🤖 " + botReplies[Math.floor(Math.random() * botReplies.length)];

    earnXP();
}

// 9. הפתעה להורים
function showParentsSurprise() {
    const el = document.getElementById("parents-message");
    if (!el) return;

    el.textContent =
        "💜 אמא ואבא, בניתי את כל האתר הזה בעצמי! " +
        "למדתי, ניסיתי, תיקנתי ולא ויתרתי. " +
        "רציתי להראות לכם שאני יכולה ליצור דברים מדהימים. אוהבת אתכם! 💜";

    earnXP();
}

// 10. מצב דיסקו
function toggleDisco() {
    document.body.classList.toggle("disco");
    playSound();
}

// 11. אפקט צליל
function playSound() {
    const AudioClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioClass) return;

    const audio = new AudioClass();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(440, audio.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
        880, audio.currentTime + 0.2
    );

    gain.gain.setValueAtTime(0.12, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001, audio.currentTime + 0.35
    );

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start();
    oscillator.stop(audio.currentTime + 0.35);
}

// הפעלת נתונים ראשוניים
updateDrama();
updateXP();

console.log("ALL SYSTEMS READY 🚀");
// ===== ULTIMATE CHAOS JAVASCRIPT =====

// 1. סריקת מערכת
function startSystemScan() {
  const status = document.getElementById("scan-status");
  const messages = [
    "סורקת את רמת הכאוס שלך...",
    "בודקת אם את אנושית...",
    "מאתרת ניצוצות של טירוף...",
    "הסריקה הושלמה! את מסוכנת למערכת 😈"
  ];

  let step = 0;
  status.textContent = messages[step];

  const timer = setInterval(() => {
    step++;

    if (step < messages.length) {
      status.textContent = messages[step];
    } else {
      clearInterval(timer);
    }
  }, 1100);
}

// 2. צ'אט עם הרובוט
function sendBotMessage() {
  const input = document.getElementById("chat-input");
  const chat = document.getElementById("chat-messages");
  const message = input.value.trim();

  if (!message) return;

  const userBubble = document.createElement("p");
  userBubble.className = "user-bubble";
  userBubble.textContent = "🧑 " + message;
  chat.appendChild(userBubble);

  input.value = "";

  const lowerMessage = message.toLowerCase();

  let answer = "מעניין... אני צריך לפחות 47 שניות כדי להבין את זה. 🤖";

  if (lowerMessage.includes("שלום") || lowerMessage.includes("היי")) {
    answer = "שלום לך, מנהלת הכאוס! 👑";
  } else if (lowerMessage.includes("מה נשמע")) {
    answer = "המעבד שלי רותח מרוב דרמה. תודה ששאלת! 🔥";
  } else if (lowerMessage.includes("בדיחה")) {
    answer = "למה המחשב הלך לרופא? כי היה לו וירוס! 😂";
  } else if (lowerMessage.includes("אהבה")) {
    answer = "אהבה היא כמו Wi-Fi: לפעמים לא רואים אותה, אבל מרגישים כשאין אותה. 💜";
  } else if (lowerMessage.includes("כאוס")) {
    answer = "כאוס? סוף סוף מישהי שמדברת בשפה שלי! 😈";
  } else if (lowerMessage.includes("עזרה")) {
    answer = "העצה שלי: לחצי על כל הכפתורים. מה כבר יכול להשתבש? 🚀";
  }

  setTimeout(() => {
    const botBubble = document.createElement("p");
    botBubble.className = "bot-bubble";
    botBubble.textContent = "🤖 " + answer;
    chat.appendChild(botBubble);
    chat.scrollTop = chat.scrollHeight;
  }, 450);

  chat.scrollTop = chat.scrollHeight;
  completeMission("bot");
}

// 3. משימות והישגים
const completedChaosMissions = new Set(
  JSON.parse(localStorage.getItem("chaosMissions") || "[]")
);

function completeMission(mission) {
  if (completedChaosMissions.has(mission)) {
    document.getElementById("mission-status").textContent =
      "המשימה הזאת כבר הושלמה! את מהירה מדי 😎";
    return;
  }

  completedChaosMissions.add(mission);

  localStorage.setItem(
    "chaosMissions",
    JSON.stringify([...completedChaosMissions])
  );

  const count = completedChaosMissions.size;

  document.getElementById("mission-status").textContent =
    `הושלמו ${count} מתוך 3 משימות`;

  const achievements = document.getElementById("achievement-list");

  const names = {
    click: "🖱️ אלופת הקליקים",
    bot: "🤖 לוחשת לרובוטים",
    puzzle: "🔐 מפצחת הקודים"
  };

  achievements.textContent =
    [...completedChaosMissions].map(item => names[item]).join(" | ");

  if (typeof earnXP === "function") {
    earnXP();
  }

  if (count === 3) {
    achievements.textContent += " | 👑 מלכת הכאוס!";
  }
}

// 4. חדר הבריחה
function solvePuzzle() {
  const answer = document
    .getElementById("puzzle-answer")
    .value.trim()
    .toLowerCase();

  const result = document.getElementById("puzzle-result");

  if (answer === "שעון" || answer === "clock") {
    result.textContent = "🎉 נכון!!! פתחת את החדר!";
    result.style.color = "#a8ffbd";
    completeMission("puzzle");
  } else {
    result.textContent = "❌ לא הפעם... נסי לחשוב על משהו שמראה שעה.";
    result.style.color = "#ff9b9b";
  }
}

// 5. חדר היוצרת
function openCreatorRoom() {
  const code = document.getElementById("creator-code").value.trim();
  const content = document.getElementById("creator-content");

  if (code === "CHAOS2026") {
    content.classList.add("show");

    const missions = completedChaosMissions.size;
    const xp = localStorage.getItem("chaosXP") || "0";

    document.getElementById("creator-stats").textContent =
      `המשימות שהושלמו: ${missions}/3 | נקודות XP: ${xp}`;
  } else {
    content.classList.remove("show");
    alert("🚨 קוד שגוי! מערכת היוצרת נשארת נעולה.");
  }
}

// 6. טעינת מצב המשימות כשפותחים את האתר
function loadChaosMissions() {
  const count = completedChaosMissions.size;

  const status = document.getElementById("mission-status");
  const achievements = document.getElementById("achievement-list");

  const names = {
    click: "🖱️ אלופת הקליקים",
    bot: "🤖 לוחשת לרובוטים",
    puzzle: "🔐 מפצחת הקודים"
  };

  status.textContent = `הושלמו ${count} מתוך 3 משימות`;

  if (count === 0) {
    achievements.textContent = "🔒 עדיין אין הישגים. צאי למשימה!";
  } else {
    achievements.textContent =
      [...completedChaosMissions].map(item => names[item]).join(" | ");
  }

  if (count === 3) {
    achievements.textContent += " | 👑 מלכת הכאוס!";
  }
}

loadChaosMissions();
// ===== PART 5: CHAOS APOCALYPSE JAVASCRIPT =====

// 1. מצב אפוקליפסה
let apocalypseActive = false;

function toggleApocalypse() {
  apocalypseActive = !apocalypseActive;

  document.body.classList.toggle("apocalypse-mode", apocalypseActive);

  const status = document.getElementById("apocalypse-status");

  if (apocalypseActive) {
    status.textContent = "🚨 האפוקליפסה התחילה! הצילו את הפיקסלים!";
  } else {
    status.textContent = "😇 המשבר הסתיים. העולם חזר להיות מוזר כרגיל.";
  }
}

// 2. מחולל כאוס אקראי
function randomChaos() {
  const events = [
    "🦄 חד קרן נבחר לראש ממשלת הגלקסיה!",
    "🍕 הפיצה הודיעה שהיא רוצה להיות עגולה יותר.",
    "🐸 צפרדע מסתורית השתלטה על קבוצת הוואטסאפ.",
    "🚀 החללית הבאה תופעל על ידי צחוק בלבד.",
    "🧦 כל הגרביים הבודדים התאחדו למפלגה!",
    "👽 חייזרים ביקשו מתכון לשקשוקה.",
    "🪩 המסיבה הוכרזה רשמית כחשובה יותר משיעורי בית.",
    "🐱 חתול קיבל תואר דוקטור במדעי השינה.",
    "🍉 אבטיח ביקש חופשה שנתית.",
    "🎩 הכובע שלך יודע יותר סודות ממה שנדמה לך."
  ];

  const result = document.getElementById("random-chaos-result");
  const event = events[Math.floor(Math.random() * events.length)];

  result.textContent = event;
  completeMission("click");
}

// 3. חדשות הכאוס
const chaosHeadlines = [
  "🚨 דיווח: מישהו אכל את העוגייה האחרונה. המצב מתוח.",
  "🌍 מדענים גילו שכפתור ה'סנוז' הוא המצאה גאונית.",
  "🐧 פינגווין נצפה הולך לעבודה עם תיק מנהלים.",
  "📢 מומחים ממליצים על לפחות שלוש דקות של ריקוד ביום.",
  "🛸 חללית מסתורית ביקשה המלצה למסעדה טובה.",
  "🥔 תפוח אדמה זכה בתחרות היופי של הירקות.",
  "⚡ ועדת הכאוס אישרה עוד יום של בלגן מוחלט."
];

function nextChaosNews() {
  const headline = document.getElementById("chaos-headline");
  const current = headline.textContent;

  let next = current;

  while (next === current) {
    next = chaosHeadlines[
      Math.floor(Math.random() * chaosHeadlines.length)
    ];
  }

  headline.textContent = next;
}

// 4. מבחן אישיות
function showChaosPersonality(type) {
  const results = {
    wild: "💃 את סופת הריקודים! גם הרצפה לא מוכנה למה שמגיע.",
    genius: "🧠 את המוח שמאחורי הכאוס! יש לך תוכנית לכל דבר.",
    sleepy: "😴 את מלכת השינה! אפילו החלומות שלך צריכים הפסקה.",
    drama: "🎭 את דרמה קווין מקצועית! אפילו כוס מים הופכת לסיפור."
  };

  document.getElementById("personality-result").textContent =
    results[type] || "הכאוס לא הצליח לפענח אותך!";
}

// 5. מסיבת הפתעה להורים
function launchParentsParty() {
  const result = document.getElementById("parents-party-result");

  result.textContent =
    "💜 להורים הכי מדהימים בעולם! תודה על כל האהבה, התמיכה והצחוקים. האתר הזה נבנה במיוחד כדי להעלות לכם חיוך! אוהבת אתכם! 💜";

  const emojis = ["🎉", "💜", "⭐", "🎊", "✨", "🪩", "💖"];
  const container = document.getElementById("confetti-container");

  // מנקים קונפטי ישן
  container.innerHTML = "";

  // יוצרים חגיגה קצרה
  for (let i = 0; i < 35; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";
    piece.textContent = emojis[
      Math.floor(Math.random() * emojis.length)
    ];

    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * 1.5 + "s";

    container.appendChild(piece);
  }

  setTimeout(() => {
    container.innerHTML = "";
  }, 5000);
}
// ===== PART 6: CHAOS WORLD JAVASCRIPT =====

// מטבעות ופריטים
let chaosCoins = Number(localStorage.getItem("chaosCoins") || 0);

let ownedChaosItems = new Set(
  JSON.parse(localStorage.getItem("ownedChaosItems") || "[]")
);

let visitedChaosPlaces = new Set(
  JSON.parse(localStorage.getItem("visitedChaosPlaces") || "[]")
);

function updateCoinDisplay() {
  document.getElementById("coin-balance").textContent = chaosCoins;
  document.getElementById("owned-items").textContent =
    ownedChaosItems.size
      ? "הפריטים שלך: " + [...ownedChaosItems].map(item => {
          const names = {
            crown: "👑 כתר",
            unicorn: "🦄 חד קרן",
            spaceship: "🛸 חללית"
          };
          return names[item];
        }).join(" | ")
      : "עדיין אין לך פריטים.";
}

function addChaosCoins(amount) {
  chaosCoins += amount;
  localStorage.setItem("chaosCoins", chaosCoins);
  updateCoinDisplay();
}

// מפת העולם
function visitWorld(place) {
  const places = {
    castle: "🏰 הגעת לטירת הכאוס! המלך ביקש ממך לארגן מסיבת פיג'מות.",
    forest: "🌳 הגעת ליער המסתורין! עץ מדבר גילה לך סוד: תמיד לקחת חטיף.",
    space: "🚀 הגעת לתחנת החלל! חייזר הציע לך חברות בין-גלקטית.",
    candy: "🍭 הגעת לאי הממתקים! כל הסוכריות שרות לך שיר ניצחון."
  };

  const message = document.getElementById("world-message");
  message.textContent = places[place] || "המקום הזה עדיין מסתורי...";

  if (!visitedChaosPlaces.has(place)) {
    visitedChaosPlaces.add(place);

    localStorage.setItem(
      "visitedChaosPlaces",
      JSON.stringify([...visitedChaosPlaces])
    );

    addChaosCoins(5);
    message.textContent += " קיבלת 5 מטבעות על גילוי מקום חדש! 🪙";
  } else {
    message.textContent += " כבר ביקרת כאן!";
  }
}

// חנות
function buyChaosItem(item, price) {
  const message = document.getElementById("shop-message");

  if (ownedChaosItems.has(item)) {
    message.textContent = "כבר יש לך את הפריט הזה! ✨";
    return;
  }

  if (chaosCoins < price) {
    message.textContent =
      `אין מספיק מטבעות! חסרים לך ${price - chaosCoins} מטבעות.`;
    return;
  }

  chaosCoins -= price;
  ownedChaosItems.add(item);

  localStorage.setItem("chaosCoins", chaosCoins);
  localStorage.setItem(
    "ownedChaosItems",
    JSON.stringify([...ownedChaosItems])
  );

  message.textContent = "🎉 הצלחה! הפריט החדש שלך!";
  updateCoinDisplay();
}

// בחירת אווטאר
function chooseAvatar(avatar) {
  localStorage.setItem("chaosAvatar", avatar);

  document.getElementById("avatar-preview").textContent = avatar;
  document.getElementById("avatar-message").textContent =
    "הדמות שלך נבחרה! ברוכה הבאה לעולם הכאוס " + avatar;
}

// משחק הכוכבים
let starGameTimer = null;
let starGameActive = false;
let starGameScore = 0;
let starGameTime = 15;

function startStarGame() {
  if (starGameActive) return;

  starGameActive = true;
  starGameScore = 0;
  starGameTime = 15;

  document.getElementById("game-score").textContent = starGameScore;
  document.getElementById("game-time").textContent = starGameTime;
  document.getElementById("game-message").textContent =
    "קדימה! תפסי את הכוכב! ⭐";

  document.getElementById("game-start").disabled = true;
  document.getElementById("star-target").disabled = false;

  moveStar();

  starGameTimer = setInterval(() => {
    starGameTime--;

    document.getElementById("game-time").textContent = starGameTime;

    if (starGameTime <= 0) {
      endStarGame();
    }
  }, 1000);
}

function moveStar() {
  const star = document.getElementById("star-target");
  const area = document.getElementById("game-area");

  const maxLeft = Math.max(0, area.clientWidth - star.offsetWidth);
  const maxTop = Math.max(0, area.clientHeight - star.offsetHeight);

  star.style.left = Math.random() * maxLeft + "px";
  star.style.top = Math.random() * maxTop + "px";
}

function catchStar() {
  if (!starGameActive) return;

  starGameScore++;

  document.getElementById("game-score").textContent = starGameScore;

  moveStar();
}

function endStarGame() {
  clearInterval(starGameTimer);
  starGameActive = false;

  document.getElementById("star-target").disabled = true;
  document.getElementById("game-start").disabled = false;

  const reward = starGameScore * 2;

  addChaosCoins(reward);

  document.getElementById("game-message").textContent =
    `המשחק הסתיים! קלעת ${starGameScore} נקודות וקיבלת ${reward} מטבעות! 🪙`;

  if (starGameScore >= 10) {
    document.getElementById("game-message").textContent +=
      " את אלופת הכוכבים! 👑";
  }
}

// טעינת הנתונים השמורים
function loadChaosWorld() {
  updateCoinDisplay();

  const savedAvatar = localStorage.getItem("chaosAvatar");

  if (savedAvatar) {
    document.getElementById("avatar-preview").textContent = savedAvatar;
    document.getElementById("avatar-message").textContent =
      "הדמות השמורה שלך מחכה להרפתקה!";
  }
}

loadChaosWorld();
// ===== PART 7: CHAOS CINEMA JAVASCRIPT =====

// מסך הכניסה
function enterChaosCinema() {
  const intro = document.getElementById("cinema-intro");

  intro.classList.add("hidden");

  localStorage.setItem("chaosCinemaVisited", "true");
}

// צפייה חוזרת בפתיח
function replayChaosIntro() {
  const intro = document.getElementById("cinema-intro");

  intro.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// גלריית תמונות
function openChaosPhoto(index) {
  const photos = document.querySelectorAll(
    ".chaos-gallery img"
  );

  if (!photos[index]) return;

  const viewer = document.getElementById("photo-viewer");
  const expanded = document.getElementById("expanded-photo");

  expanded.src = photos[index].src;
  expanded.alt = photos[index].alt;

  viewer.classList.add("active");
  document.body.style.overflow = "hidden";
}

// סגירת תמונה
function closeChaosPhoto() {
  const viewer = document.getElementById("photo-viewer");

  viewer.classList.remove("active");
  document.body.style.overflow = "";
}

// סגירה באמצעות Escape
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeChaosPhoto();
  }
});

// טעינת הקולנוע
function loadChaosCinema() {
  const intro = document.getElementById("cinema-intro");

  if (!intro) return;

  // אם המבקר כבר נכנס בעבר, לא מציגים שוב את הפתיח
  if (localStorage.getItem("chaosCinemaVisited") === "true") {
    intro.classList.add("hidden");
  }
}

loadChaosCinema();

// ===== END OF PART 7 =====
