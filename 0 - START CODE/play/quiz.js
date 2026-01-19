import { questions } from "../edit/edit.js";

let dom_quiz;
let dom_question;
let dom_choiceA;
let dom_choiceB;
let dom_choiceC;
let dom_choiceD;
let dom_score;
let dom_start;
let quesCon;

export const initPlayPage = () => {
  dom_quiz = document.querySelector("#quiz");
  dom_question = document.querySelector("#question");
  dom_choiceA = document.querySelector("#A");
  dom_choiceB = document.querySelector("#B");
  dom_choiceC = document.querySelector("#C");
  dom_choiceD = document.querySelector("#D");
  dom_score = document.querySelector("#scoreContainer");
  dom_start = document.querySelector("#start");
  quesCon = document.getElementById("question-container");

  dom_start.addEventListener("click", onStart);
  dom_choiceA.addEventListener("click", () => {
    checkAnswer("A");
  })
  dom_choiceB.addEventListener("click", () => {
    checkAnswer("B");
  })
  dom_choiceC.addEventListener("click", () => {
    checkAnswer("C");
  })
  dom_choiceD.addEventListener("click", () => {
    checkAnswer("D");
  })
}

let runningQuestionIndex = 0;
let score = 0;

function hide(element) {
  element.style.display = "none";
}

function show(element) {
  element.style.display = "flex";
}

function renderQuestion() {
  if (questions.length === 0) {
    dom_question.textContent = "No questions available";
    return;
  }
  dom_question.textContent = questions[runningQuestionIndex].title;
  dom_choiceA.textContent = questions[runningQuestionIndex].choiceA;
  dom_choiceB.textContent = questions[runningQuestionIndex].choiceB;
  dom_choiceC.textContent = questions[runningQuestionIndex].choiceC;
  dom_choiceD.textContent = questions[runningQuestionIndex].choiceD;
}

function onStart() {
  runningQuestionIndex = 0;
  score = 0;
  renderQuestion();
  hide(dom_start);
  show(dom_quiz);
  hide(dom_score);
}

function checkAnswer(answer) {
  if(answer === questions[runningQuestionIndex].correct){
    score++;
  }

  if(runningQuestionIndex == questions.length - 1){
    renderSCore();
  } else {
    runningQuestionIndex++;
    renderQuestion();
  }
}

function renderSCore() {
  let percentage = (100*score)/questions.length;
  const scorePercentageEl = document.querySelector("#score-percentage");
  if (scorePercentageEl) {
    scorePercentageEl.textContent = `${percentage.toFixed(2)}%`;
  }
  
  let imgPercentage = (Math.floor((percentage) / 20) + 1)*20;
  if(imgPercentage > 100) imgPercentage = 100;
  
  const scoreImageEl = document.querySelector("#score-image");
  if (scoreImageEl) {
    scoreImageEl.innerHTML = `<img src="./img/${imgPercentage}.png">`;
  }
  
  show(dom_score);
  hide(dom_quiz);
}
