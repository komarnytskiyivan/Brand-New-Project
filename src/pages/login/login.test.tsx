import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, type InitialEntry } from 'react-router-dom';
import { AuthProvider } from '@/auth';
import Login from './login';

const renderLogin = (entry: InitialEntry = '/login') =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={[entry]}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<h1>Dashboard page</h1>} />
          <Route path="/crm/contacts" element={<h1>CRM contacts page</h1>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

describe('Login', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it('renders the sign in form and demo credentials', () => {
    renderLogin();

    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByText(/demo@aether\.dev/i)).toBeInTheDocument();
    expect(screen.getByText(/demo1234/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /create one/i })).toBeInTheDocument();
  });

  it('redirects to the intended destination after signing in with the demo account', async () => {
    renderLogin({ pathname: '/login', state: { from: { pathname: '/crm/contacts' } } });

    fireEvent.click(screen.getByRole('button', { name: /use demo/i }));
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText('CRM contacts page')).toBeInTheDocument();
    });
  });

  it('redirects to the dashboard after signing in without a redirect target', async () => {
    renderLogin();

    fireEvent.click(screen.getByRole('button', { name: /use demo/i }));
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText('Dashboard page')).toBeInTheDocument();
    });
  });

  it('shows an error for invalid credentials', async () => {
    renderLogin();

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'someone@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: 'wrongpass' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Invalid email or password.');
    });
  });

  it('requires an email and password', async () => {
    renderLogin();

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('Email and password are required.');
  });
});
