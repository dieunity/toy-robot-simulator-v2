export enum Direction {
  NORTH = 'NORTH',
  EAST = 'EAST',
  SOUTH = 'SOUTH',
  WEST = 'WEST',
}

export interface RobotPosition {
  x: number;
  y: number;
  facing: Direction;
}

export const TABLE_SIZE = 5; // 5x5 grid (0-4)
