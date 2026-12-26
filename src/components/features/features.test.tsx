import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Features } from '@/components/features';

describe('Features', () => {
  it('renders the section heading and description', () => {
    render(<Features />);

    expect(screen.getByText(/everything you need to ship/i)).toBeInTheDocument();
    expect(
      screen.getByText(/powerful infrastructure designed for modern teams/i)
    ).toBeInTheDocument();
  });

  it('renders all six feature cards', () => {
    render(<Features />);

    expect(screen.getByText(/instant deploys/i)).toBeInTheDocument();
    expect(screen.getByText(/modular design/i)).toBeInTheDocument();
    expect(screen.getByText(/ai-native infrastructure/i)).toBeInTheDocument();
    expect(screen.getByText(/global edge network/i)).toBeInTheDocument();
    expect(screen.getByText(/real-time insights/i)).toBeInTheDocument();
    expect(screen.getByText(/security by default/i)).toBeInTheDocument();
  });

  it('renders an icon for each feature card', () => {
    render(<Features />);

    const icons = screen.getAllByTestId(/feature-icon/i);
    expect(icons).toHaveLength(6);
  });
});
