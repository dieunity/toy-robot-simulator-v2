import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ControlPanel } from './ControlPanel';

describe('ControlPanel', () => {
  const mockHandlers = {
    onMove: vi.fn(),
    onLeft: vi.fn(),
    onRight: vi.fn(),
    onReport: vi.fn(),
  };

  it('should disable all buttons when disabled prop is true', () => {
    render(<ControlPanel {...mockHandlers} disabled={true} />);

    expect(screen.getByRole('button', { name: /left/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /move/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /right/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /report/i })).toBeDisabled();
  });

  it('should enable all buttons when disabled prop is false', () => {
    render(<ControlPanel {...mockHandlers} disabled={false} />);

    expect(screen.getByRole('button', { name: /left/i })).not.toBeDisabled();
    expect(screen.getByRole('button', { name: /move/i })).not.toBeDisabled();
    expect(screen.getByRole('button', { name: /right/i })).not.toBeDisabled();
    expect(screen.getByRole('button', { name: /report/i })).not.toBeDisabled();
  });

  it('should call onMove handler when MOVE button is clicked', async () => {
    const user = userEvent.setup();
    render(<ControlPanel {...mockHandlers} disabled={false} />);

    const moveButton = screen.getByRole('button', { name: /move/i });
    await user.click(moveButton);

    expect(mockHandlers.onMove).toHaveBeenCalledTimes(1);
  });

  it('should call onLeft handler when LEFT button is clicked', async () => {
    const user = userEvent.setup();
    render(<ControlPanel {...mockHandlers} disabled={false} />);

    const leftButton = screen.getByRole('button', { name: /left/i });
    await user.click(leftButton);

    expect(mockHandlers.onLeft).toHaveBeenCalledTimes(1);
  });

  it('should call onRight handler when RIGHT button is clicked', async () => {
    const user = userEvent.setup();
    render(<ControlPanel {...mockHandlers} disabled={false} />);

    const rightButton = screen.getByRole('button', { name: /right/i });
    await user.click(rightButton);

    expect(mockHandlers.onRight).toHaveBeenCalledTimes(1);
  });

  it('should call onReport handler when REPORT button is clicked', async () => {
    const user = userEvent.setup();
    render(<ControlPanel {...mockHandlers} disabled={false} />);

    const reportButton = screen.getByRole('button', { name: /report/i });
    await user.click(reportButton);

    expect(mockHandlers.onReport).toHaveBeenCalledTimes(1);
  });
});
