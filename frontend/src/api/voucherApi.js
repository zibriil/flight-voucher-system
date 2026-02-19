import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const generateVoucher = payload => api.post('/generate', payload);

export const checkVoucher = payload => api.post('/check', payload);
