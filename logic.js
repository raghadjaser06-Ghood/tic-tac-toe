let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "x";
let gameOver = false;
var scoreX=0;
var scoreO=0;

const resetBtn=document.getElementById("reset");
const stat=document.getElementById("status");
const winStatu=[[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]];
const cells=document.querySelectorAll(".cell");
cells.forEach(cell=>cell.addEventListener("click",intitGame));
function intitGame(e){
    const cell=e.target;
    const index=cell.dataset.index;
    if(board[index]!=""||gameOver) return;
    board[index]=currentPlayer;
    cell.innerHTML=currentPlayer;
    if(checkWin()){
        stat.innerHTML=`${currentPlayer.toLocaleUpperCase()} wins! 🎉`;//$ for dynamic variables(instead of x+=wins)
        if(currentPlayer=="x"){
            scoreX++;}
        else{
            scoreO++;}
        document.getElementById("score").innerHTML="ScoreX 🔴:"+scoreX+"<br>ScoreO 🔵:"+scoreO;
        gameOver=true;
        return;
    }
    if(board.every(cell=>cell!="")){
        stat.innerHTML="It's Draw! 🤝";
        gameOver=true;
         return;
    }
   
    currentPlayer=currentPlayer=="x"?"o":"x";
    stat.innerHTML=`${currentPlayer.toUpperCase()} turn!`;

}
function checkWin(){
    return winStatu.some(combination=>{return combination.every(index=>board[index]===currentPlayer)});// اي شيء بعد سهم يعتبر باراميتر داخل دالة(shorthand function)
}
resetBtn.addEventListener("click",()=>{board=["","","","","","","","",""];
    cells.forEach(cell=>cell.innerHTML="");
    currentPlayer="x";
    stat.innerHTML=`${currentPlayer.toUpperCase()} turn!`;
    gameOver=false;
});
