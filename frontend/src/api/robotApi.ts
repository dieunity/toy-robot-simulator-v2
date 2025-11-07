import axios from 'axios';
import { type RobotPosition } from '../types';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const robotApi = {
  async updatePosition(position: RobotPosition): Promise<RobotPosition> {
    const response = await api.put('/robot/position', position);
    return response.data;
  },

  async getCurrentPosition(): Promise<RobotPosition | null> {
    const response = await api.get('/robot/current');
    return response.data;
  },

  async getHistory(): Promise<RobotPosition[]> {
    const response = await api.get('/robot/history');
    return response.data;
  },

  async clearHistory(): Promise<void> {
    await api.delete('/robot/history');
  },
};
