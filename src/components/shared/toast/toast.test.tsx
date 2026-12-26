import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { act } from 'react';
import { Toast } from '@/components/shared/toast';

describe('Toast', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('renders no toasts initially', () => {
    render(<Toast />);

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('shows a success toast when __toast is called', () => {
    render(<Toast />);

    act(() => {
      (window as unknown as { __toast: (t: string, title: string, msg?: string) => void }).__toast(
        'success',
        'Success!',
        'Operation completed'
      );
    });

    expect(screen.getByText('Success!')).toBeInTheDocument();
    expect(screen.getByText('Operation completed')).toBeInTheDocument();
  });

  it('shows an error toast', () => {
    render(<Toast />);

    act(() => {
      (window as unknown as { __toast: (t: string, title: string, msg?: string) => void }).__toast(
        'error',
        'Error!',
        'Something went wrong'
      );
    });

    expect(screen.getByText('Error!')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('shows an info toast', () => {
    render(<Toast />);

    act(() => {
      (window as unknown as { __toast: (t: string, title: string, msg?: string) => void }).__toast(
        'info',
        'Info!',
        'Just so you know'
      );
    });

    expect(screen.getByText('Info!')).toBeInTheDocument();
    expect(screen.getByText('Just so you know')).toBeInTheDocument();
  });

  it('dismisses a toast when the X button is clicked', () => {
    render(<Toast />);

    act(() => {
      (window as unknown as { __toast: (t: string, title: string, msg?: string) => void }).__toast(
        'success',
        'Dismiss me!',
        'Bye'
      );
    });

    expect(screen.getByText('Dismiss me!')).toBeInTheDocument();

    const dismissButton = screen.getByRole('button', { name: /dismiss toast/i });
    fireEvent.click(dismissButton);

    expect(screen.queryByText('Dismiss me!')).not.toBeInTheDocument();
  });

  it('auto-dismisses a toast after 5 seconds', () => {
    vi.useFakeTimers();

    render(<Toast />);

    act(() => {
      (window as unknown as { __toast: (t: string, title: string, msg?: string) => void }).__toast(
        'success',
        'Temp toast',
        'Going away'
      );
    });

    expect(screen.getByText('Temp toast')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.queryByText('Temp toast')).not.toBeInTheDocument();

    vi.useRealTimers();
  });
});
