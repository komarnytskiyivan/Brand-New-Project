import type { ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  to?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  asChild = false,
  to,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      'bg-brand-700 text-white hover:bg-brand-800 shadow-xl shadow-brand-700/30 hover:shadow-brand-800/50',
    secondary: 'bg-white/5 text-white hover:bg-white/10 border border-white/10',
    outline: 'border border-white/20 text-white hover:bg-white/5',
    ghost: 'text-slate-400 hover:text-white hover:bg-white/5',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const classes = `inline-flex items-center justify-center rounded-xl font-semibold transition-all transform hover:-translate-y-1 ${variants[variant]} ${sizes[size]} ${className}`;

  if (asChild) {
    return (
      <Link className={classes} to={to ?? '#'} {...(props as Record<string, unknown>)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
