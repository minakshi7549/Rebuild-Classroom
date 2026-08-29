const questionBank = {

    "Logic Gates": [

        {
            question: "Which logic gate gives output 1 only when both inputs are 1?",
            options: ["OR Gate", "AND Gate", "NOT Gate", "XOR Gate"],
            answer: 1,
            level: "Beginner",
            explanation:
                "An AND gate gives output 1 only when both inputs are 1."
        },

        {
            question: "Which gate gives output 1 when at least one input is 1?",
            options: ["AND Gate", "OR Gate", "NOT Gate", "NAND Gate"],
            answer: 1,
            level: "Beginner",
            explanation:
                "An OR gate gives output 1 when at least one input is 1."
        },

        {
            question: "What is the output of an AND gate for A=1 and B=0?",
            options: ["0", "1", "A", "Undefined"],
            answer: 0,
            level: "Intermediate",
            explanation:
                "AND requires both inputs to be 1. Therefore, 1 AND 0 = 0."
        },

        {
            question: "What is the output of a NOT gate when input is 0?",
            options: ["0", "1", "Both", "Undefined"],
            answer: 1,
            level: "Intermediate",
            explanation:
                "A NOT gate reverses the input. Therefore, NOT 0 = 1."
        },

        {
            question: "Which of these is a universal logic gate?",
            options: ["AND", "OR", "NAND", "XOR"],
            answer: 2,
            level: "Advanced",
            explanation:
                "NAND is a universal gate because other gates can be constructed using NAND."
        }
    ],


    "Boolean Algebra": [

        {
            question: "What is A + 0?",
            options: ["0", "1", "A", "A'"],
            answer: 2,
            level: "Beginner",
            explanation:
                "According to the identity law, A + 0 = A."
        },

        {
            question: "What is A · 1?",
            options: ["0", "1", "A", "A'"],
            answer: 2,
            level: "Beginner",
            explanation:
                "According to the identity law, A · 1 = A."
        },

        {
            question: "What is A + A'?",
            options: ["0", "A", "1", "A'"],
            answer: 2,
            level: "Intermediate",
            explanation:
                "A OR its complement is always 1."
        },

        {
            question: "What is A · A'?",
            options: ["0", "1", "A", "A'"],
            answer: 0,
            level: "Intermediate",
            explanation:
                "A AND its complement is always 0."
        },

        {
            question: "Which law states A + AB = A?",
            options: [
                "Identity Law",
                "Absorption Law",
                "Complement Law",
                "Commutative Law"
            ],
            answer: 1,
            level: "Advanced",
            explanation:
                "A + AB = A is known as the absorption law."
        }
    ],


    "Flip-Flops": [

        {
            question: "How many bits can a flip-flop store?",
            options: ["1 bit", "2 bits", "4 bits", "8 bits"],
            answer: 0,
            level: "Beginner",
            explanation:
                "A flip-flop is a basic memory element that stores one bit."
        },

        {
            question: "Which flip-flop has J and K inputs?",
            options: ["D", "T", "JK", "SR"],
            answer: 2,
            level: "Beginner",
            explanation:
                "The JK flip-flop has J and K inputs."
        },

        {
            question: "What happens when T = 1 in a T flip-flop?",
            options: [
                "Reset",
                "Set",
                "Toggle",
                "No change"
            ],
            answer: 2,
            level: "Intermediate",
            explanation:
                "When T = 1, the T flip-flop toggles its output."
        },

        {
            question: "Which flip-flop avoids the invalid state of an SR flip-flop?",
            options: [
                "D flip-flop",
                "JK flip-flop",
                "T flip-flop",
                "None"
            ],
            answer: 1,
            level: "Advanced",
            explanation:
                "The JK flip-flop removes the invalid condition of the SR flip-flop."
        }
    ]
};


// ===============================
// VARIABLES
// ===============================

let selectedTopic = "";
let currentIndex = 0;

let score = 0;
let attempted = 0;

let revisionMode = false;
let revisionQuestion = null;


// ===============================
// START TOPIC
// ===============================

function startTopic(topic) {

    selectedTopic = topic;

    currentIndex = 0;

    score = 0;

    attempted = 0;

    revisionMode = false;

    revisionQuestion = null;

    document.getElementById("topicSelection").style.display = "none";

    document.getElementById("learningArea").style.display = "block";

    document.getElementById("topicTitle").innerText = topic;

    loadQuestion();
}


// ===============================
// LOAD QUESTION
// ===============================

