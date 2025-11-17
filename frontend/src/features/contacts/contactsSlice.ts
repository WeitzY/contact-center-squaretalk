import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Contact, ContactsState, PaginatedResponse } from './types';
import {
  fetchContacts,
  fetchContactById,
  createContact,
  updateContact,
  deleteContact,
} from './thunks';

const initialState: ContactsState = {
  contacts: [],
  selectedContact: null,
  loading: false,
  paginating: false,
  error: null,
  currentPage: 1,
  lastPage: 1,
  total: 0,
  perPage: 15,
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedContact: (state) => {
      state.selectedContact = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch contacts
    builder
      .addCase(fetchContacts.pending, (state) => {
        // Use paginating state if we already have contacts (page change)
        // Use loading state for initial load
        if (state.contacts.length > 0) {
          state.paginating = true;
        } else {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action: PayloadAction<PaginatedResponse>) => {
        state.loading = false;
        state.paginating = false;
        state.contacts = action.payload.data;
        state.currentPage = action.payload.meta.current_page;
        state.lastPage = action.payload.meta.last_page;
        state.total = action.payload.meta.total;
        state.perPage = action.payload.meta.per_page;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.loading = false;
        state.paginating = false;
        state.error = action.payload as string;
      });

    // Fetch contact by ID
    builder
      .addCase(fetchContactById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContactById.fulfilled, (state, action: PayloadAction<Contact>) => {
        state.loading = false;
        state.selectedContact = action.payload;
      })
      .addCase(fetchContactById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // Create contact
    builder
      .addCase(createContact.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createContact.fulfilled, (state, action: PayloadAction<Contact>) => {
        state.loading = false;
        state.contacts.unshift(action.payload);
      })
      .addCase(createContact.rejected, (state, action) => {
        state.loading = false;
        state.error = typeof action.payload === 'string' ? action.payload : JSON.stringify(action.payload);
      });

    // Update contact
    builder
      .addCase(updateContact.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateContact.fulfilled, (state, action: PayloadAction<Contact>) => {
        state.loading = false;
        const index = state.contacts.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.contacts[index] = action.payload;
        }
        if (state.selectedContact?.id === action.payload.id) {
          state.selectedContact = action.payload;
        }
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.loading = false;
        state.error = typeof action.payload === 'string' ? action.payload : JSON.stringify(action.payload);
      });

    // Delete contact
    builder
      .addCase(deleteContact.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteContact.fulfilled, (state, action: PayloadAction<number>) => {
        state.loading = false;
        state.contacts = state.contacts.filter(c => c.id !== action.payload);
        if (state.selectedContact?.id === action.payload) {
          state.selectedContact = null;
        }
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearSelectedContact } = contactsSlice.actions;
export {
  fetchContacts,
  fetchContactById,
  createContact,
  updateContact,
  deleteContact,
} from './thunks';
export default contactsSlice.reducer;

