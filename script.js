document.addEventListener('DOMContentLoaded', () => {
    // --- BANCO DE DADOS DE PERGUNTAS DE SNEAKERS ---
    const questions = [
        {
            question: "Qual tecnologia revolucionária de amortecimento a Nike introduziu em 1979 com o tênis 'Tailwind'?",
            answers: [
                { text: "Zoom", correct: false },
                { text: "Air", correct: true },
                { text: "Shox", correct: false },
                { text: "React", correct: false }
            ]
        },
        {
            question: "O Adidas Superstar é facilmente reconhecido por qual característica de design única?",
            answers: [
                { text: "A bolha de ar visível", correct: false },
                { text: "O cabedal de camurça", correct: false },
                { text: "A biqueira de borracha (Shell Toe)", correct: true },
                { text: "As três listras refletivas", correct: false }
            ]
        },
        {
            question: "Qual foi o primeiro modelo Air Jordan a apresentar o icônico logo 'Jumpman' na língua?",
            answers: [
                { text: "Air Jordan 1", correct: false },
                { text: "Air Jordan 4", correct: false },
                { text: "Air Jordan 11", correct: false },
                { text: "Air Jordan 3", correct: true }
            ]
        },
        {
            question: "A popular linha de tênis 'Yeezy' é uma colaboração do artista Kanye West com qual marca?",
            answers: [
                { text: "Adidas", correct: true },
                { text: "Nike", correct: false },
                { text: "Puma", correct: false },
                { text: "Reebok", correct: false }
            ]
        },
        {
            question: "O Converse Chuck Taylor All-Star foi originalmente criado para a prática de qual esporte?",
            answers: [
                { text: "Corrida", correct: false },
                { text: "Tênis", correct: false },
                { text: "Basquete", correct: true },
                { text: "Skate", correct: false }
            ]
        },
        {
            question: "Qual o apelido da famosa colorway preta e vermelha do Air Jordan 1, que foi 'banida' pela NBA?",
            answers: [
                { text: "Chicago", correct: false },
                { text: "Bred / Banned", correct: true },
                { text: "Shadow", correct: false },
                { text: "Royal", correct: false }
            ]
        },
        {
            question: "A sola 'Waffle', criada com um ferro de waffle, foi uma invenção de qual co-fundador da Nike?",
            answers: [
                { text: "Phil Knight", correct: false },
                { text: "Jeff Johnson", correct: false },
                { text: "Tinker Hatfield", correct: false },
                { text: "Bill Bowerman", correct: true }
            ]
        },
        {
            question: "A linha 'SB' da Nike é especificamente voltada para qual esporte?",
            answers: [
                { text: "Soccer (Futebol)", correct: false },
                { text: "Skateboarding", correct: true },
                { text: "Snowboarding", correct: false },
                { text: "Speed Biking", correct: false }
            ]
        },
        {
            question: "Qual marca é famosa por sua 'Sidestripe', uma listra de couro na lateral do tênis?",
            answers: [
                { text: "Puma", correct: false },
                { text: "Reebok", correct: false },
                { text: "Vans", correct: true },
                { text: "Fila", correct: false }
            ]
        },
        {
            question: "A tecnologia de amortecimento 'Boost' da Adidas é conhecida por sua aparência que lembra...",
            answers: [
                { text: "Fibra de carbono", correct: false },
                { text: "Isopor (esferovite)", correct: true },
                { text: "Gotas de silicone", correct: false },
                { text: "Molas metálicas", correct: false }
            ]
        },
        {
            question: "A colaboração 'The Ten' foi uma parceria de sucesso entre a Nike e qual famoso designer?",
            answers: [
                { text: "Virgil Abloh", correct: true },
                { text: "Ronnie Fieg", correct: false },
                { text: "Jerry Lorenzo", correct: false },
                { text: "Yohji Yamamoto", correct: false }
            ]
        },
        {
            question: "O New Balance 990 tem um slogan famoso que diz que ele é usado por 'supermodelos em Londres e...'",
            answers: [
                { text: "'...atletas em Tóquio.'", correct: false },
                { text: "'...pais de família em Ohio.'", correct: true },
                { text: "'...artistas em Paris.'", correct: false },
                { text: "'...programadores no Vale do Silício.'", correct: false }
            ]
        }
    ];

    // --- ELEMENTOS DO DOM ---
    const screens = {
        start: document.getElementById('start-screen'),
        quiz: document.getElementById('quiz-screen'),
        result: document.getElementById('result-screen')
    };
    const startButton = document.getElementById('start-button');
    const questionText = document.getElementById('question-text');
    const answerButtonsContainer = document.getElementById('answer-buttons');
    const questionCounter = document.getElementById('question-counter');
    const progressBar = document.getElementById('progress-bar');
    const resultTitle = document.getElementById('result-title');
    const scoreText = document.getElementById('score-text');
    const feedbackText = document.getElementById('feedback-text');
    const replayButton = document.getElementById('replay-button');
    const copyResultButton = document.getElementById('copy-result-button');

    // --- ESTADO DO QUIZZ ---
    let shuffledQuestions, currentQuestionIndex, score;

    // --- FUNÇÕES ---
    function startQuiz() {
        shuffledQuestions = questions.sort(() => Math.random() - 0.5);
        currentQuestionIndex = 0;
        score = 0;
        screens.start.classList.remove('active');
        screens.result.classList.remove('active');
        screens.quiz.classList.add('active');
        showNextQuestion();
    }

    function showNextQuestion() {
        resetState();
        if (currentQuestionIndex < shuffledQuestions.length) {
            updateHUD();
            const question = shuffledQuestions[currentQuestionIndex];
            questionText.innerText = question.question;
            question.answers.forEach(answer => {
                const button = document.createElement('button');
                button.innerText = answer.text;
                button.classList.add('answer-btn');
                if (answer.correct) {
                    button.dataset.correct = answer.correct;
                }
                button.addEventListener('click', selectAnswer);
                answerButtonsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function resetState() {
        while (answerButtonsContainer.firstChild) {
            answerButtonsContainer.removeChild(answerButtonsContainer.firstChild);
        }
    }

    function updateHUD() {
        questionCounter.innerText = `Pergunta ${currentQuestionIndex + 1} de ${shuffledQuestions.length}`;
        const progressPercent = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
        progressBar.style.width = `${progressPercent}%`;
    }

    function selectAnswer(e) {
        const selectedButton = e.target;
        const correct = selectedButton.dataset.correct === 'true';

        if (correct) {
            score++;
        }

        Array.from(answerButtonsContainer.children).forEach(button => {
            setStatusClass(button, button.dataset.correct === 'true');
            button.disabled = true;
        });

        setTimeout(() => {
            currentQuestionIndex++;
            showNextQuestion();
        }, 1500);
    }

    function setStatusClass(element, correct) {
        if (correct) {
            element.classList.add('correct');
        } else {
            element.classList.add('incorrect');
        }
    }

    function showResults() {
        progressBar.style.width = '100%';
        screens.quiz.classList.remove('active');
        screens.result.classList.add('active');

        const finalScore = score;
        const totalQuestions = shuffledQuestions.length;
        scoreText.innerText = `Você acertou ${finalScore} de ${totalQuestions} perguntas!`;

        let title, feedback;
        const percentage = (finalScore / totalQuestions) * 100;

        if (percentage < 30) {
            title = "Admirador de Vitrine";
            feedback = "Você reconhece um tênis bonito quando vê, mas ainda há um universo de histórias para descobrir. Continue de olho nos lançamentos!";
        } else if (percentage < 60) {
            title = "Sneakerhead";
            feedback = "Você está por dentro! Conhece os modelos clássicos e as tecnologias que definem o jogo. Seu conhecimento é sólido.";
        } else if (percentage < 90) {
            title = "Colecionador Respeitado";
            feedback = "Uau! Você sabe não apenas 'o quê', mas 'o porquê'. Entende de história, design e o impacto cultural dos tênis. Sua coleção deve ser incrível.";
        } else {
            title = "Lenda do Hype";
            feedback = "Seu conhecimento é enciclopédico. Você é uma referência na cultura sneaker, um verdadeiro mestre. Parabéns, seu hype é real!";
        }
        resultTitle.innerText = title;
        feedbackText.innerText = feedback;
    }

    function copyResults() {
        const textToCopy = `👟 Quizz dos Sneakers: Meu nível é ${resultTitle.innerText} 👟\nAcertei ${score} de ${shuffledQuestions.length} perguntas! Tente me superar!`;
        navigator.clipboard.writeText(textToCopy).then(() => {
            copyResultButton.innerText = 'Copiado!';
            setTimeout(() => {
                copyResultButton.innerText = 'Copiar Resultado';
            }, 2000);
        });
    }

    // --- EVENT LISTENERS ---
    startButton.addEventListener('click', startQuiz);
    replayButton.addEventListener('click', startQuiz);
    copyResultButton.addEventListener('click', copyResults);
});