import { describe, it, expect } from 'vitest';
import { render, screen } from '../../test/test-utils';
import ContactDetails from '../ContactDetails';
import type { Contact } from '../../features/contacts/types';

describe('ContactDetails', () => {
  const mockContact: Contact = {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-1234',
    company: 'Tech Corp',
    created_at: '2025-01-01T00:00:00.000Z',
    updated_at: '2025-01-01T00:00:00.000Z',
    interactions: [
      {
        id: 1,
        contact_id: 1,
        type: 'call',
        timestamp: '2025-01-03T10:00:00.000Z',
        note: 'Discussed project requirements',
        created_at: '2025-01-03T10:00:00.000Z',
        updated_at: '2025-01-03T10:00:00.000Z',
      },
      {
        id: 2,
        contact_id: 1,
        type: 'email',
        timestamp: '2025-01-02T14:00:00.000Z',
        note: 'Sent proposal document',
        created_at: '2025-01-02T14:00:00.000Z',
        updated_at: '2025-01-02T14:00:00.000Z',
      },
    ],
  };

  it('renders contact name', () => {
    render(<ContactDetails contact={mockContact} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('renders contact email', () => {
    render(<ContactDetails contact={mockContact} />);
    expect(screen.getByText('john.doe@example.com')).toBeInTheDocument();
  });

  it('renders contact phone', () => {
    render(<ContactDetails contact={mockContact} />);
    expect(screen.getByText('+1-555-1234')).toBeInTheDocument();
  });

  it('renders contact company', () => {
    render(<ContactDetails contact={mockContact} />);
    expect(screen.getByText('Tech Corp')).toBeInTheDocument();
  });

  it('renders email as mailto link', () => {
    render(<ContactDetails contact={mockContact} />);
    const emailLink = screen.getByRole('link', { name: 'john.doe@example.com' });
    expect(emailLink).toHaveAttribute('href', 'mailto:john.doe@example.com');
  });

  it('renders phone as tel link', () => {
    render(<ContactDetails contact={mockContact} />);
    const phoneLink = screen.getByRole('link', { name: '+1-555-1234' });
    expect(phoneLink).toHaveAttribute('href', 'tel:+1-555-1234');
  });

  it('renders interactions section', () => {
    render(<ContactDetails contact={mockContact} />);
    expect(screen.getByText('Recent Interactions')).toBeInTheDocument();
    expect(screen.getByText('2 interactions recorded')).toBeInTheDocument();
  });

  it('renders all interactions', () => {
    render(<ContactDetails contact={mockContact} />);
    expect(screen.getByText('Discussed project requirements')).toBeInTheDocument();
    expect(screen.getByText('Sent proposal document')).toBeInTheDocument();
  });

  it('sorts interactions from newest to oldest', () => {
    render(<ContactDetails contact={mockContact} />);
    const notes = screen.getAllByText(/Discussed project requirements|Sent proposal document/);
    
    // First note should be from the newer interaction (2025-01-03)
    expect(notes[0]).toHaveTextContent('Discussed project requirements');
    // Second note should be from the older interaction (2025-01-02)
    expect(notes[1]).toHaveTextContent('Sent proposal document');
  });

  it('displays "No interactions recorded yet" when there are no interactions', () => {
    const contactWithoutInteractions: Contact = {
      ...mockContact,
      interactions: [],
    };
    
    render(<ContactDetails contact={contactWithoutInteractions} />);
    expect(screen.getByText('No interactions recorded yet')).toBeInTheDocument();
  });

  it('does not render phone section when phone is null', () => {
    const contactWithoutPhone: Contact = {
      ...mockContact,
      phone: null,
    };
    
    render(<ContactDetails contact={contactWithoutPhone} />);
    expect(screen.queryByText('PHONE')).not.toBeInTheDocument();
  });

  it('does not render company section when company is null', () => {
    const contactWithoutCompany: Contact = {
      ...mockContact,
      company: null,
    };
    
    render(<ContactDetails contact={contactWithoutCompany} />);
    expect(screen.queryByText('COMPANY')).not.toBeInTheDocument();
  });
});

