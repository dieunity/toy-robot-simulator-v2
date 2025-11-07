import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { RobotService } from './robot.service';
import { PrismaService } from '../prisma.service';
import { Direction } from './robot.types';

describe('RobotService', () => {
  let service: RobotService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    robotPosition: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
      deleteMany: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RobotService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<RobotService>(RobotService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('updatePosition', () => {
    it('should successfully update position with valid coordinates', async () => {
      const mockPosition = { id: 1, x: 2, y: 3, facing: 'NORTH', createdAt: new Date() };
      mockPrismaService.robotPosition.create.mockResolvedValue(mockPosition);

      const result = await service.updatePosition(2, 3, Direction.NORTH);

      expect(result).toEqual({
        x: 2,
        y: 3,
        facing: Direction.NORTH,
      });
      expect(mockPrismaService.robotPosition.create).toHaveBeenCalledWith({
        data: { x: 2, y: 3, facing: Direction.NORTH },
      });
    });

    it('should accept position at table boundaries (0,0) and (4,4)', async () => {
      const mockPosition = { id: 1, x: 0, y: 0, facing: 'SOUTH', createdAt: new Date() };
      mockPrismaService.robotPosition.create.mockResolvedValue(mockPosition);

      await service.updatePosition(0, 0, Direction.SOUTH);
      expect(mockPrismaService.robotPosition.create).toHaveBeenCalled();

      mockPosition.x = 4;
      mockPosition.y = 4;
      await service.updatePosition(4, 4, Direction.SOUTH);
      expect(mockPrismaService.robotPosition.create).toHaveBeenCalledTimes(2);
    });

    it('should throw BadRequestException for x coordinate out of bounds', async () => {
      await expect(service.updatePosition(-1, 2, Direction.NORTH)).rejects.toThrow(
        BadRequestException,
      );
      await expect(service.updatePosition(5, 2, Direction.NORTH)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw BadRequestException for y coordinate out of bounds', async () => {
      await expect(service.updatePosition(2, -1, Direction.NORTH)).rejects.toThrow(
        BadRequestException,
      );
      await expect(service.updatePosition(2, 5, Direction.NORTH)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw BadRequestException for invalid direction', async () => {
      await expect(service.updatePosition(2, 3, 'INVALID' as Direction)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('getCurrentPosition', () => {
    it('should return null when no position exists', async () => {
      mockPrismaService.robotPosition.findFirst.mockResolvedValue(null);

      const result = await service.getCurrentPosition();

      expect(result).toBeNull();
      expect(mockPrismaService.robotPosition.findFirst).toHaveBeenCalledWith({
        orderBy: { createdAt: 'desc' },
      });
    });

    it('should return the most recent position', async () => {
      const mockPosition = { id: 1, x: 3, y: 2, facing: 'EAST', createdAt: new Date() };
      mockPrismaService.robotPosition.findFirst.mockResolvedValue(mockPosition);

      const result = await service.getCurrentPosition();

      expect(result).toEqual({
        x: 3,
        y: 2,
        facing: Direction.EAST,
      });
    });
  });

  describe('getHistory', () => {
    it('should return empty array when no history exists', async () => {
      mockPrismaService.robotPosition.findMany.mockResolvedValue([]);

      const result = await service.getHistory();

      expect(result).toEqual([]);
    });

    it('should return all positions ordered by most recent first', async () => {
      const mockPositions = [
        { id: 3, x: 2, y: 2, facing: 'WEST', createdAt: new Date('2024-01-03') },
        { id: 2, x: 1, y: 1, facing: 'SOUTH', createdAt: new Date('2024-01-02') },
        { id: 1, x: 0, y: 0, facing: 'NORTH', createdAt: new Date('2024-01-01') },
      ];
      mockPrismaService.robotPosition.findMany.mockResolvedValue(mockPositions);

      const result = await service.getHistory();

      expect(result).toHaveLength(3);
      expect(result[0]).toEqual({ x: 2, y: 2, facing: Direction.WEST });
      expect(mockPrismaService.robotPosition.findMany).toHaveBeenCalledWith({
        orderBy: { createdAt: 'desc' },
      });
    });
  });

  describe('clearHistory', () => {
    it('should delete all positions from database', async () => {
      mockPrismaService.robotPosition.deleteMany.mockResolvedValue({ count: 5 });

      await service.clearHistory();

      expect(mockPrismaService.robotPosition.deleteMany).toHaveBeenCalledWith({});
    });
  });
});
