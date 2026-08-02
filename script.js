const clickSound = new Audio("sounds/click.mp3");
const winSound = new Audio("sounds/win.mp3");
const drawSound = new Audio("sounds/draw.mp3");
const buttonSound = new Audio("sounds/button.mp3");
const soundBtn = document.getElementById("soundBtn");

soundBtn.addEventListener("click",()=>{

    soundEnabled = !soundEnabled;

    soundBtn.textContent = soundEnabled ? "🔊" : "🔇";

});

const easyBtn=document.getElementById("easyBtn");

const mediumBtn=document.getElementById("mediumBtn");
const hardBtn=document.getElementById("hardBtn");

easyBtn.addEventListener("click",()=>{
    playSound(buttonSound)

    aiDifficulty="easy";

    easyBtn.classList.add("active-difficulty");

    mediumBtn.classList.remove("active-difficulty");
    hardBtn.classList.remove("active-difficulty");

});
mediumBtn.addEventListener("click",()=>{
    playSound(buttonSound)

    aiDifficulty="medium";

    mediumBtn.classList.add("active-difficulty");

    easyBtn.classList.remove("active-difficulty");
    hardBtn.classList.remove("active-difficulty");

});
hardBtn.addEventListener("click",()=>{
    playSound(buttonSound)

    aiDifficulty="hard";

    hardBtn.classList.add("active-difficulty");

    easyBtn.classList.remove("active-difficulty");
    mediumBtn.classList.remove("active-difficulty");

});
const cells = document.querySelectorAll(".cell");

const turnIndicator = document.getElementById("turnIndicator");
const statusMessage = document.getElementById("statusMessage");

const xScoreEl = document.getElementById("xScore");
const oScoreEl = document.getElementById("oScore");
const drawScoreEl = document.getElementById("drawScore");

const restartBtn = document.getElementById("restartBtn");
const clearScoreBtn = document.getElementById("clearScoreBtn");

const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const twoPlayerBtn = document.getElementById("twoPlayerBtn");
const aiBtn = document.getElementById("aiBtn");

let aiMode = false;
const newRoundBtn = document.getElementById("newRoundBtn");

let board = ["","","","","","","","",""];

let currentPlayer = "X";

let gameActive = true;

let xScore = 0;
let oScore = 0;
let drawScore = 0;
let totalGames = 0;

let aiDifficulty = "easy";

let soundEnabled = true;


const winningCombinations = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]

];

cells.forEach(cell=>{

    cell.addEventListener("click",handleCellClick);

    cell.addEventListener("mouseenter",showPreview);

    cell.addEventListener("mouseleave",hidePreview);

});

restartBtn.addEventListener("click",restartGame);
restartBtn.addEventListener("click",()=>{

    playSound(buttonSound);

    restartGame();

});

clearScoreBtn.addEventListener("click",clearScores);
clearScoreBtn.addEventListener("click",()=>{

    playSound(buttonSound);

    clearScores();

});

newRoundBtn.addEventListener("click",()=>{

    popup.classList.add("hidden");

    restartGame();

});
twoPlayerBtn.addEventListener("click",()=>{
    playSound(buttonSound)

    aiMode = false;

    twoPlayerBtn.classList.add("active-mode");
    aiBtn.classList.remove("active-mode");

    restartGame();

});

aiBtn.addEventListener("click",()=>{
    playSound(buttonSound)

    aiMode = true;

    aiBtn.classList.add("active-mode");
    twoPlayerBtn.classList.remove("active-mode");

    restartGame();

});

function handleCellClick(){

    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive){
        return;
    }
    if(aiMode && currentPlayer === "O"){
    return;
}
this.classList.remove("preview-x");

this.classList.remove("preview-o");
playSound(clickSound);

    board[index] = currentPlayer;

    this.textContent = currentPlayer;

    this.classList.add(currentPlayer.toLowerCase());

    checkResult();
    if(
    aiMode &&
    gameActive &&
    currentPlayer === "O"
){
    setTimeout(aiMove,600);
    
}

}

