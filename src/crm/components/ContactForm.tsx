import { useState, type FormEvent } from 'react';
import type { Contact, ContactInput, ContactStatus } from '../types';

const EMPTY_FORM: ContactInput = {
  name: '',
  email: '',
  company: '',
  phone: '',
  status: 'lead',
  source: 'Website',
  notes: '',
};

const STATUSES: { value: ContactStatus; label: string }[] = [
  { value: 'lead', label: 'Lead' },
  { value: 'active', label: 'Active' },
  { value: 'churned', label: 'Churned' },
];

const SOURCES = ['Website', 'Referral', 'Outbound', 'Event', 'Partner', 'Other'];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

interface ContactFormProps {
  initial?: Contact;
  onSubmit: (input: ContactInput) => void;
  onCancel: () => void;
}

export function ContactForm({ initial, onSubmit, onCancel }: ContactFormProps) {
  const [values, setValues] = useState<ContactInput>(
    initial
      ? {
          name: initial.name,
          email: initial.email,
          company: initial.company,
          phone: initial.phone,
          status: initial.status,
          source: initial.source,
          notes: initial.notes,
        }
      : EMPTY_FORM
  );
  const [error, setError] = useState('');

  const update = (field: keyof ContactInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!values.name.trim()) {
      setError('Name is required.');
      return;
    }

    if (!values.email.trim()) {
      setError('Email is required.');
      return;
    }

    if (!isValidEmail(values.email.trim())) {
      setError('Enter a valid email address.');
      return;
    }

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      phone: values.phone.trim(),
      status: values.status,
      source: values.source,
      notes: values.notes.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="contact-name" className="block text-sm font-medium text-slate-300">
            Full name
          </label>
          <input
            id="contact-name"
            type="text"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            placeholder="Jane Doe"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-email" className="block text-sm font-medium text-slate-300">
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder="jane@company.com"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-company" className="block text-sm font-medium text-slate-300">
            Company
          </label>
          <input
            id="contact-company"
            type="text"
            value={values.company}
            onChange={(event) => update('company', event.target.value)}
            placeholder="Acme Inc."
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-300">
            Phone
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-status" className="block text-sm font-medium text-slate-300">
            Status
          </label>
          <select
            id="contact-status"
            value={values.status}
            onChange={(event) => update('status', event.target.value as ContactStatus)}
            className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          >
            {STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-source" className="block text-sm font-medium text-slate-300">
            Source
          </label>
          <select
            id="contact-source"
            value={values.source}
            onChange={(event) => update('source', event.target.value)}
            className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          >
            {SOURCES.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-notes" className="block text-sm font-medium text-slate-300">
          Notes
        </label>
        <textarea
          id="contact-notes"
          rows={3}
          value={values.notes}
          onChange={(event) => update('notes', event.target.value)}
          placeholder="Add context about this contact..."
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {error}
        </div>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/30 transition-colors hover:bg-brand-800"
        >
          {initial ? 'Save changes' : 'Add contact'}
        </button>
      </div>
    </form>
  );
}
