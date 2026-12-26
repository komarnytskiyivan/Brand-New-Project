import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Pricing } from '@/components/pricing';

describe('Pricing', () => {
  it('renders the section heading and description', () => {
    render(<Pricing />);

    expect(screen.getByText(/simple, transparent pricing/i)).toBeInTheDocument();
    expect(screen.getByText(/no hidden fees. cancel anytime./i)).toBeInTheDocument();
  });

  it('renders all three pricing plans', () => {
    render(<Pricing />);

    expect(screen.getByText('Starter')).toBeInTheDocument();
    expect(screen.getByText('Pro')).toBeInTheDocument();
    expect(screen.getByText('Enterprise')).toBeInTheDocument();
  });

  it('renders prices for each plan', () => {
    render(<Pricing />);

    expect(screen.getByText(/\$0/i)).toBeInTheDocument();
    expect(screen.getByText(/\$29/i)).toBeInTheDocument();
    expect(screen.getByText(/\$99/i)).toBeInTheDocument();
  });

  it('marks the Pro plan as most popular', () => {
    render(<Pricing />);

    expect(screen.getByText(/most popular/i)).toBeInTheDocument();
  });

  it('renders a CTA button for each plan', () => {
    render(<Pricing />);

    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /start free trial/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /contact sales/i })).toBeInTheDocument();
  });
});
