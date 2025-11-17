import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEdit, FiTrash2, FiEye, FiSearch, FiUser, FiMail, FiPhone, FiBriefcase, FiMoreHorizontal } from 'react-icons/fi';
import type { Contact } from '../features/contacts/types';

interface ContactsListProps {
  contacts: Contact[];
  onSearch: (search: string) => void;
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
}

const ContactsList = ({ contacts, onSearch, onEdit, onDelete }: ContactsListProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-lg border border-border">
      {/* Search Bar */}
      <div className="border-b border-border p-4 bg-card">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <FiSearch className="text-muted-foreground" size={18} />
          </div>
          <input
            type="text"
            className="block w-full rounded-xl border border-input bg-background py-3 pl-10 pr-3 text-sm leading-5 text-foreground placeholder-muted-foreground shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring sm:text-base"
            placeholder="Search contacts by name, email, company, or phone..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
      </div>

      {/* Table (desktop) */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span className="flex items-center gap-2">
                  <FiUser className="text-muted-foreground/80" size={14} />
                  Name
                </span>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span className="flex items-center gap-2">
                  <FiMail className="text-muted-foreground/80" size={14} />
                  Email
                </span>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span className="flex items-center gap-2">
                  <FiPhone className="text-muted-foreground/80" size={14} />
                  Phone
                </span>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span className="flex items-center gap-2">
                  <FiBriefcase className="text-muted-foreground/80" size={14} />
                  Company
                </span>
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span className="flex items-center justify-end gap-2">
                  <FiMoreHorizontal className="text-muted-foreground/80" size={16} />
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {contacts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-muted-foreground">
                  No contacts found
                </td>
              </tr>
            ) : (
              contacts.map((contact) => (
                <tr key={contact.id} className="transition-colors hover:bg-accent/50">
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="text-sm font-semibold text-card-foreground">{contact.name}</div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="text-sm text-muted-foreground">{contact.email}</div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="text-sm text-muted-foreground">{contact.phone || '-'}</div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="text-sm text-muted-foreground">{contact.company || '-'}</div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                    <button
                      onClick={() => navigate(`/contacts/${contact.id}`)}
                      className="mr-3 text-primary-500 transition-all hover:text-primary-600 hover:scale-110 inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-accent"
                      title="View Details"
                    >
                      <FiEye size={18} />
                    </button>
                    <button
                      onClick={() => onEdit(contact)}
                      className="mr-3 text-blue-500 transition-all hover:text-blue-600 hover:scale-110 inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-accent"
                      title="Edit"
                    >
                      <FiEdit size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(contact.id)}
                      className="text-destructive transition-all hover:text-destructive/80 hover:scale-110 inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-destructive/10"
                      title="Delete"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Card list (mobile) */}
      <div className="block md:hidden">
        {contacts.length === 0 ? (
          <div className="px-4 py-10 text-center text-sm text-muted-foreground">
            No contacts found
          </div>
        ) : (
          <div className="space-y-3 p-4">
            {contacts.map((contact) => (
              <div key={contact.id} className="rounded-xl border border-border bg-card p-4 shadow-sm hover:shadow-md transition-all">
                <div className="flex flex-col gap-1.5">
                  <span className="text-base font-semibold text-card-foreground">{contact.name}</span>
                  <span className="text-sm text-muted-foreground">{contact.email}</span>
                  <span className="text-sm text-muted-foreground">
                    {contact.phone ? contact.phone : 'No phone provided'}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {contact.company ? contact.company : 'No company provided'}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-end gap-3">
                  <button
                    onClick={() => navigate(`/contacts/${contact.id}`)}
                    className="text-primary-500 transition-all hover:text-primary-600 p-2 rounded-lg hover:bg-accent"
                    title="View Details"
                  >
                    <FiEye size={20} />
                  </button>
                  <button
                    onClick={() => onEdit(contact)}
                    className="text-blue-500 transition-all hover:text-blue-600 p-2 rounded-lg hover:bg-accent"
                    title="Edit"
                  >
                    <FiEdit size={20} />
                  </button>
                  <button
                    onClick={() => onDelete(contact.id)}
                    className="text-destructive transition-all hover:text-destructive/80 p-2 rounded-lg hover:bg-destructive/10"
                    title="Delete"
                  >
                    <FiTrash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactsList;

