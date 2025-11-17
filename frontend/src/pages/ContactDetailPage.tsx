import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchContactById, clearSelectedContact } from '../features/contacts/contactsSlice';
import Layout from '../components/Layout';
import ContactDetails from '../components/ContactDetails';

const ContactDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedContact, loading, error } = useAppSelector((state) => state.contacts);

  useEffect(() => {
    if (id) {
      dispatch(fetchContactById(parseInt(id)));
    }
    
    return () => {
      dispatch(clearSelectedContact());
    };
  }, [id, dispatch]);

  const handleBack = () => {
    navigate('/contacts');
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleBack}
            className="flex items-center text-sm text-muted-foreground transition-all hover:text-foreground hover:bg-accent px-3 py-2 rounded-lg sm:text-base"
          >
            <FiArrowLeft className="mr-2" size={18} />
            Back to Contacts
          </button>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        ) : error ? (
          <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-4">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        ) : selectedContact ? (
          <ContactDetails contact={selectedContact} />
        ) : (
          <div className="text-center text-muted-foreground py-12">
            Contact not found
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ContactDetailPage;

