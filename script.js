// =====================================
// MY QUIZ - QUESTION DATABASE
// =====================================

const defaultQuestions = [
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
    explanation: "'Ancient' অর্থ প্রাচীন এবং 'Modern' অর্থ আধুনিক।"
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
    explanation: "পানির রাসায়নিক সংকেত H2O।"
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
    explanation: "১২ × ১২ = ১৪৪।"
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
    explanation: "সালোকসংশ্লেষণের সময় উদ্ভিদ কার্বন ডাই-অক্সাইড গ্রহণ করে।"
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
    explanation: "CPU-এর পূর্ণরূপ Central Processing Unit।"
  }
];


// =====================================
// LOCAL STORAGE
// =====================================

const QUESTIONS_KEY = "myQuizQuestionsV1";
const BEST_SCORE_KEY = "quizBestScore";

let questions = loadQuestions();

function loadQuestions() {
  try {
    const saved = localStorage.getItem(QUESTIONS_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Question loading error:", error);
  }

  localStorage.setItem(
    QUESTIONS_KEY,
    JSON.stringify(defaultQuestions)
  );

  return [...defaultQuestions];
}

function saveQuestions() {
  try {
    localStorage.setItem(
      QUESTIONS_KEY,
      JSON.stringify(questions)
    );

    return true;
  } catch (error) {
    alert("প্রশ্ন সংরক্ষণ করা যায়নি। ফোনের স্টোরেজ পরীক্ষা করুন।");
    return false;
  }
}


// =====================================
// DOM ELEMENTS
// =====================================

const screens = document.querySelectorAll(".screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const reviewBtn = document.getElementById("review-btn");

const reviewHomeBtn = document.getElementById("review-home-btn");
const manageBtn = document.getElementById("manage-btn");
const manageHomeBtn = document.getElementById("manage-home-btn");

const questionForm = document.getElementById("question-form");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

const questionText = document.getElementById("question-text");
const categoryDisplay = document.getElementById("category");
const optionsContainer = document.getElementById("options-container");

const timerDisplay = document.getElementById("timer");
const progressFill = document.getElementById("progress-fill");
const questionNumber = document.getElementById("question-number");
const progressPercent = document.getElementById("progress-percent");
const feedback = document.getElementById("feedback");

const quizCategory = document.getElementById("quiz-category");

const editQuestionId = document.getElementById("edit-question-id");
const newCategory = document.getElementById("new-category");
const newQuestion = document.getElementById("new-question");

const optionInputs = [
  document.getElementById("option-0"),
  document.getElementById("option-1"),
  document.getElementById("option-2"),
  document.getElementById("option-3")
];

const correctAnswer = document.getElementById("correct-answer");
const newExplanation = document.getElementById("new-explanation");

const manageQuestionList = document.getElementById("manage-question-list");

const TIME_LIMIT = 20;


// =====================================
// QUIZ VARIABLES
// =====================================

let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = TIME_LIMIT;
let timerInterval = null;
let selected = false;
let userAnswers = [];


// =====================================
// HELPER FUNCTIONS
// =====================================

function toBanglaNumber(number) {
  const digits = "০১২৩৪৫৬৭৮৯";

  return String(number).replace(/[0-9]/g, digit => {
    return digits[digit];
  });
}

function showScreen(screenId) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(screenId);

  if (target) {
    target.classList.add("active");
  }
}

function shuffleQuestions(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i]
    ];
  }

  return shuffled;
}

function getBestScore() {
  return Number(localStorage.getItem(BEST_SCORE_KEY)) || 0;
}

function updateBestScore() {
  const best = toBanglaNumber(getBestScore());

  document.getElementById("welcome-best").textContent = best;
  document.getElementById("result-best").textContent = best;
}


// =====================================
// UPDATE HOME STATISTICS
// =====================================

function updateHomeStatistics() {
  const categories = [
    ...new Set(questions.map(q => q.category))
  ];

  document.getElementById("total-questions").textContent =
    toBanglaNumber(questions.length);

  document.getElementById("total-categories").textContent =
    toBanglaNumber(categories.length);

  updateCategorySelect();
  updateBestScore();
}

