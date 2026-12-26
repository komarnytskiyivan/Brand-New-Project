import type { ContactStatus } from '../types';

const LABELS: Record<ContactStatus, string> = {
  lead: 'Lead',
  active: 'Active',
  churned: 'Churned',
};

const STYLES: Record<ContactStatus, string> = {
  lead: 'border-brand-500/20 bg-brand-500/10 text-brand-300',
  active: 'border-green-500/20 bg-green-500/10 text-green-400',
  churned: 'border-red-500/20 bg-red-500/10 text-red-400',
};

export function StatusBadge({ status }: { status: ContactStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  );
}
