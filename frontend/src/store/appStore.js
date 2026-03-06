import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // Auth state
  user: null,
  token: null,
  isAuthenticated: false,
  
  // UI state
  sidebarOpen: true,
  currentPage: 'dashboard',
  
  // Data state
  tickets: [],
  chatMessages: [],
  knowledgeBaseArticles: [],
  callSummaries: [],
  
  // Actions
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setCurrentPage: (currentPage) => set({ currentPage }),
  setTickets: (tickets) => set({ tickets }),
  addTicket: (ticket) => set((state) => ({ tickets: [...state.tickets, ticket] })),
  setChatMessages: (chatMessages) => set({ chatMessages }),
  addChatMessage: (message) => set((state) => ({ chatMessages: [...state.chatMessages, message] })),
  setKnowledgeBaseArticles: (articles) => set({ knowledgeBaseArticles: articles }),
  setCallSummaries: (summaries) => set({ callSummaries: summaries }),
  
  // Clear store on logout
  logout: () => set({
    user: null,
    token: null,
    isAuthenticated: false,
    tickets: [],
    chatMessages: [],
    knowledgeBaseArticles: [],
    callSummaries: [],
  }),
}));
