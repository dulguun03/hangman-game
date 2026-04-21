const words = [
    { hint: "Programming language", answer: "javascript" },
    { hint: "Fruit", answer: "banana" },
    { hint: "Device", answer: "computer" },
    { hint: "Animal", answer: "elephant" },
    { hint: "Color", answer: "purple" }
];

let gameOver = false;

let selectedWord = "";
let hintText = "";
let guessed = [];
let wrongGuesses = 0;
const maxWrong = 5;

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function init() {
    const random = words[Math.floor(Math.random() * words.length)];
    selectedWord = random.answer;
    hintText = random.hint;

    guessed = [];
    wrongGuesses = 0;
    gameOver = false;

    document.getElementById("hint").innerText = "Hint: " + hintText;
    document.getElementById("message").innerText = "";

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBase();
    createKeyboard();
    updateWord();
}

function drawBase() {
    ctx.lineWidth = 2;

    // base
    ctx.beginPath();
    ctx.moveTo(10, 180);
    ctx.lineTo(150, 180);
    ctx.stroke();

    // pole
    ctx.moveTo(40, 180);
    ctx.lineTo(40, 20);
    ctx.lineTo(100, 20);
    ctx.lineTo(100, 40);
    ctx.stroke();
}

function drawHangman(stage) {
    if (stage === 1) { // head
        ctx.beginPath();
        ctx.arc(100, 50, 10, 0, Math.PI * 2);
        ctx.stroke();
    }
    if (stage === 2) { // body
        ctx.beginPath();
        ctx.moveTo(100, 60);
        ctx.lineTo(100, 110);
        ctx.stroke();
    }
    if (stage === 3) { // left arm
        ctx.beginPath();
        ctx.moveTo(100, 70);
        ctx.lineTo(80, 90);
        ctx.stroke();
    }
    if (stage === 4) { // right arm
        ctx.beginPath();
        ctx.moveTo(100, 70);
        ctx.lineTo(120, 90);
        ctx.stroke();
    }
    if (stage === 5) { // legs
        ctx.beginPath();
        ctx.moveTo(100, 110);
        ctx.lineTo(80, 140);
        ctx.moveTo(100, 110);
        ctx.lineTo(120, 140);
        ctx.stroke();
    }
}

function createKeyboard() {
    const keyboard = document.getElementById("keyboard");
    keyboard.innerHTML = "";

    for (let i = 97; i <= 122; i++) {
        const letter = String.fromCharCode(i);
        const btn = document.createElement("button");
        btn.innerText = letter;
        btn.onclick = () => handleGuess(letter, btn);
        keyboard.appendChild(btn);
    }
}

function handleGuess(letter, btn = null) {
    if (gameOver) return;

    if (guessed.includes(letter)) return;
    guessed.push(letter);
    if (btn) btn.disabled = true;
    if (selectedWord.includes(letter)) {
        updateWord();

        if (checkWin()) {
            document.getElementById("message").innerText = "You Win!";
            gameOver = true;
            disableAll();
        }
    } else {
        wrongGuesses++;
        drawHangman(wrongGuesses);

        if (wrongGuesses >= maxWrong) {
            document.getElementById("message").innerText = "Game Over! Word: " + selectedWord;
            gameOver = true;
            disableAll();
        }
    }
}

function updateWord() {
    const display = selectedWord
        .split("")
        .map(l => (guessed.includes(l) ? l : "_"))
        .join(" ");

    document.getElementById("word").innerText = display;
}

function checkWin() {
    return selectedWord
        .split("")
        .every(l => guessed.includes(l));
}

function disableAll() {
    document.querySelectorAll(".keyboard button")
        .forEach(btn => btn.disabled = true);
}

function resetGame() {
    init();
}

document.addEventListener("keydown", (e) => {
    if (gameOver) return;
    
    const letter = e.key.toLowerCase();

    if (letter.match(/^[a-z]$/)) {
        handleGuess(letter);
    }
});

init();