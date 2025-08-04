import { Ship } from "./ship.js";

export class Board {
  constructor() {
    this.gameBoard = {};
    this.ships = [];
    this.missedAttacks = {};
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
isPlacementValid(x, y, length, direction) {
  for(let i = 0; i < length; i++) {
    const newX = direction === 'horizontal' ? x + i : x;
    const newY = direction === 'vertical' ? y + i : y;
    const key = `${newX},${newY}`;
    console.log(`Checking position: ${key}`);

    if(newX > 9 || newY > 9) {
      console.log(`Out of bounds at: ${key}`);
      return false;
    }
    if(this.gameBoard[key]?.ship) {
      console.log(`Overlap at: ${key}`);
      return false;
    }
  }
  return true;
}
  placeShip(x,y,length,direction = 'horizontal') {
    if(!this.isPlacementValid(x,y,length,direction)) {
      throw new Error("Invalid Ship Positon\n");
    }
    const ship = new Ship(length);
    this.ships.push(ship);

    for (let i = 0; i < length; i++) {
      const newX = direction === 'horizontal' ? x + i : x;
      const newY = direction === 'vertical' ? y + i : y;
      const key = `${newX},${newY}`;
      this.gameBoard[key].ship = ship;
    }
    return ship;
  }
  receiveAttack(x,y) {
    const key = `${x},${y}`;
    const cell = this.gameBoard[key];

    if(!cell) throw new Error("invaild position\n");

    if(cell.hit) return;
    cell.hit = true;

    if(!cell.ship) {
      this.missedAttacks[key]= true;
    } else {
      cell.ship.hit();
    }
  }
  allShipSunk() {
    const allShips = this.ships;
    for(let i = 0; i < allShips.length; i++) {
      if(allShips[i].sunk !== true) {
        return false;
      }
    }
    return true;
  }
}

