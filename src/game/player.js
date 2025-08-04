import { Board } from "./board";

export class Player {
  constructor(typeOfPlayer) {
    this.gameBoard = new Board();
    this.typeOfPlayer = typeOfPlayer;
  }
  attack(opponent, x, y) {
    opponent.gameBoard.receiveAttack(x, y);
  }

  randomAttack(opponent) {
    const availableCells = Object.entries(opponent.gameBoard.gameBoard)
      .filter(([key, cell]) => !cell.hit)
      .map(([key]) => key);

    if (availableCells.length === 0) return; // No moves left

    const randomIndex = Math.floor(Math.random() * availableCells.length);
    const [x, y] = availableCells[randomIndex].split(",").map(Number);

    opponent.gameBoard.receiveAttack(x, y);
  }
}
