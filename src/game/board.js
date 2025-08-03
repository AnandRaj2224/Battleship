import { Ship } from "./ship";

class Board {
  constructor() {
    this.gameBoard = [];
  }

  init() {
    let x,y;
    for(x = 0; x <= 9; x++) {
      for(y = 0; y <= 9; y++) {
        const key = `${x},${y}`;
        if(!this.gameBoard[key]) this.gameBoard[key] = [];
      }
    }
    return this.gameBoard;
  }
}

let game = new Board();
console.log(game.init());