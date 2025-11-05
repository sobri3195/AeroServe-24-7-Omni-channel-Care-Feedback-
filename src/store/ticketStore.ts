import { create } from 'zustand';
import { Ticket, Message } from '@/types';
import { ticketsApi } from '@/lib/api';

interface TicketState {
  tickets: Ticket[];
  selectedTicket: Ticket | null;
  messages: Message[];
  isLoading: boolean;
  filters: {
    status?: string;
    channel?: string;
    assignee?: string;
    priority?: string;
    search?: string;
  };
  fetchTickets: () => Promise<void>;
  fetchTicket: (id: string) => Promise<void>;
  fetchMessages: (ticketId: string) => Promise<void>;
  setFilters: (filters: any) => void;
  clearFilters: () => void;
  updateTicketStatus: (id: string, status: string) => Promise<void>;
  addReply: (ticketId: string, content: string, attachments?: string[]) => Promise<void>;
  addNote: (ticketId: string, content: string, mentions?: string[]) => Promise<void>;
}

export const useTicketStore = create<TicketState>((set, get) => ({
  tickets: [],
  selectedTicket: null,
  messages: [],
  isLoading: false,
  filters: {},

  fetchTickets: async () => {
    set({ isLoading: true });
    try {
      const data = await ticketsApi.getTickets(get().filters);
      set({ tickets: data as any, isLoading: false });
    } catch (error) {
      console.error('Error fetching tickets:', error);
      set({ isLoading: false });
    }
  },

  fetchTicket: async (id: string) => {
    set({ isLoading: true });
    try {
      const data = await ticketsApi.getTicket(id);
      set({ selectedTicket: data as any, isLoading: false });
    } catch (error) {
      console.error('Error fetching ticket:', error);
      set({ isLoading: false });
    }
  },

  fetchMessages: async (ticketId: string) => {
    try {
      const data = await ticketsApi.getMessages(ticketId);
      set({ messages: data as any });
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  },

  setFilters: (filters: any) => {
    set({ filters: { ...get().filters, ...filters } });
    get().fetchTickets();
  },

  clearFilters: () => {
    set({ filters: {} });
    get().fetchTickets();
  },

  updateTicketStatus: async (id: string, status: string) => {
    try {
      await ticketsApi.updateStatus(id, status);
      const ticket = get().selectedTicket;
      if (ticket && ticket.id === id) {
        set({ selectedTicket: { ...ticket, status: status as any } });
      }
      get().fetchTickets();
    } catch (error) {
      console.error('Error updating ticket status:', error);
      throw error;
    }
  },

  addReply: async (ticketId: string, content: string, attachments?: string[]) => {
    try {
      await ticketsApi.addReply(ticketId, { content, attachments });
      get().fetchMessages(ticketId);
      get().fetchTicket(ticketId);
    } catch (error) {
      console.error('Error adding reply:', error);
      throw error;
    }
  },

  addNote: async (ticketId: string, content: string, mentions?: string[]) => {
    try {
      await ticketsApi.addNote(ticketId, { content, mentions });
      get().fetchMessages(ticketId);
    } catch (error) {
      console.error('Error adding note:', error);
      throw error;
    }
  },
}));
