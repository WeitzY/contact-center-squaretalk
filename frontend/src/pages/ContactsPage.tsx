import { useCallback, useEffect, useRef, useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  fetchContacts,
  createContact,
  updateContact,
  deleteContact,
  clearError,
} from '../features/contacts/contactsSlice';
import Layout from '../components/Layout';
import ContactsList from '../components/ContactsList';
import ContactForm from '../components/ContactForm';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import PaginationControls from '../components/PaginationControls';
import type { Contact, ContactFormData } from '../features/contacts/types';

const ContactsPage = () => {
  const dispatch = useAppDispatch();
  const { contacts, loading, paginating, error, currentPage, lastPage, perPage, total } = useAppSelector((state) => state.contacts);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [contactToDelete, setContactToDelete] = useState<{ id: number; name: string } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const loadContacts = useCallback(
    (page: number, options?: { search?: string }) => {
      const perPageValue = 15;
      const searchValue = options?.search ?? searchTerm;
      dispatch(fetchContacts({ page, perPage: perPageValue, search: searchValue }));
    },
    [dispatch, searchTerm]
  );

  const hasFetchedInitially = useRef(false);

  useEffect(() => {
    if (!hasFetchedInitially.current) {
      loadContacts(1);
      hasFetchedInitially.current = true;
    }
  }, [loadContacts]);

  useEffect(() => {
    if (error) {
      setTimeout(() => {
        dispatch(clearError());
      }, 5000);
    }
  }, [error, dispatch]);

  const handleSearch = (search: string) => {
    setSearchTerm(search);
    loadContacts(1, { search });
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > lastPage || page === currentPage) {
      return;
    }
    loadContacts(page);
  };

  const handleAddContact = () => {
    setSelectedContact(null);
    setIsFormOpen(true);
  };

  const handleEditContact = (contact: Contact) => {
    setSelectedContact(contact);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (id: number) => {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
      setContactToDelete({ id: contact.id, name: contact.name });
      setIsDeleteModalOpen(true);
    }
  };

  const handleDeleteConfirm = async () => {
    if (contactToDelete) {
      const result = await dispatch(deleteContact(contactToDelete.id));
      if (deleteContact.fulfilled.match(result)) {
        setIsDeleteModalOpen(false);
        setContactToDelete(null);
        const nextPage = contacts.length <= 1 && currentPage > 1 ? currentPage - 1 : currentPage;
        loadContacts(nextPage);
      }
    }
  };

  const handleFormSubmit = async (data: ContactFormData) => {
    if (selectedContact) {
      const result = await dispatch(updateContact({ id: selectedContact.id, data }));
      if (updateContact.fulfilled.match(result)) {
        setIsFormOpen(false);
        setSelectedContact(null);
        loadContacts(currentPage);
      }
    } else {
      const result = await dispatch(createContact(data));
      if (createContact.fulfilled.match(result)) {
        setIsFormOpen(false);
        loadContacts(1);
      }
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Contacts</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your contact center contacts
            </p>
          </div>
          <button
            onClick={handleAddContact}
            className="flex items-center justify-center self-start rounded-xl bg-primary-500 px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary-600 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:self-auto sm:text-base"
          >
            <FiPlus className="mr-2" size={20} />
            Add Contact
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-4">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && contacts.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        ) : (
          <>
            {/* Contacts List with Pagination Loading Overlay */}
            <div className="relative">
              <ContactsList
                contacts={contacts}
                onSearch={handleSearch}
                onEdit={handleEditContact}
                onDelete={handleDeleteClick}
              />
              
              {/* Paginating Overlay */}
              {paginating && (
                <div className="absolute inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center rounded-2xl transition-opacity">
                  <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-500"></div>
                    <p className="text-sm text-muted-foreground font-medium">Loading...</p>
                  </div>
                </div>
              )}
            </div>

            {/* Pagination */}
            {total > 0 && (
              <PaginationControls
                currentPage={currentPage}
                lastPage={lastPage}
                total={total}
                perPage={perPage}
                onPageChange={handlePageChange}
                loading={paginating}
              />
            )}
          </>
        )}

        {/* Contact Form Modal */}
        <ContactForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setSelectedContact(null);
          }}
          onSubmit={handleFormSubmit}
          contact={selectedContact}
          loading={loading}
        />

        {/* Delete Confirmation Modal */}
        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => {
            setIsDeleteModalOpen(false);
            setContactToDelete(null);
          }}
          onConfirm={handleDeleteConfirm}
          contactName={contactToDelete?.name || ''}
          loading={loading}
        />
      </div>
    </Layout>
  );
};

export default ContactsPage;

