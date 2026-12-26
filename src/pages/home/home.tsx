import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero as HeroSection } from '@/components/shared/hero';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />

      <section className="py-16 sm:py-24 bg-gradient-to-b from-brand-500/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to launch?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of teams shipping faster with Aether.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand-700 text-white font-semibold shadow-xl shadow-brand-700/30 hover:bg-brand-800 hover:shadow-brand-800/50 transition-all transform hover:-translate-y-1 whitespace-nowrap"
          >
            Get started <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
