import { useMemo } from 'react';
import { FiMail, FiPhone, FiBriefcase, FiCalendar, FiUser } from 'react-icons/fi';
import type { Contact } from '../features/contacts/types';

interface ContactDetailsProps {
  contact: Contact;
}

const ContactDetails = ({ contact }: ContactDetailsProps) => {
  // Sort interactions from newest to oldest
  const sortedInteractions = useMemo(() => {
    if (!contact.interactions) return [];
    return [...contact.interactions].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [contact.interactions]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getInteractionIcon = (type: string) => {
    switch (type) {
      case 'call':
        return <FiPhone className="text-green-500" size={18} />;
      case 'email':
        return <FiMail className="text-blue-500" size={18} />;
      case 'note':
        return <FiCalendar className="text-purple-500" size={18} />;
      default:
        return null;
    }
  };

  const getInteractionBgColor = (type: string) => {
    switch (type) {
      case 'call':
        return 'bg-green-500/10';
      case 'email':
        return 'bg-blue-500/10';
      case 'note':
        return 'bg-purple-500/10';
      default:
        return 'bg-muted/30';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Contact Information Card */}
      <div className="lg:col-span-1">
        <div className="bg-card shadow-md rounded-2xl border border-border overflow-hidden">
          {/* Header with Avatar */}
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 px-6 py-8 text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
              <FiUser className="text-white" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-white">{contact.name}</h2>
          </div>

          {/* Contact Details */}
          <div className="px-6 py-6 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                <FiMail className="mr-2" size={14} />
                Email
              </div>
              <a 
                href={`mailto:${contact.email}`}
                className="text-sm text-foreground hover:text-primary-500 transition-colors break-all"
              >
                {contact.email}
              </a>
            </div>

            {contact.phone && (
              <div className="space-y-1 pt-3 border-t border-border">
                <div className="flex items-center text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  <FiPhone className="mr-2" size={14} />
                  Phone
                </div>
                <a 
                  href={`tel:${contact.phone}`}
                  className="text-sm text-foreground hover:text-primary-500 transition-colors"
                >
                  {contact.phone}
                </a>
              </div>
            )}

            {contact.company && (
              <div className="space-y-1 pt-3 border-t border-border">
                <div className="flex items-center text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  <FiBriefcase className="mr-2" size={14} />
                  Company
                </div>
                <p className="text-sm text-foreground">{contact.company}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactions Timeline */}
      <div className="lg:col-span-2">
        <div className="bg-card shadow-md rounded-2xl border border-border overflow-hidden">
          <div className="px-6 py-5 border-b border-border">
            <h3 className="text-xl font-semibold text-card-foreground flex items-center gap-2">
              <FiCalendar size={20} className="text-primary-500" />
              Recent Interactions
            </h3>
            {sortedInteractions.length > 0 && (
              <p className="text-sm text-muted-foreground mt-1">
                {sortedInteractions.length} interaction{sortedInteractions.length !== 1 ? 's' : ''} recorded
              </p>
            )}
          </div>

          <div className="px-6 py-6">
            {sortedInteractions.length === 0 ? (
              <div className="text-center py-12">
                <div className="mx-auto w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                  <FiCalendar className="text-muted-foreground" size={24} />
                </div>
                <p className="text-muted-foreground">No interactions recorded yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedInteractions.map((interaction, index) => (
                  <div 
                    key={interaction.id} 
                    className="relative pl-8 pb-4 last:pb-0"
                  >
                    {/* Timeline line */}
                    {index !== sortedInteractions.length - 1 && (
                      <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-border"></div>
                    )}
                    
                    {/* Timeline dot */}
                    <div className={`absolute left-0 top-1 w-6 h-6 rounded-full ${getInteractionBgColor(interaction.type)} flex items-center justify-center border-2 border-card`}>
                      {getInteractionIcon(interaction.type)}
                    </div>

                    {/* Interaction content */}
                    <div className="bg-muted/20 rounded-lg p-4 hover:bg-muted/30 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                        <span className="text-sm font-semibold capitalize text-card-foreground">
                          {interaction.type}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(interaction.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {interaction.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;

