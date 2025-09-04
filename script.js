let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let soundOn = true;

const successSound = document.getElementById("successSound");
const failSound = document.getElementById("failSound");
const leaderboard = document.getElementById("leaderboard");

showHighScore();

function checkGuess() {
    const guess = parseInt(document.getElementById("guessInput").value);
    const message = document.getElementById("message");

    if (isNaN(guess) || guess < 1 || guess > 100) {
        showMessage("⚠️ Please enter a number between 1 and 100.");
        playSound(failSound);
        return;
    }

    attempts++;

    if (guess < randomNumber) {
        showMessage("📉 Too low! Try again.");
        playSound(failSound);
    } else if (guess > randomNumber) {
        showMessage("📈 Too high! Try again.");
        playSound(failSound);
    } else {
        showMessage(`🎉 Congratulations! You guessed ${randomNumber} in ${attempts} attempts.`);
        playSound(successSound);
        updateHighScore(attempts);
        resetGame();
    }
}

function showMessage(msg) {
    const message = document.getElementById("message");
    message.classList.remove("show");
    void message.offsetWidth;
    message.innerHTML = msg;
    message.classList.add("show");
}

function toggleTheme() {
    document.body.classList.toggle("light");
}

function toggleSound() {
    soundOn = !soundOn;
    document.getElementById("soundStatus").innerText = soundOn ? "ON" : "OFF";
}

function playSound(sound) {
    if (soundOn) sound.play();
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
}

function updateHighScore(newScore) {
    const currentHigh = localStorage.getItem("guessingHighScore");
    if (!currentHigh || newScore < parseInt(currentHigh)) {
        localStorage.setItem("guessingHighScore", newScore);
        showHighScore();
    }
}

function showHighScore() {
    const highScore = localStorage.getItem("guessingHighScore");
    leaderboard.innerHTML = highScore ? `🏆 Best Score: ${highScore} attempts` : `No high score yet!`;
    leaderboard.classList.add("show");
}
