import { Module } from "@nestjs/common";
import { RobotController } from "./robot.controller";
import { RobotService } from "./robot.service";
import { PrismaService } from "../prisma.service";

@Module({
  controllers: [RobotController],
  providers: [RobotService, PrismaService],
})
export class RobotModule {}
