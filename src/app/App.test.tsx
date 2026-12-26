import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import { router } from './router';

const renderApp = () => {
  render(<App />);
};

describe('App', () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    window.localStorage.clear();
    await router.navigate('/');
    document.body.innerHTML = '';
  });

  it('renders the home page by default', () => {
    renderApp();

    expect(screen.getByText(/build what matters/i)).toBeInTheDocument();
    expect(screen.getByText(/ship faster/i)).toBeInTheDocument();
  });

  it('does not render features or pricing on home', () => {
    renderApp();

    expect(screen.queryByText(/instant deploys/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/simple, transparent pricing/i)).not.toBeInTheDocument();
  });

  it('renders the navbar and footer', () => {
    renderApp();

    expect(screen.getAllByText('Aether', { exact: true }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/all rights reserved/i)).toBeInTheDocument();
  });

  it('renders nav links to all pages', () => {
    renderApp();

    expect(screen.getAllByRole('link', { name: 'Features' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('link', { name: 'Pricing' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('link', { name: 'About' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('link', { name: 'Contact' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('link', { name: 'Dashboard' }).length).toBeGreaterThanOrEqual(1);
  });

  it('navigates to about page', async () => {
    renderApp();

    const aboutLinks = screen.getAllByRole('link', { name: 'About' });
    fireEvent.click(aboutLinks[0]);

    await waitFor(() => {
      expect(screen.getByText('Built for teams that ship')).toBeInTheDocument();
    });
  });

  it('navigates to contact page', async () => {
    renderApp();

    const contactLinks = screen.getAllByRole('link', { name: 'Contact' });
    fireEvent.click(contactLinks[0]);

    await waitFor(() => {
      expect(screen.getByText(/get in touch/i)).toBeInTheDocument();
    });
  });

  it('redirects to sign in when visiting the dashboard unauthenticated', async () => {
    renderApp();

    const dashboardLinks = screen.getAllByRole('link', { name: 'Dashboard' });
    fireEvent.click(dashboardLinks[0]);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
    });
  });

  it('signs in with the demo account and opens the dashboard', async () => {
    renderApp();

    const signInLinks = screen.getAllByRole('link', { name: 'Sign in' });
    fireEvent.click(signInLinks[0]);

    await waitFor(() => {
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /use demo/i }));
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
    });

    expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
  });

  it('navigates to features page', async () => {
    renderApp();

    const featuresLinks = screen.getAllByRole('link', { name: 'Features' });
    fireEvent.click(featuresLinks[0]);

    await waitFor(() => {
      expect(screen.getByText(/everything you need to ship/i)).toBeInTheDocument();
    });
  });

  it('navigates to pricing page', async () => {
    renderApp();

    const pricingLinks = screen.getAllByRole('link', { name: 'Pricing' });
    fireEvent.click(pricingLinks[0]);

    await waitFor(() => {
      expect(screen.getByText(/simple, transparent pricing/i)).toBeInTheDocument();
    });
  });
});
