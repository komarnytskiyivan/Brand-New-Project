import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowRight, Send } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof ContactFormData
  ) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      (
        window as unknown as { __toast?: (t: string, title: string, msg?: string) => void }
      ).__toast?.('success', 'Message sent', "We'll get back to you within 24 hours.");
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="max-w-md w-full px-4 sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-lg p-6 sm:p-12 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 mx-auto mb-6">
              <Send className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Message sent!</h2>
            <p className="text-slate-400 mb-8">
              Thanks {formData.name || 'there'} — we’ve received your message and will be in touch
              soon.
            </p>
            <Link
              to="/"
              onClick={() => navigate('/')}
              className="px-6 py-3 rounded-xl bg-brand-700 text-white font-semibold hover:bg-brand-800 transition-colors"
            >
              Back to home
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="pt-24 pb-16 sm:pt-24 sm:pb-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get in touch</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Have questions about pricing, enterprise plans, or just want to say hello? We'd love
              to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="space-y-4">
                <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  value={formData.name}
                  onChange={(e) => handleChange(e, 'name')}
                  placeholder="Jane Doe"
                  required
                />
              </div>

              <div className="space-y-4">
                <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  value={formData.email}
                  onChange={(e) => handleChange(e, 'email')}
                  placeholder="jane@company.com"
                  required
                />
              </div>

              <div className="space-y-4">
                <label htmlFor="company" className="block text-sm font-medium text-slate-300">
                  Company
                </label>
                <input
                  id="company"
                  type="text"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  value={formData.company}
                  onChange={(e) => handleChange(e, 'company')}
                  placeholder="Acme Inc."
                />
              </div>

              <div className="space-y-4">
                <label htmlFor="message" className="block text-sm font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  value={formData.message}
                  onChange={(e) => handleChange(e, 'message')}
                  placeholder="Tell us about your project..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-4 rounded-xl font-semibold transition-all disabled:opacity-50 ${
                  submitting
                    ? 'bg-slate-700 text-slate-400'
                    : 'bg-brand-700 text-white shadow-xl shadow-brand-700/30 hover:bg-brand-800 hover:shadow-brand-800/50'
                }`}
              >
                <span className="flex items-center justify-center gap-1 whitespace-nowrap">
                  {submitting ? 'Sending...' : 'Send message'}
                  {submitting ? null : <Send className="w-4 h-4" />}
                </span>
              </button>
            </form>

            <div className="space-y-8">
              <div className="p-6 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                    <p className="text-slate-400 text-sm">hello@aether.dev</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400 shrink-0">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Response time</h3>
                    <p className="text-slate-400 text-sm">We typically reply within 24 hours.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
