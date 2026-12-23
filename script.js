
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
