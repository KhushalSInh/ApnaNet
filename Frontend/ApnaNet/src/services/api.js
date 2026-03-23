// import axios from 'axios';

// const API_URL = 'http://localhost:8080/api';

// const api = axios.create({
//      baseURL: API_URL,
//      timeout: 10000,
//      headers: {
//           'Content-Type': 'application/json',
//      },
// });

// // Request interceptor to add token
// api.interceptors.request.use(
//      (config) => {
//           const token = localStorage.getItem('token');
//           if (token) {
//                config.headers.Authorization = `Bearer ${token}`;
//           }
//           console.log('API Request:', config.method.toUpperCase(), config.url, config.data);
//           return config;
//      },
//      (error) => {
//           return Promise.reject(error);
//      }
// );

// // Response interceptor
// api.interceptors.response.use(
//      (response) => {
//           console.log('API Response:', response.status, response.data);
//           return response;
//      },
//      async (error) => {
//           console.error('API Error:', error.response?.status, error.response?.data);

//           if (error.response?.status === 401) {
//                localStorage.clear();
//                window.location.href = '/login';
//           }

//           return Promise.reject(error);
//      }
// );

// // Auth API calls
// export const authAPI = {
//      register: (userData) => api.post('/auth/register', userData),
//      login: (credentials) => api.post('/auth/login', credentials),
//      logout: () => api.post('/auth/logout'),
//      refreshToken: (refreshToken) => api.post('/auth/refresh-token', { refreshToken }),
//      forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
//      resetPassword: (token, password) => api.put(`/auth/reset-password/${token}`, { password }),
// };

// // Chat API calls
// export const chatAPI = {
//      // Get all conversations for current user
//      getConversations: () => api.get('/conversations'),

//      // Get messages for a specific conversation
//      getMessages: (conversationId) => api.get(`/messages/${conversationId}`),

//      // Send a new message
//      sendMessage: (conversationId, content) =>
//           api.post('/messages', { conversationId, content }),

//      // Create new conversation
//      createConversation: (participantIds, type = 'direct', name = null) =>
//           api.post('/conversations', { participantIds, type, name }),

//      // Search users
//      searchUsers: (query) => api.get('/users/search', { params: { q: query } }),

//      // Get user details
//      getUserDetails: (userId) => api.get(`/users/${userId}`),

//      // Mark messages as read
//      markAsRead: (conversationId) =>
//           api.post(`/messages/read/${conversationId}`),

//      // Delete message
//      deleteMessage: (messageId, deleteForEveryone = false) =>
//           api.delete(`/messages/${messageId}`, { data: { deleteForEveryone } }),

//      // Add reaction to message
//      addReaction: (messageId, emoji) =>
//           api.post(`/messages/${messageId}/reactions`, { emoji }),

//      // Get conversation details
//      getConversationDetails: (conversationId) =>
//           api.get(`/conversations/${conversationId}`),

//      // Archive conversation
//      archiveConversation: (conversationId) =>
//           api.put(`/conversations/${conversationId}/archive`),
// };

// // User API calls
// export const userAPI = {
//      getProfile: () => api.get('/users/profile'),
//      updateProfile: (userData) => api.put('/users/profile', userData),
//      uploadAvatar: (formData) => api.post('/upload', formData, {
//           headers: {
//                'Content-Type': 'multipart/form-data',
//           },
//      }),
//      searchUsers: (query) => api.get('/users/search', { params: { q: query } }),
// };

// export default api;

import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
     baseURL: API_URL,
     timeout: 10000,
     headers: {
          'Content-Type': 'application/json',
     },
});

// Request interceptor to add token
api.interceptors.request.use(
     (config) => {
          const token = localStorage.getItem('token');
          if (token) {
               config.headers.Authorization = `Bearer ${token}`;
          }
          return config;
     },
     (error) => {
          return Promise.reject(error);
     }
);

// Response interceptor
api.interceptors.response.use(
     (response) => response,
     async (error) => {
          if (error.response?.status === 401) {
               localStorage.clear();
               window.location.href = '/login';
          }
          return Promise.reject(error);
     }
);

// Auth API
export const authAPI = {
     login: (credentials) => api.post('/auth/login', credentials),
     register: (userData) => api.post('/auth/register', userData),
     logout: () => api.post('/auth/logout'),
};

// User API
export const userAPI = {
     getProfile: () => api.get('/users/profile'),
     updateProfile: (data) => api.put('/users/profile', data),
     searchUsers: (query) => api.get('/users/search', { params: { q: query } }),
     getUserById: (userId) => api.get(`/users/${userId}`),
     getFriends: () => api.get('/users/friends'),
     getFriendRequests: () => api.get('/users/friend-requests'),
     sendFriendRequest: (userId) => api.post(`/users/friend-request/${userId}`),
     acceptFriendRequest: (userId) => api.post(`/users/friend-request/${userId}/accept`),
     rejectFriendRequest: (userId) => api.post(`/users/friend-request/${userId}/reject`),
     uploadFile: (formData) => api.post('/upload', formData, {
          headers: {
               'Content-Type': 'multipart/form-data',
          },
     }),
};

// Conversation API
export const conversationAPI = {
     getConversations: () => api.get('/conversations'),
     getConversation: (id) => api.get(`/conversations/${id}`),
     createConversation: (data) => api.post('/conversations', data),
     archiveConversation: (id) => api.put(`/conversations/${id}/archive`),
};

// Message API
export const messageAPI = {
     getMessages: (conversationId, page = 1) =>
          api.get(`/messages/${conversationId}?page=${page}&limit=50`),
     sendMessage: (conversationId, content, type = 'text', attachments = []) =>
          api.post('/messages', { conversationId, content, type, attachments }),
     markAsRead: (conversationId) =>
          api.post(`/messages/read/${conversationId}`),
     deleteMessage: (messageId, deleteForEveryone = false) =>
          api.delete(`/messages/${messageId}`, { data: { deleteForEveryone } }),
     addReaction: (messageId, emoji) =>
          api.post(`/messages/${messageId}/reactions`, { emoji }),
};

export default api;