function loadQuestion() {

    let q;

    if (revisionMode) {

        q = revisionQuestion;

    } else {

        q = questionBank[selectedTopic][currentIndex];

    }


    document.getElementById("question").innerText =
        q.question;

    document.getElementById("level").innerText =
        q.level;

    document.getElementById("feedback").innerText = "";

    document.getElementById("feedback").className = "";

    document.getElementById("nextBtn").style.display = "none";


    document.getElementById("adaptiveMessage").innerText =
        "The system is monitoring your response to personalize the next step.";


    const optionsDiv =
        document.getElementById("options");

    optionsDiv.innerHTML = "";


    q.options.forEach(function(option, index) {

        const button =
            document.createElement("button");

        button.className = "option";

        button.innerText = option;


        button.onclick = function() {

            checkAnswer(index);

        };


        optionsDiv.appendChild(button);

    });


    updateProgress();
}


// ===============================
// CHECK ANSWER
// ===============================

function checkAnswer(selectedAnswer) {

    let q;


    if (revisionMode) {

        q = revisionQuestion;

    } else {

        q = questionBank[selectedTopic][currentIndex];

    }


    attempted++;


    const feedback =
        document.getElementById("feedback");

    const adaptiveMessage =
        document.getElementById("adaptiveMessage");


    // ===========================
    // CORRECT
    // ===========================

    if (selectedAnswer === q.answer) {

        score++;


        feedback.innerText =
            "✓ Correct!\n\n" +
            q.explanation;

        feedback.className = "correct";


        if (revisionMode) {

            adaptiveMessage.innerText =
                "✓ Concept recovered. Returning to the main learning path.";

            revisionMode = false;

            revisionQuestion = null;

            document.getElementById("nextBtn").innerText =
                "Continue Learning →";

        } else {

            adaptiveMessage.innerText =
                "✓ Strong performance detected. Difficulty can increase.";

            document.getElementById("nextBtn").innerText =
                "Next Challenge →";
        }

    }


    // ===========================
    // WRONG
    // ===========================

    else {

        feedback.innerText =
            "Let's revise this concept first.\n\n" +
            q.explanation;

        feedback.className = "wrong";


        if (!revisionMode) {

            adaptiveMessage.innerText =
                "⚠ Concept gap detected. CircuitStep is providing a revision activity.";

            /*
             * Create an easier revision question.
             */

            revisionQuestion = createRevisionQuestion(q);

            revisionMode = true;

            document.getElementById("nextBtn").innerText =
                "Start Revision →";

        } else {

            adaptiveMessage.innerText =
                "⚠ The concept may need more practice before progressing.";

            document.getElementById("nextBtn").innerText =
                "Try Another Question →";
        }
    }


    disableOptions();

    document.getElementById("nextBtn").style.display =
        "inline-block";


    updateProgress();
}


// ===============================
// CREATE REVISION QUESTION
// ===============================

function createRevisionQuestion(original) {

    return {

        question:
            "Quick revision: " +
            original.explanation,

        options: [
            "True",
            "False",
            "Cannot be determined",
            "None"
        ],

        answer: 0,

        level: "Revision",

        explanation:
            "This revision step reinforces the concept before you continue."
    };
}


// ===============================
// NEXT QUESTION
// ===============================

function nextQuestion() {

    if (revisionMode) {

        loadQuestion();

        return;
    }


    const questions =
        questionBank[selectedTopic];


    if (currentIndex >= questions.length - 1) {

        showResult();

        return;
    }


    currentIndex++;

    loadQuestion();
}


// ===============================
// DISABLE OPTIONS
// ===============================

function disableOptions() {

    const buttons =
        document.querySelectorAll(".option");


    buttons.forEach(function(button) {

        button.disabled = true;

    });
}


// ===============================
// PROGRESS
// ===============================

function updateProgress() {

    const total =
        questionBank[selectedTopic].length;


    const progress =
        Math.round(
            ((currentIndex + 1) / total) * 100
        );


    document.getElementById("progress").innerText =
        progress + "%";


    document.getElementById("score").innerText =
        score;


    document.getElementById("attempted").innerText =
        attempted;
}


// ===============================
// FINAL RESULT
// ===============================

function showResult() {

    const total =
        questionBank[selectedTopic].length;


    const percentage =
        Math.round((score / total) * 100);


    let message;


    if (percentage >= 80) {

        message =
            "Excellent! You have demonstrated strong understanding.";

    } else if (percentage >= 50) {

        message =
            "Good progress! Some concepts may benefit from additional practice.";

    } else {

        message =
            "Keep practicing. CircuitStep identified areas that need revision.";
    }


    document.getElementById("learningArea").innerHTML = `

        <div class="result">

            <h2>🎉 Learning Path Complete</h2>

            <p>
                You completed the ${selectedTopic} learning path.
            </p>

            <div class="result-box">

                <h3>
                    Score: ${score}/${total}
                </h3>

                <h3>
                    Accuracy: ${percentage}%
                </h3>

                <p>
                    Questions attempted: ${attempted}
                </p>

            </div>

            <p class="adaptive-message">
                ${message}
            </p>

            <button onclick="location.reload()">
                Start New Learning Path
            </button>

        </div>

    `;
}