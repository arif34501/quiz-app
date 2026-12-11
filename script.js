const questions = [
  {
    category: "সাধারণ জ্ঞান",
    question: "বাংলাদেশের রাজধানীর নাম কী?",
    options: ["চট্টগ্রাম", "ঢাকা", "খুলনা", "রাজশাহী"],
    answer: 1,
    explanation: "ঢাকা বাংলাদেশের রাজধানী।"
  },
  {
    category: "বিজ্ঞান",
    question: "কোন গ্রহকে লাল গ্রহ বলা হয়?",
    options: ["Venus", "Jupiter", "Mars", "Saturn"],
    answer: 2,
    explanation: "Mars গ্রহের পৃষ্ঠ লালচে হওয়ায় একে লাল গ্রহ বলা হয়।"
  },
  {
    category: "প্রযুক্তি",
    question: "HTML-এর পূর্ণরূপ কী?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    answer: 0,
    explanation: "HTML-এর পূর্ণরূপ Hyper Text Markup Language।"
  },
  {
    category: "গণিত",
    question: "১৫ × ৪ = কত?",
    options: ["৪৫", "৫০", "৬০", "৬৫"],
    answer: 2,
    explanation: "১৫-কে ৪ দিয়ে গুণ করলে ফলাফল হয় ৬০।"
  },
  {
    category: "ইংরেজি ভাষা",
    question: "'Ancient' শব্দের বিপরীত শব্দ কোনটি?",
    options: ["Old", "Modern", "Historic", "Past"],
    answer: 1,
    explanation: "'Ancient' অর্থ প্রাচীন এবং 'Modern' অর্থ আধুনিক। তাই Modern হলো Ancient-এর বিপরীত শব্দ।"
  },
  {
    category: "ভূগোল",
    question: "পৃথিবীর বৃহত্তম মহাসাগর কোনটি?",
    options: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Arctic Ocean",
      "Pacific Ocean"
    ],
    answer: 3,
    explanation: "Pacific Ocean পৃথিবীর বৃহত্তম মহাসাগর।"
  },
  {
    category: "কম্পিউটার",
    question: "কম্পিউটারের জনক বলা হয় কাকে?",
    options: [
      "Alan Turing",
      "Charles Babbage",
      "Bill Gates",
      "Steve Jobs"
    ],
    answer: 1,
    explanation: "Charles Babbage-কে কম্পিউটারের জনক বলা হয়।"
  },
  {
    category: "বিজ্ঞান",
    question: "পানির রাসায়নিক সংকেত কোনটি?",
    options: ["CO2", "O2", "H2O", "NaCl"],
    answer: 2,
    explanation: "পানি দুটি Hydrogen পরমাণু এবং একটি Oxygen পরমাণু দিয়ে গঠিত। তাই এর সংকেত H2O।"
  },
  {
    category: "বাংলাদেশের ইতিহাস",
    question: "বাংলাদেশ কত সালে স্বাধীনতা অর্জন করে?",
    options: ["১৯৪৭", "১৯৫২", "১৯৭১", "১৯৭৫"],
    answer: 2,
    explanation: "১৯৭১ সালে মহান মুক্তিযুদ্ধের মাধ্যমে বাংলাদেশ স্বাধীনতা অর্জন করে।"
  },
  {
    category: "গণিত",
    question: "১৪৪-এর বর্গমূল কত?",
    options: ["১০", "১১", "১২", "১৪"],
    answer: 2,
    explanation: "১২ × ১২ = ১৪৪। তাই ১৪৪-এর বর্গমূল ১২।"
  },
  {
    category: "প্রযুক্তি",
    question: "ওয়েব পেজের ডিজাইন বা স্টাইল তৈরি করতে কোন ভাষা ব্যবহার করা হয়?",
    options: ["HTML", "CSS", "Python", "SQL"],
    answer: 1,
    explanation: "CSS ব্যবহার করে ওয়েব পেজের রং, আকার, ডিজাইন ও লেআউট তৈরি করা হয়।"
  },
  {
    category: "সাধারণ জ্ঞান",
    question: "পৃথিবীতে মহাদেশ কয়টি?",
    options: ["৫টি", "৬টি", "৭টি", "৮টি"],
    answer: 2,
    explanation: "পৃথিবীতে মোট ৭টি মহাদেশ রয়েছে।"
  },
  {
    category: "বিজ্ঞান",
    question: "সালোকসংশ্লেষণের সময় উদ্ভিদ কোন গ্যাস গ্রহণ করে?",
    options: [
      "অক্সিজেন",
      "নাইট্রোজেন",
      "কার্বন ডাই-অক্সাইড",
      "হাইড্রোজেন"
    ],
    answer: 2,
    explanation: "সালোকসংশ্লেষণের সময় উদ্ভিদ বায়ু থেকে কার্বন ডাই-অক্সাইড গ্রহণ করে।"
  },
  {
    category: "ইংরেজি ভাষা",
    question: "'Child' শব্দের বহুবচন কোনটি?",
    options: ["Childs", "Children", "Childes", "Childrens"],
    answer: 1,
    explanation: "'Child' শব্দের সঠিক বহুবচন হলো 'Children'।"
  },
  {
    category: "কম্পিউটার",
    question: "CPU-এর পূর্ণরূপ কী?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User"
    ],
    answer: 0,
    explanation: "CPU-এর পূর্ণরূপ Central Processing Unit। এটি কম্পিউটারের গুরুত্বপূর্ণ প্রক্রিয়াকরণ অংশ।"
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

