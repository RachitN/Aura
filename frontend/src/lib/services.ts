/** Centralized API service layer */
import api from './api';
import type { User, PicksResponse, Match, Conversation, Message, Notification, Plan } from '@/types';

// Auth
export const authApi = {
  register: (data: { email: string; password: string; first_name: string }) =>
    api.post('/auth/register/', data),
  login: (data: { email: string; password: string }) =>
    api.post<{ access: string; refresh: string; user: User }>('/auth/login/', data),
  verifyEmail: (data: { email: string; code: string }) =>
    api.post('/auth/verify-email/', data),
  refresh: (refresh: string) =>
    api.post('/auth/refresh/', { refresh }),
};

// Users
export const usersApi = {
  getMe: () => api.get<User>('/users/me/'),
  updateProfile: (data: Partial<User['profile']>) =>
    api.put('/users/me/profile/', data),
  updatePreferences: (data: Partial<User['preference']>) =>
    api.put('/users/me/preferences/', data),
  uploadPhoto: (formData: FormData) =>
    api.post('/users/me/photos/', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getPhotos: () => api.get('/users/me/photos/'),
  addPrompt: (data: { question: string; answer: string }) =>
    api.post('/users/me/prompts/', data),
};

// Matches
export const matchesApi = {
  getPicks: () => api.get<PicksResponse>('/matches/picks/'),
  like: (toUser: string) => api.post('/matches/like/', { to_user: toUser }),
  pass: (toUser: string) => api.post('/matches/pass/', { to_user: toUser }),
  getMatches: () => api.get<Match[]>('/matches/'),
};

// Chat
export const chatApi = {
  getConversations: () => api.get<Conversation[]>('/chat/conversations/'),
  getMessages: (conversationId: string) =>
    api.get<Message[]>(`/chat/conversations/${conversationId}/messages/`),
  sendMessage: (conversationId: string, content: string) =>
    api.post<Message>(`/chat/conversations/${conversationId}/messages/`, { content }),
};

// Notifications
export const notificationsApi = {
  getAll: () => api.get<Notification[]>('/notifications/'),
  markAllRead: () => api.patch('/notifications/'),
};

// Subscriptions
export const subscriptionsApi = {
  getPlans: () => api.get<Plan[]>('/subscriptions/plans/'),
};
