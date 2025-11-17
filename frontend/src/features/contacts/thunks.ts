import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import axiosInstance from '../../utils/axiosConfig';
import type { Contact, ContactFormData, PaginatedResponse } from './types';

export const fetchContacts = createAsyncThunk(
  'contacts/fetchContacts',
  async (
    { page = 1, search = '', perPage = 15 }: { page?: number; search?: string; perPage?: number },
    { rejectWithValue }
  ) => {
    try {
      const response = await axiosInstance.get<PaginatedResponse>('/contacts', {
        params: { page, search, per_page: perPage },
      });
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const message =
          typeof error.response?.data === 'object' && error.response?.data !== null
            ? (error.response.data as { message?: string }).message
            : undefined;
        return rejectWithValue(message || 'Failed to fetch contacts');
      }
      return rejectWithValue('Failed to fetch contacts');
    }
  }
);

export const fetchContactById = createAsyncThunk(
  'contacts/fetchContactById',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get<{ data: Contact }>(`/contacts/${id}`);
      return response.data.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const message =
          typeof error.response?.data === 'object' && error.response?.data !== null
            ? (error.response.data as { message?: string }).message
            : undefined;
        return rejectWithValue(message || 'Failed to fetch contact');
      }
      return rejectWithValue('Failed to fetch contact');
    }
  }
);

export const createContact = createAsyncThunk(
  'contacts/createContact',
  async (data: ContactFormData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post<{ data: Contact }>('/contacts', data);
      return response.data.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data as { errors?: unknown; message?: string } | undefined;
        return rejectWithValue(responseData?.errors || responseData?.message || 'Failed to create contact');
      }
      return rejectWithValue('Failed to create contact');
    }
  }
);

export const updateContact = createAsyncThunk(
  'contacts/updateContact',
  async ({ id, data }: { id: number; data: ContactFormData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put<{ data: Contact }>(`/contacts/${id}`, data);
      return response.data.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data as { errors?: unknown; message?: string } | undefined;
        return rejectWithValue(responseData?.errors || responseData?.message || 'Failed to update contact');
      }
      return rejectWithValue('Failed to update contact');
    }
  }
);

export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async (id: number, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/contacts/${id}`);
      return id;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const message =
          typeof error.response?.data === 'object' && error.response?.data !== null
            ? (error.response.data as { message?: string }).message
            : undefined;
        return rejectWithValue(message || 'Failed to delete contact');
      }
      return rejectWithValue('Failed to delete contact');
    }
  }
);
