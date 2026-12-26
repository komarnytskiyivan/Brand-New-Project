import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import About from './about';
import Contact from '@/pages/contact/contact';

const renderPage = () => {
  render(
    <MemoryRouter initialEntries={['/about']}>
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </MemoryRouter>
  );
};

describe('About', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('renders the about page content', () => {
    renderPage();

    expect(screen.getByText('Built for teams that ship')).toBeInTheDocument();
    expect(screen.getByText(/aether was created/i)).toBeInTheDocument();
    expect(screen.getAllByText(/built for teams/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/security first/i)).toBeInTheDocument();
    expect(screen.getByText(/modular architecture/i)).toBeInTheDocument();
    expect(screen.getByText(/global edge network/i)).toBeInTheDocument();
    expect(screen.getByText(/instant deploys/i)).toBeInTheDocument();
    expect(screen.getByText(/500+/i)).toBeInTheDocument();
    expect(screen.getByText(/99\.9%/i)).toBeInTheDocument();
  });

  it('renders the CTA link to contact', () => {
    renderPage();

    expect(screen.getByRole('link', { name: /talk to us/i })).toBeInTheDocument();
  });

  it('navigates to contact when Talk to us is clicked', async () => {
    renderPage();

    fireEvent.click(screen.getByRole('link', { name: /talk to us/i }));

    await waitFor(
      () => {
        expect(screen.getByText(/get in touch/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });
});
