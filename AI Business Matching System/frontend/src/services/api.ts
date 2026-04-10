import axios from 'axios';

const API_BASE_URL = 'https://ai-biz-api-841228237751.asia-east1.run.app/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to add Bearer token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: async (formData: FormData) => {
    return apiClient.post('/auth/login', formData, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
  },
  register: async (data: any) => {
    return apiClient.post('/auth/register', data);
  },
  getMe: async () => {
    return apiClient.get('/auth/me');
  },
};

export const companyService = {
  generateProfile: async (description: string) => {
    return apiClient.post('/companies/auto-generate', {
      natural_language_description: description,
    });
  },
};

export const searchService = {
  search: async (query: string, limit: number = 3) => {
    return apiClient.post('/search/', { query, limit });
  },
};

export const interestService = {
  contact: async (companyId: number, message: string) => {
    return apiClient.post('/interests/contact', {
      target_company_id: companyId,
      message,
    });
  },
};

export default apiClient;
