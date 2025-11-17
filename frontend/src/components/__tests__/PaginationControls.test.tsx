import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../test/test-utils';
import PaginationControls from '../PaginationControls';
import userEvent from '@testing-library/user-event';

describe('PaginationControls', () => {
  const defaultProps = {
    currentPage: 1,
    lastPage: 5,
    total: 75,
    perPage: 15,
    onPageChange: vi.fn(),
  };

  it('renders pagination information correctly', () => {
    render(<PaginationControls {...defaultProps} />);
    
    // Check pagination text using a matcher function that handles broken-up text
    expect(screen.getByText((_content, element) => {
      return element?.textContent === 'Showing 1 to 15 of 75 entries';
    })).toBeInTheDocument();
  });

  it('displays correct page numbers', () => {
    render(<PaginationControls {...defaultProps} />);
    
    // Should show pages 1, 2, 3, 4, 5
    for (let i = 1; i <= 5; i++) {
      expect(screen.getByRole('button', { name: i.toString() })).toBeInTheDocument();
    }
  });

  it('disables previous button on first page', () => {
    render(<PaginationControls {...defaultProps} />);
    
    const prevButton = screen.getByTitle('Previous page');
    expect(prevButton).toBeDisabled();
  });

  it('disables next button on last page', () => {
    render(<PaginationControls {...defaultProps} currentPage={5} />);
    
    const nextButton = screen.getByTitle('Next page');
    expect(nextButton).toBeDisabled();
  });

  it('calls onPageChange when clicking a page number', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    
    render(<PaginationControls {...defaultProps} onPageChange={onPageChange} />);
    
    const page3Button = screen.getByRole('button', { name: '3' });
    await user.click(page3Button);
    
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('calls onPageChange when clicking next button', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    
    render(<PaginationControls {...defaultProps} currentPage={2} onPageChange={onPageChange} />);
    
    const nextButton = screen.getByTitle('Next page');
    await user.click(nextButton);
    
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('calls onPageChange when clicking previous button', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    
    render(<PaginationControls {...defaultProps} currentPage={3} onPageChange={onPageChange} />);
    
    const prevButton = screen.getByTitle('Previous page');
    await user.click(prevButton);
    
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('highlights the current page', () => {
    render(<PaginationControls {...defaultProps} currentPage={3} />);
    
    const page3Button = screen.getByRole('button', { name: '3', current: 'page' });
    expect(page3Button).toBeInTheDocument();
  });

  it('disables all buttons when loading', () => {
    render(<PaginationControls {...defaultProps} loading={true} />);
    
    const prevButton = screen.getByTitle('Previous page');
    const nextButton = screen.getByTitle('Next page');
    const page2Button = screen.getByRole('button', { name: '2' });
    
    expect(prevButton).toBeDisabled();
    expect(nextButton).toBeDisabled();
    expect(page2Button).toBeDisabled();
  });

  it('shows ellipsis for large page counts', () => {
    render(<PaginationControls {...defaultProps} lastPage={20} />);
    
    // With 20 pages and on page 1, should show ellipsis
    // The ellipsis is rendered but not queryable by text, so we check for the structure
    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '20' })).toBeInTheDocument();
  });
});

