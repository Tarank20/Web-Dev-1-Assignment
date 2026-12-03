

const quizQuestions = [

    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },

    {
        question: "Which festival is known as the Festival of Lights?",
        answer: "diwali"
    },

    {
        question: "What is 10+2?",
        answer: "12"
    },

    {
        question: "Which gas do humans inhale?",
        answer: "oxygen"
    },

    {
        question: "Which is the largest mammal?",
        answer: "blue whale"
    }

];


function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Normalize input
        userAnswer = userAnswer.toLowerCase().trim();

        // Check answer
        if (userAnswer === quizQuestions[i].answer.toLowerCase().trim()) {

            score++;

            alert("Correct!");

        } else {

            alert(
                "Wrong! The correct answer is: " +
                quizQuestions[i].answer
            );

        }

    }


    alert(
        "Quiz Over! Your final score is " +
        score + " out of " + quizQuestions.length
    );

}
