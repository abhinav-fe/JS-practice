const boardContainerEl = document.getElementById("boardContainer");
const errorEl = document.getElementById("error");
const statusEl = document.getElementById("status");

let currentPlayer = "X";

const changeCurrentPlayer = () => {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
};
const cells = ["", "", "", "", "", "", "", "", ""];

const checkWinner = () => {
  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [2, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  const isWinner = winningCombinations.some((pattern) => {
    const [a, b, c] = pattern;
    return (
      cells[a] && cells[a] === cells[b] && cells[b] && cells[b] === cells[c]
    );
  });
  return isWinner;
};

const handleBoxClick = (e) => {
  const currentPlayerIndex = e.target.dataset.index;
  if (cells[currentPlayerIndex]) {
    errorEl.textContent = "already taken";
    return;
  }
  cells[currentPlayerIndex] = currentPlayer;
  if (checkWinner()) {
    e.target.textContent = currentPlayer;
    statusEl.textContent = `Player: ${currentPlayer} Wins`;
  } else {
    e.target.textContent = currentPlayer;
    changeCurrentPlayer();
  }
};

boardContainerEl.addEventListener("click", handleBoxClick);

const renderBoard = () => {
  const boxFragment = document.createDocumentFragment();
  for (let i = 0; i < 9; i++) {
    const box = document.createElement("div");
    box.dataset.index = i;
    box.classList.add("box");
    boxFragment.appendChild(box);
  }
  boardContainerEl.appendChild(boxFragment);
};
renderBoard();
