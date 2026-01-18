// 1. JSON Data Source (The Questions)
const quizData = [
    {
        id: 1,
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter"],
        answer: "Mars"
    },
    {
        id: 2,
        question: "What is the boiling point of water?",
        options: ["100°C", "0°C", "50°C"],
        answer: "100°C"
    },
    {
        id: 3,
        question: "Which part of the plant absorbs water?",
        options: ["Leaves", "Stem", "Roots"],
        answer: "Roots"
    },
    {
        id: 4,
        question: "What animal group do frogs belong to?",
        options: ["Mammals", "Amphibians", "Reptiles"],
        answer: "Amphibians"
    }
];

// 2. Populate HTML on page load
const quizBody = document.getElementById('quiz-body');

// Loop through the JSON data and create HTML for each question
quizData.forEach((item, index) => {
    // Create a container div for the question
    const div = document.createElement('div');
    div.classList.add('question-item');

    // Create the question title
    const title = document.createElement('h3');
    title.textContent = `${index + 1}. ${item.question}`;
    div.appendChild(title);

    // Create the radio buttons for options
    item.options.forEach(option => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `question${item.id}`; // Group radios by question ID
        input.value = option;

        label.appendChild(input);
        label.append(option); // Add text after radio
        div.appendChild(label);
    });

    // Create a placeholder for the feedback message
    const feedback = document.createElement('p');
    feedback.id = `feedback${item.id}`;
    feedback.classList.add('feedback');
    div.appendChild(feedback);

    // Add everything to the main quiz body
    quizBody.appendChild(div);
});

// 3. Submit and Check Logic
function submitQuiz() {
    let score = 0;

    quizData.forEach(item => {
        // Find the selected radio button for this specific question
        const selectedOption = document.querySelector(`input[name="question${item.id}"]:checked`);
        const feedbackElement = document.getElementById(`feedback${item.id}`);

        if (selectedOption) {
            const userAnswer = selectedOption.value;

            // Check if correct
            if (userAnswer === item.answer) {
                score++;
                feedbackElement.textContent = "Correct!";
                feedbackElement.className = "feedback correct";
            } else {
                feedbackElement.textContent = `Wrong. Correct answer: ${item.answer}`;
                feedbackElement.className = "feedback wrong";
            }
        } else {
            // If they didn't select anything
            feedbackElement.textContent = "Please select an answer.";
            feedbackElement.className = "feedback wrong";
        }
    });

    // Display Results
    const resultSection = document.getElementById('result-section');
    const scoreSpan = document.getElementById('score');
    const totalSpan = document.getElementById('total');
    const message = document.getElementById('message');

    scoreSpan.textContent = score;
    totalSpan.textContent = quizData.length;
    resultSection.classList.remove('hidden');

    // Hide the submit button so they don't submit twice
    document.getElementById('submitBtn').style.display = 'none';

    if (score === quizData.length) {
        message.textContent = "Perfect Score! Great job!";
    } else if (score > quizData.length / 2) {
        message.textContent = "Good effort! Keep practicing.";
    } else {
        message.textContent = "Keep studying and try again!";
    }
}