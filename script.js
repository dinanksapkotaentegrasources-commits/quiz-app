const startScreen = document.querySelector(".start-screen");
const quizScreen = document.querySelector(".quiz-screen");
const startBtn = document.getElementById("start-btn");
const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultScreen = document.querySelector(".result-screen");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

let questions = [];
let currentIndex = 0;
let score = 0;

async function loadQuestions() {
    try {
        const response = await fetch("questions.json");
        questions = await response.json();
    } catch (error) {
        startScreen.querySelector("p").textContent =
            "Questions load garna sakiena 😢 (questions.json check gara)";
        startBtn.disabled = true;
    }
}

function showQuestion() {
    const q = questions[currentIndex];

    progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    nextBtn.disabled = true;
    nextBtn.textContent = currentIndex === questions.length - 1 ? "Finish" : "Next";

    q.options.forEach(function (optionText, index) {
        const btn = document.createElement("button");
        btn.textContent = optionText;
        btn.classList.add("option");
        btn.addEventListener("click", function () {
            selectAnswer(index);
        });
        optionsEl.appendChild(btn);
    });
}

function selectAnswer(selectedIndex) {
    const correctIndex = questions[currentIndex].answer;
    const buttons = optionsEl.querySelectorAll(".option");

    buttons.forEach(function (btn, i) {
        btn.disabled = true;
        if (i === correctIndex) {
            btn.classList.add("correct");
        } else if (i === selectedIndex) {
            btn.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
    }
    nextBtn.disabled = false;
}

function startQuiz() {
    currentIndex = 0;
    score = 0;
    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
}

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    scoreText.textContent = `${score} / ${questions.length}`;
}

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", function () {
    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

loadQuestions();