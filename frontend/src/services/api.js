import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const chatbotService = {
  sendMessage: (message) => api.post('/chatbot', { message }),
  classifyIntent: (message) => api.post('/chatbot/intent-classify', { message }),
};

export const ticketService = {
  createTicket: (ticketData) => api.post('/tickets', ticketData),
  getTicket: (ticketId) => api.get(`/tickets/${ticketId}`),
  updateTicket: (ticketId, ticketData) => api.put(`/tickets/${ticketId}`, ticketData),
  listTickets: (skip = 0, limit = 10) => api.get('/tickets', { params: { skip, limit } }),
};

export const knowledgeBaseService = {
  createArticle: (articleData) => api.post('/knowledge-base', articleData),
  searchArticles: (query) => api.post('/knowledge-base/search', { query }),
  getRelevantArticles: (ticketId) => api.get(`/knowledge-base/ticket/${ticketId}`),
};

export const callSummaryService = {
  createSummary: (summaryData) => api.post('/call-summary', summaryData),
  getSummary: (summaryId) => api.get(`/call-summary/${summaryId}`),
  analyzeTranscript: (transcript) => api.post('/call-summary/analyze', { call_transcript: transcript }),
};

export default api;
