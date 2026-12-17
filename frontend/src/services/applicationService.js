import api from './api.js';

const data = (response) => response.data;

export const getApplications = (params) => api.get('/applications', { params }).then(data);
export const getStats = () => api.get('/applications/stats').then(data);
export const getApplication = (id) => api.get(`/applications/${id}`).then(data);
export const createApplication = (body) => api.post('/applications', body).then(data);
export const updateApplication = (id, body) => api.put(`/applications/${id}`, body).then(data);
export const deleteApplication = (id) => api.delete(`/applications/${id}`).then(data);