// বাংলা সংখ্যা
function toBanglaNumber(number) {
  const banglaDigits = "০১২৩৪৫৬৭৮৯";

  return String(number).replace(/[0-9]/g, digit => {
    return banglaDigits[digit];
  });
}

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
  const best = toBanglaNumber(getBestScore());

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
    `প্রশ্ন ${toBanglaNumber(currentQuestion + 1)} / ${toBanglaNumber(totalQuestions)}`;

  const progress = (currentQuestion / totalQuestions) * 100;

  progressFill.style.width = `${progress}%`;
  progressPercent.textContent = `${toBanglaNumber(Math.round(progress))}%`;

  feedback.textContent = "";
  feedback.className = "feedback";

  nextBtn.disabled = true;

  nextBtn.textContent =
    currentQuestion === totalQuestions - 1
      ? "ফলাফল দেখুন →"
      : "পরের প্রশ্ন →";

  timerDisplay.textContent = toBanglaNumber(timeLeft);
  document.querySelector(".timer").classList.remove("warning");

  // Generate answer buttons
  optionsContainer.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "option-btn";

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const optionText = document.createElement("span");
    optionText.textContent = option;

    button.appendChild(letter);
    button.appendChild(optionText);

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

    timerDisplay.textContent = toBanglaNumber(timeLeft);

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
    feedback.textContent = "সঠিক উত্তর! খুব ভালো।";
    feedback.classList.add("correct-text");

  } else if (selectedIndex === -1) {
    feedback.textContent =
      `সময় শেষ! সঠিক উত্তর: ${question.options[question.answer]}`;

    feedback.classList.add("wrong-text");

  } else {
    feedback.textContent =
      `ভুল উত্তর! সঠিক উত্তর: ${question.options[question.answer]}`;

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

  document.getElementById("final-score").textContent =
    toBanglaNumber(score);

  document.getElementById("score-total").textContent =
    `/ ${toBanglaNumber(totalQuestions)}`;

  document.getElementById("correct-count").textContent =
    toBanglaNumber(score);

  document.getElementById("wrong-count").textContent =
    toBanglaNumber(wrong);

  document.getElementById("final-percent").textContent =
    `${toBanglaNumber(percentage)}%`;

  document.getElementById("result-best").textContent =
    toBanglaNumber(best);

  document.getElementById("result-icon").textContent =
    percentage >= 80 ? "★" : percentage >= 50 ? "✓" : "↻";

  document.getElementById("result-title").textContent =
    percentage >= 80 ? "অসাধারণ!" :
    percentage >= 50 ? "ভালো করেছেন!" :
    "আরও অনুশীলন করুন!";

  document.getElementById("result-message").textContent =
    percentage >= 80 ? "চমৎকার ফলাফল! এভাবেই এগিয়ে যান।" :
    percentage >= 50 ? "ভালো চেষ্টা! আপনি ধীরে ধীরে উন্নতি করছেন।" :
    "হাল ছাড়বেন না। শিখুন এবং আবার চেষ্টা করুন।";

  updateBestScore();

  progressFill.style.width = "100%";
  progressPercent.textContent = "১০০%";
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
        ? "সময় শেষ"
        : item.options[item.selectedAnswer];

    const reviewItem = document.createElement("div");

    reviewItem.className = "review-item";

    const userClass = isCorrect ? "correct-answer" : "wrong-answer";

    reviewItem.innerHTML = `
      <span class="review-status" style="color: ${
        isCorrect ? "#24c78b" : "#f06464"
      }">
        ${isCorrect ? "সঠিক উত্তর" : "ভুল উত্তর"}
      </span>

      <h3>${toBanglaNumber(index + 1)}. ${item.question}</h3>

      <p>
        আপনার উত্তর:
        <span class="${userClass}">${userAnswer}</span>
      </p>

      <p>
        সঠিক উত্তর:
        <span class="correct-answer">
          ${item.options[item.correctAnswer]}
        </span>
      </p>

      <p>ব্যাখ্যা: ${item.explanation}</p>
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
document.getElementById("total-questions").textContent =
  toBanglaNumber(totalQuestions);

updateBestScore();
