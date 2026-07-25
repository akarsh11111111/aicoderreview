import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

const client = axios.create({
  baseURL: API_BASE,
  timeout: 60000,
});

// Error interceptor
client.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error);
    throw error;
  }
);

export const reviewAPI = {
  getReviews: (params = {}) => client.get('/reviews', { params }),
  getReviewById: (id) => client.get(`/reviews/${id}`),
  getTimeline: (id) => client.get(`/reviews/${id}/timeline`),
  getAgents: (id) => client.get(`/reviews/${id}/agents`),
};

export const analyticsAPI = {
  getDashboard: () => client.get('/analytics/dashboard'),
  getCharts: () => client.get('/analytics/charts'),
};

export const repositoryAPI = {
  getRepositories: () => client.get('/repositories'),
  getRepository: (name) => client.get(`/repositories/${name}`),
};

export const securityAPI = {
  getIssues: (params = {}) => client.get('/security/issues', { params }),
};

export default client;
