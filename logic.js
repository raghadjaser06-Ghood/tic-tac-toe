let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "x";
let gameOver = false;
var scoreX = 0;
var scoreO = 0;
let moves = { x: [], o: [] };

const resetBtn = document.getElementById("reset");
const stat = document.getElementById("status");
const winStatu = [[0, 1, 2], [3, 4, 5], [6, 7, 8],
[0, 3, 6], [1, 4, 7], [2, 5, 8],
[0, 4, 8], [2, 4, 6]];
const cells = document.querySelectorAll(".cell");
cells.forEach(cell => cell.addEventListener("click", intitGame));
function intitGame(e) {
    const cell = e.target;
    const index = cell.dataset.index;
    if (board[index] != "" || gameOver) return;
    board[index] = currentPlayer;
    moves[currentPlayer].push(index);
    cell.innerHTML = currentPlayer;

    if (moves[currentPlayer].length > 3) {
        let oldest = moves[currentPlayer].shift();
        board[oldest] = "";
        cells[oldest].innerHTML = "";
        cells[oldest].classList.remove("fading");
    }
    if (checkWin()) {
        let winCells = checkWin();
        winCells.forEach(wins => cells[wins].classList.add("win"));
        stat.innerHTML = `${currentPlayer.toLocaleUpperCase()} wins! 🎉`;//$ for dynamic variables(instead of x+=wins)
        if (currentPlayer == "x") {
            scoreX++;
        }
        else {
            scoreO++;
        }
        document.getElementById("score").innerHTML = "ScoreX 🔴:" + scoreX + "<br>ScoreO 🔵:" + scoreO;
        gameOver = true;
        return;
    }


    currentPlayer = currentPlayer == "x" ? "o" : "x";
    stat.innerHTML = `${currentPlayer.toUpperCase()} turn!`;

    if (moves[currentPlayer].length == 3) {
        let next = moves[currentPlayer][0];
        cells[next].classList.add("fading");
    }

}
function checkWin() {
    return winStatu.find(combination => { return combination.every(index => board[index] === currentPlayer) });// اي شيء بعد سهم يعتبر باراميتر داخل دالة(shorthand function)

}
resetBtn.addEventListener("click", () => {
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => cell.innerHTML = "");
    cells.forEach(cell => cell.classList.remove("fading"));
    cells.forEach(cell => cell.classList.remove("win"));
    currentPlayer = "x";
    moves = { x: [], o: [] };
    stat.innerHTML = `${currentPlayer.toUpperCase()} turn!`;
    gameOver = false;
});
