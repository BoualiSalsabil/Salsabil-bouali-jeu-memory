// 1. Les éléments HTML
let gameBoard = document.getElementById("game-board");
let movesElement = document.getElementById("moves");
let pairsElement = document.getElementById("pairs");
let timerElement = document.getElementById("timer");
let messageElement = document.getElementById("message");
let bestScoreElement = document.getElementById("best-score");

// 2. Les boutons des niveaux
let easyButton = document.getElementById("easy");
let mediumButton = document.getElementById("medium");
let hardButton = document.getElementById("hard");
let restartButton = document.getElementById("restart");

// 3. Les variables du jeu
let cards = [];
let firstCard = null;
let secondCard = null;

let moves = 0;
let pairsFound = 0;
let totalPairs = 0;

let lockBoard = false;
let currentLevel = "easy";

// 4. Les variables du chronomètre
let seconds = 0;
let timerInterval = null;
let timerStarted = false;
let symbols = [
    "🌸", "🦋", "🎀", "💗",
    "🍓", "🧸", "🌷", "🍒",
    "🐰", "✨", "🍭", "💕"
];
function shuffleCards(array) {

    return array.sort(() => Math.random() - 0.5);

}
function startGame(level) {

    currentLevel = level;

    let numberOfPairs;

    if (level === "easy") {
        numberOfPairs = 6;
    }
    else if (level === "medium") {
        numberOfPairs = 8;
    }
    else {
        numberOfPairs = 12;
    }

    totalPairs = numberOfPairs;

    // Sélectionner les symboles nécessaires
    let selectedSymbols = symbols.slice(0, numberOfPairs);

    // Chaque symbole apparaît deux fois
    cards = [...selectedSymbols, ...selectedSymbols];

    // Mélanger les cartes
    shuffleCards(cards);

    // Réinitialiser les statistiques
    moves = 0;
    pairsFound = 0;

    movesElement.textContent = moves;
    pairsElement.textContent = pairsFound + " / " + totalPairs;

    // Afficher les cartes
    displayCards();
}
function displayCards() {

    // Vider l'ancienne grille
    gameBoard.innerHTML = "";

    // Parcourir le tableau des cartes
    for (let i = 0; i < cards.length; i++) {

        // Créer un bouton
        let card = document.createElement("button");

        // Donner une classe CSS
        card.className = "card";

        // Ajouter le symbole dans un attribut
        card.dataset.symbol = cards[i];

        // Afficher le point d'interrogation
        card.innerHTML = "<span>?</span>";

        // Détecter le clic
        card.addEventListener("click", flipCard);

        // Ajouter la carte dans la grille
        gameBoard.appendChild(card);
    }
}
function flipCard() {

    // Empêcher les clics pendant la vérification
    if (lockBoard) return;

    // Empêcher de cliquer deux fois sur la même carte
    if (this.classList.contains("flipped")) return;

    // Démarrer le chronomètre
    startTimer();

    // Retourner la carte
    this.classList.add("flipped");

    // Afficher son symbole
    this.querySelector("span").textContent =
        this.dataset.symbol;

    // Première carte
    if (firstCard === null) {

        firstCard = this;

    }

    // Deuxième carte
    else {

        secondCard = this;

        // Ajouter un coup
        moves++;

        movesElement.textContent = moves;

        // Comparer les deux cartes
        checkForMatch();
    }
}
function checkForMatch() {

    // Comparer les symboles
    if (firstCard.dataset.symbol ===
        secondCard.dataset.symbol) {

        // Les cartes sont identiques
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        // Ajouter une paire trouvée
        pairsFound++;

        pairsElement.textContent = pairsFound;

        // Réinitialiser les cartes sélectionnées
        resetCards();

        // Vérifier si le joueur a gagné
        if (pairsFound === totalPairs) {

            messageElement.textContent =
                "Bravo ! Tu as gagné ! 🎉";

            clearInterval(timerInterval);

            saveBestScore();
        }

    }

    else {

        // Bloquer les clics
        lockBoard = true;

        // Retourner les cartes après 800 ms
        setTimeout(function () {

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.querySelector("span").textContent = "?";
            secondCard.querySelector("span").textContent = "?";

            resetCards();

        }, 800);
    }
}
function resetCards() {

    firstCard = null;
    secondCard = null;

    lockBoard = false;
}
function startTimer() {

    if (timerStarted) return;

    timerStarted = true;

    timerInterval = setInterval(function () {

        seconds++;

        let minutes = Math.floor(seconds / 60);

        let remainingSeconds = seconds % 60;

        timerElement.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(remainingSeconds).padStart(2, "0");

    }, 1000);
}
function saveBestScore() {

    let key = "bestScore_" + currentLevel;

    let previousScore = localStorage.getItem(key);

    if (previousScore === null ||
        moves < Number(previousScore)) {

        localStorage.setItem(key, moves);

    }

    showBestScore();
}


function showBestScore() {

    let key = "bestScore_" + currentLevel;

    let bestScore = localStorage.getItem(key);

    if (bestScore === null) {

        bestScoreElement.textContent = "Aucun score";

    }
    else {

        bestScoreElement.textContent =
            bestScore + " coups";

    }
}
function resetTimer() {

    clearInterval(timerInterval);

    seconds = 0;

    timerStarted = false;

    timerElement.textContent = "00:00";
}


function restartGame() {

    startGame(currentLevel);

}
function startGame(level) {

    currentLevel = level;

    let numberOfPairs;

    if (level === "easy") {
        numberOfPairs = 6;
    }
    else if (level === "medium") {
        numberOfPairs = 8;
    }
    else {
        numberOfPairs = 12;
    }

    totalPairs = numberOfPairs;

    // Réinitialiser le jeu
    moves = 0;
    pairsFound = 0;

    firstCard = null;
    secondCard = null;

    lockBoard = false;

    resetTimer();

    messageElement.textContent = "";

    // Actualiser les statistiques
    movesElement.textContent = 0;
    pairsElement.textContent = 0;

    // Préparer les cartes
    let selectedSymbols = symbols.slice(0, numberOfPairs);

    cards = [...selectedSymbols, ...selectedSymbols];

    shuffleCards(cards);

    displayCards();
    showBestScore();
}
easyButton.addEventListener("click", function () {
    startGame("easy");
});

mediumButton.addEventListener("click", function () {
    startGame("medium");
});

hardButton.addEventListener("click", function () {
    startGame("hard");
});

restartButton.addEventListener("click", restartGame);


// Démarrer avec le niveau facile
startGame("easy");
