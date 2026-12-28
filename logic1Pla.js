let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "x";
let gameOver = false;
var scoreU=0;
var scoreBot=0;
let botTimer = null; // null = البوت مش عم بفكر

const resetBtn = document.getElementById("reset");
const stat = document.getElementById("status");
const winStatu = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];
const cells = document.querySelectorAll(".cell");

// مستمع للنقر على الخانات
cells.forEach(cell => cell.addEventListener("click", playerMove));

function playerMove(e){
    const cell = e.target;
    const index = cell.dataset.index;
    if(board[index] != "" || gameOver || botTimer) return;

    // خطوة اللاعب
    board[index] = "x";
    cell.innerHTML = "X";

    if(checkWin("x")){
        stat.innerHTML = "X wins! 🎉";
        scoreU++;
        document.getElementById("score2").innerHTML="Score U👤"+scoreU+"<br>Score Bot🤖"+scoreBot;
        gameOver = true;
        return;
    }

    if(board.every(cell => cell != "")){
        stat.innerHTML = "It's Draw! 🤝";
        gameOver = true;
        return;
    }
    stat.innerHTML="Bot turn 🤖!";

    // خطوة البوت بعد تأخير 1000ms
    botTimer = setTimeout(botMove, 1000);
}

function botMove(){
    botTimer = null;
    if(gameOver) return;

    // اختيار خانة فارغة عشوائياً
    let emptyIndexes = board.map((val,i) => val=="" ? i : null).filter(val => val != null);//val=>قيمة داخل الخانة
    let randIndex = emptyIndexes[Math.floor(Math.random()*emptyIndexes.length)];

    board[randIndex] = "o";
    cells[randIndex].innerHTML = "O";

    if(checkWin("o")){
        stat.innerHTML = "O wins! 🤖";
        scoreBot++;
        document.getElementById("score2").innerHTML="Score U👤"+scoreU+"<br>Score Bot🤖 "+scoreBot;
        gameOver = true;
        return;
    }

    if(board.every(cell => cell != "")){
        stat.innerHTML = "It's Draw! 🤝";
        gameOver = true;
        return;
    }

    stat.innerHTML = "X turn!";
}

// التحقق من الفوز
function checkWin(player){
    return winStatu.some(combination => combination.every(index => board[index] === player));
}

// إعادة اللعبة
resetBtn.addEventListener("click", ()=>{
    clearTimeout(botTimer);
    botTimer = null;
    board = ["","","","","","","","",""];
    cells.forEach(cell => cell.innerHTML = "");
    currentPlayer = "x";
    stat.innerHTML = `${currentPlayer.toUpperCase()} turn!`;
    gameOver = false;
});