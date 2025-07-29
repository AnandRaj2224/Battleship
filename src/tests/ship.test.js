import { describe, expect,test } from "vitest";
import {Ship} from "../game/ship"

describe("ship", () => {

  it('should intialize correctly', () => {

    const ship = new Ship(5);
    expect(ship.length).toBe(5);
    expect(ship.hits).toBe(0);
    expect(ship.sunk).toBe(false);
  });

  it('should increment hit when hit()', () => {

    const ship = new Ship(5);
    expect(ship.length).toBe(5);
    ship.hit();
    expect(ship.hits).toBe(1);
    expect(ship.sunk).toBe(false);
  });

    it('should make sunk true when hit greater the ship length', () => {

    const ship = new Ship(2);
    expect(ship.length).toBe(2);
    ship.hit();
    ship.hit();
    expect(ship.hits).toBe(2);
    expect(ship.sunk).toBe(true);
  });

    it('should not increment hits after ship sunk', () => {

    const ship = new Ship(2);
    expect(ship.length).toBe(2);
    ship.hit();
    ship.hit();
    expect(ship.hits).toBe(2);
    expect(ship.sunk).toBe(true);
    ship.hit();
    expect(ship.hits).toBe(2);
  });

})