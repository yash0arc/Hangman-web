let word = "";
let hint = "";
let displayWord = "";
let wrongGuesses = 0;
const maxWrong = 6;

const canvas = document.getElementById('hangmanCanvas');
const ctx = canvas.getContext('2d');

// Start or reset the game
function startGame() {
    word = prompt("Enter the word:").toUpperCase();
    hint = prompt("Enter a hint:") || "";
    displayWord = "_ ".repeat(word.length).trim();
    wrongGuesses = 0;
    document.getElementById('result').innerText = "";
    document.getElementById('letter').value = "";
    document.getElementById('hintDisplay').innerText = "Hint: " + hint;
    updateDisplay();
}

// Update display
function updateDisplay() {
    document.getElementById('wordDisplay').innerText = displayWord;
    document.getElementById('wrongCount').innerText = "Wrong guesses: " + wrongGuesses;
    drawHangman(wrongGuesses);
}

// Draw hangman in neon green pixel style
function drawHangman(wrongGuesses) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#00ff00';
    ctx.lineCap = 'square';

    // Base
    ctx.beginPath();
    ctx.moveTo(50, 350);
    ctx.lineTo(200, 350);
    ctx.stroke();

    // Pole
    ctx.beginPath();
    ctx.moveTo(125, 350);
    ctx.lineTo(125, 50);
    ctx.lineTo(275, 50);
    ctx.lineTo(275, 100);
    ctx.stroke();

    if (wrongGuesses >= 1) { ctx.beginPath(); ctx.arc(275, 125, 25, 0, Math.PI*2); ctx.stroke(); } // Head
    if (wrongGuesses >= 2) { ctx.beginPath(); ctx.moveTo(275, 150); ctx.lineTo(275, 250); ctx.stroke(); } // Body
    if (wrongGuesses >= 3) { ctx.beginPath(); ctx.moveTo(275, 170); ctx.lineTo(225, 200); ctx.stroke(); } // Left arm
    if (wrongGuesses >= 4) { ctx.beginPath(); ctx.moveTo(275, 170); ctx.lineTo(325, 200); ctx.stroke(); } // Right arm
    if (wrongGuesses >= 5) { ctx.beginPath(); ctx.moveTo(275, 250); ctx.lineTo(225, 300); ctx.stroke(); } // Left leg
    if (wrongGuesses >= 6) { ctx.beginPath(); ctx.moveTo(275, 250); ctx.lineTo(325, 300); ctx.stroke(); } // Right leg
}

// Handle letter guess
function guessLetter() {
    const input = document.getElementById('letter');
    const letter = input.value.toUpperCase();
    input.value = "";

    if (!letter || letter.length !== 1) return;

    let correct = false;
    let newDisplay = "";

    for (let i = 0; i < word.length; i++) {
        if (word[i] === letter) {
            newDisplay += letter + " ";
            correct = true;
        } else {
            newDisplay += displayWord[i*2] + " ";
        }
    }

    displayWord = newDisplay.trim();

    if (!correct) wrongGuesses++;

    updateDisplay();

    // Check win
    if (!displayWord.includes("_")) {
        document.getElementById('result').innerText = "🎉 You guessed it right!";
        alert("You won! The word was: " + word);
        startGame(); // auto reset
    }
    // Check loss
    else if (wrongGuesses >= maxWrong) {
        document.getElementById('result').innerText = "💀 Game Over!";
        alert("Game over! The word was: " + word);
        startGame(); // auto reset
    }
}


const letterInput = document.getElementById('letter');

// Auto-focus input box on load
letterInput.focus();

// Keep input focused always
letterInput.addEventListener('blur', () => letterInput.focus());

// Trigger guessLetter() on Enter key
letterInput.addEventListener('keydown', (e) => {
    if (e.key === "Enter") {
        guessLetter();
    }
});


// Start first game on page load
window.onload = startGame;
