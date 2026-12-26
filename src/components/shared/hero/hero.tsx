import { ArrowRight, Rocket, Zap, ShieldCheck, Users, TrendingUp } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.15),transparent_50%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="lg:w-1/2">
            <div
              style={{ animation: 'fadeUp 0.6s ease-out forwards' }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-medium uppercase tracking-wider mb-6"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              v2.0.0 is live
            </div>

            <h1
              style={{ animation: 'fadeUp 0.6s ease-out forwards', animationDelay: '0.1s' }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 tracking-tight"
            >
              Build what matters.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-white to-purple-400">
                Ship faster.
              </span>
            </h1>

            <p
              style={{ animation: 'fadeUp 0.6s ease-out forwards', animationDelay: '0.2s' }}
              className="text-lg lg:text-xl text-slate-400 max-w-xl mb-8 leading-relaxed"
            >
              The modern platform for teams that move fast. Design, deploy, and scale your next
              product with AI-powered infrastructure and zero-config deployments.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                style={{ animation: 'fadeUp 0.6s ease-out forwards', animationDelay: '0.3s' }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-700 text-white text-lg font-semibold shadow-xl shadow-brand-700/30 hover:bg-brand-800 hover:shadow-brand-800/50 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Get started <ArrowRight className="w-5 h-5" />
              </button>

              <button
                style={{ animation: 'fadeUp 0.6s ease-out forwards', animationDelay: '0.3s' }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 text-white text-lg font-semibold border border-white/10 hover:bg-white/5 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Rocket className="w-5 h-5" /> View demo
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 relative hidden lg:block">
            <div className="relative z-10">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-purple-600/20 rounded-3xl blur-2xl transform scale-110" />
              <div className="relative rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-lg p-1 shadow-2xl overflow-hidden">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div
                      key={i}
                      className={`h-32 rounded-lg border border-white/5 p-2 overflow-hidden relative ${
                        i % 3 === 0 ? 'col-span-2 row-span-2' : ''
                      } ${i === 4 ? 'bg-brand-500/20 border-brand-500/30' : 'bg-white/5'}`}
                    >
                      <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-brand-400/60" />
                      <div className="h-full bg-gradient-to-br from-white/5 to-transparent" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 absolute bottom-8 left-8 right-8">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:-translate-y-4 transition-transform duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center text-brand-400 mb-3">
                    {i === 0 ? (
                      <Zap className="w-5 h-5" />
                    ) : i === 1 ? (
                      <ShieldCheck className="w-5 h-5" />
                    ) : i === 2 ? (
                      <Users className="w-5 h-5" />
                    ) : (
                      <TrendingUp className="w-5 h-5" />
                    )}
                  </div>
                  <div className="text-white font-semibold text-sm">
                    {i === 0
                      ? 'Zero config'
                      : i === 1
                        ? 'Enterprise security'
                        : i === 2
                          ? 'Team workspaces'
                          : 'Real-time analytics'}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {i === 0
                      ? 'Deploy in seconds'
                      : i === 1
                        ? 'SOC2 compliant'
                        : i === 2
                          ? 'Unlimited seats'
                          : 'Live dashboards'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
