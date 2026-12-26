import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Contact from './contact';

describe('Contact', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('renders the contact form', () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );

    expect(screen.getByText(/get in touch/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/company/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });

  it('shows email and contact info', () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );

    expect(screen.getByText(/hello@aether.dev/i)).toBeInTheDocument();
    expect(screen.getByText(/response time/i)).toBeInTheDocument();
  });

  it('submits the form and shows success state', async () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );

    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'jane@test.com' },
    });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello world' } });
    fireEvent.change(screen.getByLabelText(/company/i), { target: { value: 'Acme' } });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByText(/sending/i)).toBeInTheDocument();

    await waitFor(
      () => {
        expect(screen.getByText(/message sent/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    expect(screen.getByText(/thanks jane doe/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /back to home/i }));
  });

  it('submits with empty name and shows fallback', async () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'jane@test.com' },
    });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello' } });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(
      () => {
        expect(screen.getByText(/message sent/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    expect(screen.getByText(/thanks there/i)).toBeInTheDocument();
  });
});
