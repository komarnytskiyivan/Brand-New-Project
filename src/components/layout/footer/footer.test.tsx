import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from '@/components/layout/footer';

describe('Footer', () => {
  const currentYear = new Date().getFullYear().toString();

  it('renders the brand name and copyright', () => {
    render(<Footer />);

    expect(screen.getByText('Aether', { exact: true })).toBeInTheDocument();
    expect(screen.getByText(new RegExp(currentYear))).toBeInTheDocument();
    expect(screen.getByText(/all rights reserved/i)).toBeInTheDocument();
  });

  it('renders social links', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: /X/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Website/i })).toBeInTheDocument();
  });

  it('renders a contact email link', () => {
    render(<Footer />);

    expect(screen.getByRole('link', { name: /hello@aether.dev/i })).toBeInTheDocument();
  });
});
