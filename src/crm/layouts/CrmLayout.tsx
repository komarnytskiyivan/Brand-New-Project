import { LayoutDashboard, Contact, LogOut } from 'lucide-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/auth';
import { Toast } from '@/components/shared/toast';
import { ContactsProvider } from '../ContactsContext';
import { getInitials } from '../utils';

const navItems = [
  { name: 'Overview', href: '/crm', icon: LayoutDashboard },
  { name: 'Contacts', href: '/crm/contacts', icon: Contact },
];

export function CrmLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950">
      <Toast />
      <div className="flex flex-col md:flex-row">
        <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-slate-900/50 md:w-64 md:border-b-0 md:border-r md:sticky md:top-0 md:min-h-screen">
          <div className="flex items-center justify-between gap-4 px-4 py-4 md:p-6">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-blue-600 text-sm font-bold text-white">
                Z
              </div>
              <div>
                <div className="text-sm font-bold text-white">Aether</div>
                <div className="text-xs text-slate-400">CRM</div>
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

          <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:px-4 md:pb-6">
            {navItems.map((item) => {
              const active =
                item.href === '/crm'
                  ? location.pathname === '/crm'
                  : location.pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors md:w-full ${
                    active
                      ? 'bg-brand-500/10 text-brand-300'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto hidden border-t border-white/10 p-4 md:block">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-sm font-semibold text-brand-300">
                {getInitials(user.name)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium text-white">{user.name}</div>
                <div className="truncate text-xs text-slate-400">{user.email}</div>
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <ContactsProvider>
            <Outlet />
          </ContactsProvider>
        </main>
      </div>
    </div>
  );
}
