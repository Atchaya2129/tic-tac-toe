const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

const clickSound = new Audio("/sounds/click.wav");
const winSound = new Audio("/sounds/win.wav");

const xScoreText = document.getElementById("xScore");
const oScoreText = document.getElementById("oScore");

const aiModeBtn = document.getElementById("aiModeBtn");
const twoPlayerBtn = document.getElementById("twoPlayerBtn");

const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

const blueTheme = document.getElementById("blueTheme");
const pinkTheme = document.getElementById("pinkTheme");
const greenTheme = document.getElementById("greenTheme");

let aiMode = false;

let xScore = 0;
let oScore = 0;

let currentPlayer = "X";

let gameActive = false;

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

/* CELL CLICK */
cells.forEach(cell => {
  cell.addEventListener("click", handleClick);
});

/* RESTART */
restartBtn.addEventListener("click", restartGame);

/* AI MODE */
aiModeBtn.addEventListener("click", () => {
  aiMode = true;
  gameActive = true;
  restartGame();
  statusText.textContent = "AI Mode 🤖";
});

/* 2 PLAYER MODE */
twoPlayerBtn.addEventListener("click", () => {
  aiMode = false;
  gameActive = true;
  restartGame();
  statusText.textContent = "2 Player Mode 👥";
});

/* HANDLE CLICK */
function handleClick(e) {
  if (!gameActive) {
    statusText.textContent = "Select Game Mode";
    return;
  }

  const cell = e.target;

  if (cell.textContent !== "") return;

  cell.textContent = currentPlayer;
  cell.classList.add("pop");

  setTimeout(() => {
    cell.classList.remove("pop");
  }, 200);

  clickSound.currentTime = 0;
  clickSound.play();

  checkWinner();

  if (!gameActive) return;

  if (aiMode && currentPlayer === "X") {
    currentPlayer = "O";
    statusText.textContent = "AI Turn 🤖";
    setTimeout(aiMove, 500);
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = aiMode
      ? `Player ${currentPlayer} Turn`
      : (currentPlayer === "X" ? "Player A Turn" : "Player B Turn");
  }
}

/* AI MOVE */
function aiMove() {
  let emptyCells = [];

  cells.forEach((cell, index) => {
    if (cell.textContent === "") {
      emptyCells.push(index);
    }
  });

  if (emptyCells.length === 0) return;

  let randomIndex =
    emptyCells[Math.floor(Math.random() * emptyCells.length)];

  cells[randomIndex].textContent = "O";

  clickSound.currentTime = 0;
  clickSound.play();

  checkWinner();

  if (!gameActive) return;

  currentPlayer = "X";
  statusText.textContent = "Player X Turn";
}

/* CHECK WINNER */
function checkWinner() {
  let winnerFound = false;

  winningCombinations.forEach(combination => {
    const [a, b, c] = combination;

    if (
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      winnerFound = true;

      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");
    }
  });

  if (winnerFound) {
    if (currentPlayer === "X") xScore++;
    else oScore++;

    xScoreText.textContent = xScore;
    oScoreText.textContent = oScore;

    let winnerName = aiMode
      ? `Player ${currentPlayer}`
      : (currentPlayer === "X" ? "Player A" : "Player B");

    statusText.textContent = `${winnerName} Wins!`;
    popupText.textContent = `${winnerName} Wins! 🏆`;

    popup.style.display = "flex";

    winSound.currentTime = 0;
    winSound.play();

    if (typeof confetti === "function") {
      confetti({
        particleCount: 150,
        spread: 120,
        origin: { y: 0.6 }
      });
    }

    gameActive = false;
    return;
  }

  let draw = true;

  cells.forEach(cell => {
    if (cell.textContent === "") draw = false;
  });

  if (draw) {
    statusText.textContent = "Game Draw!";
    popup.style.display = "flex";
    popupText.textContent = "Game Draw 🤝";
    gameActive = false;
  }
}

/* CLOSE POPUP */
function closePopup() {
  popup.style.display = "none";
}

/* RESTART GAME */
function restartGame() {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });

  popup.style.display = "none";

  currentPlayer = "X";
  statusText.textContent = "Player X Turn";
}

/* THEMES */
blueTheme.addEventListener("click", () => {
  document.body.style.backgroundImage =
    "linear-gradient(rgba(0,0,50,0.6), rgba(0,0,0,0.7)), url('/images/bg.jpg')";
});

pinkTheme.addEventListener("click", () => {
  document.body.style.backgroundImage =
    "linear-gradient(rgba(255,20,147,0.5), rgba(0,0,0,0.7)), url('/images/bg.jpg')";
});

greenTheme.addEventListener("click", () => {
  document.body.style.backgroundImage =
    "linear-gradient(rgba(0,255,0,0.4), rgba(0,0,0,0.7)), url('/images/bg.jpg')";
});