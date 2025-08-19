import axios from 'axios';
import authUtils from './auth';

const DUMMY_BASE_URL = 'https://dummyjson.com';

export const http = axios.create({
  baseURL: DUMMY_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Add request interceptor to include auth token
http.interceptors.request.use(
  (config) => {
    const token = authUtils.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle token expiration
http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      authUtils.clearAuthData();
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authService = {
  async login({ username, password }: { username: string; password: string }) {
    const { data } = await http.post('/auth/login', { username, password, expiresInMins: 60 });
    return data; // includes token and user
  },
  async logout() {
    return true; // DummyJSON doesn't have logout; in a real app we'd revoke token
  },
};

export const postService = {
  async fetchPosts() {
    const { data } = await http.get('/posts');
    return data.posts;
  },
  async fetchPostById(id: number) {
    const { data } = await http.get(`/posts/${id}`);
    return data;
  },
};