function checkResult(){

    let roundWon = false;

    for(let combo of winningCombinations){

        const [a,b,c] = combo;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){

            roundWon = true;

            cells[a].classList.add("winning-cell");
            cells[b].classList.add("winning-cell");
            cells[c].classList.add("winning-cell");

            break;
        }
    }

    if(roundWon){

        gameActive = false;

        popup.classList.remove("hidden");

        popupTitle.textContent =
        `${currentPlayer} Wins!`;

        statusMessage.textContent =
        `${currentPlayer} Wins The Round`;

        if(currentPlayer === "X"){

            xScore++;

            xScoreEl.textContent = xScore;

        }else{

            oScore++;

            oScoreEl.textContent = oScore;

        }playSound(winSound);

        return;
    }

    if(!board.includes("")){

        drawScore++;

        drawScoreEl.textContent = drawScore;

        popup.classList.remove("hidden");

        popupTitle.textContent =
        "It's A Draw!";

        statusMessage.textContent =
        "Match Draw";

        gameActive = false;
        playSound(drawSound);

        return;
    }

    currentPlayer =
    currentPlayer === "X" ? "O" : "X";

    turnIndicator.textContent =
    currentPlayer;

    statusMessage.textContent =
    `${currentPlayer}'s Turn`;

}

function restartGame(){

    board = ["","","","","","","","",""];

    currentPlayer = "X";

    gameActive = true;

    turnIndicator.textContent = "X";

    statusMessage.textContent =
    "Get 3 in a row to win!";

    cells.forEach(cell=>{

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o",
            "winning-cell"
        );

    });

}

function clearScores(){

    xScore = 0;
    oScore = 0;
    drawScore = 0;

    xScoreEl.textContent = 0;
    oScoreEl.textContent = 0;
    drawScoreEl.textContent = 0;

}
function aiMove(){

    if(!gameActive) return;

    if(aiDifficulty==="easy"){

        randomMove();
        return;

    }

    let move = findWinningMove("O");

    if(move===-1){

        move = findWinningMove("X");

    }

    if(move===-1 && board[4]===""){

        move=4;

    }

    if(move===-1){

        const corners=[0,2,6,8];

        const freeCorners=corners.filter(i=>board[i]==="");

        if(freeCorners.length){

            move=freeCorners[Math.floor(Math.random()*freeCorners.length)];

        }

    }

    if(move===-1){

        move=getRandomEmpty();

    }

    placeMove(move);

}
function placeMove(index){

    if(index===-1) return;

    board[index]="O";

    cells[index].textContent="O";

    cells[index].classList.add("o");

    checkResult();

}
function randomMove(){

    placeMove(getRandomEmpty());

}
function getRandomEmpty(){

    const empty=[];

    board.forEach((cell,index)=>{

        if(cell===""){

            empty.push(index);

        }

    });

    return empty[Math.floor(Math.random()*empty.length)];

}
function findWinningMove(player){

    for(const combo of winningCombinations){

        const [a,b,c] = combo;

        const values = [board[a], board[b], board[c]];

        const playerCount = values.filter(v => v === player).length;
        const emptyCount = values.filter(v => v === "").length;

        if(playerCount === 2 && emptyCount === 1){

            if(board[a] === "") return a;
            if(board[b] === "") return b;
            if(board[c] === "") return c;

        }

    }

    return -1;

}
function showPreview(){

    const index=this.dataset.index;

    if(board[index]!=="" || !gameActive) return;

    if(currentPlayer==="X"){

        this.classList.add("preview-x");

    }else{

        this.classList.add("preview-o");

    }

}
function hidePreview(){

    this.classList.remove("preview-x");

    this.classList.remove("preview-o");

}
function playSound(sound){

    if(!soundEnabled) return;

    sound.currentTime = 0;

    sound.play();

}