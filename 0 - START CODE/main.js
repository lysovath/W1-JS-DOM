import { renderQuestion, editQuest, questions, setupEditPageListeners } from "./edit/edit.js";
import { initPlayPage } from "./play/quiz.js";

const navEditBtn = document.getElementById("edit-page-btn");
const navPlayBtn = document.getElementById("play-page-btn");
navEditBtn.addEventListener("click", () => {
    const main = document.getElementById("main-content");
    main.className = "edit-main-content";
    main.innerHTML = `<button id="add-quest-btn">Add Question</button>
        <div class="question-container" id="quest-container"></div>
        <div class="modal-background" id="edit-quest-modal">
            <div class="edit-question-container modify">
                <h3 class="edit-question-header modify-header">Edit Question</h3>
                <div class="edit-question-container modify-container">
                    <form action="" id="modify-form">
                        <div class="title-container">
                            <label for="edit-quest-title">Title</label>
                            <input type="text" id="edit-quest-title" name="title" placeholder="Enter question title">
                        </div>
                        <div class="answer-container">
                            <h3>Answers</h3>
                            <input type="text" placeholder="Answer A" class="answer-input" id="edit-quest-A">
                            <input type="text" placeholder="Answer B" class="answer-input" id="edit-quest-B">
                            <input type="text" placeholder="Answer C" class="answer-input" id="edit-quest-C">
                            <input type="text" placeholder="Answer D" class="answer-input" id="edit-quest-D">
                        </div>
                        <div class="btn-container">
                            <div class="correct-answer-btn-container">
                                <label for="correct-answer">Correct Answer</label>
                                <select name="correct-answer" id="correct-answer" class="correct-answer-select">
                                    <option value="A">Answer A</option>
                                    <option value="B">Answer B</option>
                                    <option value="C">Answer C</option>
                                    <option value="D">Answer D</option>
                                </select>
                            </div>
                            <div class="modify-btn-container">
                                <button type="submit" id="edit-cancel-btn" class="modify-btn">cancel</button>
                                <button type="button" id="edit-save-btn" class="modify-btn">Save</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        <div class="modal-background">
            <div class="add-question-container modify">
                <h3 class="add-question-header modify-header">Add Question</h3>
                <div class="add-question-container modify-container">
                    <form action="" id="add-form">
                        <div class="title-container">
                            <label for="add-title">Title</label>
                            <input type="text" id="add-title" name="add-title" placeholder="Enter question title">
                        </div>
                        <div class="answer-container">
                            <h3>Answers</h3>
                            <input type="text" placeholder="Answer A" class="answer-input">
                            <input type="text" placeholder="Answer B" class="answer-input">
                            <input type="text" placeholder="Answer C" class="answer-input">
                            <input type="text" placeholder="Answer D" class="answer-input">
                        </div>
                        <div class="btn-container">
                            <div class="correct-answer-btn-container">
                                <label for="add-correct-answer">Correct Answer</label>
                                <select name="add-correct-answer" id="add-correct-answer" class="correct-answer-select">
                                    <option value="0">Answer A</option>
                                    <option value="1">Answer B</option>
                                    <option value="2">Answer C</option>
                                    <option value="3">Answer D</option>
                                </select>
                            </div>
                            <div class="modify-btn-container">
                                <button type="submit" id="add-cancel-btn" class="modify-btn">cancel</button>
                                <button type="button" id="add-save-btn" class="modify-btn">Save</button>
                            </div>
                        </div>
                    </form> 
                </div>
            </div>
        </div>`;
    renderQuestion();
    setupEditPageListeners();
});
navPlayBtn.addEventListener("click", () => {
    const main = document.getElementById("main-content");
    main.className = "main-quiz";
    main.innerHTML = `<button id="start">Start Quiz</button>
    <div id="quiz" style="display: none">
        <h2 id="question">Question Text</h2>
        <div id="choices">
            <button id="A" class="choice">Choice A</button>
            <button id="B" class="choice">Choice B</button>
            <button id="C" class="choice">Choice C</button>
            <button id="D" class="choice">Choice D</button>
        </div>
    </div>
    <div id="scoreContainer" style="display: none">
        <div id="score-image"></div>
        <h2>Your Score:</h2>
        <h3 id="score-percentage">0%</h3>
    </div>`;
    initPlayPage();
});