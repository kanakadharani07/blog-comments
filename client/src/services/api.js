import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
  updateProfile: (data) => API.put('/auth/profile', data),
  changePassword: (data) => API.put('/auth/password', data)
};

export const postAPI = {
  getPosts: (params) => API.get('/posts', { params }),
  getPost: (id) => API.get(`/posts/${id}`),
  createPost: (data) => API.post('/posts', data),
  updatePost: (id, data) => API.put(`/posts/${id}`, data),
  deletePost: (id) => API.delete(`/posts/${id}`),
  getUserPosts: () => API.get('/posts/user'),
  likePost: (id) => API.post(`/posts/${id}/like`),
  getStats: () => API.get('/posts/stats')
};

export const commentAPI = {
  getComments: (postId) => API.get(`/comments/${postId}`),
  createComment: (postId, data) => API.post(`/comments/${postId}`, data),
  deleteComment: (id) => API.delete(`/comments/${id}`)
};

export default API;
