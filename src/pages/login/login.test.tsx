import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, type InitialEntry } from 'react-router-dom';
import { AuthProvider, USERS_KEY, hashPassword } from '@/auth';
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
  beforeEach(async () => {
    vi.clearAllMocks();
    window.localStorage.clear();
    const salt = 'testsalt';
    const hash = await hashPassword('password123', salt);
    window.localStorage.setItem(
      USERS_KEY,
      JSON.stringify([
        { id: 'u1', name: 'Test User', email: 'test@example.com', salt, passwordHash: hash },
      ])
    );
  });

  it('renders the sign in form', () => {
    renderLogin();

    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /create one/i })).toBeInTheDocument();
  });

  it('redirects to the intended destination after signing in', async () => {
    renderLogin({ pathname: '/login', state: { from: { pathname: '/crm/contacts' } } });

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText('CRM contacts page')).toBeInTheDocument();
    });
  });

  it('redirects to the dashboard after signing in without a redirect target', async () => {
    renderLogin();

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: 'password123' } });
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
