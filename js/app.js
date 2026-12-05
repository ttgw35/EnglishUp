
// ========================================
// ENGLISH UP - MAIN APPLICATION
// ========================================

// Display current year
document.getElementById("current-year").textContent =
    new Date().getFullYear();

// Vocabulary questions
const vocabularyQuestions = [
    {
        question: "What is the meaning of 'Apple'?",
        translation: "¿Qué significa Apple?",
        options: ["Manzana", "Naranja", "Plátano", "Uva"],
        answer: "Manzana"
    },
    {
        question: "What is the meaning of 'House'?",
        translation: "¿Qué significa House?",
        options: ["Escuela", "Casa", "Hospital", "Tienda"],
        answer: "Casa"
    },
    {
        question: "What is the meaning of 'Beautiful'?",
        translation: "¿Qué significa Beautiful?",
        options: ["Pequeño", "Rápido", "Hermoso", "Difícil"],
        answer: "Hermoso"
    },
    {
        question: "What is the meaning of 'Teacher'?",
        translation: "¿Qué significa Teacher?",
        options: ["Doctor", "Estudiante", "Ingeniero", "Profesor"],
        answer: "Profesor"
    },
    {
        question: "What is the meaning of 'Morning'?",
        translation: "¿Qué significa Morning?",
        options: ["Noche", "Mañana", "Tarde", "Medianoche"],
        answer: "Mañana"
    }
];

// Application state
let currentQuestion = 0;
let score = 0;
let answered = false;

// Create the vocabulary dialog
const vocabularyDialog = document.createElement("dialog");
vocabularyDialog.className = "learning-dialog";

vocabularyDialog.innerHTML = `
    <div class="quiz-container">

        <div class="quiz-header">
            <div>
                <span class="eyebrow">MODULE 01</span>
                <h2>Vocabulary Challenge</h2>
            </div>

            <button class="close-quiz" aria-label="Close activity">
                ✕
            </button>
        </div>

        <div class="quiz-progress-info">
            <span id="question-counter">Question 1 of 5</span>
            <span id="question-percentage">20%</span>
        </div>

        <div class="quiz-progress">
            <div id="quiz-progress-fill"></div>
        </div>

        <div id="quiz-content"></div>

        <div id="quiz-feedback" aria-live="polite"></div>

        <button id="next-question" class="quiz-next" disabled>
            Next question →
        </button>

    </div>
`;

document.body.appendChild(vocabularyDialog);

// Render current question
function renderQuestion() {
    answered = false;

    const question = vocabularyQuestions[currentQuestion];
    const progress = ((currentQuestion + 1) /
        vocabularyQuestions.length) * 100;

    document.getElementById("question-counter").textContent =
        `Question ${currentQuestion + 1} of ${vocabularyQuestions.length}`;

    document.getElementById("question-percentage").textContent =
        `${Math.round(progress)}%`;

    document.getElementById("quiz-progress-fill").style.width =
        `${progress}%`;

    document.getElementById("quiz-feedback").textContent = "";

    document.getElementById("next-question").disabled = true;

    document.getElementById("next-question").textContent =
        currentQuestion === vocabularyQuestions.length - 1
            ? "See my results →"
            : "Next question →";

    const content = document.getElementById("quiz-content");

    content.innerHTML = `
        <div class="question-area">
            <span class="question-label">CHOOSE THE CORRECT ANSWER</span>

            <h3>${question.question}</h3>

            <p>${question.translation}</p>
        </div>

        <div class="answer-options">
            ${question.options.map((option, index) => `
                <button class="answer-option" data-answer="${option}">
                    <span class="option-letter">
                        ${String.fromCharCode(65 + index)}
                    </span>
                    ${option}
                </button>
            `).join("")}
        </div>
    `;

    content.querySelectorAll(".answer-option").forEach(button => {
        button.addEventListener("click", () => {
            checkAnswer(button);
        });
    });
}

// Check selected answer
function checkAnswer(selectedButton) {
    if (answered) return;

    answered = true;

    const selectedAnswer = selectedButton.dataset.answer;
    const correctAnswer = vocabularyQuestions[currentQuestion].answer;

    const options = document.querySelectorAll(".answer-option");

    options.forEach(button => {
        button.disabled = true;

        if (button.dataset.answer === correctAnswer) {
            button.classList.add("correct");
        }
    });

    const feedback = document.getElementById("quiz-feedback");

    if (selectedAnswer === correctAnswer) {
        score++;

        selectedButton.classList.add("correct");

        feedback.textContent = "Excellent! That's correct! 🎉";
        feedback.className = "feedback correct-feedback";

    } else {
        selectedButton.classList.add("incorrect");

        feedback.textContent =
            `Not quite! The correct answer is: ${correctAnswer}.`;

        feedback.className = "feedback incorrect-feedback";
    }

    document.getElementById("next-question").disabled = false;
}

// Move to next question
document.getElementById("next-question").addEventListener("click", () => {

    if (!answered) return;

    if (currentQuestion < vocabularyQuestions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        showResults();
    }
});

