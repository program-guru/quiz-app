function submitQuiz() {
    // 1. Define the correct answers
    const answers = {
        q1: "mercury",
        q2: "sunlight",
        q3: "solid",
        q4: "oxygen"
    };

    let score = 0;
    let totalQuestions = 4;

    // 2. Check Question 1
    let q1Option = document.querySelector('input[name="q1"]:checked');
    let q1Feedback = document.getElementById('feedback-q1');
    
    if (q1Option && q1Option.value === answers.q1) {
        score++;
        q1Feedback.textContent = "Correct! Mercury is the closest.";
        q1Feedback.className = "feedback correct-text";
    } else {
        q1Feedback.textContent = "Incorrect. The correct answer is Mercury.";
        q1Feedback.className = "feedback wrong-text";
    }

    // 3. Check Question 2
    let q2Option = document.querySelector('input[name="q2"]:checked');
    let q2Feedback = document.getElementById('feedback-q2');

    if (q2Option && q2Option.value === answers.q2) {
        score++;
        q2Feedback.textContent = "Correct! Plants need sunlight.";
        q2Feedback.className = "feedback correct-text";
    } else {
        q2Feedback.textContent = "Incorrect. Plants need sunlight to grow.";
        q2Feedback.className = "feedback wrong-text";
    }

    // 4. Check Question 3
    let q3Option = document.querySelector('input[name="q3"]:checked');
    let q3Feedback = document.getElementById('feedback-q3');

    if (q3Option && q3Option.value === answers.q3) {
        score++;
        q3Feedback.textContent = "Correct! Ice is a solid.";
        q3Feedback.className = "feedback correct-text";
    } else {
        q3Feedback.textContent = "Incorrect. Ice is solid water.";
        q3Feedback.className = "feedback wrong-text";
    }

    // 5. Check Question 4
    let q4Option = document.querySelector('input[name="q4"]:checked');
    let q4Feedback = document.getElementById('feedback-q4');

    if (q4Option && q4Option.value === answers.q4) {
        score++;
        q4Feedback.textContent = "Correct! We breathe Oxygen.";
        q4Feedback.className = "feedback correct-text";
    } else {
        q4Feedback.textContent = "Incorrect. We need Oxygen.";
        q4Feedback.className = "feedback wrong-text";
    }

    // 6. Display the final score
    let resultSection = document.getElementById('result-section');
    let scoreSpan = document.getElementById('score');
    let message = document.getElementById('message');

    scoreSpan.textContent = score;
    resultSection.classList.remove('hidden');

    // Add a custom message based on the score
    if (score === 4) {
        message.textContent = "Amazing job! You are a scientist!";
    } else if (score >= 2) {
        message.textContent = "Good job! Keep studying.";
    } else {
        message.textContent = "Don't give up! Try again.";
    }
}