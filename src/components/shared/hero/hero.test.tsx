import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '@/components/shared/hero';

describe('Hero', () => {
  it('renders the main heading and subheading', () => {
    render(<Hero />);

    expect(screen.getByText(/build what matters/i)).toBeInTheDocument();
    expect(screen.getByText(/ship faster/i)).toBeInTheDocument();
    expect(screen.getByText(/modern platform for teams that move fast/i)).toBeInTheDocument();
  });

  it('renders two primary action buttons', () => {
    render(<Hero />);

    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /view demo/i })).toBeInTheDocument();
  });

  it('renders the version badge', () => {
    render(<Hero />);

    expect(screen.getByText(/v2\.0\.0 is live/i)).toBeInTheDocument();
  });

  it('renders the feature stat cards in the visual panel', () => {
    render(<Hero />);

    expect(screen.getByText(/zero config/i)).toBeInTheDocument();
    expect(screen.getByText(/enterprise security/i)).toBeInTheDocument();
    expect(screen.getByText(/team workspaces/i)).toBeInTheDocument();
    expect(screen.getByText(/real-time analytics/i)).toBeInTheDocument();
  });
});
