
const stationNames = {
    rasht: "ایستگاه رشت",
    qazvin: "ایستگاه قزوین",
    kermanshah: "ایستگاه کرمانشاه",
    khosravi: "مرز خسروی"
};

const questions = [
    // ایستگاه رشت
    [
        {
            type: "mcq",
            text: "کدام واژه به شکل صحیح نوشته شده است؟",
            options: ["هسرت", "حسرت", "حصرت", "حسرد"],
            answer: 1,
            correct: "آفرین! واژهٔ «حسرت» را درست انتخاب کردی."
        },
        {
            type: "mcq",
            text: "کدام شکل نوشتاری درست است؟",
            options: ["افسوس", "افصوس", "افسوص", "افصوث"],
            answer: 0,
            correct: "آفرین! شکل درست واژه «افسوس» است."
        },
        {
            type: "mcq",
            text: "کدام واژه به معنای رویداد و پیشامد است و درست نوشته شده است؟",
            options: ["واقعه", "واقیعه", "واقئه", "واقهه"],
            answer: 0,
            correct: "درست است! «واقعه» به معنای رویداد و پیشامد است."
        }
    ],

    // ایستگاه قزوین
    [
        {
            type: "tf",
            text: "آیا واژهٔ «سوگوارانه» درست نوشته شده است؟",
            options: ["درست", "نادرست"],
            answer: 0,
            correct: "آفرین! «سوگوارانه» درست نوشته شده است."
        },
        {
            type: "tf",
            text: "آیا واژهٔ «عندوه» درست نوشته شده است؟",
            options: ["درست", "نادرست"],
            answer: 1,
            correct: "آفرین! شکل درست این واژه «اندوه» است."
        },
        {
            type: "tf",
            text: "آیا واژهٔ «می تپیدی» درست نوشته شده است؟",
            options: ["درست", "نادرست"],
            answer: 0,
            correct: "آفرین! پاسخ مطابق متن تمرین درست است."
        }
    ],

    // ایستگاه کرمانشاه
    [
        {
            type: "mcq",
            text: "شاعر در این سروده با لحنی .......... از واقعه کربلا یاد می‌کند.",
            options: ["حماسی", "سوگوارانه", "میهنی", "بی‌تفاوت"],
            answer: 1,
            correct: "آفرین! واژهٔ «سوگوارانه» با مفهوم جمله هماهنگ است."
        },
        {
            type: "mcq",
            text: "در شعر، از خانواده امام حسین با تعبیر نسل .......... یاد شده است.",
            options: ["هیدر", "حیدر", "بزرگ", "اصغر"],
            answer: 1,
            correct: "درست است! واژهٔ مورد نظر «حیدر» است."
        },
        {
            type: "mcq",
            text: "در شعر، از رود .......... یاد شده است.",
            options: ["دجله", "بحر", "فرات", "فراط"],
            answer: 2,
            correct: "آفرین! نام درست رود «فرات» است."
        }
    ],

    // مرز خسروی
    [
        {
            type: "mcq",
            text: "در جملهٔ زیر واژهٔ نادرست را پیدا کن و شکل صحیح آن را انتخاب کن:\n«در این درس شاعر از ویداع و اندوه سخن می‌گوید.»",
            options: ["وداع", "ویداع", "وداعه", "وداه"],
            answer: 0,
            correct: "آفرین! شکل درست واژه «وداع» است."
        },
        {
            type: "mcq",
            text: "در جملهٔ زیر شکل درست واژه را انتخاب کن:\n«قرقهٔ بحر بلا بود در آن بر تشنه»",
            options: ["بهر", "غرغه", "قرغه", "غرقه"],
            answer: 3,
            correct: "آفرین! شکل درست واژه «غرقه» است."
        },
        {
            type: "mcq",
            text: "در جملهٔ زیر شکل درست واژه را انتخاب کن:\n«ماند بر یاد حسین تا صف مهشر تشنه»",
            options: ["سف", "ثف", "محشر", "مشهر"],
            answer: 2,
            correct: "آفرین! شکل درست واژه «محشر» است."
        }
    ]
];

// عناصر صفحه
const mapWrapper = document.getElementById("mapWrapper");
const mapPoints = [...document.querySelectorAll(".map-point")];

const finalPoint = document.getElementById("finalPoint");
const playerToken = document.getElementById("playerToken");

const questionOverlay = document.getElementById("questionOverlay");
const stationTitle = document.getElementById("stationTitle");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");

const feedback = document.getElementById("feedback");
const feedbackText = document.getElementById("feedbackText");
const retryButton = document.getElementById("retryButton");
const nextButton = document.getElementById("nextButton");
const closeQuestion = document.getElementById("closeQuestion");

const finalStage = document.getElementById("finalStage");
const wordBank = document.getElementById("wordBank");
const finalSentence = document.getElementById("finalSentence");
const submitSentence = document.getElementById("submitSentence");
const sentenceFeedback = document.getElementById("sentenceFeedback");
const endingScreen = document.getElementById("endingScreen");

