document.addEventListener("DOMContentLoaded", function () {

    let score = 0;
    let timeLeft = 30;

    const scoreEl = document.getElementById("score");
    const timerEl = document.getElementById("timer");
    const questionEl = document.getElementById("question");
    const answerInput = document.getElementById("answer");
    const submitBtn = document.getElementById("submit");
    const feedbackEl = document.getElementById("feedback");

    // Function to generate a question
    function generateQuestion() {
        let a = Math.floor(Math.random() * 10);
        let b = Math.floor(Math.random() * 10);
        let operators = ["+", "-", "*"];
        let op = operators[Math.floor(Math.random() * operators.length)];

        questionEl.innerText = `${a} ${op} ${b} = ?`;

        if (op === "+") return a + b;
        if (op === "-") return a - b;
        if (op === "*") return a * b;
    }

    let correctAnswer = generateQuestion();

    submitBtn.addEventListener("click", function () {
        let userAnswer = Number(answerInput.value);

        if (userAnswer === correctAnswer) {
            feedbackEl.innerText = "Correct!";
            feedbackEl.style.color = "green";
            score++;
            scoreEl.innerText = `Score: ${score}`;
        } else {
            feedbackEl.innerText = `Wrong! Correct answer: ${correctAnswer}`;
            feedbackEl.style.color = "red";
        }

        correctAnswer = generateQuestion();
        answerInput.value = "";
    });

    // Timer countdown
    timerEl.innerText = `Time left: ${timeLeft}s`;

    let timerId = setInterval(function () {
        timeLeft--;
        timerEl.innerText = `Time left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerId);
            timerEl.innerText = "Time's up!";
            answerInput.disabled = true;
            submitBtn.disabled = true;
        }
    }, 1000);

});