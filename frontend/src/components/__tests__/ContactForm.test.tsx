import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../test/test-utils';
import ContactForm from '../ContactForm';
import userEvent from '@testing-library/user-event';

describe('ContactForm', () => {
  const mockOnClose = vi.fn();
  const mockOnSubmit = vi.fn();

  const defaultProps = {
    isOpen: true,
    onClose: mockOnClose,
    onSubmit: mockOnSubmit,
    loading: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not render when isOpen is false', () => {
    render(<ContactForm {...defaultProps} isOpen={false} />);
    expect(screen.queryByText('Add New Contact')).not.toBeInTheDocument();
  });

  it('renders "Add New Contact" title when no contact is provided', () => {
    render(<ContactForm {...defaultProps} />);
    expect(screen.getByText('Add New Contact')).toBeInTheDocument();
  });

  it('renders "Edit Contact" title when contact is provided', () => {
    const contact = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1-555-1234',
      company: 'Tech Corp',
      created_at: '2025-01-01T00:00:00.000Z',
      updated_at: '2025-01-01T00:00:00.000Z',
    };
    
    render(<ContactForm {...defaultProps} contact={contact} />);
    expect(screen.getByText('Edit Contact')).toBeInTheDocument();
  });

  it('renders all form fields', () => {
    render(<ContactForm {...defaultProps} />);
    
    expect(screen.getByLabelText(/Name/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Company/)).toBeInTheDocument();
  });

  it('pre-fills form when editing existing contact', () => {
    const contact = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1-555-1234',
      company: 'Tech Corp',
      created_at: '2025-01-01T00:00:00.000Z',
      updated_at: '2025-01-01T00:00:00.000Z',
    };
    
    render(<ContactForm {...defaultProps} contact={contact} />);
    
    expect(screen.getByDisplayValue('John Doe')).toBeInTheDocument();
    expect(screen.getByDisplayValue('john@example.com')).toBeInTheDocument();
    expect(screen.getByDisplayValue('+1-555-1234')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Tech Corp')).toBeInTheDocument();
  });

  it('shows validation error when submitting without name', async () => {
    const user = userEvent.setup();
    render(<ContactForm {...defaultProps} />);
    
    const submitButton = screen.getByRole('button', { name: /Create/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Name is required/i)).toBeInTheDocument();
    });
  });

  it('shows validation error when submitting without email', async () => {
    const user = userEvent.setup();
    render(<ContactForm {...defaultProps} />);
    
    const nameInput = screen.getByLabelText(/Name/);
    await user.type(nameInput, 'John Doe');
    
    const submitButton = screen.getByRole('button', { name: /Create/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
    });
  });

  it('shows validation error for invalid email format', async () => {
    const user = userEvent.setup();
    render(<ContactForm {...defaultProps} />);
    
    const nameInput = screen.getByLabelText(/Name/);
    const emailInput = screen.getByLabelText(/Email/);
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'invalid-email');
    
    const submitButton = screen.getByRole('button', { name: /Create/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Invalid email address/i)).toBeInTheDocument();
    });
  });

  it('calls onSubmit with form data when valid', async () => {
    const user = userEvent.setup();
    render(<ContactForm {...defaultProps} />);
    
    const nameInput = screen.getByLabelText(/Name/);
    const emailInput = screen.getByLabelText(/Email/);
    const phoneInput = screen.getByLabelText(/Phone/);
    const companyInput = screen.getByLabelText(/Company/);
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(phoneInput, '+1-555-1234');
    await user.type(companyInput, 'Tech Corp');
    
    const submitButton = screen.getByRole('button', { name: /Create/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1-555-1234',
        company: 'Tech Corp',
      });
    });
  });

  it('calls onClose when Cancel button is clicked', async () => {
    const user = userEvent.setup();
    render(<ContactForm {...defaultProps} />);
    
    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    await user.click(cancelButton);
    
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('calls onClose when close icon is clicked', async () => {
    const user = userEvent.setup();
    render(<ContactForm {...defaultProps} />);
    
    const closeButton = screen.getByLabelText('Close modal');
    await user.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('shows "Saving..." text when loading', () => {
    render(<ContactForm {...defaultProps} loading={true} />);
    expect(screen.getByText('Saving...')).toBeInTheDocument();
  });

  it('disables submit button when loading', () => {
    render(<ContactForm {...defaultProps} loading={true} />);
    const submitButton = screen.getByRole('button', { name: /Saving/i });
    expect(submitButton).toBeDisabled();
  });

  it('shows "Update" button text when editing', () => {
    const contact = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1-555-1234',
      company: 'Tech Corp',
      created_at: '2025-01-01T00:00:00.000Z',
      updated_at: '2025-01-01T00:00:00.000Z',
    };
    
    render(<ContactForm {...defaultProps} contact={contact} />);
    expect(screen.getByRole('button', { name: /Update/i })).toBeInTheDocument();
  });

  it('allows submission with only required fields', async () => {
    const user = userEvent.setup();
    render(<ContactForm {...defaultProps} />);
    
    const nameInput = screen.getByLabelText(/Name/);
    const emailInput = screen.getByLabelText(/Email/);
    
    await user.type(nameInput, 'Jane Doe');
    await user.type(emailInput, 'jane@example.com');
    
    const submitButton = screen.getByRole('button', { name: /Create/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        name: 'Jane Doe',
        email: 'jane@example.com',
        phone: '',
        company: '',
      });
    });
  });
});

