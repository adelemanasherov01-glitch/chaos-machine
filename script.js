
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
