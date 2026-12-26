import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Dashboard from './dashboard';

describe('Dashboard', () => {
  it('renders the dashboard layout', () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );

    expect(screen.getByRole('heading', { name: /dashboard/i })).toBeInTheDocument();
    expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Analytics' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Team' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Security' })).toBeInTheDocument();
  });

  it('renders key metrics', () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );

    expect(screen.getByText(/deployments/i)).toBeInTheDocument();
    expect(screen.getByText(/active users/i)).toBeInTheDocument();
    expect(screen.getByText(/uptime/i)).toBeInTheDocument();
    expect(screen.getByText(/revenue/i)).toBeInTheDocument();
  });

  it('renders recent activity and quick actions', () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );

    expect(screen.getByText(/recent activity/i)).toBeInTheDocument();
    expect(screen.getByText(/quick actions/i)).toBeInTheDocument();
    expect(screen.getByText(/new deployment/i)).toBeInTheDocument();
    expect(screen.getByText(/invite team member/i)).toBeInTheDocument();
  });

  it('handles sidebar nav link clicks', () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );

    const dashboardLink = screen.getByRole('link', { name: 'Dashboard' });
    fireEvent.click(dashboardLink);

    const analyticsLink = screen.getByRole('link', { name: 'Analytics' });
    fireEvent.click(analyticsLink);

    const teamLink = screen.getByRole('link', { name: 'Team' });
    fireEvent.click(teamLink);

    const securityLink = screen.getByRole('link', { name: 'Security' });
    fireEvent.click(securityLink);

    const getStartedLinks = screen.getAllByRole('link', { name: /get started/i });
    fireEvent.click(getStartedLinks[0]);
  });
});