// Display final score
function showResults() {
    const percentage = Math.round(
        (score / vocabularyQuestions.length) * 100
    );

    let message = "Keep practicing! Every step counts.";

    if (percentage === 100) {
        message = "Perfect score! Amazing work! 🏆";
    } else if (percentage >= 60) {
        message = "Great job! You are making progress! 🌟";
    }

    document.getElementById("quiz-content").innerHTML = `
        <div class="quiz-results">
            <div class="results-icon">🏆</div>

            <span class="eyebrow">ACTIVITY COMPLETED</span>

            <h2>Your results</h2>

            <div class="score-circle">
                <strong>${percentage}%</strong>
            </div>

            <h3>${score} out of ${vocabularyQuestions.length} correct answers</h3>

            <p>${message}</p>

            <button id="restart-quiz" class="quiz-next">
                Try again ↻
            </button>
        </div>
    `;

    document.querySelector(".quiz-progress-info").style.display = "none";
    document.querySelector(".quiz-progress").style.display = "none";
    document.getElementById("quiz-feedback").textContent = "";
    document.getElementById("next-question").style.display = "none";

    document.getElementById("restart-quiz").addEventListener("click", () => {
        currentQuestion = 0;
        score = 0;

        document.querySelector(".quiz-progress-info").style.display = "flex";
        document.querySelector(".quiz-progress").style.display = "block";
        document.getElementById("next-question").style.display = "block";

        renderQuestion();
    });
}

// Open vocabulary module
function openVocabulary() {
    currentQuestion = 0;
    score = 0;

    document.querySelector(".quiz-progress-info").style.display = "flex";
    document.querySelector(".quiz-progress").style.display = "block";
    document.getElementById("next-question").style.display = "block";

    renderQuestion();
    vocabularyDialog.showModal();
}

// Close dialog
vocabularyDialog.querySelector(".close-quiz").addEventListener("click", () => {
    vocabularyDialog.close();
});


// ========================================
// LISTENING MODULE
// ========================================

const listeningQuestions = [
    {
        phrase: "Good morning",
        options: ["Buenas noches", "Buenos días", "Buenas tardes", "Hasta luego"],
        answer: "Buenos días"
    },
    {
        phrase: "Thank you",
        options: ["Por favor", "Lo siento", "Gracias", "De nada"],
        answer: "Gracias"
    },
    {
        phrase: "How are you?",
        options: ["¿Cómo estás?", "¿Dónde vives?", "¿Cuántos años tienes?", "¿Cómo te llamas?"],
        answer: "¿Cómo estás?"
    },
    {
        phrase: "See you later",
        options: ["Buenos días", "Hasta luego", "Buenas noches", "Bienvenido"],
        answer: "Hasta luego"
    },
    {
        phrase: "You're welcome",
        options: ["Muchas gracias", "Lo siento", "Por favor", "De nada"],
        answer: "De nada"
    }
];

let listeningQuestion = 0;
let listeningScore = 0;
let listeningAnswered = false;

// Create Listening dialog
const listeningDialog = document.createElement("dialog");
listeningDialog.className = "learning-dialog";

listeningDialog.innerHTML = `
    <div class="quiz-container">

        <div class="quiz-header">
            <div>
                <span class="eyebrow">MODULE 02</span>
                <h2>Listening Challenge</h2>
            </div>

            <button class="close-listening close-quiz"
                    aria-label="Close activity">✕</button>
        </div>

        <div class="quiz-progress-info">
            <span id="listening-counter">Question 1 of 5</span>
            <span id="listening-percentage">20%</span>
        </div>

        <div class="quiz-progress">
            <div id="listening-progress-fill"></div>
        </div>

        <div id="listening-content"></div>

        <div id="listening-feedback" aria-live="polite"></div>

        <button id="listening-next" class="quiz-next" disabled>
            Next question →
        </button>

    </div>
`;

document.body.appendChild(listeningDialog);

