// 1. JSON Data (Questions)
const quizData = [
    {
        id: 1,
        question: "What is the blue planet in our solar system?",
        options: ["Mars", "Earth", "Saturn"],
        answer: "Earth"
    },
    {
        id: 2,
        question: "Which state of matter is rain?",
        options: ["Solid", "Liquid", "Gas"],
        answer: "Liquid"
    },
    {
        id: 3,
        question: "What powers the water cycle?",
        options: ["The Moon", "The Sun", "Electricity"],
        answer: "The Sun"
    },
    {
        id: 4,
        question: "Which animal lives in the ocean?",
        options: ["Blue Whale", "Giraffe", "Eagle"],
        answer: "Blue Whale"
    }
];

// 2. Build the Quiz
const quizBody = document.getElementById('quiz-body');

quizData.forEach((item, index) => {
    // Create Box
    const div = document.createElement('div');
    div.classList.add('question-item');

    // Title
    const title = document.createElement('h3');
    title.textContent = `${index + 1}. ${item.question}`;
    div.appendChild(title);

    // Options
    item.options.forEach(option => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `question${item.id}`;
        input.value = option;
        
        label.appendChild(input);
        label.append(option);
        div.appendChild(label);
    });

    // Feedback Text
    const feedback = document.createElement('p');
    feedback.id = `feedback${item.id}`;
    feedback.classList.add('feedback');
    div.appendChild(feedback);

    quizBody.appendChild(div);
});

// 3. Handle Submit
function submitQuiz() {
    let score = 0;
    
    quizData.forEach(item => {
        const selected = document.querySelector(`input[name="question${item.id}"]:checked`);
        const feedbackEl = document.getElementById(`feedback${item.id}`);

        if (selected) {
            if (selected.value === item.answer) {
                score++;
                feedbackEl.textContent = "Correct!";
                feedbackEl.className = "feedback correct";
            } else {
                feedbackEl.textContent = `Wrong. Answer is ${item.answer}`;
                feedbackEl.className = "feedback wrong";
            }
        } else {
            feedbackEl.textContent = "Please pick an answer.";
            feedbackEl.className = "feedback wrong";
        }
    });

    // Show Results
    document.getElementById('score').textContent = score;
    document.getElementById('total').textContent = quizData.length;
    document.getElementById('result-section').classList.remove('hidden');
    document.getElementById('submitBtn').style.display = 'none'; // Hide submit button

    // Custom Message
    const msg = document.getElementById('message');
    if (score === quizData.length) {
        msg.textContent = "Fantastic! You are a science star!";
    } else if (score > 1) {
        msg.textContent = "Good job! Keep learning.";
    } else {
        msg.textContent = "Don't give up! Try again.";
    }
}