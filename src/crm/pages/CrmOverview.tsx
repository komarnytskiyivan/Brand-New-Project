import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, UserPlus } from 'lucide-react';
import { useContacts } from '../ContactsContext';
import { StatusBadge } from '../components/StatusBadge';
import { getInitials, timeAgo } from '../utils';

const STATUS_COLORS: Record<string, string> = {
  lead: 'bg-brand-500',
  active: 'bg-green-500',
  churned: 'bg-red-500',
};

export default function CrmOverview() {
  const { contacts, stats } = useContacts();
  const navigate = useNavigate();

  const recent = useMemo(
    () => [...contacts].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5),
    [contacts]
  );

  const total = Math.max(stats.total, 1);
  const segments = [
    { key: 'lead', label: 'Leads', value: stats.leads, color: STATUS_COLORS.lead },
    { key: 'active', label: 'Active', value: stats.active, color: STATUS_COLORS.active },
    { key: 'churned', label: 'Churned', value: stats.churned, color: STATUS_COLORS.churned },
  ];

  return (
    <div>
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">CRM</h1>
          <p className="mt-1 text-sm text-slate-400">
            Track leads, customers, and churn in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/crm/contacts')}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/30 transition-all hover:bg-brand-800"
        >
          <Plus className="h-4 w-4" />
          Add contact
        </button>
      </header>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-sm">
          <div className="text-sm font-medium text-slate-400">Total contacts</div>
          <div className="mt-2 text-3xl font-bold text-white">{stats.total}</div>
          <div className="mt-1 text-xs text-slate-500">Across all statuses</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-sm">
          <div className="text-sm font-medium text-slate-400">Active customers</div>
          <div className="mt-2 text-3xl font-bold text-white">{stats.active}</div>
          <div className="mt-1 text-xs text-green-400">
            {stats.total > 0
              ? `${Math.round((stats.active / total) * 100)}% of contacts`
              : 'No contacts yet'}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-sm">
          <div className="text-sm font-medium text-slate-400">Open leads</div>
          <div className="mt-2 text-3xl font-bold text-white">{stats.leads}</div>
          <div className="mt-1 text-xs text-brand-400">Awaiting follow-up</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-sm">
          <div className="text-sm font-medium text-slate-400">Churned</div>
          <div className="mt-2 text-3xl font-bold text-white">{stats.churned}</div>
          <div className="mt-1 text-xs text-red-400">
            {stats.total > 0
              ? `${Math.round((stats.churned / total) * 100)}% of contacts`
              : 'No contacts yet'}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-sm lg:col-span-1">
          <h2 className="text-lg font-semibold text-white">Pipeline</h2>
          <p className="mt-1 text-sm text-slate-400">Contacts by status</p>

          <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-white/5">
            {segments.map((segment) => (
              <div
                key={segment.key}
                style={{ width: `${(segment.value / total) * 100}%` }}
                className={`h-full ${segment.color}`}
                title={`${segment.label}: ${segment.value}`}
              />
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {segments.map((segment) => (
              <div key={segment.key} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${segment.color}`} />
                  <span className="text-sm text-slate-400">{segment.label}</span>
                </div>
                <span className="text-sm font-semibold text-white">{segment.value}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigate('/crm/contacts')}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            View all contacts
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Recent activity</h2>
              <p className="mt-1 text-sm text-slate-400">Latest updates across your contacts</p>
            </div>
            <UserPlus className="h-5 w-5 text-slate-500" />
          </div>

          <div className="mt-6 divide-y divide-white/5">
            {recent.map((contact) => (
              <div key={contact.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-sm font-semibold text-brand-300">
                  {getInitials(contact.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-white">{contact.name}</div>
                  <div className="truncate text-xs text-slate-400">
                    {contact.company || 'No company'} · updated {timeAgo(contact.updatedAt)}
                  </div>
                </div>
                <StatusBadge status={contact.status} />
              </div>
            ))}
          </div>

          {recent.length === 0 && (
            <div className="py-10 text-center text-sm text-slate-400">
              No contacts yet. Add your first contact to get started.
            </div>
          )}

          <button
            type="button"
            onClick={() => navigate('/crm/contacts')}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 transition-colors hover:text-brand-300"
          >
            Manage contacts
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