const medalDisplay = document.getElementById("medalDisplay");
const resultName = document.getElementById("resultName");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const scoreDisplay = document.getElementById("scoreDisplay");

// وضعیت بازی
let progress = 0;
let selectedQuestion = null;
let answeredCorrectly = false;
let selectedWords = [];
let score = 0;

const words = [
    "حضرت",
    "افسوس",
    "سوگوارانه",
    "اندوه",
    "وداع",
    "بهر",
    "خشک",
    "سوخته",
    "فرات",
    "عاشورا"
];

// نمایش امتیاز
function updateScore() {
    scoreDisplay.textContent = score.toLocaleString("fa-IR");
}

// اطلاعات سؤال
function getQuestionInfo(index) {
    const stationIndex = Math.floor(index / 3);
    const questionIndex = index % 3;

    const stationIds = [
        "rasht",
        "qazvin",
        "kermanshah",
        "khosravi"
    ];

    return {
        stationId: stationIds[stationIndex],
        stationIndex,
        questionIndex,
        question: questions[stationIndex][questionIndex]
    };
}

// باز کردن سؤال
function openQuestion(index) {
    if (index !== progress || progress >= 12) return;

    selectedQuestion = index;
    answeredCorrectly = false;

    const info = getQuestionInfo(index);

    stationTitle.textContent = stationNames[info.stationId];
    questionNumber.textContent =
       ` سؤال ${info.questionIndex + 1} از ۳`;

    questionText.textContent = info.question.text;

    feedback.hidden = true;
    retryButton.hidden = true;
    nextButton.hidden = true;

    answerOptions.innerHTML = "";

    info.question.options.forEach((option, optionIndex) => {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(optionIndex);
        });

        answerOptions.appendChild(button);
    });

    questionOverlay.hidden = false;
}

// بررسی پاسخ
function checkAnswer(selectedIndex) {
    if (answeredCorrectly) return;

    const info = getQuestionInfo(selectedQuestion);
    const isCorrect = selectedIndex === info.question.answer;

    const buttons = [...answerOptions.querySelectorAll("button")];

    buttons.forEach(button => {
        button.classList.remove("wrong");
    });

    feedback.hidden = false;

    if (isCorrect) {
        answeredCorrectly = true;
        score += 20;
        updateScore();

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (index === info.question.answer) {
                button.classList.add("correct");
            }
        });

        feedbackText.textContent = info.question.correct;
        retryButton.hidden = true;
        nextButton.hidden = false;

        nextButton.textContent =
            progress === 11
                ? "رفتن به مرحلهٔ پایانی"
                : "ادامهٔ مسیر";

    } else {
        score -= 5;
        updateScore();

        buttons[selectedIndex].classList.add("wrong");

        feedbackText.textContent =
            "این پاسخ درست نیست؛ دوباره تلاش کن!";

        retryButton.hidden = false;
        nextButton.hidden = true;
    }
}

// تلاش دوباره
retryButton.addEventListener("click", () => {
    if (selectedQuestion !== null) {
        openQuestion(selectedQuestion);
    }
});


// رفتن به سؤال بعدی
nextButton.addEventListener("click", () => {
    if (!answeredCorrectly) return;

    mapPoints[progress].classList.add("completed");

    progress++;

    questionOverlay.hidden = true;

    if (progress >= 12) {
        finishStations();
        return;
    }

    movePlayer();
    updatePoints();
});

// بستن پنجره سؤال
closeQuestion.addEventListener("click", () => {
    questionOverlay.hidden = true;
});

// حرکت نشانگر بازیکن
function movePlayer(target = mapPoints[progress]) {
    if (!target || !mapWrapper) return;

    const wrapperRect = mapWrapper.getBoundingClientRect();
    const pointRect = target.getBoundingClientRect();

    const x =
        pointRect.left + pointRect.width / 2 - wrapperRect.left;

    const y =
        pointRect.top + pointRect.height / 2 - wrapperRect.top;

    playerToken.style.left =
        `${(x / wrapperRect.width) * 100}%`;

    playerToken.style.top =
        `${(y / wrapperRect.height) * 100}%`;
}

// فعال و غیرفعال کردن نقاط
function updatePoints() {
    mapPoints.forEach((point, index) => {
        point.disabled = index !== progress;
        point.classList.toggle("active", index === progress);
    });
}

// کلیک روی نقاط نقشه
mapPoints.forEach((point, index) => {
    point.addEventListener("click", () => {
        if (index !== progress) return;
        openQuestion(index);
    });
});

