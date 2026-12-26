import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Users, ShieldCheck, Rocket, Contact } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Analytics', href: '/dashboard', icon: BarChart3 },
  { name: 'Team', href: '/dashboard', icon: Users },
  { name: 'Security', href: '/dashboard', icon: ShieldCheck },
  { name: 'CRM', href: '/crm', icon: Contact },
];

const metrics = [
  { label: 'Deployments', value: '1,240', change: '+12%', trend: 'up' },
  { label: 'Active Users', value: '45.2k', change: '+8%', trend: 'up' },
  { label: 'Uptime', value: '99.9%', change: '0%', trend: 'neutral' },
  { label: 'Revenue', value: '$84k', change: '+22%', trend: 'up' },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="pt-20 md:pt-0">
      <nav className="w-full border-b border-white/5 bg-slate-950/95 backdrop-blur-md md:fixed md:left-0 md:top-20 md:bottom-0 md:w-64 md:border-b-0 md:border-r">
        <div className="flex md:h-full md:flex-col px-4 py-4 md:p-6">
          <div className="flex items-center gap-2 mb-4 md:mb-8 shrink-0">
            <div className="w-8 h-8 rounded-xl bg-brand-700 flex items-center justify-center text-white font-bold">
              Z
            </div>
            <span className="text-lg font-bold text-white">Aether</span>
          </div>
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible -mx-4 px-4 md:mx-0 md:px-0">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => navigate(item.href)}
                className="flex shrink-0 items-center gap-3 whitespace-nowrap px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => navigate('/contact')}
              className="flex shrink-0 items-center gap-3 whitespace-nowrap px-4 py-3 rounded-xl text-brand-400 hover:bg-brand-500/10 transition-colors"
            >
              <Rocket className="w-5 h-5" />
              <span className="text-sm font-medium">Get Started</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="md:ml-64 min-h-screen p-4 sm:p-8 md:pt-24">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-slate-400 text-sm">
              Welcome back. Here's what's happening with your infrastructure.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-3 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center gap-2 text-sm">
              <span className="w-2 h-2 rounded-full bg-green-500" /> Online
            </button>
          </div>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="p-6 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm"
            >
              <div className="text-sm font-medium text-slate-400 mb-2">{m.label}</div>
              <div className="text-2xl font-bold text-white mb-1">{m.value}</div>
              <div className={`text-sm ${m.trend === 'up' ? 'text-green-400' : 'text-slate-400'}`}>
                {m.change}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-4">Recent activity</h3>
            <div className="space-y-4">
              {[
                { user: 'Sarah Chen', action: 'deployed to production', time: '2m ago' },
                { user: 'Marcus Reed', action: 'created new workspace', time: '15m ago' },
                { user: 'Elena Vasquez', action: 'updated DNS records', time: '1h ago' },
                { user: 'David Park', action: 'invited 3 team members', time: '3h ago' },
              ].map((item) => (
                <div key={item.user} className="flex items-center gap-4 text-sm">
                  <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white">{item.user}</div>
                    <div className="text-slate-400 text-xs">{item.action}</div>
                  </div>
                  <div className="text-slate-400 text-xs">{item.time}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-4">Quick actions</h3>
            <div className="space-y-3">
              {[
                { label: 'New deployment', icon: Rocket },
                { label: 'Invite team member', icon: Users },
                { label: 'View analytics', icon: BarChart3 },
                { label: 'Security audit', icon: ShieldCheck },
              ].map((item) => (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm hover:bg-white/10 hover:text-white transition-colors"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
