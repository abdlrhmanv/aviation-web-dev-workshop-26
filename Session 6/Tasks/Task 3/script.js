const score = {
    wins: 0,
    losses: 0,
    ties: 0,
};

function pickComputerMove() {
    const n = Math.random();
    if (n < 1 / 3) return "rock";
    if (n < 2 / 3) return "paper";
    return "scissors";
}

function updateScoreElement() {
    document.querySelector(".js-score").textContent =
        `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function playGame(playerMove) {
    const computerMove = pickComputerMove();
    let result = "";

    if (playerMove === computerMove) {
        result = "Tie.";
        score.ties++;
    } else if (
        (playerMove === "rock" && computerMove === "scissors") ||
        (playerMove === "paper" && computerMove === "rock") ||
        (playerMove === "scissors" && computerMove === "paper")
    ) {
        result = "You win.";
        score.wins++;
    } else {
        result = "You lose.";
        score.losses++;
    }

    document.querySelector(".js-result").textContent = result;
    document.querySelector(
        ".js-moves"
    ).textContent = `You picked ${playerMove}. Computer picked ${computerMove}.`;
    updateScoreElement();
}

function showResetConfirmation() {
    const container = document.querySelector(".js-reset-confirmation");
    container.innerHTML = `
    <p>Are you sure you want to reset the score?</p>
    <button type="button" class="reset-confirm-button js-reset-yes">Yes</button>
    <button type="button" class="reset-confirm-button js-reset-no">No</button>
  `;

    container.querySelector(".js-reset-yes").addEventListener("click", () => {
        score.wins = 0;
        score.losses = 0;
        score.ties = 0;
        updateScoreElement();
        container.innerHTML = "";
    });

    container.querySelector(".js-reset-no").addEventListener("click", () => {
        container.innerHTML = "";
    });
}

document.querySelector(".js-rock-button").addEventListener("click", () => {
    playGame("rock");
});

document.querySelector(".js-paper-button").addEventListener("click", () => {
    playGame("paper");
});

document.querySelector(".js-scissors-button").addEventListener("click", () => {
    playGame("scissors");
});

document
    .querySelector(".js-reset-score-button")
    .addEventListener("click", showResetConfirmation);

document.addEventListener("keydown", (event) => {
    if (event.key !== "Backspace") return;
    const t = event.target;
    const tag = t && t.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || t.isContentEditable) return;
    event.preventDefault();
    showResetConfirmation();
});

updateScoreElement();
