import axios from 'axios';

const api = axios.create({
    baseURL: 'http://backend_labo.test/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});


// Intercepteur pour ajouter le token automatiquement
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type'];
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth
/*export const auth = {
    login: (credentials) => api.post('/login', credentials),
    register: (data) => api.post('/register', data),
    logout: () => api.post('/logout'),
    getUser: () => api.get('/user'),
};*/
export const auth = {
    login: (credentials) => api.post('/login', credentials),
    register: (data) => api.post('/register', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    logout: () => api.post('/logout'),
    getUser: () => api.get('/user'),
};

// Admin
export const admin = {
    getPendingUsers: () => api.get('/admin/users/pending'),
    getAllUsers: () => api.get('/admin/users'),
    approveUser: (id) => api.post(`/admin/users/${id}/approve`),
    rejectUser: (id) => api.post(`/admin/users/${id}/reject`),
    assignRole: (id, roleId) => api.post(`/admin/users/${id}/assign-role`, { role_id: roleId }),
    getStats: () => api.get('/admin/stats'),
};

// Projects
export const projects = {
    getAll: () => api.get('/projects'),
    getOne: (id) => api.get(`/projects/${id}`),
    getById: (id) => api.get(`/projects/${id}`),
    create: (data) => api.post('/admin/projects', data),
    update: (id, data) => api.put(`/admin/projects/${id}`, data),
    delete: (id) => api.delete(`/admin/projects/${id}`),
    assignUser: (id, userId, role) => api.post(`/admin/projects/${id}/assign-user`, { user_id: userId, role }),
};

// Articles
export const articles = {
    getAll: () => api.get('/articles'),
    getOne: (id) => api.get(`/articles/${id}`),
    getMy: () => api.get('/my-articles'),
    create: (data) => api.post('/articles', data),
    update: (id, data) => api.put(`/articles/${id}`, data),
    publish: (id) => api.post(`/articles/${id}/publish`),
    delete: (id) => api.delete(`/articles/${id}`),
};
//groups
export const groups = {
    create: (data) => api.post('/admin/groups', data),
    update: (id, data) => api.put(`/admin/groups/${id}`, data),
    delete: (id) => api.delete(`/admin/groups/${id}`),
};
export const users = {
    getAll: () => api.get('/admin/users'),
};

export default api;
