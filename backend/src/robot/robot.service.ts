import { Injectable, BadRequestException } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { Direction, RobotReport } from "./robot.types";

@Injectable()
export class RobotService {
  private readonly TABLE_SIZE = 5; // 5x5 grid (0-4)

  constructor(private prisma: PrismaService) {}

  /**
   * Update the robot position (validates and persists)
   * Frontend calculates the position, backend validates and stores
   */
  async updatePosition(
    x: number,
    y: number,
    facing: Direction
  ): Promise<RobotReport> {
    // Validate position is on the table
    if (!this.isValidPosition(x, y)) {
      throw new BadRequestException(
        `Invalid position: (${x}, ${y}). Position must be within 0-4 range.`
      );
    }

    // Validate direction
    if (!Object.values(Direction).includes(facing)) {
      throw new BadRequestException(
        `Invalid direction: ${facing}. Must be NORTH, EAST, SOUTH, or WEST.`
      );
    }

    // Create new position (most recent = current)
    const position = await this.prisma.robotPosition.create({
      data: { x, y, facing },
    });

    return {
      x: position.x,
      y: position.y,
      facing: position.facing as Direction,
    };
  }

  /**
   * Get the current position of the robot (for page refresh)
   * Returns the most recently created position
   */
  async getCurrentPosition(): Promise<RobotReport | null> {
    const position = await this.prisma.robotPosition.findFirst({
      orderBy: { createdAt: "desc" },
    });

    if (!position) {
      return null;
    }

    return {
      x: position.x,
      y: position.y,
      facing: position.facing as Direction,
    };
  }

  /**
   * Get the full history of robot positions
   */
  async getHistory(): Promise<RobotReport[]> {
    const positions = await this.prisma.robotPosition.findMany({
      orderBy: { createdAt: "desc" },
    });

    return positions.map((p) => ({
      x: p.x,
      y: p.y,
      facing: p.facing as Direction,
    }));
  }

  /**
   * Clear all position history from the database
   */
  async clearHistory(): Promise<void> {
    await this.prisma.robotPosition.deleteMany({});
  }

  private isValidPosition(x: number, y: number): boolean {
    return x >= 0 && x < this.TABLE_SIZE && y >= 0 && y < this.TABLE_SIZE;
  }
}
