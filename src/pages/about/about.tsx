import { Link } from 'react-router-dom';
import { ArrowRight, Users, ShieldCheck, Layers, Globe, Zap } from 'lucide-react';

const stats = [
  { value: '500+', label: 'Teams launched' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '300+', label: 'Edge locations' },
  { value: '24/7', label: 'Expert support' },
];

const features = [
  {
    icon: Users,
    title: 'Built for teams',
    desc: 'Workspaces, role-based access, and real-time collaboration so your entire team moves together.',
  },
  {
    icon: ShieldCheck,
    title: 'Security first',
    desc: 'SOC2 Type II compliance, end-to-end encryption, and automated threat detection out of the box.',
  },
  {
    icon: Layers,
    title: 'Modular architecture',
    desc: 'Composable building blocks that adapt to your workflow, not the other way around.',
  },
  {
    icon: Globe,
    title: 'Global edge network',
    desc: 'Your content served from 300+ points of presence with sub-50ms latency worldwide.',
  },
  {
    icon: Zap,
    title: 'Instant deploys',
    desc: 'Push to production in seconds with zero-config CI/CD and global edge delivery.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen">
      <section className="pt-24 pb-16 sm:pt-24 sm:pb-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Built for teams that ship
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Aether was created because we were tired of infrastructure that slows you down. We
              built a platform that gets out of your way so you can focus on what matters: your
              product.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400 shrink-0">
                    <f.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-6 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm"
                >
                  <div className="text-3xl font-bold text-brand-400 mb-1">{s.value}</div>
                  <div className="text-sm text-slate-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-brand-500/20 bg-brand-500/5 p-6 sm:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to build something great?
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Join thousands of teams already shipping faster with Aether.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand-700 text-white font-semibold shadow-xl shadow-brand-700/30 hover:bg-brand-800 hover:shadow-brand-800/50 transition-all transform hover:-translate-y-1 whitespace-nowrap"
            >
              Talk to us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
