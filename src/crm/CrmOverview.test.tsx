import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ContactsProvider } from './ContactsContext';
import CrmOverview from './pages/CrmOverview';

const renderOverview = () =>
  render(
    <ContactsProvider>
      <MemoryRouter>
        <CrmOverview />
      </MemoryRouter>
    </ContactsProvider>
  );

describe('CrmOverview', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it('renders the pipeline and recent contacts', () => {
    renderOverview();

    expect(screen.getByRole('heading', { name: 'CRM' })).toBeInTheDocument();
    expect(screen.getByText('Total contacts')).toBeInTheDocument();
    expect(screen.getByText('Active customers')).toBeInTheDocument();
    expect(screen.getByText('Open leads')).toBeInTheDocument();
    expect(screen.getAllByText('Churned').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Pipeline')).toBeInTheDocument();
    expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
    expect(screen.getByText('Marcus Reed')).toBeInTheDocument();
  });
});
