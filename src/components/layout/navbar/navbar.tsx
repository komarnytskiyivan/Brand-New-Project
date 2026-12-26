import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Features', href: '/features' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Dashboard', href: '/dashboard' },
];

export interface NavbarProps {
  onThemeToggle: () => void;
  isDark: boolean;
}

export function Navbar({ onThemeToggle, isDark }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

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

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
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
            <Link
              to="/contact"
              className="shrink-0 px-5 py-2.5 rounded-full bg-brand-700 text-white text-sm font-semibold hover:bg-brand-800 transition-colors shadow-lg shadow-brand-700/25 hover:shadow-brand-800/40"
            >
              Get Started
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onThemeToggle}
              className="p-3 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              className="md:hidden p-3 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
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
        className={`md:hidden border-t border-white/5 bg-slate-950/95 backdrop-blur-md px-4 pb-6 overflow-y-auto max-h-[70vh] transition-all duration-300 ${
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
