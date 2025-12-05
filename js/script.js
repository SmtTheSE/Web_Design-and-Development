// Interactive Sea Adventure Game
document.addEventListener('DOMContentLoaded', function() {
    const startGameBtn = document.getElementById('startGameBtn');
    const gameArea = document.getElementById('gameArea');
    const questionArea = document.getElementById('questionArea');
    const answersArea = document.getElementById('answersArea');
    const resultArea = document.getElementById('resultArea');
    
    // Sample questions for the sea adventure game
    const questions = [
        {
            question: "What is the largest ocean on Earth?",
            answers: [
                { text: "Atlantic Ocean", correct: false },
                { text: "Indian Ocean", correct: false },
                { text: "Pacific Ocean", correct: true },
                { text: "Arctic Ocean", correct: false }
            ]
        },
        {
            question: "Which of these is NOT a type of whale?",
            answers: [
                { text: "Blue Whale", correct: false },
                { text: "Humpback Whale", correct: false },
                { text: "Tiger Whale", correct: true },
                { text: "Killer Whale", correct: false }
            ]
        },
        {
            question: "What percentage of the Earth's surface is covered by oceans?",
            answers: [
                { text: "50%", correct: false },
                { text: "71%", correct: true },
                { text: "85%", correct: false },
                { text: "92%", correct: false }
            ]
        },
        {
            question: "Which is the deepest part of the ocean?",
            answers: [
                { text: "Mid-Atlantic Ridge", correct: false },
                { text: "Mariana Trench", correct: true },
                { text: "Bermuda Triangle", correct: false },
                { text: "Great Barrier Reef", correct: false }
            ]
        },
        {
            question: "What is the primary source of oxygen in the atmosphere?",
            answers: [
                { text: "Trees", correct: false },
                { text: "Algae in the ocean", correct: true },
                { text: "Plants on land", correct: false },
                { text: "Chemical reactions", correct: false }
            ]
        }
    ];
    
    let currentQuestionIndex = 0;
    let score = 0;
    
    // Start the game
    startGameBtn.addEventListener('click', function() {
        gameArea.classList.remove('d-none');
        startGameBtn.classList.add('d-none');
        currentQuestionIndex = 0;
        score = 0;
        showQuestion();
    });
    
    // Show current question
    function showQuestion() {
        resultArea.innerHTML = '';
        const currentQuestion = questions[currentQuestionIndex];
        questionArea.innerHTML = `<h3>${currentQuestion.question}</h3>`;
        
        answersArea.innerHTML = '';
        currentQuestion.answers.forEach(answer => {
            const button = document.createElement('button');
            button.classList.add('btn', 'btn-outline-primary', 'me-2', 'mb-2');
            button.innerText = answer.text;
            button.addEventListener('click', () => selectAnswer(answer));
            answersArea.appendChild(button);
        });
    }
    
    // Handle answer selection
    function selectAnswer(answer) {
        if (answer.correct) {
            score++;
            resultArea.innerHTML = '<div class="alert alert-success">Correct! Well done.</div>';
        } else {
            resultArea.innerHTML = '<div class="alert alert-danger">Incorrect. Try again!</div>';
        }
        
        // Move to next question or finish game
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                showQuestion();
            } else {
                finishGame();
            }
        }, 1500);
    }
    
    // Finish the game
    function finishGame() {
        questionArea.innerHTML = `<h3>Game Completed!</h3>`;
        answersArea.innerHTML = '';
        resultArea.innerHTML = `
            <div class="alert alert-info">
                <h4>Your Score: ${score} out of ${questions.length}</h4>
                <p>${getScoreMessage(score, questions.length)}</p>
                <button id="restartGameBtn" class="btn btn-primary">Play Again</button>
            </div>
        `;
        
        document.getElementById('restartGameBtn').addEventListener('click', function() {
            gameArea.classList.add('d-none');
            startGameBtn.classList.remove('d-none');
        });
    }
    
    // Get score message based on performance
    function getScoreMessage(score, total) {
        const percentage = (score / total) * 100;
        if (percentage >= 80) {
            return "Excellent! You're a true ocean expert!";
        } else if (percentage >= 60) {
            return "Good job! You know quite a bit about the ocean.";
        } else if (percentage >= 40) {
            return "Not bad! With a little more study, you'll be an expert.";
        } else {
            return "Keep learning about our oceans - they're amazing!";
        }
    }
});

// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (name && email && subject && message) {
                // In a real application, you would send this data to a server
                alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);
                contactForm.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
});