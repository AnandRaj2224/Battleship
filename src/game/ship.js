/* 
code related to the ship and ship class
*/

export class Ship {
  constructor(length) {
    this.length = length;
    this.hits = 0;
    this.sunk = false;
  }
  hit() {
    if(this.length > this.hits) {
      this.hits++;
      if(this.isSunk()) {
        this.sunk = true;
      }
    }
  }
  isSunk() {
    return this.hits === this.length;
  }
}