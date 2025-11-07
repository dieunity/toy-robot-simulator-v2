# Test Instructions

## Running Tests

### Backend Tests
```bash
npm run backend:test
```

Tests the RobotService business logic: position validation (0-4 bounds), database persistence, position retrieval, and history tracking. All core robot behavior is covered including boundary cases and invalid inputs.

### Frontend Tests
```bash
npm run frontend:test
```

Tests robot movement logic (move, rotate left/right) and the ControlPanel component interactions. Includes verification of all three spec examples (a, b, c) to ensure correct behavior for the documented scenarios.

## Manual Testing

1. Start both servers (`npm run backend` and `npm run frontend`)
2. Open http://localhost:5173
3. Click any grid cell to place robot
4. Test movement with buttons or arrow keys (↑ ← →)
5. Verify robot cannot fall off table edges
6. Refresh page to confirm position persists

## Additional Tests (Given More Time)

### Component Tests
- **Tabletop Component**: Grid rendering, click coordinates, robot positioning
- **ReportDisplay Component**: Conditional rendering based on robot state

### Integration & E2E
- Full user flows with Cypress/Playwright
- API error handling and network failures
- Multiple user scenarios
- Database migrations

### Other
- Performance tests with large position history
- Accessibility (keyboard navigation, screen readers)
- Cross-browser compatibility testing
