# Toy Robot Simulator v2

A web-based toy robot simulator built with React, TypeScript, NestJS, and SQLite.

## Overview

This application simulates a toy robot moving on a 5x5 square tabletop. The robot can be placed, moved, and rotated, with all movements validated to prevent the robot from falling off the table. Position history is persisted to a SQLite database.

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Backend**: NestJS + TypeScript
- **Database**: SQLite + Prisma ORM
- **Testing**: Jest (backend), Vitest (frontend)

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm (v8 or higher)

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

This will install dependencies for both frontend and backend (workspace setup).

3. Generate Prisma client and create database:
```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
cd ..
```

## Running the Application

### Start Backend (Terminal 1)
```bash
npm run backend
```
Backend runs on http://localhost:3000

### Start Frontend (Terminal 2)
```bash
npm run frontend
```
Frontend runs on http://localhost:5173

### Access the Application
Open your browser and navigate to http://localhost:5173

## How to Use

- Click any cell on the 5x5 grid to place the robot (facing NORTH)
- Use MOVE, LEFT, RIGHT buttons or arrow keys (↑ ← →)
- Click REPORT to display current position
- Origin (0,0) is at the bottom-left corner

## Running Tests

### Backend Tests
```bash
npm run backend:test
```

Runs Jest tests for:
- Robot service business logic
- Position validation
- Movement and rotation logic
- Database operations

**Coverage**: 10 tests

### Frontend Tests
```bash
npm run frontend:test
```

Runs Vitest tests for:
- Robot logic functions (move, rotate, validation)
- ControlPanel component interactions
- Spec example scenarios

**Coverage**: 20 tests (2 test files)

## API Endpoints

### GET /robot/current
Get the current robot position (restores on page refresh)

### PUT /robot/position
Update robot position
```json
{
  "x": 2,
  "y": 3,
  "facing": "NORTH"
}
```

### GET /robot/history
Get all historical positions (ordered by most recent first)

### DELETE /robot/history
Clear all position history

## Architecture

- **Frontend-driven logic**: Movement calculations in browser for instant feedback, backend validates and persists
- **Single robot**: Position history tracked via timestamps, latest = `createdAt DESC`
- **Monorepo**: Simplified development with workspaces
