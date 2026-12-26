import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Contact, ContactInput, ContactStats } from './types';

const STORAGE_KEY = 'aether.crm.contacts';

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function createSeedContacts(now: number): Contact[] {
  const iso = (minutesAgo: number) => new Date(now - minutesAgo * 60_000).toISOString();

  return [
    {
      id: 'seed-1',
      name: 'Alice Johnson',
      email: 'alice@acme.io',
      company: 'Acme Corp',
      phone: '+1 (555) 010-1001',
      status: 'active',
      source: 'Referral',
      notes: 'Interested in the enterprise plan.',
      createdAt: iso(120),
      updatedAt: iso(18),
    },
    {
      id: 'seed-2',
      name: 'Marcus Reed',
      email: 'marcus@northwind.dev',
      company: 'Northwind',
      phone: '+1 (555) 010-1002',
      status: 'lead',
      source: 'Website',
      notes: 'Downloaded the pricing sheet.',
      createdAt: iso(90),
      updatedAt: iso(90),
    },
    {
      id: 'seed-3',
      name: 'Elena Vasquez',
      email: 'elena@globex.com',
      company: 'Globex',
      phone: '+1 (555) 010-1003',
      status: 'active',
      source: 'Event',
      notes: 'Runs a 12-person sales team.',
      createdAt: iso(400),
      updatedAt: iso(120),
    },
    {
      id: 'seed-4',
      name: 'David Park',
      email: 'david@initech.io',
      company: 'Initech',
      phone: '+1 (555) 010-1004',
      status: 'churned',
      source: 'Outbound',
      notes: 'Cancelled after the pilot.',
      createdAt: iso(1000),
      updatedAt: iso(300),
    },
    {
      id: 'seed-5',
      name: 'Sofia Martinez',
      email: 'sofia@umbrella.co',
      company: 'Umbrella',
      phone: '+1 (555) 010-1005',
      status: 'lead',
      source: 'Referral',
      notes: 'Wants a demo for her team.',
      createdAt: iso(60),
      updatedAt: iso(6),
    },
  ];
}

function readContacts(): Contact[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedContacts(Date.now());
    const parsed = JSON.parse(raw) as Contact[];
    return Array.isArray(parsed) ? parsed : createSeedContacts(Date.now());
  } catch {
    return createSeedContacts(Date.now());
  }
}

interface ContactsContextValue {
  contacts: Contact[];
  stats: ContactStats;
  addContact: (input: ContactInput) => void;
  updateContact: (id: string, input: ContactInput) => void;
  deleteContact: (id: string) => void;
}

const ContactsContext = createContext<ContactsContextValue | null>(null);

export function ContactsProvider({ children }: { children: ReactNode }) {
  const [contacts, setContacts] = useState<Contact[]>(readContacts);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    } catch {
      return;
    }
  }, [contacts]);

  const addContact = useCallback((input: ContactInput) => {
    const now = new Date().toISOString();
    const contact: Contact = { ...input, id: createId(), createdAt: now, updatedAt: now };
    setContacts((prev) => [contact, ...prev]);
  }, []);

  const updateContact = useCallback((id: string, input: ContactInput) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === id ? { ...contact, ...input, updatedAt: new Date().toISOString() } : contact
      )
    );
  }, []);

  const deleteContact = useCallback((id: string) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  }, []);

  const stats = useMemo<ContactStats>(
    () => ({
      total: contacts.length,
      active: contacts.filter((contact) => contact.status === 'active').length,
      leads: contacts.filter((contact) => contact.status === 'lead').length,
      churned: contacts.filter((contact) => contact.status === 'churned').length,
    }),
    [contacts]
  );

  const value = useMemo<ContactsContextValue>(
    () => ({ contacts, stats, addContact, updateContact, deleteContact }),
    [contacts, stats, addContact, updateContact, deleteContact]
  );

  return <ContactsContext.Provider value={value}>{children}</ContactsContext.Provider>;
}

export function useContacts(): ContactsContextValue {
  const context = useContext(ContactsContext);
  if (!context) throw new Error('useContacts must be used within a ContactsProvider');
  return context;
}
