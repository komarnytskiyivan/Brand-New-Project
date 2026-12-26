import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Moon, Sun, LogOut } from 'lucide-react';
import { useAuthOptional } from '@/auth';
import { getInitials } from '@/crm/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Features', href: '/features' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'CRM', href: '/crm' },
];

export interface NavbarProps {
  onThemeToggle: () => void;
  isDark: boolean;
}

export function Navbar({ onThemeToggle, isDark }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuthOptional();
  const user = auth?.user ?? null;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    auth?.logout();
    navigate('/', { replace: true });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-brand-500/30">
              Z
            </div>
            <Link
              to="/"
              className="inline-flex items-center py-3 text-xl font-bold text-white tracking-tight truncate"
            >
              Aether
            </Link>
          </div>

          <div className="hidden xl:flex items-center gap-5 lg:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium text-slate-300 hover:text-white transition-colors ${
                  location.pathname === link.href && link.href !== '/' ? 'text-brand-400' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <div className="hidden items-center gap-2 md:flex">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/20 text-xs font-semibold text-brand-300">
                    {getInitials(user.name)}
                  </div>
                  <span className="max-w-[9rem] truncate text-xs font-medium text-slate-300">
                    {user.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Sign out"
                  className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white md:inline"
              >
                Sign in
              </Link>
            )}
            <button
              type="button"
              onClick={onThemeToggle}
              className="p-3 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              type="button"
              className="lg:hidden p-3 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`lg:hidden border-t border-white/5 bg-slate-950/95 backdrop-blur-md px-4 pb-6 overflow-y-auto max-h-[70vh] transition-all duration-300 ${
          open ? 'visible opacity-100' : 'hidden'
        }`}
      >
        <div className="flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-3 text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors ${
                location.pathname === link.href && link.href !== '/' ? 'text-brand-400' : ''
              }`}
            >
              {link.name}
            </Link>
          ))}

          {user ? (
            <div className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-300">
                  {getInitials(user.name)}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-white">{user.name}</div>
                  <div className="truncate text-xs text-slate-400">{user.email}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg px-3 py-3 text-base font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Sign in
            </Link>
          )}

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 px-5 py-3.5 rounded-xl bg-brand-700 text-white text-center text-base font-semibold hover:bg-brand-800 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
