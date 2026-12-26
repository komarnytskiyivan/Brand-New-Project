import { Mail, X, GitBranch, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
              Z
            </div>
            <span className="text-xl font-bold text-white">Aether</span>
          </div>
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Aether Labs. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-full sm:gap-6 md:w-auto">
            <a
              href="#"
              className="p-3 rounded-lg text-slate-400 hover:text-white transition-colors"
              aria-label="X"
            >
              <X className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-3 rounded-lg text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <GitBranch className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-3 rounded-lg text-slate-400 hover:text-white transition-colors"
              aria-label="Website"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
            <a
              href="mailto:hello@aether.dev"
              className="p-3 rounded-lg text-slate-400 hover:text-brand-400 transition-colors flex items-center gap-1 text-sm"
            >
              <Mail className="w-4 h-4" /> hello@aether.dev
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
