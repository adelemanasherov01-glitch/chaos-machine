
// =================================
// THE CHAOS MACHINE - MAIN SYSTEM
// =================================

console.log("CHAOS MACHINE SYSTEM ONLINE 💜");

// מאגר החלטות מטופשות
const decisions = [
    "לכי לשתות מים. את כנראה צריכה את זה.",
    "היום את הופכת לכוכבת רוק. אין ברירה.",
    "תשלחי למישהו הודעה עם אימוג'י אקראי.",
    "תעשי סיבוב ניצחון בבית כאילו זכית באוסקר.",
    "תאכלי משהו טעים. זו פקודה.",
    "תעמדי מול המראה ותגידי: אני אגדה.",
    "תעשי פרצוף דרמטי במשך 10 שניות.",
    "תכריזי שאת נשיאת ממלכת הכריות.",
    "תני שם חדש לחפץ שנמצא לידך.",
    "תעשי ריקוד ניצחון בלי סיבה.",
    "תנוחי חמש דקות. את עובדת קשה מדי.",
    "תדברי במבטא בריטי למשך דקה."
];

// מאגר תירוצים
const excuses = [
    "החתול שלי השתלט על לוח הזמנים.",
    "הייתה לי פגישה דחופה עם המקרר.",
    "היקום ביקש ממני לקחת הפסקה.",
    "הייתה תקלה במערכת ההפעלה של המוח שלי.",
    "ניסיתי לפתור משוואה עם שניצל.",
    "נחטפתי על ידי ערימת כביסה.",
    "הייתי עסוקה במחקר מדעי על שוקולד.",
    "השעון שלי החליט לחיות באזור זמן אחר.",
    "הייתי במשימה סודית מטעם ממשלת הכריות.",
    "הייתה לי שיחה חשובה עם העציץ."
];

// פונקציית הפעלת האתר
function startChaos() {
    const messages = [
        "המערכת הופעלה. אין דרך חזרה. 💜",
        "ברוכה הבאה לממלכת הכאוס!",
        "אזהרה: רמות השטויות עולות.",
        "מתחברת ליקום... החיבור לא הגיוני."
    ];

    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    document.getElementById("welcome-message").textContent =
        randomMessage;
}

// מכונת החלטות
function makeDecision() {
    const randomIndex =
        Math.floor(Math.random() * decisions.length);

    document.getElementById("decision-result").textContent =
        "🎲 " + decisions[randomIndex];
}

// מד הדרמה
let drama = Number(localStorage.getItem("chaosDrama")) || 0;

function updateDrama() {
    document.getElementById("drama-number").textContent =
        drama + "%";

    document.getElementById("drama-bar").style.width =
        drama + "%";

    localStorage.setItem("chaosDrama", drama);
}

// מעלות את רמת הדרמה
function increaseDrama() {
    const increase = Math.floor(Math.random() * 16) + 5;

    drama = Math.min(100, drama + increase);

    updateDrama();

    if (drama === 100) {
        document.getElementById("drama-number").textContent =
            "100% 💀";

        alert("🚨🚨 אזהרה! רמת הדרמה הגיעה למקסימום!");
    }
}

// מחולל תירוצים
function generateExcuse() {
    const randomIndex =
        Math.floor(Math.random() * excuses.length);

    document.getElementById("excuse-result").textContent =
        "🤡 " + excuses[randomIndex];
}

// החדר הסודי
function secretRoom() {
    const password = prompt("🔐 הכניסי את הסיסמה הסודית:");

    const secretResult =
        document.getElementById("secret-result");

    if (password === null) {
        secretResult.textContent =
            "הכניסה בוטלה. החשדנות שלך מוצדקת.";
    } else if (password.toUpperCase() === "CHAOS2026") {
        secretResult.textContent =
            "🎉 ברוכה הבאה לסוכנת הכאוס! את מורשית כניסה!";
        document.body.style.boxShadow =
            "inset 0 0 100px #b34dff";
    } else {
        secretResult.textContent =
            "⛔ סיסמה שגויה! מי את בכלל?!";
    }
}

// מפעילים את מד הדרמה בטעינת האתר
updateDrama();

console.log("ALL SYSTEMS READY 🚀");
