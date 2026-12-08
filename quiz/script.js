const questions = [
  {
    q: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Making Language", "Home Tool Markup Language"],
    answer: 0,
  },
  {
    q: "Which CSS property makes a flex container's items wrap onto new lines?",
    options: ["flex-direction", "flex-wrap", "justify-content", "align-items"],
    answer: 1,
  },
  {
    q: "Which of these is NOT a JavaScript data type?",
    options: ["string", "boolean", "float", "undefined"],
    answer: 2,
  },
  {
    q: "What does typeof null return in JavaScript?",
    options: ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""],
    answer: 2,
  },
  {
    q: "Which method adds an item to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0,
  },
  {
    q: "Which keyword declares a variable that can't be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2,
  },
  {
    q: "What does fetch() return?",
    options: ["A string", "A Promise", "A JSON object", "An array"],
    answer: 1,
  },
  {
    q: "In the CSS box model, which layer sits between the border and the content?",
    options: ["margin", "outline", "padding", "gap"],
    answer: 2,
  },
  {
    q: "What does localStorage store values as?",
    options: ["Numbers", "Objects", "Strings", "Booleans"],
    answer: 2,
  },
  {
    q: "Which git command uploads your commits to GitHub?",
    options: ["git commit", "git add", "git pull", "git push"],
    answer: 3,
  },
];

const TIME_PER_QUESTION = 15;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const progressEl = document.getElementById("progress");
const timeLeftEl = document.getElementById("time-left");
const timebarFill = document.getElementById("timebar-fill");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const scoreMsg = document.getElementById("score-msg");

let current = 0;
let score = 0;
let timeLeft = TIME_PER_QUESTION;
let timer = null;

function show(screen) {
  for (const s of [startScreen, quizScreen, resultScreen]) {
    s.hidden = s !== screen;
  }
}

function startQuiz() {
  current = 0;
  score = 0;
  show(quizScreen);
  showQuestion();
}

function showQuestion() {
  const item = questions[current];
  progressEl.textContent = `${current + 1} / ${questions.length}`;
  questionEl.textContent = item.q;

  optionsEl.innerHTML = "";
  item.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.addEventListener("click", () => pickAnswer(i));
    optionsEl.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timeLeft = TIME_PER_QUESTION;
  updateTimer();

  timer = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) pickAnswer(null); // ran out of time = no answer
  }, 1000);
}

function updateTimer() {
  timeLeftEl.textContent = timeLeft + "s";
  timeLeftEl.classList.toggle("low", timeLeft <= 5);
  timebarFill.style.width = (timeLeft / TIME_PER_QUESTION) * 100 + "%";
}

function pickAnswer(index) {
  clearInterval(timer);
  const correct = questions[current].answer;
  const buttons = optionsEl.querySelectorAll("button");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) btn.classList.add("correct");
    else if (i === index) btn.classList.add("wrong");
  });

  if (index === correct) score++;

  // short pause so you can see if you got it right
  setTimeout(nextQuestion, 1200);
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  show(resultScreen);
  scoreEl.textContent = `${score}/${questions.length}`;

  if (score === questions.length) scoreMsg.textContent = "perfect. nothing to add.";
  else if (score >= 7) scoreMsg.textContent = "solid! just a couple slipped.";
  else if (score >= 4) scoreMsg.textContent = "not bad, worth another go.";
  else scoreMsg.textContent = "rough one. try again?";
}

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("restart-btn").addEventListener("click", startQuiz);
