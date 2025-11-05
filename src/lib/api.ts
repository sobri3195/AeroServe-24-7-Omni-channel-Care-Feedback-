import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('auth_token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  async get<T>(url: string, params?: Record<string, any>): Promise<T> {
    const response = await this.client.get<T>(url, { params });
    return response.data;
  }

  async post<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.post<T>(url, data);
    return response.data;
  }

  async patch<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.patch<T>(url, data);
    return response.data;
  }

  async put<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.put<T>(url, data);
    return response.data;
  }

  async delete<T>(url: string): Promise<T> {
    const response = await this.client.delete<T>(url);
    return response.data;
  }
}

export const api = new ApiClient();

export const ticketsApi = {
  getTickets: (params?: {
    status?: string;
    channel?: string;
    assignee?: string;
    priority?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) => api.get('/tickets', params),

  getTicket: (id: string) => api.get(`/tickets/${id}`),

  createTicket: (data: {
    channel: string;
    topic: string;
    subject: string;
    description: string;
    contactId?: string;
    priority?: string;
  }) => api.post('/tickets', data),

  updateTicket: (id: string, data: Partial<any>) => api.patch(`/tickets/${id}`, data),

  updateStatus: (id: string, status: string) => 
    api.patch(`/tickets/${id}/status`, { status }),

  assignTicket: (id: string, assigneeId: string) => 
    api.patch(`/tickets/${id}/assign`, { assigneeId }),

  escalateTicket: (id: string, data: { level: number; reason: string }) => 
    api.post(`/tickets/${id}/escalate`, data),

  addReply: (id: string, data: {
    content: string;
    channel?: string;
    attachments?: string[];
  }) => api.post(`/tickets/${id}/reply`, data),

  addNote: (id: string, data: {
    content: string;
    mentions?: string[];
  }) => api.post(`/tickets/${id}/note`, data),

  getMessages: (id: string) => api.get(`/tickets/${id}/messages`),
};

export const contactsApi = {
  getContacts: (params?: {
    search?: string;
    page?: number;
    limit?: number;
  }) => api.get('/contacts', params),

  getContact: (id: string) => api.get(`/contacts/${id}`),

  getContactHistory: (id: string) => api.get(`/contacts/${id}/history`),

  createContact: (data: {
    name: string;
    phone?: string;
    email?: string;
    mrn?: string;
  }) => api.post('/contacts', data),

  updateContact: (id: string, data: Partial<any>) => api.patch(`/contacts/${id}`, data),
};

export const knowledgeBaseApi = {
  getArticles: (params?: {
    search?: string;
    category?: string;
    tags?: string[];
    active?: boolean;
  }) => api.get('/kb/articles', params),

  getArticle: (id: string) => api.get(`/kb/articles/${id}`),

  searchArticles: (query: string) => api.get('/kb/search', { q: query }),

  createArticle: (data: any) => api.post('/kb/articles', data),

  updateArticle: (id: string, data: any) => api.patch(`/kb/articles/${id}`, data),

  rateArticle: (id: string, helpful: boolean) => 
    api.post(`/kb/articles/${id}/rate`, { helpful }),
};

export const surveysApi = {
  getSurveys: () => api.get('/surveys'),

  getSurvey: (id: string) => api.get(`/surveys/${id}`),

  createSurvey: (data: any) => api.post('/surveys', data),

  updateSurvey: (id: string, data: any) => api.patch(`/surveys/${id}`, data),

  sendSurvey: (data: {
    surveyId: string;
    ticketId: string;
    contactId: string;
    method: 'EMAIL' | 'SMS' | 'WHATSAPP';
  }) => api.post('/surveys/send', data),

  getResults: (params: {
    surveyId?: string;
    from?: string;
    to?: string;
    unit?: string;
  }) => api.get('/surveys/results', params),

  submitResponse: (token: string, data: any) => 
    api.post(`/surveys/respond/${token}`, data),
};

export const reportsApi = {
  getKPIs: (params: {
    from: string;
    to: string;
    unit?: string;
    channel?: string;
  }) => api.get('/reports/kpi', params),

  getAgentMetrics: (params: {
    from: string;
    to: string;
    agentId?: string;
  }) => api.get('/reports/agents', params),

  getChannelReport: (params: {
    from: string;
    to: string;
  }) => api.get('/reports/channels', params),

  getTopicReport: (params: {
    from: string;
    to: string;
  }) => api.get('/reports/topics', params),

  getSentimentReport: (params: {
    from: string;
    to: string;
  }) => api.get('/reports/sentiment', params),

  exportReport: (type: string, params: any) => 
    api.get(`/reports/export/${type}`, { ...params, format: 'csv' }),
};

export const routingApi = {
  getRules: () => api.get('/routing/rules'),

  getRule: (id: string) => api.get(`/routing/rules/${id}`),

  createRule: (data: any) => api.post('/routing/rules', data),

  updateRule: (id: string, data: any) => api.patch(`/routing/rules/${id}`, data),

  deleteRule: (id: string) => api.delete(`/routing/rules/${id}`),

  getSLAPolicies: () => api.get('/routing/sla'),

  createSLAPolicy: (data: any) => api.post('/routing/sla', data),

  updateSLAPolicy: (id: string, data: any) => api.patch(`/routing/sla/${id}`, data),

  getReplyTemplates: (params?: { category?: string }) => 
    api.get('/routing/templates', params),
};

export const qualityApi = {
  getReviews: (params?: {
    agentId?: string;
    from?: string;
    to?: string;
  }) => api.get('/quality/reviews', params),

  getReview: (id: string) => api.get(`/quality/reviews/${id}`),

  createReview: (data: {
    ticketId: string;
    agentId: string;
    criteria: any[];
    strengths?: string;
    improvements?: string;
    coachingRequired: boolean;
  }) => api.post('/quality/reviews', data),

  getQARubric: () => api.get('/quality/rubric'),

  updateQARubric: (data: any) => api.patch('/quality/rubric', data),

  getCoachingPlans: (agentId?: string) => 
    api.get('/quality/coaching', { agentId }),

  createCoachingPlan: (data: any) => api.post('/quality/coaching', data),
};

export const simrsApi = {
  getPatient: (mrn: string) => api.get('/simrs/patient', { mrn }),

  getEncounters: (mrn: string) => api.get('/simrs/encounters', { mrn }),

  getAppointments: (mrn: string) => api.get('/simrs/appointments', { mrn }),
};

export const financeApi = {
  createRecovery: (data: {
    ticketId: string;
    type: 'REFUND' | 'ADJUSTMENT' | 'COMPENSATION';
    amount: number;
    reason: string;
  }) => api.post('/finance/recovery', data),

  getRecovery: (id: string) => api.get(`/finance/recovery/${id}`),

  getRecoveryStatus: (id: string) => api.get(`/finance/recovery/${id}/status`),

  approveRecovery: (id: string, notes?: string) => 
    api.post(`/finance/recovery/${id}/approve`, { notes }),

  rejectRecovery: (id: string, reason: string) => 
    api.post(`/finance/recovery/${id}/reject`, { reason }),
};

export const qualityIncidentsApi = {
  createIncident: (data: {
    ticketId: string;
    type: 'INCIDENT' | 'CAPA';
    severity: string;
    description: string;
    unit: string;
  }) => api.post('/quality/incidents', data),

  getIncident: (id: string) => api.get(`/quality/incidents/${id}`),

  createCAPA: (data: {
    incidentId: string;
    rootCause: string;
    correctiveActions: string[];
    preventiveActions: string[];
  }) => api.post('/quality/capa', data),
};

export const adminApi = {
  getUsers: (params?: { role?: string; unit?: string }) => 
    api.get('/admin/users', params),

  createUser: (data: any) => api.post('/admin/users', data),

  updateUser: (id: string, data: any) => api.patch(`/admin/users/${id}`, data),

  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),

  getAuditLogs: (params?: {
    userId?: string;
    action?: string;
    resource?: string;
    from?: string;
    to?: string;
  }) => api.get('/admin/audit', params),

  getChannelConfig: () => api.get('/admin/channels'),

  updateChannelConfig: (channel: string, config: any) => 
    api.patch(`/admin/channels/${channel}`, config),

  testChannel: (channel: string) => api.post(`/admin/channels/${channel}/test`),
};
