import { describe, it, expect } from 'vitest';
import { move, rotateLeft, rotateRight, isValidPosition } from './robotLogic';
import { Direction, RobotPosition } from '../types';

describe('robotLogic', () => {
  describe('isValidPosition', () => {
    it('should return true for positions within table bounds', () => {
      expect(isValidPosition(0, 0)).toBe(true);
      expect(isValidPosition(2, 3)).toBe(true);
      expect(isValidPosition(4, 4)).toBe(true);
    });

    it('should return false for positions outside table bounds', () => {
      expect(isValidPosition(-1, 0)).toBe(false);
      expect(isValidPosition(0, -1)).toBe(false);
      expect(isValidPosition(5, 0)).toBe(false);
      expect(isValidPosition(0, 5)).toBe(false);
    });
  });

  describe('move', () => {
    it('should move robot north (y+1)', () => {
      const position: RobotPosition = { x: 0, y: 0, facing: Direction.NORTH };
      const result = move(position);
      expect(result).toEqual({ x: 0, y: 1, facing: Direction.NORTH });
    });

    it('should move robot east (x+1)', () => {
      const position: RobotPosition = { x: 1, y: 2, facing: Direction.EAST };
      const result = move(position);
      expect(result).toEqual({ x: 2, y: 2, facing: Direction.EAST });
    });

    it('should move robot south (y-1)', () => {
      const position: RobotPosition = { x: 3, y: 4, facing: Direction.SOUTH };
      const result = move(position);
      expect(result).toEqual({ x: 3, y: 3, facing: Direction.SOUTH });
    });

    it('should move robot west (x-1)', () => {
      const position: RobotPosition = { x: 2, y: 2, facing: Direction.WEST };
      const result = move(position);
      expect(result).toEqual({ x: 1, y: 2, facing: Direction.WEST });
    });

    it('should return null when move would cause robot to fall off', () => {
      const northEdge: RobotPosition = { x: 2, y: 4, facing: Direction.NORTH };
      expect(move(northEdge)).toBeNull();

      const southEdge: RobotPosition = { x: 2, y: 0, facing: Direction.SOUTH };
      expect(move(southEdge)).toBeNull();

      const eastEdge: RobotPosition = { x: 4, y: 2, facing: Direction.EAST };
      expect(move(eastEdge)).toBeNull();

      const westEdge: RobotPosition = { x: 0, y: 2, facing: Direction.WEST };
      expect(move(westEdge)).toBeNull();
    });
  });

  describe('rotateLeft', () => {
    it('should rotate counter-clockwise correctly', () => {
      const north: RobotPosition = { x: 0, y: 0, facing: Direction.NORTH };
      expect(rotateLeft(north).facing).toBe(Direction.WEST);

      const west: RobotPosition = { x: 0, y: 0, facing: Direction.WEST };
      expect(rotateLeft(west).facing).toBe(Direction.SOUTH);

      const south: RobotPosition = { x: 0, y: 0, facing: Direction.SOUTH };
      expect(rotateLeft(south).facing).toBe(Direction.EAST);

      const east: RobotPosition = { x: 0, y: 0, facing: Direction.EAST };
      expect(rotateLeft(east).facing).toBe(Direction.NORTH);
    });

    it('should not change position coordinates', () => {
      const position: RobotPosition = { x: 2, y: 3, facing: Direction.NORTH };
      const result = rotateLeft(position);
      expect(result.x).toBe(2);
      expect(result.y).toBe(3);
    });
  });

  describe('rotateRight', () => {
    it('should rotate clockwise correctly', () => {
      const north: RobotPosition = { x: 0, y: 0, facing: Direction.NORTH };
      expect(rotateRight(north).facing).toBe(Direction.EAST);

      const east: RobotPosition = { x: 0, y: 0, facing: Direction.EAST };
      expect(rotateRight(east).facing).toBe(Direction.SOUTH);

      const south: RobotPosition = { x: 0, y: 0, facing: Direction.SOUTH };
      expect(rotateRight(south).facing).toBe(Direction.WEST);

      const west: RobotPosition = { x: 0, y: 0, facing: Direction.WEST };
      expect(rotateRight(west).facing).toBe(Direction.NORTH);
    });

    it('should not change position coordinates', () => {
      const position: RobotPosition = { x: 1, y: 4, facing: Direction.EAST };
      const result = rotateRight(position);
      expect(result.x).toBe(1);
      expect(result.y).toBe(4);
    });
  });

  describe('spec examples', () => {
    it('should match example a) PLACE 0,0,NORTH -> MOVE -> REPORT', () => {
      let position: RobotPosition = { x: 0, y: 0, facing: Direction.NORTH };
      position = move(position)!;
      expect(position).toEqual({ x: 0, y: 1, facing: Direction.NORTH });
    });

    it('should match example b) PLACE 0,0,NORTH -> LEFT -> REPORT', () => {
      let position: RobotPosition = { x: 0, y: 0, facing: Direction.NORTH };
      position = rotateLeft(position);
      expect(position).toEqual({ x: 0, y: 0, facing: Direction.WEST });
    });

    it('should match example c) PLACE 1,2,NORTH -> MOVE -> MOVE -> RIGHT -> MOVE -> REPORT', () => {
      let position: RobotPosition = { x: 1, y: 2, facing: Direction.NORTH };
      position = move(position)!; // 1,3,NORTH
      position = move(position)!; // 1,4,NORTH
      position = rotateRight(position); // 1,4,EAST
      position = move(position)!; // 2,4,EAST
      expect(position).toEqual({ x: 2, y: 4, facing: Direction.EAST });
    });
  });
});
