import { Direction, type RobotPosition, TABLE_SIZE } from "../types";

export function isValidPosition(x: number, y: number): boolean {
  return x >= 0 && x < TABLE_SIZE && y >= 0 && y < TABLE_SIZE;
}

// Returns null if move would cause fall
export function move(position: RobotPosition): RobotPosition | null {
  const nextPos = getNextPosition(position);

  if (!isValidPosition(nextPos.x, nextPos.y)) {
    return null;
  }

  return nextPos;
}

export function rotateLeft(position: RobotPosition): RobotPosition {
  const rotationMap = {
    [Direction.NORTH]: Direction.WEST,
    [Direction.WEST]: Direction.SOUTH,
    [Direction.SOUTH]: Direction.EAST,
    [Direction.EAST]: Direction.NORTH,
  };

  return {
    ...position,
    facing: rotationMap[position.facing],
  };
}

export function rotateRight(position: RobotPosition): RobotPosition {
  const rotationMap = {
    [Direction.NORTH]: Direction.EAST,
    [Direction.EAST]: Direction.SOUTH,
    [Direction.SOUTH]: Direction.WEST,
    [Direction.WEST]: Direction.NORTH,
  };

  return {
    ...position,
    facing: rotationMap[position.facing],
  };
}

function getNextPosition(position: RobotPosition): RobotPosition {
  const { x, y, facing } = position;

  switch (facing) {
    case Direction.NORTH:
      return { x, y: y + 1, facing };
    case Direction.EAST:
      return { x: x + 1, y, facing };
    case Direction.SOUTH:
      return { x, y: y - 1, facing };
    case Direction.WEST:
      return { x: x - 1, y, facing };
  }
}