function updateCategorySelect() {
  const previousValue = quizCategory.value;

  quizCategory.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "সব ক্যাটাগরি";

  quizCategory.appendChild(allOption);

  const categories = [
    ...new Set(questions.map(q => q.category))
  ].sort();

  categories.forEach(cat => {
    const option = document.createElement("option");

    option.value = cat;
    option.textContent = cat;

    quizCategory.appendChild(option);
  });

  if (
    previousValue === "all" ||
    categories.includes(previousValue)
  ) {
    quizCategory.value = previousValue;
  } else {
    quizCategory.value = "all";
  }
}


// =====================================
// START QUIZ
// =====================================

function startQuiz() {
  clearInterval(timerInterval);

  const selectedCategory = quizCategory.value;

  let filteredQuestions = questions;

  if (selectedCategory !== "all") {
    filteredQuestions = questions.filter(
      q => q.category === selectedCategory
    );
  }

  if (filteredQuestions.length === 0) {
    alert("এই ক্যাটাগরিতে কোনো প্রশ্ন পাওয়া যায়নি।");
    return;
  }

  quizQuestions = shuffleQuestions(filteredQuestions);

  currentQuestion = 0;
  score = 0;
  userAnswers = [];

  showScreen("quiz-screen");

  loadQuestion();
}


// =====================================
// LOAD QUESTION
// =====================================

function loadQuestion() {
  clearInterval(timerInterval);

  selected = false;
  timeLeft = TIME_LIMIT;

  const question = quizQuestions[currentQuestion];
  const total = quizQuestions.length;

  questionText.textContent = question.question;
  categoryDisplay.textContent = question.category;

  questionNumber.textContent =
    `প্রশ্ন ${toBanglaNumber(currentQuestion + 1)} / ${toBanglaNumber(total)}`;

  const progress = (currentQuestion / total) * 100;

  progressFill.style.width = `${progress}%`;

  progressPercent.textContent =
    `${toBanglaNumber(Math.round(progress))}%`;

  feedback.textContent = "";
  feedback.className = "feedback";

  nextBtn.disabled = true;

  nextBtn.textContent =
    currentQuestion === total - 1
      ? "ফলাফল দেখুন"
      : "পরের প্রশ্ন";

  timerDisplay.textContent = toBanglaNumber(timeLeft);

  const timerBox = document.querySelector(".timer");

  if (timerBox) {
    timerBox.classList.remove("warning");
  }

  optionsContainer.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "option";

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


// =====================================
// TIMER
// =====================================

function startTimer() {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    timeLeft--;

    timerDisplay.textContent = toBanglaNumber(timeLeft);

    if (timeLeft <= 5) {
      const timerBox = document.querySelector(".timer");

      if (timerBox) {
        timerBox.classList.add("warning");
      }
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      selectAnswer(-1);
    }
  }, 1000);
}


// =====================================
// SELECT ANSWER
// =====================================

