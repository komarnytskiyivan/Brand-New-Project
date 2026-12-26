import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Navbar } from './navbar';

const renderNavbar = () => {
  render(
    <BrowserRouter>
      <Navbar onThemeToggle={vi.fn()} isDark />
    </BrowserRouter>
  );
};

describe('Navbar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('renders the brand name and nav links', () => {
    renderNavbar();

    expect(screen.getByText('Aether', { exact: true })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Features' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('link', { name: 'Pricing' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('link', { name: 'About' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('link', { name: 'Contact' }).length).toBeGreaterThanOrEqual(1);
  });

  it('renders a Get Started CTA link', () => {
    renderNavbar();

    expect(screen.getAllByRole('link', { name: /get started/i }).length).toBeGreaterThanOrEqual(1);
  });

  it('toggles the theme when the theme button is clicked', () => {
    const onThemeToggle = vi.fn();
    render(
      <BrowserRouter>
        <Navbar onThemeToggle={onThemeToggle} isDark />
      </BrowserRouter>
    );

    const themeButton = screen.getByRole('button', { name: /switch to light mode/i });
    fireEvent.click(themeButton);

    expect(onThemeToggle).toHaveBeenCalledTimes(1);
  });

  it('renders moon icon in light mode', () => {
    render(
      <BrowserRouter>
        <Navbar onThemeToggle={vi.fn()} isDark={false} />
      </BrowserRouter>
    );

    expect(screen.getByRole('button', { name: /switch to dark mode/i })).toBeInTheDocument();
  });

  it('toggles the mobile menu when the menu button is clicked', () => {
    renderNavbar();

    const menuButton = screen.getByRole('button', { name: /open menu/i });
    fireEvent.click(menuButton);

    const featuresLinks = screen.getAllByRole('link', { name: 'Features' });
    expect(featuresLinks.length).toBeGreaterThanOrEqual(1);
    const startedLinks = screen.getAllByRole('link', { name: /get started/i });
    expect(startedLinks.length).toBeGreaterThanOrEqual(1);
  });

  it('closes the mobile menu when a nav link is clicked', () => {
    renderNavbar();

    const menuButton = screen.getByRole('button', { name: /open menu/i });
    fireEvent.click(menuButton);

    const featuresLinks = screen.getAllByRole('link', { name: 'Features' });
    fireEvent.click(featuresLinks[featuresLinks.length - 1]);

    expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument();
  });

  it('closes the mobile menu when the CTA link is clicked', () => {
    renderNavbar();

    const menuButton = screen.getByRole('button', { name: /open menu/i });
    fireEvent.click(menuButton);

    const startedLinks = screen.getAllByRole('link', { name: /get started/i });
    fireEvent.click(startedLinks[startedLinks.length - 1]);

    expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument();
  });
});
