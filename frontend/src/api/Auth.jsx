// src/api/Auth.jsx
import api from './axios';

export const login = async (credentials) => {
    return api.post('/api/auth/login', credentials);
};

export const register = async (data) => {
    return api.post('/api/auth/register', data);
}   

export const logout = async () => {
    return api.post('/api/auth/logout');
}

export const getUser = async () => {
    return api.get('/api/auth/user');
}

export const forgotPassword = async (email) => {
    return api.post('/api/auth/forgot-password', { email });
}

export const resetPassword = async (data) => {
    return api.post('/api/auth/reset-password', data);
}

export const updateProfile = async (data) => {
    return api.put('/api/auth/user', data);
}

export const changePassword = async (data) => {
    return api.post('/api/auth/user/change-password', data);
}