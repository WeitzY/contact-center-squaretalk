export interface Interaction {
  id: number;
  contact_id: number;
  type: 'call' | 'email' | 'note';
  timestamp: string;
  note: string;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  created_at: string;
  updated_at: string;
  interactions?: Interaction[];
}

export interface ContactsState {
  contacts: Contact[];
  selectedContact: Contact | null;
  loading: boolean;
  paginating: boolean; // Loading state for page changes only
  error: string | null;
  currentPage: number;
  lastPage: number;
  total: number;
  perPage: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
}

export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface PaginationLinkItem {
  url: string | null;
  label: string;
  active: boolean;
}

export interface PaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  links: PaginationLinkItem[];
  path: string;
  per_page: number;
  to: number | null;
  total: number;
}

export interface PaginatedResponse {
  data: Contact[];
  links: PaginationLinks;
  meta: PaginationMeta;
}