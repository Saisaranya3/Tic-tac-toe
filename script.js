const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["","","","","","","","",""];
let gameActive = true;

const HUMAN = "X";
const AI = "O";

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", humanMove));

function humanMove(e) {
    const index = e.target.dataset.index;

    if (!gameActive || board[index] !== "") return;

    makeMove(index, HUMAN);

    if (checkWinner(HUMAN)) {
        endGame("🎉 You Win!");
        return;
    }

    if (isDraw()) {
        endGame("🤝 Draw!");
        return;
    }

    statusText.textContent = "Computer Thinking...";
    setTimeout(aiMove, 500); // realistic delay
}

function aiMove() {
    if (!gameActive) return;

    const bestMove = findBestMove();
    makeMove(bestMove, AI);

    if (checkWinner(AI)) {
        endGame("🤖 Computer Wins!");
        return;
    }

    if (isDraw()) {
        endGame("🤝 Draw!");
        return;
    }

    statusText.textContent = "Your Turn (X)";
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;
    cells[index].classList.add(player);
}

function findBestMove() {
    // 1️⃣ Try to win
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = AI;
            if (checkWinner(AI)) {
                board[i] = "";
                return i;
            }
            board[i] = "";
        }
    }

    // 2️⃣ Block human
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = HUMAN;
            if (checkWinner(HUMAN)) {
                board[i] = "";
                return i;
            }
            board[i] = "";
        }
    }

    // 3️⃣ Take center
    if (board[4] === "") return 4;

    // 4️⃣ Take corners
    const corners = [0,2,6,8].filter(i => board[i] === "");
    if (corners.length) return corners[Math.floor(Math.random() * corners.length)];

    // 5️⃣ Take any
    return board.findIndex(cell => cell === "");
}

function checkWinner(player) {
    return winPatterns.some(pattern => {
        if (pattern.every(i => board[i] === player)) {
            pattern.forEach(i => cells[i].classList.add("win"));
            return true;
        }
        return false;
    });
}

function isDraw() {
    return board.every(cell => cell !== "");
}

function endGame(message) {
    gameActive = false;
    statusText.textContent = message;
}

function restartGame() {
    board = ["","","","","","","","",""];
    gameActive = true;
    statusText.textContent = "Your Turn (X)";
    cells.forEach(cell => {
        cell.textContent = "";
        cell.className = "cell";
    });
}
