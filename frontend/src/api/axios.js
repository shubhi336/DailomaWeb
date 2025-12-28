import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

let logoutCallback = null;

// Set logout callback from AuthContext
export const setLogoutCallback = (callback) => {
    logoutCallback = callback;
};

// Attach JWT token to every request if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('dailoma_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Global response error handler
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid — trigger logout
            if (logoutCallback) {
                logoutCallback();
            } else {
                // Fallback if callback isn't set (shouldn't happen in normal flow)
                localStorage.removeItem('dailoma_token');
                localStorage.removeItem('dailoma_user');
                window.location.href = '/';
            }
        }
        return Promise.reject(error);
    }
);

export default api;
