const questions = [
  {
    category: "GENERAL KNOWLEDGE",
    question: "What is the capital of Bangladesh?",
    options: ["Chittagong", "Dhaka", "Khulna", "Rajshahi"],
    answer: 1,
    explanation: "Dhaka is the capital city of Bangladesh."
  },
  {
    category: "SCIENCE",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Saturn"],
    answer: 2,
    explanation: "Mars is called the Red Planet because of its reddish appearance."
  },
  {
    category: "TECHNOLOGY",
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    answer: 0,
    explanation: "HTML stands for Hyper Text Markup Language."
  },
  {
    category: "MATHEMATICS",
    question: "What is 15 × 4?",
    options: ["45", "50", "60", "65"],
    answer: 2,
    explanation: "15 multiplied by 4 equals 60."
  },
  {
    category: "ENGLISH",
    question: "What is the opposite of 'Ancient'?",
    options: ["Old", "Modern", "Historic", "Past"],
    answer: 1,
    explanation: "Modern is the opposite of Ancient."
  },
  {
    category: "GEOGRAPHY",
    question: "Which is the largest ocean in the world?",
    options: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Arctic Ocean",
      "Pacific Ocean"
    ],
    answer: 3,
    explanation: "The Pacific Ocean is the largest ocean on Earth."
  },
  {
    category: "COMPUTER",
    question: "Who is known as the father of computers?",
    options: [
      "Alan Turing",
      "Charles Babbage",
      "Bill Gates",
      "Steve Jobs"
    ],
    answer: 1,
    explanation: "Charles Babbage is widely known as the father of computers."
  },
  {
    category: "SCIENCE",
    question: "What is the chemical formula of water?",
    options: ["CO2", "O2", "H2O", "NaCl"],
    answer: 2,
    explanation: "Water consists of two hydrogen atoms and one oxygen atom."
  },
  {
    category: "HISTORY",
    question: "In which year did Bangladesh become independent?",
    options: ["1947", "1952", "1971", "1975"],
    answer: 2,
    explanation: "Bangladesh achieved independence in 1971."
  },
  {
    category: "MATHEMATICS",
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "14"],
    answer: 2,
    explanation: "12 multiplied by 12 equals 144."
  },
  {
    category: "TECHNOLOGY",
    question: "Which language is primarily used to style web pages?",
    options: ["HTML", "CSS", "Python", "SQL"],
    answer: 1,
    explanation: "CSS is used to style and design web pages."
  },
  {
    category: "GENERAL KNOWLEDGE",
    question: "How many continents are there in the world?",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "There are seven continents on Earth."
  },
  {
    category: "SCIENCE",
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: 2,
    explanation: "Plants absorb carbon dioxide during photosynthesis."
  },
  {
    category: "ENGLISH",
    question: "What is the plural form of 'Child'?",
    options: ["Childs", "Children", "Childes", "Childrens"],
    answer: 1,
    explanation: "The correct plural form of Child is Children."
  },
  {
    category: "COMPUTER",
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User"
    ],
    answer: 0,
    explanation: "CPU stands for Central Processing Unit."
  }
];

// DOM Elements
const screens = document.querySelectorAll(".screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const reviewBtn = document.getElementById("review-btn");
const reviewHomeBtn = document.getElementById("review-home-btn");

const questionText = document.getElementById("question-text");
const category = document.getElementById("category");
const optionsContainer = document.getElementById("options-container");

const timerDisplay = document.getElementById("timer");
const progressFill = document.getElementById("progress-fill");
const questionNumber = document.getElementById("question-number");
const progressPercent = document.getElementById("progress-percent");
const feedback = document.getElementById("feedback");

const totalQuestions = questions.length;
const TIME_LIMIT = 20;

let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = TIME_LIMIT;
let timerInterval = null;
let selected = false;
let userAnswers = [];

// Show selected screen
function showScreen(screenId) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
}

// Shuffle questions
function shuffleQuestions(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

// Get best score
function getBestScore() {
  return Number(localStorage.getItem("quizBestScore")) || 0;
}

// Update best score display
function updateBestScore() {
  const best = getBestScore();

  document.getElementById("welcome-best").textContent = best;
  document.getElementById("result-best").textContent = best;
}

// Start Quiz
function startQuiz() {
  clearInterval(timerInterval);

  quizQuestions = shuffleQuestions(questions);

  currentQuestion = 0;
  score = 0;
  userAnswers = [];

  showScreen("quiz-screen");
  loadQuestion();
}

// Load Question
function loadQuestion() {
  clearInterval(timerInterval);

  selected = false;
  timeLeft = TIME_LIMIT;

  const question = quizQuestions[currentQuestion];

  questionText.textContent = question.question;
  category.textContent = question.category;

  questionNumber.textContent =
    `QUESTION ${currentQuestion + 1} OF ${totalQuestions}`;

  const progress = (currentQuestion / totalQuestions) * 100;

  progressFill.style.width = `${progress}%`;
  progressPercent.textContent = `${Math.round(progress)}%`;

  feedback.textContent = "";
  feedback.className = "feedback";

  nextBtn.disabled = true;

  nextBtn.textContent =
    currentQuestion === totalQuestions - 1
      ? "See Results →"
      : "Next Question →";

  timerDisplay.textContent = timeLeft;
  document.querySelector(".timer").classList.remove("warning");

  // Generate answer buttons
  optionsContainer.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "option-btn";

    button.innerHTML = `
      <span class="option-letter">
        ${String.fromCharCode(65 + index)}
      </span>
      <span>${option}</span>
    `;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    optionsContainer.appendChild(button);
  });

  startTimer();
}

