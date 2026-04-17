import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

// 创建 axios 实例
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加 token
api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // token 过期，清除本地存储
      if (typeof window !== 'undefined') {
        localStorage.removeItem('admin_token');
      }
    }
    return Promise.reject(error);
  }
);

// 公开 API
export const jobsAPI = {
  // 获取职位列表
  getList: (params) => api.get('/api/jobs', { params }),
  
  // 获取职位详情
  getById: (id) => api.get(`/api/jobs/${id}`),
  
  // 申请职位
  apply: (id, data) => api.post(`/api/jobs/${id}/apply`, data),
};

// 管理 API
export const adminAPI = {
  // 登录
  login: (credentials) => api.post('/api/admin/login', credentials),
  
  // 职位管理
  jobs: {
    getList: (params) => api.get('/api/admin/jobs', { params }),
    getById: (id) => api.get(`/api/admin/jobs/${id}`),
    create: (data) => api.post('/api/admin/jobs', data),
    update: (id, data) => api.put(`/api/admin/jobs/${id}`, data),
    delete: (id) => api.delete(`/api/admin/jobs/${id}`),
    togglePublish: (id, isPublished) => api.patch(`/api/admin/jobs/${id}/publish`, { is_published: isPublished }),
  },
};

export default api;