// رسیدن به آستانه حرم
finalPoint.addEventListener("click", () => {
    if (progress !== 12 || finalPoint.disabled) return;

    finalPoint.disabled = true;
    finalStage.hidden = false;

    finalStage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// پایان چهار ایستگاه
function finishStations() {
    mapPoints.forEach(point => {
        point.disabled = true;
        point.classList.remove("active");
    });

    finalPoint.disabled = false;
    finalPoint.classList.add("active");

    movePlayer(finalPoint);
}

// راهنمای مرحله پایانی
const sentenceInstruction = document.createElement("p");

sentenceInstruction.className = "sentence-instruction";
sentenceInstruction.textContent =
    "حداقل ۳ واژه از بانک واژگان را انتخاب کن و با استفاده از آن‌ها یک جملهٔ کامل و معنادار درباره امام حسین (ع) و کربلا بنویس.";

wordBank.parentElement.insertBefore(
    sentenceInstruction,
    wordBank
);

// ساخت واژه‌های مرحله پایانی
words.forEach(word => {
    const button = document.createElement("button");

    button.className = "word-item";
    button.textContent = word;

    button.addEventListener("click", () => {
        if (selectedWords.includes(word)) return;

        selectedWords.push(word);

        finalSentence.value =
            selectedWords.join(" ") + " ";

        button.disabled = true;
        button.style.opacity = "0.5";
    });

    wordBank.appendChild(button);
});

// پیام پایانی بازی
function addEndingMessage() {
    const resultCard = endingScreen.querySelector(".result-card");

    if (document.getElementById("imamGreeting")) return;

    // استفاده از پاراگراف پایانی که از قبل در HTML وجود دارد
    const endingText = resultCard.querySelector("p:last-child");

    endingText.textContent =
        "آفرین! سفر واژه‌ها را با موفقیت به پایان رساندی. در این مسیر، واژه‌ها را شناختی، درست‌نویسی را تمرین کردی، خطاها را اصلاح کردی و سرانجام با واژه‌های آموخته‌شده، جمله‌ای تازه ساختی. این سفر به پایان رسید، اما یادگیری همچنان ادامه دارد...";
    endingText.classList.add("congratulation")
    endingText.style.fontSize = "15px";
    endingText.style.lineHeight = "1.8";

    // اضافه کردن سلام درون کارت نتیجه
    const greeting = document.createElement("p");

    greeting.id = "imamGreeting";
    greeting.textContent = "السلام علیک یا اباعبدالله (ع)";

    greeting.style.textAlign = "center";
    greeting.style.fontWeight = "bold";
    greeting.style.fontSize = "18px";
    greeting.style.marginTop = "12px";

    resultCard.appendChild(greeting);
}

// نمایش نتیجه نهایی
function showFinalResult() {
    const playerName =
        document.getElementById("playerName").value.trim();

    resultName.textContent = playerName || "مسافر عزیز";
    const resultEvaluation = document.getElementById("resultEvaluation");

if (score >= 250) {
    resultEvaluation.textContent = "عالی بود! 🌟";
} else if (score >= 220) {
    resultEvaluation.textContent = "خوب بود! 🌸";
} else {
    resultEvaluation.textContent = "تلاش بیشتر! 💪";
}

    finalScore.textContent =
       ` امتیاز نهایی: ${Math.max(0, score).toLocaleString("fa-IR")}`;

if (score >= 250) {
        medalDisplay.textContent = "🥇";
    
    } else if (score >= 220) {
        medalDisplay.textContent = "🥈";
       
    } else {
        medalDisplay.textContent = "🥉";
        
    }

    addEndingMessage();

    endingScreen.hidden = false;
}

// ثبت جمله پایانی
submitSentence.addEventListener("click", () => {
    const sentence = finalSentence.value.trim();

    if (sentence.length < 10) {
        sentenceFeedback.textContent =
            "جمله‌ات را کمی کامل‌تر بنویس.";
        sentenceFeedback.hidden = false;
        return;
    }

    const cleanWord = word =>
        word.replace(/[،.!؟؛,:()"«»]/g, "");

    const sentenceWords = sentence
        .split(/\s+/)
        .map(cleanWord)
        .filter(word => word.length > 0);

    if (sentenceWords.length < 4) {
        sentenceFeedback.textContent =
            "جمله‌ات باید حداقل ۴ کلمه داشته باشد.";
        sentenceFeedback.hidden = false;
        return;
    }

    const usedWords = words.filter(word =>
        sentenceWords.includes(word)
    );
    
    if (usedWords.length < 3) {
        sentenceFeedback.textContent =
            "باید دست‌کم ۳ واژه از بانک واژگان را در جمله‌ات به کار ببری.";
        sentenceFeedback.hidden = false;
        return;
    }

    score += 20;
    updateScore();

    sentenceFeedback.textContent =
       ` آفرین! جمله‌ات ثبت شد. ${usedWords.length} واژه از بانک استفاده کردی و ۲۰ امتیاز گرفتی.`;

    sentenceFeedback.hidden = false;
    submitSentence.disabled = true;

    showFinalResult();
});

// شروع بازی
function startGame() {
    updatePoints();

    if (mapPoints.length > 0) {
        movePlayer();
    }
}

startGame();

// تنظیم دوباره جای نشانگر هنگام تغییر اندازه صفحه
window.addEventListener("resize", () => {
    if (progress < 12) {
        movePlayer();
    } else if (!finalPoint.disabled) {
        movePlayer(finalPoint);
    }
})
