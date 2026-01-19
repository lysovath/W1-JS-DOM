export let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];

export const renderQuestion = () => {
  const questCon = document.getElementById("quest-container");
  questCon.innerHTML = "";
  questions.forEach((question, index) => {
      const questBlock = document.createElement("div");
      const questTiltle = document.createElement("h3");
      const actionCon = document.createElement("div");
      const editBtn = document.createElement("button");
      const deleteBtn = document.createElement("button");
      const editImg = document.createElement("img");
      const deleteImg = document.createElement("img");
      questBlock.className = "question-block";
      questTiltle.className = "question-title";
      questTiltle.textContent = question.title;
      actionCon.className = "action-img-container";
      editBtn.addEventListener("click" , (e) => {
        editQuest(index);
      });
      editBtn.className = "action-img edit-img";
      deleteBtn.dataset.index = index;
      deleteBtn.className = "action-img delete-img";
      deleteBtn.addEventListener("click" , (e) => {
        const delIndex = deleteBtn.dataset.index;
        questions.splice(delIndex, 1);
        renderQuestion();
      })
      editImg.src = "./img/edit.svg";
      editImg.alt = "edit";
      deleteImg.src = "./img/trash.png";
      deleteImg.alt = "delete";
      editBtn.appendChild(editImg);
      deleteBtn.appendChild(deleteImg);
      actionCon.appendChild(editBtn);
      actionCon.appendChild(deleteBtn);
      questBlock.appendChild(questTiltle);
      questBlock.appendChild(actionCon);
      questCon.appendChild(questBlock);
  })
}
export const editQuest = (index) => {
  const editQuestModal = document.getElementById("edit-quest-modal");
  const editSaveBtn = document.getElementById("edit-save-btn");
  const editCancelBtn = document.getElementById("edit-cancel-btn");
  const questionTitleInput = document.getElementById("edit-quest-title");
  const answerAInput = document.getElementById("edit-quest-A");
  const answerBInput = document.getElementById("edit-quest-B");
  const answerCInput = document.getElementById("edit-quest-C");
  const answerDInput = document.getElementById("edit-quest-D");
  const correctAnswerSelect = document.getElementById("correct-answer");
  
  editQuestModal.style.display = "flex";
  questionTitleInput.value = questions[index].title;
  answerAInput.value = questions[index].choiceA;
  answerBInput.value = questions[index].choiceB;
  answerCInput.value = questions[index].choiceC;
  answerDInput.value = questions[index].choiceD;
  correctAnswerSelect.value = questions[index].correct;
  editQuestModal.style.display = "flex";
  editSaveBtn.onclick = () => {
    questions[index].title = questionTitleInput.value;
    questions[index].choiceA = answerAInput.value;
    questions[index].choiceB = answerBInput.value;
    questions[index].choiceC = answerCInput.value;
    questions[index].choiceD = answerDInput.value;
    questions[index].correct = correctAnswerSelect.value;
    renderQuestion();
    editQuestModal.style.display = "none";
  }
  editCancelBtn.onclick = () => {
    editQuestModal.style.display = "none";
  }
}

export const setupEditPageListeners = () => {
  const addQuestBtn = document.getElementById("add-quest-btn");
  const editQuestModal = document.getElementById("edit-quest-modal");
  const editSaveBtn = document.getElementById("edit-save-btn");
  
  addQuestBtn.addEventListener("click" , () => {
    const questionTitleInput = document.getElementById("edit-quest-title");
    const answerAInput = document.getElementById("edit-quest-A");
    const answerBInput = document.getElementById("edit-quest-B");
    const answerCInput = document.getElementById("edit-quest-C");
    const answerDInput = document.getElementById("edit-quest-D");
    const correctAnswerSelect = document.getElementById("correct-answer");
    questionTitleInput.value = "";
    answerAInput.value = "";
    answerBInput.value = "";
    answerCInput.value = "";
    answerDInput.value = "";
    correctAnswerSelect.value = "A";
    editQuestModal.style.display = "flex";
    editSaveBtn.onclick = () => {
      const newQuestion = {
        title: questionTitleInput.value,
        choiceA: answerAInput.value,
        choiceB: answerBInput.value,
        choiceC: answerCInput.value,
        choiceD: answerDInput.value,
        correct: correctAnswerSelect.value,
      };
      questions.push(newQuestion);
      renderQuestion();
      editQuestModal.style.display = "none";
    }
  });
}