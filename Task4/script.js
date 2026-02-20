const quizData = [
     {
        question: "What does DOM Manipulation in Javascript?",
        options: [
            "Changes in web browser when page loaded",
            "Data Object Model",
            "Document Oriented Model",
            "Digital Object Model"
        ],
        correct: 0
    },

    {
        question : "What is the role of javaScript in web development ?",
        options : [
            "To set functionality of webpage",
            "To create",
            "To set style",
            "To upload page in browser"
        ],
            correct: 0


    },

    {
        question: "Which language is used for web development?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correct: 2
    },
   
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["let", "int", "string", "float"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;

let questionEl = document.getElementById("question");
let optionEls = document.querySelectorAll("#options span");
let inputs = document.querySelectorAll("input[name='answer']");
let nextBtn = document.getElementById("Btn");
let errorEl = document.getElementById("error");

loadQuestion();

function loadQuestion() {
    errorEl.innerText = "";
    inputs.forEach(input => input.checked  = false);
    const q = quizData[currentQuestion];
    questionEl.innerText = q.question;

    optionEls.forEach((span, index) => {
        span.innerText = q.options[index];
    });
}
nextBtn.addEventListener("click", () => {
    let selected = null;

    inputs.forEach(input => {
        if (input.checked) {
            selected = Number(input.value);
        }
    });

    // Validation
    if (selected === null) {
        errorEl.innerText = "Please select an answer!";
        return;
    }

    if (selected === quizData[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.querySelector(".Quiz-container").innerHTML = `
        <h2>Quiz Completed 🎉</h2>
        <p style="Background-color:green">Your Score: <strong>${score} / ${quizData.length}</strong></p>
    `;
}


