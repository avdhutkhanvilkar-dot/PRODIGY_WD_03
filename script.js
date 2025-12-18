const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("#statusText");
const restartBtn = document.querySelector("#restartBtn");

let xScore = 0;
let oScore = 0;

document.getElementById("xScore").innerText = xScore;
document.getElementById("oScore").innerText = oScore;

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;

const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

initializeGame();

function initializeGame() {
    cells.forEach(cell => cell.addEventListener("click", cellClicked));
    restartBtn.addEventListener("click", restartGame);
    statusText.textContent = `${currentPlayer}'s Turn`;
    running = true;
}

function cellClicked() {
    const index = this.dataset.index;

    if (options[index] !== "" || !running) return;

    updateCell(this, index);
    checkWinner();
}

function updateCell(cell, index) {
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;

    // Animation
    cell.style.transform = "scale(1.15)";
    setTimeout(() => cell.style.transform = "scale(1)", 150);
}

function changePlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `${currentPlayer}'s Turn`;
}

function checkWinner() {
    let winIndex = -1;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];

        if (options[a] && options[a] === options[b] && options[a] === options[c]) {
            winIndex = i;
            break;
        }
    }

    if (winIndex !== -1) {
        const [a, b, c] = winningConditions[winIndex];

        document.querySelector(`[data-index='${a}']`).classList.add("winner");
        document.querySelector(`[data-index='${b}']`).classList.add("winner");
        document.querySelector(`[data-index='${c}']`).classList.add("winner");

        statusText.textContent = `${currentPlayer} Wins! 🎉`;

        updateScore();
        running = false;
    } else if (!options.includes("")) {
        statusText.textContent = "Draw! 🤝";
        running = false;
    } else {
        changePlayer();
    }
}

function updateScore() {
    if (currentPlayer === "X") {
        xScore++;
        document.getElementById("xScore").innerText = xScore;
    } else {
        oScore++;
        document.getElementById("oScore").innerText = oScore;
    }
}

function restartGame() {
    currentPlayer = "X";
    options = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = `${currentPlayer}'s Turn`;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("winner");
        cell.style.transform = "scale(1)";
    });

    running = true;
}