// Timer
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;

    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 5) {
      document.querySelector(".timer").classList.add("warning");
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      selectAnswer(-1);
    }
  }, 1000);
}

// Select Answer
function selectAnswer(selectedIndex) {
  if (selected) return;

  selected = true;
  clearInterval(timerInterval);

  const question = quizQuestions[currentQuestion];
  const buttons = optionsContainer.querySelectorAll(".option-btn");

  const isCorrect = selectedIndex === question.answer;

  if (isCorrect) {
    score++;
    feedback.textContent = "Correct! Well done.";
    feedback.classList.add("correct-text");
  } else if (selectedIndex === -1) {
    feedback.textContent =
      `Time is up! Correct answer: ${question.options[question.answer]}`;

    feedback.classList.add("wrong-text");
  } else {
    feedback.textContent =
      `Incorrect! Correct answer: ${question.options[question.answer]}`;

    feedback.classList.add("wrong-text");
  }

  // Save user answer
  userAnswers.push({
    question: question.question,
    category: question.category,
    options: question.options,
    correctAnswer: question.answer,
    selectedAnswer: selectedIndex,
    explanation: question.explanation
  });

  // Show correct and incorrect answers
  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && !isCorrect) {
      button.classList.add("wrong");
    }
  });

  nextBtn.disabled = false;
}

// Next Question
function nextQuestion() {
  if (!selected) return;

  currentQuestion++;

  if (currentQuestion < totalQuestions) {
    loadQuestion();
  } else {
    showResult();
  }
}

// Show Result
function showResult() {
  clearInterval(timerInterval);

  showScreen("result-screen");

  const wrong = totalQuestions - score;
  const percentage = Math.round((score / totalQuestions) * 100);

  let best = getBestScore();

  if (score > best) {
    best = score;
    localStorage.setItem("quizBestScore", best);
  }

  document.getElementById("final-score").textContent = score;
  document.getElementById("score-total").textContent = `/ ${totalQuestions}`;

  document.getElementById("correct-count").textContent = score;
  document.getElementById("wrong-count").textContent = wrong;
  document.getElementById("final-percent").textContent = `${percentage}%`;

  document.getElementById("result-best").textContent = best;

  document.getElementById("result-icon").textContent =
    percentage >= 80 ? "★" : percentage >= 50 ? "✓" : "↻";

  document.getElementById("result-title").textContent =
    percentage >= 80 ? "Excellent!" :
    percentage >= 50 ? "Good Job!" :
    "Keep Practicing!";

  document.getElementById("result-message").textContent =
    percentage >= 80 ? "Outstanding performance. Keep it up!" :
    percentage >= 50 ? "Nice effort! You are making progress." :
    "Don't give up. Learn and try again!";

  updateBestScore();

  progressFill.style.width = "100%";
  progressPercent.textContent = "100%";
}

// Review Answers
function showReview() {
  clearInterval(timerInterval);

  showScreen("review-screen");

  const reviewList = document.getElementById("review-list");

  reviewList.innerHTML = "";

  userAnswers.forEach((item, index) => {
    const isCorrect =
      item.selectedAnswer === item.correctAnswer;

    const userAnswer =
      item.selectedAnswer === -1
        ? "Time ran out"
        : item.options[item.selectedAnswer];

    const reviewItem = document.createElement("div");

    reviewItem.className = "review-item";

    const userClass = isCorrect ? "correct-answer" : "wrong-answer";

    reviewItem.innerHTML = `
      <span class="review-status" style="color: ${
        isCorrect ? "#24c78b" : "#f06464"
      }">
        ${isCorrect ? "CORRECT" : "INCORRECT"}
      </span>

      <h3>${index + 1}. ${item.question}</h3>

      <p>
        Your Answer:
        <span class="${userClass}">${userAnswer}</span>
      </p>

      <p>
        Correct Answer:
        <span class="correct-answer">
          ${item.options[item.correctAnswer]}
        </span>
      </p>

      <p>Explanation: ${item.explanation}</p>
    `;

    reviewList.appendChild(reviewItem);
  });
}

// Event Listeners
startBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", startQuiz);

reviewBtn.addEventListener("click", showReview);

reviewHomeBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  showScreen("welcome-screen");
  updateBestScore();
});

// Initial Setup
document.getElementById("total-questions").textContent = totalQuestions;

updateBestScore();