function selectAnswer(selectedIndex) {
  if (selected) return;

  selected = true;

  clearInterval(timerInterval);

  const question = quizQuestions[currentQuestion];

  const buttons = optionsContainer.querySelectorAll(".option");

  const isCorrect = selectedIndex === question.answer;

  if (isCorrect) {
    score++;

    feedback.textContent = "সঠিক উত্তর! খুব ভালো।";
    feedback.classList.add("show", "correct");

  } else if (selectedIndex === -1) {

    feedback.textContent =
      `সময় শেষ! সঠিক উত্তর: ${question.options[question.answer]}`;

    feedback.classList.add("show", "wrong");

  } else {

    feedback.textContent =
      `ভুল উত্তর! সঠিক উত্তর: ${question.options[question.answer]}`;

    feedback.classList.add("show", "wrong");
  }

  userAnswers.push({
    question: question.question,
    category: question.category,
    options: question.options,
    correctAnswer: question.answer,
    selectedAnswer: selectedIndex,
    explanation: question.explanation
  });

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


// =====================================
// NEXT QUESTION
// =====================================

function nextQuestion() {
  if (!selected) return;

  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}


// =====================================
// SHOW RESULT
// =====================================

function showResult() {
  clearInterval(timerInterval);

  showScreen("result-screen");

  const total = quizQuestions.length;
  const wrong = total - score;

  const percentage = Math.round((score / total) * 100);

  let best = getBestScore();

  if (score > best) {
    best = score;

    localStorage.setItem(BEST_SCORE_KEY, best);
  }

  document.getElementById("final-score").textContent =
    toBanglaNumber(score);

  document.getElementById("score-total").textContent =
    `/ ${toBanglaNumber(total)}`;

  document.getElementById("correct-count").textContent =
    toBanglaNumber(score);

  document.getElementById("wrong-count").textContent =
    toBanglaNumber(wrong);

  document.getElementById("final-percent").textContent =
    `${toBanglaNumber(percentage)}%`;

  document.getElementById("result-best").textContent =
    toBanglaNumber(best);

  document.getElementById("result-icon").textContent =
    percentage >= 80 ? "★" :
    percentage >= 50 ? "✓" : "↻";

  document.getElementById("result-title").textContent =
    percentage >= 80 ? "অসাধারণ!" :
    percentage >= 50 ? "ভালো করেছেন!" :
    "আরও অনুশীলন করুন!";

  document.getElementById("result-message").textContent =
    percentage >= 80
      ? "চমৎকার ফলাফল! এভাবেই এগিয়ে যান।"
      : percentage >= 50
        ? "ভালো চেষ্টা! আপনি ধীরে ধীরে উন্নতি করছেন।"
        : "হাল ছাড়বেন না। শিখুন এবং আবার চেষ্টা করুন।";

  progressFill.style.width = "100%";
  progressPercent.textContent = "১০০%";

  updateBestScore();
}


// =====================================
// REVIEW ANSWERS
// =====================================

function showReview() {
  clearInterval(timerInterval);

  showScreen("review-screen");

  const reviewList = document.getElementById("review-list");

  reviewList.innerHTML = "";

  userAnswers.forEach((item, index) => {
    const isCorrect =
      item.selectedAnswer === item.correctAnswer;

    const reviewItem = document.createElement("div");
    reviewItem.className = "review-item";

    const status = document.createElement("div");
    status.className = isCorrect
      ? "review-answer review-correct"
      : "review-answer review-wrong";

    status.textContent = isCorrect ? "সঠিক উত্তর" : "ভুল উত্তর";

    const title = document.createElement("h3");
    title.className = "review-question";
    title.textContent =
      `${toBanglaNumber(index + 1)}. ${item.question}`;

    const userAnswer = document.createElement("p");
    userAnswer.className = "review-answer";

    const selectedText =
      item.selectedAnswer === -1
        ? "সময় শেষ"
        : item.options[item.selectedAnswer];

    userAnswer.textContent = `আপনার উত্তর: ${selectedText}`;

    if (!isCorrect) {
      userAnswer.classList.add("review-wrong");
    }

    const correctAnswerText = document.createElement("p");
    correctAnswerText.className =
      "review-answer review-correct";

    correctAnswerText.textContent =
      `সঠিক উত্তর: ${item.options[item.correctAnswer]}`;

    const explanation = document.createElement("p");
    explanation.className = "review-explanation";

    explanation.textContent =
      `ব্যাখ্যা: ${item.explanation || "কোনো ব্যাখ্যা দেওয়া হয়নি।"}`;

    reviewItem.appendChild(status);
    reviewItem.appendChild(title);
    reviewItem.appendChild(userAnswer);
    reviewItem.appendChild(correctAnswerText);
    reviewItem.appendChild(explanation);

    reviewList.appendChild(reviewItem);
  });
}


// =====================================
// QUESTION MANAGEMENT
// =====================================

function openQuestionManager() {
  clearInterval(timerInterval);

  resetQuestionForm();

  renderManageQuestions();

  showScreen("manage-screen");
}


// RESET FORM

function resetQuestionForm() {
  questionForm.reset();

  editQuestionId.value = "";

  document.getElementById("save-question-btn").textContent =
    "প্রশ্ন সংরক্ষণ করুন";

  cancelEditBtn.style.display = "none";
}


// SAVE QUESTION

function saveQuestion(event) {
  event.preventDefault();

  const categoryValue = newCategory.value.trim();
  const questionValue = newQuestion.value.trim();

  const optionValues = optionInputs.map(input =>
    input.value.trim()
  );

  const answerValue = Number(correctAnswer.value);

  const explanationValue = newExplanation.value.trim();

  if (
    !categoryValue ||
    !questionValue ||
    optionValues.some(option => !option)
  ) {
    alert("সব প্রয়োজনীয় ঘর পূরণ করুন।");
    return;
  }

  if (
    !Number.isInteger(answerValue) ||
    answerValue < 0 ||
    answerValue > 3
  ) {
    alert("সঠিক উত্তর নির্বাচন করুন।");
    return;
  }

  const questionData = {
    category: categoryValue,
    question: questionValue,
    options: optionValues,
    answer: answerValue,
    explanation: explanationValue
  };

  const editingId = editQuestionId.value;

  if (editingId !== "") {

    const index = Number(editingId);

    if (!Number.isInteger(index) || !questions[index]) {
      alert("প্রশ্নটি খুঁজে পাওয়া যায়নি।");
      return;
    }

    questions[index] = questionData;

  } else {

    questions.push(questionData);
  }

  if (!saveQuestions()) {
    return;
  }

  resetQuestionForm();

  updateHomeStatistics();

  renderManageQuestions();

  alert(
    editingId !== ""
      ? "প্রশ্ন সফলভাবে আপডেট হয়েছে।"
      : "নতুন প্রশ্ন সফলভাবে সংরক্ষণ হয়েছে।"
  );
}


// RENDER QUESTION LIST

function renderManageQuestions() {
  manageQuestionList.innerHTML = "";

  document.getElementById("saved-question-count").textContent =
    `মোট প্রশ্ন: ${toBanglaNumber(questions.length)}`;

  if (questions.length === 0) {
    const empty = document.createElement("p");

    empty.className = "empty-message";
    empty.textContent = "এখনো কোনো প্রশ্ন যোগ করা হয়নি।";

    manageQuestionList.appendChild(empty);

    return;
  }

  questions.forEach((question, index) => {
    const item = document.createElement("div");
    item.className = "manage-item";

    const categoryText = document.createElement("div");
    categoryText.className = "manage-category";
    categoryText.textContent = question.category;

    const title = document.createElement("div");
    title.className = "manage-question";

    title.textContent =
      `${toBanglaNumber(index + 1)}. ${question.question}`;

    const actions = document.createElement("div");
    actions.className = "manage-actions";

    const editButton = document.createElement("button");
    editButton.className = "edit-btn";
    editButton.textContent = "সম্পাদনা";

    editButton.addEventListener("click", () => {
      editQuestion(index);
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "ডিলিট";

    deleteButton.addEventListener("click", () => {
      deleteQuestion(index);
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    item.appendChild(categoryText);
    item.appendChild(title);
    item.appendChild(actions);

    manageQuestionList.appendChild(item);
  });
}


// EDIT QUESTION

function editQuestion(index) {
  const question = questions[index];

  if (!question) return;

  editQuestionId.value = index;

  newCategory.value = question.category;
  newQuestion.value = question.question;

  optionInputs.forEach((input, optionIndex) => {
    input.value = question.options[optionIndex] || "";
  });

  correctAnswer.value = String(question.answer);

  newExplanation.value = question.explanation || "";

  document.getElementById("save-question-btn").textContent =
    "পরিবর্তন সংরক্ষণ করুন";

  cancelEditBtn.style.display = "block";

  questionForm.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


// DELETE QUESTION

function deleteQuestion(index) {
  const confirmed = confirm(
    "আপনি কি এই প্রশ্নটি ডিলিট করতে চান?"
  );

  if (!confirmed) return;

  questions.splice(index, 1);

  if (!saveQuestions()) {
    return;
  }

  resetQuestionForm();

  updateHomeStatistics();

  renderManageQuestions();
}


// =====================================
// EVENT LISTENERS
// =====================================

startBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", startQuiz);

reviewBtn.addEventListener("click", showReview);

manageBtn.addEventListener("click", openQuestionManager);

questionForm.addEventListener("submit", saveQuestion);

cancelEditBtn.addEventListener("click", resetQuestionForm);

manageHomeBtn.addEventListener("click", () => {
  resetQuestionForm();

  showScreen("welcome-screen");

  updateHomeStatistics();
});

reviewHomeBtn.addEventListener("click", () => {
  clearInterval(timerInterval);

  showScreen("welcome-screen");

  updateHomeStatistics();
});


// =====================================
// INITIAL SETUP
// =====================================

updateHomeStatistics();

updateBestScore();
