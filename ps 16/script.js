const quizData = [
  {
    question: "What is HTML?",
    options: ["Programming Language", "Markup Language", "Database", "Operating System"],
    correct: 1
  },
  {
    question: "What is CSS used for?",
    options: ["Styling", "Logic", "Database", "Server"],
    correct: 0
  },
  {
    question: "What is JavaScript?",
    options: ["Styling Tool", "Programming Language", "Browser", "OS"],
    correct: 1
  },
  {
    question: "What is Operating System?",
    options: ["Interface Between user and H/w", "Programming Language", "Database", "Technology"],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.innerText = q.question;

  optionsEl.innerHTML = "";
  answered = false;

  q.options.forEach((option, index) => {
    const div = document.createElement("div");
    div.innerText = option;
    div.classList.add("option");

    div.onclick = () => selectAnswer(index);

    optionsEl.appendChild(div);
  });
}

function selectAnswer(index) {
  if (answered) return;

  answered = true;

  const options = document.querySelectorAll(".option");

  options.forEach((opt, i) => {
    if (i === quizData[currentQuestion].correct) {
      opt.classList.add("correct");
    }

    if (i === index && i !== quizData[currentQuestion].correct) {
      opt.classList.add("wrong");
    }
  });

  if (index === quizData[currentQuestion].correct) {
    score++;
  }
}

nextBtn.onclick = () => {
  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  questionEl.innerText = `Your Score: ${score} / ${quizData.length}`;
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
}

// Start quiz
loadQuestion();