import { Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Toast } from '@/components/shared/toast';

export default function Layout() {
  const { toggleTheme, isDark } = useTheme();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-500 selection:text-slate-950">
      <Navbar onThemeToggle={toggleTheme} isDark={isDark} />
      <main className="flex-grow">
        <Outlet context={{ location }} />
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
