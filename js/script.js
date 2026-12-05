/* ==========================================
   PARTIE 1 : bouton de thème (toutes les pages)
   ========================================== */
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {
    // toggle = ajoute la classe "light" si absente, l'enlève si présente
    document.body.classList.toggle("light");
});


/* ==========================================
   PARTIE 2 : quiz (seulement sur quiz.html)
   ========================================== */
const quizBox = document.getElementById("quiz-box");

// Si cet élément n'existe pas, on est sur une autre page : on ne fait rien
if (quizBox) {

    // Les questions. "correct" = position de la bonne réponse (0, 1 ou 2)
    const questions = [
        {
            question: "Tu reçois un SMS de ta banque : ton compte est bloqué, avec un lien. Que fais-tu ?",
            options: [
                "Je clique vite pour régler le problème",
                "J'appelle ma banque avec son numéro officiel",
                "Je réponds au SMS avec mes codes"
            ],
            correct: 1
        },
        {
            question: "Quel mot de passe est le plus sécurisé ?",
            options: [
                "P!9#zL$8qX*v",
                "MonNom2026",
                "12345678"
            ],
            correct: 0
        },
        {
            question: "Qu'est-ce que le phishing (hameçonnage) ?",
            options: [
                "Un antivirus gratuit",
                "Une technique de pêche en ligne",
                "Une arnaque qui imite un site ou un mail officiel pour voler des infos"
            ],
            correct: 2
        },
        {
            question: "Pourquoi activer la double authentification (A2F) ?",
            options: [
                "Pour demander une validation en plus du mot de passe",
                "Pour se connecter plus vite",
                "Pour changer automatiquement de mot de passe"
            ],
            correct: 0
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    // On récupère les éléments de la page
    const resultBox = document.getElementById("result-box");
    const nextBtn = document.getElementById("next-btn");
    const restartBtn = document.getElementById("restart-btn");
    const questionText = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options-container");
    const questionCounter = document.getElementById("question-counter");
    const scoreTracker = document.getElementById("score-tracker");
    const finalScore = document.getElementById("final-score");
    const resultMessage = document.getElementById("result-message");

    // Démarre (ou redémarre) le quiz
    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        resultBox.classList.add("hidden");
        quizBox.classList.remove("hidden");
        showQuestion();
    }

    // Affiche la question en cours et ses boutons de réponse
    function showQuestion() {
        nextBtn.classList.add("hidden");
        optionsContainer.innerHTML = "";

        const q = questions[currentQuestionIndex];
        questionText.innerText = q.question;
        questionCounter.innerText = "Question " + (currentQuestionIndex + 1) + "/" + questions.length;
        scoreTracker.innerText = "Score : " + score;

        // Un bouton par option
        q.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.innerText = option;
            button.classList.add("option-btn");
            button.addEventListener("click", () => selectOption(index, q.correct));
            optionsContainer.appendChild(button);
        });
    }

    // Appelée quand on clique sur une réponse
    function selectOption(selectedIndex, correctIndex) {
        const buttons = optionsContainer.children;

        // On bloque tous les boutons
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].disabled = true;
        }

        if (selectedIndex === correctIndex) {
            buttons[selectedIndex].classList.add("correct");
            score++;
        } else {
            buttons[selectedIndex].classList.add("incorrect");
            buttons[correctIndex].classList.add("correct");
        }

        scoreTracker.innerText = "Score : " + score;
        nextBtn.classList.remove("hidden");
    }

    // Affiche l'écran de résultat
    function showResults() {
        quizBox.classList.add("hidden");
        resultBox.classList.remove("hidden");
        finalScore.innerText = "Ton score : " + score + " / " + questions.length;

        if (score === questions.length) {
            resultMessage.innerText = "🏆 Excellent ! Tu es un vrai expert en cybersécurité.";
        } else if (score >= 2) {
            resultMessage.innerText = "👍 Pas mal ! Reste vigilant face aux pièges du net.";
        } else {
            resultMessage.innerText = "⚠️ Attention ! Relis nos conseils pour ne pas te faire piéger.";
        }
    }

    // Bouton "Question suivante"
    nextBtn.addEventListener("click", () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    });

    // Bouton "Recommencer"
    restartBtn.addEventListener("click", startQuiz);

    // Lancement au chargement de la page
    startQuiz();
}