// Play English audio using browser speech synthesis
function playListeningAudio(phrase) {

    if (!("speechSynthesis" in window)) {
        document.getElementById("listening-feedback").textContent =
            "Audio playback is not supported by this browser.";

        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(phrase);

    speech.lang = "en-US";
    speech.rate = 0.85;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

// Render Listening question
function renderListeningQuestion() {

    listeningAnswered = false;

    const question = listeningQuestions[listeningQuestion];

    const progress = ((listeningQuestion + 1) /
        listeningQuestions.length) * 100;

    document.getElementById("listening-counter").textContent =
        `Question ${listeningQuestion + 1} of ${listeningQuestions.length}`;

    document.getElementById("listening-percentage").textContent =
        `${Math.round(progress)}%`;

    document.getElementById("listening-progress-fill").style.width =
        `${progress}%`;

    document.getElementById("listening-feedback").textContent = "";

    document.getElementById("listening-next").disabled = true;

    document.getElementById("listening-next").textContent =
        listeningQuestion === listeningQuestions.length - 1
            ? "See my results →"
            : "Next question →";

    const content = document.getElementById("listening-content");

    content.innerHTML = `
        <div class="question-area">

            <span class="question-label">
                LISTEN CAREFULLY AND CHOOSE THE MEANING
            </span>

            <div class="listening-audio-box">
                <div class="audio-icon">🎧</div>

                <h3>Listen to the expression</h3>

                <p>Press the button to hear the English phrase.</p>

                <button id="play-audio" class="audio-play-button">
                    ▶ Play audio
                </button>
            </div>

        </div>

        <div class="answer-options">

            ${question.options.map((option, index) => `
                <button class="answer-option"
                        data-answer="${option}">

                    <span class="option-letter">
                        ${String.fromCharCode(65 + index)}
                    </span>

                    ${option}

                </button>
            `).join("")}

        </div>
    `;

    document.getElementById("play-audio").addEventListener("click", () => {
        playListeningAudio(question.phrase);
    });

    content.querySelectorAll(".answer-option").forEach(button => {

        button.addEventListener("click", () => {
            checkListeningAnswer(button);
        });

    });
}

// Check Listening answer
function checkListeningAnswer(selectedButton) {

    if (listeningAnswered) return;

    listeningAnswered = true;

    const selectedAnswer = selectedButton.dataset.answer;

    const correctAnswer =
        listeningQuestions[listeningQuestion].answer;

    const options = document.querySelectorAll(
        "#listening-content .answer-option"
    );

    options.forEach(button => {

        button.disabled = true;

        if (button.dataset.answer === correctAnswer) {
            button.classList.add("correct");
        }

    });

    const feedback =
        document.getElementById("listening-feedback");

    if (selectedAnswer === correctAnswer) {

        listeningScore++;

        selectedButton.classList.add("correct");

        feedback.textContent =
            "Excellent listening! That's correct! 🎉";

        feedback.className = "feedback correct-feedback";

    } else {

        selectedButton.classList.add("incorrect");

        feedback.textContent =
            `Not quite! The correct answer is: ${correctAnswer}.`;

        feedback.className = "feedback incorrect-feedback";

    }

    document.getElementById("listening-next").disabled = false;
}

// Move to next Listening question
document.getElementById("listening-next").addEventListener("click", () => {

    if (!listeningAnswered) return;

    if (listeningQuestion < listeningQuestions.length - 1) {

        listeningQuestion++;

        renderListeningQuestion();

    } else {

        showListeningResults();

    }

});

// Show Listening results
function showListeningResults() {

    const percentage = Math.round(
        (listeningScore / listeningQuestions.length) * 100
    );

    let message = "Keep practicing! Every step counts.";

    if (percentage === 100) {
        message = "Perfect listening! Amazing work! 🏆";
    } else if (percentage >= 60) {
        message = "Great job! Your listening is improving! 🌟";
    }

    document.getElementById("listening-content").innerHTML = `

        <div class="quiz-results">

            <div class="results-icon">🎧</div>

            <span class="eyebrow">ACTIVITY COMPLETED</span>

            <h2>Your results</h2>

            <div class="score-circle">
                <strong>${percentage}%</strong>
            </div>

            <h3>
                ${listeningScore} out of
                ${listeningQuestions.length} correct answers
            </h3>

            <p>${message}</p>

            <button id="restart-listening" class="quiz-next">
                Try again ↻
            </button>

        </div>

    `;



    document.getElementById("listening-counter").parentElement.style.display =
        "none";

    document.querySelector("#listening-content")
    .closest(".quiz-container")
    .querySelector(".quiz-progress").style.display = "none";

    document.getElementById("listening-next").style.display = "none";

    document.getElementById("listening-feedback").textContent = "";

    document.getElementById("restart-listening").addEventListener("click", () => {

        listeningQuestion = 0;
        listeningScore = 0;

        document.getElementById("listening-counter").parentElement.style.display =
            "flex";

        document.getElementById("listening-next").style.display = "block";

        renderListeningQuestion();

    });
    document.querySelector("#listening-content")
    .closest(".quiz-container")
    .querySelector(".quiz-progress").style.display = "block";
}

// Open Listening module
function openListening() {

    listeningQuestion = 0;
    listeningScore = 0;

    document.getElementById("listening-counter").parentElement.style.display =
        "flex";

    document.getElementById("listening-next").style.display = "block";

    renderListeningQuestion();

    listeningDialog.showModal();

}

// Close Listening dialog
listeningDialog.querySelector(".close-listening").addEventListener("click", () => {

    window.speechSynthesis?.cancel();

    listeningDialog.close();

});



// Handle lesson buttons

// ========================================
// LESSON NAVIGATION
// ========================================

document.querySelectorAll(".lesson-button").forEach(button => {

    button.addEventListener("click", () => {

        const selectedModule = button.dataset.module;

        if (selectedModule === "vocabulary") {
            openVocabulary();
        }

        if (selectedModule === "listening") {
            openListening();
        }

    });

});

// Stop audio when Listening closes
listeningDialog.addEventListener("close", () => {
    window.speechSynthesis?.cancel();
});

console.log("English Up is running successfully!");


// Close dialog when clicking outside
vocabularyDialog.addEventListener("click", (event) => {
    if (event.target === vocabularyDialog) {
        vocabularyDialog.close();
    }
});

console.log("English Up is running successfully!");
