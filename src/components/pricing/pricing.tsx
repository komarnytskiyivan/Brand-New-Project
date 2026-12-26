import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    desc: 'For hobbyists and side projects.',
    features: ['5 projects', '10GB bandwidth', 'Community support', 'Basic analytics'],
    popular: false,
    cta: 'Get started',
  },
  {
    name: 'Pro',
    price: '$29',
    desc: 'For growing teams and startups.',
    features: [
      'Unlimited projects',
      '100GB bandwidth',
      'Priority support',
      'Advanced analytics',
      'Custom domains',
    ],
    popular: true,
    cta: 'Start free trial',
  },
  {
    name: 'Enterprise',
    price: '$99',
    desc: 'For scale and compliance needs.',
    features: [
      'Everything in Pro',
      'Unlimited bandwidth',
      'Dedicated support',
      'SOC2 compliance',
      'SSO & RBAC',
      'SLA guarantee',
    ],
    popular: false,
    cta: 'Contact sales',
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="pt-24 pb-16 sm:pt-24 sm:pb-24 bg-slate-950 border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-slate-400">No hidden fees. Cancel anytime.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-6 sm:p-8 flex flex-col ${plan.popular ? 'border-brand-500 bg-brand-500/10 relative' : 'border-white/10 bg-white/5'} hover:-translate-y-8 transition-transform duration-200 transition-all`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-500 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg shadow-brand-500/40">
                  Most popular
                </div>
              )}
              <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-slate-400 text-sm">/mo</span>
              </div>
              <p className="text-slate-400 text-sm mb-8">{plan.desc}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-brand-500" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? 'bg-brand-700 text-white hover:bg-brand-800 shadow-xl shadow-brand-700/40'
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
