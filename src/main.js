// main.js
import { Board } from "./game/board";
import { Player } from "./game/player";
import {
  createGameBoardUI,
  renderShipsOnUI,
  renderAttacksOnUI,
} from "./ui/domHandler";

const shipsToPlace = [
  { name: "Carrier", length: 5 },
  { name: "Battleship", length: 4 },
  { name: "Cruiser", length: 3 },
  { name: "Submarine", length: 3 },
  { name: "Destroyer", length: 2 },
];
let currentShipIndex = 0;
let currentOrientation = "horizontal";

const playerBoard = new Board();
playerBoard.init();

const computerBoard = new Board();
computerBoard.init();

const player = new Player("human");
const computer = new Player("computer");

player.gameBoard = playerBoard;
computer.gameBoard = computerBoard;

let isPlayerTurn = false; // disable attacking before placement done
let placingShips = true; // player placing ships phase

// Create UI controls for orientation and info
const infoDiv = document.createElement("div");
infoDiv.id = "placement-info";
document.body.appendChild(infoDiv);

const orientationButton = document.createElement("button");
orientationButton.textContent = "Orientation: Horizontal";
document.body.appendChild(orientationButton);

orientationButton.addEventListener("click", () => {
  currentOrientation = currentOrientation === "horizontal" ? "vertical" : "horizontal";
  orientationButton.textContent =
    "Orientation: " + (currentOrientation === "horizontal" ? "Horizontal" : "Vertical");
  updatePlacementInfo();
});

function updatePlacementInfo() {
  if (currentShipIndex < shipsToPlace.length) {
    infoDiv.textContent = `Place your ${shipsToPlace[currentShipIndex].name} (length ${shipsToPlace[currentShipIndex].length})`;
  } else {
    infoDiv.textContent = "All ships placed! Click on the computer board to attack.";
  }
}

function updateUI() {
  renderShipsOnUI(playerBoard, "player-board");
  renderAttacksOnUI(playerBoard, "player-board");
  renderAttacksOnUI(computerBoard, "computer-board");
}

function placeComputerShips() {
  // You can randomize this later if you want
  computerBoard.placeShip(1, 1, 5, "vertical");
  computerBoard.placeShip(3, 5, 4, "horizontal");
  computerBoard.placeShip(6, 2, 3, "vertical");
  computerBoard.placeShip(0, 8, 3, "horizontal");
  computerBoard.placeShip(8, 9, 2, "horizontal");
  updateUI();
}

function enableComputerBoardClicks() {
  const computerBoardElement = document.getElementById("computer-board");
  computerBoardElement.addEventListener("click", computerBoardClickHandler);
  isPlayerTurn = true;
}

function computerBoardClickHandler(event) {
  if (!isPlayerTurn) return;

  const cell = event.target;
  if (!cell.classList.contains("cell")) return;

  const coord = cell.dataset.coord;
  const [x, y] = coord.split(",").map(Number);

  if (computer.gameBoard.gameBoard[coord]?.hit) return;

  playerTurn(x, y);
}

function playerTurn(x, y) {
  if (!isPlayerTurn) return;

  try {
    player.attack(computer, x, y);
    updateUI();

    if (computer.gameBoard.allShipSunk()) {
      alert("Player wins!");
      return;
    }

    isPlayerTurn = false; // disable player turn during computer move

    setTimeout(() => {
      computer.randomAttack(player);
      updateUI();

      if (player.gameBoard.allShipSunk()) {
        alert("Computer wins!");
        return;
      }

      isPlayerTurn = true;
    }, 500);
  } catch (e) {
    console.warn(e.message);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  createGameBoardUI("player-board", "Player");
  createGameBoardUI("computer-board", "Computer");

  // Handle clicks on player board for placing ships
  const playerBoardElement = document.getElementById("player-board");
  playerBoardElement.addEventListener("click", (event) => {
    if (!placingShips) return;

    const cell = event.target;
    if (!cell.classList.contains("cell")) return;

    const coord = cell.dataset.coord;
    const [x, y] = coord.split(",").map(Number);

    if (currentShipIndex >= shipsToPlace.length) return;

    try {
      const shipToPlace = shipsToPlace[currentShipIndex];
      playerBoard.placeShip(x, y, shipToPlace.length, currentOrientation);
      updateUI();
      currentShipIndex++;
      updatePlacementInfo();

      if (currentShipIndex === shipsToPlace.length) {
        placingShips = false;
        placeComputerShips();
        alert("All ships placed! Game starts.");
        enableComputerBoardClicks();
      }
    } catch (e) {
      alert("Invalid placement, try again.");
    }
  });

  updatePlacementInfo();
  updateUI();
});
