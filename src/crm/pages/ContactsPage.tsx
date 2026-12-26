import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useContacts } from '../ContactsContext';
import type { Contact, ContactInput, ContactStatus } from '../types';
import { ContactForm } from '../components/ContactForm';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { formatDate, getInitials } from '../utils';

type StatusFilter = 'all' | ContactStatus;

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'lead', label: 'Leads' },
  { value: 'active', label: 'Active' },
  { value: 'churned', label: 'Churned' },
];

function notify(type: 'success' | 'error' | 'info', title: string, message?: string) {
  const toast = (window as unknown as { __toast?: (...args: unknown[]) => void }).__toast;
  toast?.(type, title, message);
}

export default function ContactsPage() {
  const { contacts, addContact, updateContact, deleteContact } = useContacts();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<Contact | null>(null);
  const [deleting, setDeleting] = useState<Contact | null>(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return contacts
      .filter((contact) => {
        if (statusFilter !== 'all' && contact.status !== statusFilter) return false;
        if (!query) return true;
        return [contact.name, contact.email, contact.company, contact.phone]
          .join(' ')
          .toLowerCase()
          .includes(query);
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [contacts, search, statusFilter]);

  const openCreate = () => {
    setEditing(null);
    setIsFormOpen(true);
  };

  const openEdit = (contact: Contact) => {
    setEditing(contact);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditing(null);
  };

  const handleSubmit = (input: ContactInput) => {
    if (editing) {
      updateContact(editing.id, input);
      notify('success', 'Contact updated', `${input.name} was updated.`);
    } else {
      addContact(input);
      notify('success', 'Contact added', `${input.name} was added to your CRM.`);
    }
    closeForm();
  };

  const confirmDelete = () => {
    if (!deleting) return;
    deleteContact(deleting.id);
    notify('success', 'Contact deleted', `${deleting.name} was removed.`);
    setDeleting(null);
  };

  const hasFilters = search.trim() !== '' || statusFilter !== 'all';

  return (
    <div>
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">Contacts</h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage your leads and customers in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/30 transition-all hover:bg-brand-800"
        >
          <Plus className="h-4 w-4" />
          Add contact
        </button>
      </header>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search contacts..."
            aria-label="Search contacts"
            className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="status-filter" className="text-sm font-medium text-slate-400">
            Status
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
            className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          >
            {STATUS_FILTERS.map((filter) => (
              <option key={filter.value} value={filter.value}>
                {filter.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4 text-sm text-slate-400">
        Showing {filtered.length} of {contacts.length} contacts
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-slate-400">
              <Search className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-semibold text-white">
              {contacts.length === 0 ? 'No contacts yet' : 'No contacts match your filters'}
            </h2>
            <p className="mt-2 max-w-sm text-sm text-slate-400">
              {contacts.length === 0
                ? 'Add your first contact to start building your pipeline.'
                : 'Try a different search term or status filter.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setStatusFilter('all');
                  }}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  Clear filters
                </button>
              )}
              <button
                type="button"
                onClick={openCreate}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                <Plus className="h-4 w-4" />
                Add contact
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-left">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
                  <th scope="col" className="px-6 py-3 font-medium">
                    Contact
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Company
                  </th>
                  <th scope="col" className="hidden px-6 py-3 font-medium md:table-cell">
                    Phone
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Status
                  </th>
                  <th scope="col" className="hidden px-6 py-3 font-medium lg:table-cell">
                    Source
                  </th>
                  <th scope="col" className="hidden px-6 py-3 font-medium xl:table-cell">
                    Last updated
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((contact) => (
                  <tr key={contact.id} className="transition-colors hover:bg-white/5">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-sm font-semibold text-brand-300">
                          {getInitials(contact.name)}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-white">
                            {contact.name}
                          </div>
                          <div className="truncate text-xs text-slate-400">{contact.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300">{contact.company || '—'}</td>
                    <td className="hidden px-6 py-4 text-sm text-slate-300 md:table-cell">
                      {contact.phone || '—'}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={contact.status} />
                    </td>
                    <td className="hidden px-6 py-4 text-sm text-slate-400 lg:table-cell">
                      {contact.source}
                    </td>
                    <td className="hidden px-6 py-4 text-sm text-slate-400 xl:table-cell">
                      {formatDate(contact.updatedAt)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(contact)}
                          aria-label={`Edit ${contact.name}`}
                          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(contact)}
                          aria-label={`Delete ${contact.name}`}
                          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={isFormOpen} onClose={closeForm} title={editing ? 'Edit contact' : 'Add contact'}>
        <ContactForm
          key={editing?.id ?? 'new'}
          initial={editing ?? undefined}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      </Modal>

      <Modal open={Boolean(deleting)} onClose={() => setDeleting(null)} title="Delete contact">
        <p className="text-sm text-slate-400">
          Are you sure you want to delete{' '}
          <span className="font-medium text-white">{deleting?.name}</span>? This action cannot be
          undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setDeleting(null)}
            className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}
