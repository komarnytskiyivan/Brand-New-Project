import { Zap, Layers, Cpu, Globe, Activity, Shield } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Instant deploys',
    desc: 'Push to production in seconds with zero-config CI/CD and global edge delivery.',
  },
  {
    icon: Layers,
    title: 'Modular design',
    desc: 'Composable building blocks that adapt to your workflow, not the other way around.',
  },
  {
    icon: Cpu,
    title: 'AI-native infrastructure',
    desc: 'Smart autoscaling and predictive capacity planning powered by machine learning.',
  },
  {
    icon: Globe,
    title: 'Global edge network',
    desc: 'Your content served from 300+ points of presence with sub-50ms latency worldwide.',
  },
  {
    icon: Activity,
    title: 'Real-time insights',
    desc: 'Live analytics and observability so you know exactly how your app performs.',
  },
  {
    icon: Shield,
    title: 'Security by default',
    desc: 'SOC2 Type II compliance, end-to-end encryption, and automated threat detection.',
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="pt-24 pb-16 sm:pt-24 sm:pb-24 bg-white/5 border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything you need to ship
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Powerful infrastructure designed for modern teams that want to focus on product, not
            ops.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm hover:border-brand-500/50 hover:-translate-y-8 transition-transform duration-200 transition-colors group"
            >
              <div
                className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400 mb-6 group-hover:bg-brand-500/20 transition-colors"
                data-testid="feature-icon"
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
