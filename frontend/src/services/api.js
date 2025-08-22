import axios from 'axios';

const API_BASE_URL = '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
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

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// User API
export const userAPI = {
  getAllUsers: () => api.get('/users'),
  getUserById: (id) => api.get(`/users/${id}`),
  createUser: (userData) => api.post('/users', userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
  followTag: (userId, tagId) => api.post(`/users/${userId}/followTag/${tagId}`),
};

// Question API
export const questionAPI = {
  getAllQuestions: (page = 0, size = 10) => api.get(`/questions?page=${page}&size=${size}`),
  getQuestionById: (id) => api.get(`/questions/${id}`),
  createQuestion: (questionData) => api.post('/questions', questionData),
  deleteQuestion: (id) => api.delete(`/questions/${id}`),
};

// Answer API
export const answerAPI = {
  getAnswersByQuestionId: (questionId, page = 0, size = 10) => 
    api.get(`/answers/question/${questionId}?page=${page}&size=${size}`),
  getAnswerById: (id) => api.get(`/answers/${id}`),
  createAnswer: (answerData) => api.post('/answers', answerData),
  deleteAnswer: (id) => api.delete(`/answers/${id}`),
};

// Comment API
export const commentAPI = {
  getCommentsByAnswerId: (answerId, page = 0, size = 10) => 
    api.get(`/comments/answer/${answerId}?page=${page}&size=${size}`),
  getRepliesByCommentId: (commentId, page = 0, size = 10) => 
    api.get(`/comments/comment/${commentId}?page=${page}&size=${size}`),
  getCommentById: (id) => api.get(`/comments/${id}`),
  createComment: (commentData) => api.post('/comments', commentData),
  deleteComment: (id) => api.delete(`/comments/${id}`),
};

// Tag API
export const tagAPI = {
  getAllTags: () => api.get('/tags'),
  getTagById: (id) => api.get(`/tags/${id}`),
  createTag: (tagData) => api.post('/tags', tagData),
  deleteTag: (id) => api.delete(`/tags/${id}`),
};

// Feed API
export const feedAPI = {
  getUserFeed: (userId, page = 0, size = 10) => 
    api.get(`/feed/${userId}?page=${page}&size=${size}`),
};

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getCurrentUser: () => api.get('/auth/me'),
};

export default api;