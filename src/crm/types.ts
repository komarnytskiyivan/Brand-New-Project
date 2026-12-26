export type ContactStatus = 'lead' | 'active' | 'churned';

export interface Contact {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  status: ContactStatus;
  source: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactInput {
  name: string;
  email: string;
  company: string;
  phone: string;
  status: ContactStatus;
  source: string;
  notes: string;
}

export interface ContactStats {
  total: number;
  active: number;
  leads: number;
  churned: number;
}
