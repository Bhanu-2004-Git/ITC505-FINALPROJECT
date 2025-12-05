const boardSize = 5;
let board = [];

window.onload = () => {
    createBoard();
    randomizeBoard();
    document.getElementById("resetBtn").addEventListener("click", randomizeBoard);
};

function createBoard() {
    const boardDiv = document.getElementById("board");
    boardDiv.innerHTML = "";
    board = [];

    for (let row = 0; row < boardSize; row++) {
        board[row] = [];
        for (let col = 0; col < boardSize; col++) {
            let cell = document.createElement("div");
            cell.classList.add("cell");

            cell.addEventListener("click", () => handleClick(row, col));

            board[row][col] = cell;
            boardDiv.appendChild(cell);
        }
    }
}

function toggle(r, c) {
    if (r >= 0 && r < boardSize && c >= 0 && c < boardSize) {
        board[r][c].classList.toggle("is-off");
    }
}

function handleClick(r, c) {
    toggle(r, c);
    toggle(r - 1, c);
    toggle(r + 1, c);
    toggle(r, c - 1);
    toggle(r, c + 1);

    checkWin();
}

function randomizeBoard() {
    // Reset all to ON (yellow)
    for (let r = 0; r < boardSize; r++) {
        for (let c = 0; c < boardSize; c++) {
            board[r][c].classList.remove("is-off");
        }
    }

    // Perform random valid moves to ensure solvable board
    for (let i = 0; i < 20; i++) {
        let r = Math.floor(Math.random() * boardSize);
        let c = Math.floor(Math.random() * boardSize);
        handleClick(r, c);
    }
}

function checkWin() {
    for (let row of board) {
        for (let cell of row) {
            if (cell.classList.contains("is-off")) {
                return;
            }
        }
    }

    alert("You win!");
}
