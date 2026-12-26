import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Features from './features';
import { Pricing } from '@/components/pricing';

const renderFeatures = () => {
  render(
    <MemoryRouter initialEntries={['/features']}>
      <Routes>
        <Route path="/features" element={<Features />} />
      </Routes>
    </MemoryRouter>
  );
};

const renderPricing = () => {
  render(
    <MemoryRouter initialEntries={['/pricing']}>
      <Routes>
        <Route path="/pricing" element={<Pricing />} />
      </Routes>
    </MemoryRouter>
  );
};

describe('Features', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('renders the features section heading', () => {
    renderFeatures();

    expect(screen.getByText(/everything you need to ship/i)).toBeInTheDocument();
  });

  it('renders all six feature cards', () => {
    renderFeatures();

    expect(screen.getByText(/instant deploys/i)).toBeInTheDocument();
    expect(screen.getByText(/modular design/i)).toBeInTheDocument();
    expect(screen.getByText(/ai-native infrastructure/i)).toBeInTheDocument();
    expect(screen.getByText(/global edge network/i)).toBeInTheDocument();
    expect(screen.getByText(/real-time insights/i)).toBeInTheDocument();
    expect(screen.getByText(/security by default/i)).toBeInTheDocument();
  });

  it('renders an icon for each feature card', () => {
    renderFeatures();

    const icons = screen.getAllByTestId(/feature-icon/i);
    expect(icons).toHaveLength(6);
  });

  it('renders the CTA link to contact', () => {
    renderFeatures();

    expect(screen.getByRole('link', { name: /talk to sales/i })).toBeInTheDocument();
  });

  it('navigates to contact when Talk to sales is clicked', async () => {
    render(
      <MemoryRouter initialEntries={['/features']}>
        <Routes>
          <Route path="/features" element={<Features />} />
          <Route path="/contact" element={<div data-testid="contact-stub" />} />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('link', { name: /talk to sales/i }));

    await waitFor(() => {
      expect(screen.getByTestId('contact-stub')).toBeInTheDocument();
    });
  });
});

describe('Pricing', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('renders the section heading', () => {
    renderPricing();

    expect(screen.getByText(/simple, transparent pricing/i)).toBeInTheDocument();
  });

  it('renders all three pricing plans', () => {
    renderPricing();

    expect(screen.getByText('Starter')).toBeInTheDocument();
    expect(screen.getByText('Pro')).toBeInTheDocument();
    expect(screen.getByText('Enterprise')).toBeInTheDocument();
  });

  it('renders prices for each plan', () => {
    renderPricing();

    expect(screen.getByText(/\$0/i)).toBeInTheDocument();
    expect(screen.getByText(/\$29/i)).toBeInTheDocument();
    expect(screen.getByText(/\$99/i)).toBeInTheDocument();
  });
});
