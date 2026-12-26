import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { ContactsProvider } from './ContactsContext';
import ContactsPage from './pages/ContactsPage';

const renderContacts = () =>
  render(
    <ContactsProvider>
      <ContactsPage />
    </ContactsProvider>
  );

describe('ContactsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it('renders seeded contacts and a result count', () => {
    renderContacts();

    expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
    expect(screen.getByText('Marcus Reed')).toBeInTheDocument();
    expect(screen.getByText('Elena Vasquez')).toBeInTheDocument();
    expect(screen.getByText('Showing 5 of 5 contacts')).toBeInTheDocument();
  });

  it('filters contacts by search term', () => {
    renderContacts();

    fireEvent.change(screen.getByLabelText('Search contacts'), {
      target: { value: 'acme' },
    });

    expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
    expect(screen.queryByText('Marcus Reed')).not.toBeInTheDocument();
    expect(screen.getByText('Showing 1 of 5 contacts')).toBeInTheDocument();
  });

  it('filters contacts by status', () => {
    renderContacts();

    fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'active' } });

    expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
    expect(screen.getByText('Elena Vasquez')).toBeInTheDocument();
    expect(screen.queryByText('Marcus Reed')).not.toBeInTheDocument();
    expect(screen.getByText('Showing 2 of 5 contacts')).toBeInTheDocument();
  });

  it('adds a contact and persists it', async () => {
    renderContacts();

    fireEvent.click(screen.getByRole('button', { name: 'Add contact' }));

    const dialog = screen.getByRole('dialog');
    fireEvent.change(within(dialog).getByLabelText(/full name/i), {
      target: { value: 'New Contact' },
    });
    fireEvent.change(within(dialog).getByLabelText(/email address/i), {
      target: { value: 'new@example.com' },
    });
    fireEvent.change(within(dialog).getByLabelText(/company/i), {
      target: { value: 'New Co' },
    });
    fireEvent.change(within(dialog).getByLabelText(/phone/i), {
      target: { value: '+1 (555) 000-0000' },
    });
    fireEvent.change(within(dialog).getByLabelText(/^status$/i), {
      target: { value: 'active' },
    });
    fireEvent.change(within(dialog).getByLabelText(/^source$/i), {
      target: { value: 'Partner' },
    });
    fireEvent.change(within(dialog).getByLabelText(/^notes$/i), {
      target: { value: 'New lead' },
    });

    fireEvent.click(within(dialog).getByRole('button', { name: /add contact/i }));

    await waitFor(() => {
      expect(screen.getByText('New Contact')).toBeInTheDocument();
    });

    expect(screen.getByText('Showing 6 of 6 contacts')).toBeInTheDocument();

    const stored = JSON.parse(window.localStorage.getItem('aether.crm.contacts') ?? '[]');
    expect(stored).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ email: 'new@example.com', company: 'New Co', status: 'active' }),
      ])
    );
  });

  it('validates required fields before submitting', () => {
    renderContacts();

    fireEvent.click(screen.getByRole('button', { name: 'Add contact' }));

    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: /add contact/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('Name is required.');
  });

  it('edits an existing contact', async () => {
    renderContacts();

    fireEvent.click(screen.getByRole('button', { name: 'Edit Alice Johnson' }));

    const dialog = screen.getByRole('dialog');
    fireEvent.change(within(dialog).getByLabelText(/full name/i), {
      target: { value: 'Alice Johnson-Smith' },
    });
    fireEvent.click(within(dialog).getByRole('button', { name: /save changes/i }));

    await waitFor(() => {
      expect(screen.getByText('Alice Johnson-Smith')).toBeInTheDocument();
    });

    expect(screen.queryByText('Alice Johnson')).not.toBeInTheDocument();
  });

  it('deletes a contact after confirmation', async () => {
    renderContacts();

    fireEvent.click(screen.getByRole('button', { name: 'Delete Alice Johnson' }));

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/Alice Johnson/)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Delete' }));

    await waitFor(() => {
      expect(screen.queryByText('Alice Johnson')).not.toBeInTheDocument();
    });

    expect(screen.getByText('Showing 4 of 4 contacts')).toBeInTheDocument();
  });
});
