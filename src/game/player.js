import { Board } from "./board";

class Player {
  constructor(typeOfPlayer) {
    this.gameBoard = new Board();
    this.typeOfPlayer = typeOfPlayer;
  }
  attack(opponent, x, y) {
    opponent.gameBoard.receiveAttack(x, y);
  }

  randomAttack(opponent) {
    let x = Math.floor(Math.random() * 10);
    let y = Math.floor(Math.random() * 10);
    const key = `${x},${y}`;

    while (opponent.gameBoard.gameBoard[key]?.hit) {
      x = Math.floor(Math.random() * 10);
      y = Math.floor(Math.random() * 10);
    }

    opponent.gameBoard.receiveAttack(x, y);
  }
}
