import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// ── Products ──────────────────────────────────────────────
export const getProducts = (params = {}) =>
  api.get('/api/products/', { params });

export const getProduct = (id) =>
  api.get(`/api/products/${id}/`);

export const getFeaturedProducts = () =>
  api.get('/api/products/featured/');

export const getCategories = () =>
  api.get('/api/products/categories/');

// ── Chat ──────────────────────────────────────────────────
export const sendMessage = (message, sessionId) =>
  api.post('/api/chat/', { message, session_id: sessionId });

export const getChatHistory = (sessionId) =>
  api.get(`/api/chat/history/${sessionId}/`);

export const clearChatHistory = (sessionId) =>
  api.delete(`/api/chat/history/${sessionId}/clear/`);
