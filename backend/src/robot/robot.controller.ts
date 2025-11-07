import { Controller, Get, Put, Delete, Body, HttpCode } from '@nestjs/common';
import { RobotService } from './robot.service';
import { PlaceDto, RobotReport } from './robot.types';

@Controller('robot')
export class RobotController {
  constructor(private readonly robotService: RobotService) {}

  /**
   * Update robot position
   * PUT /robot/position
   */
  @Put('position')
  async updatePosition(@Body() placeDto: PlaceDto): Promise<RobotReport> {
    return await this.robotService.updatePosition(
      placeDto.x,
      placeDto.y,
      placeDto.facing
    );
  }

  /**
   * Get current robot position
   * GET /robot/current
   */
  @Get('current')
  async getCurrentPosition(): Promise<RobotReport | null> {
    return await this.robotService.getCurrentPosition();
  }

  /**
   * Get position history
   * GET /robot/history
   */
  @Get('history')
  async getHistory(): Promise<RobotReport[]> {
    return await this.robotService.getHistory();
  }

  /**
   * Clear position history
   * DELETE /robot/history
   */
  @Delete('history')
  @HttpCode(204)
  async clearHistory(): Promise<void> {
    await this.robotService.clearHistory();
  }
}
