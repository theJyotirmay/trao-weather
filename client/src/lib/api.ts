import axios from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    withCredentials: true, // Critical for HttpOnly cookies
    headers: {
        'Content-Type': 'application/json',
    },
});

// Response interceptor to handle errors globally
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // We can handle 401s specifically here (e.g. redirect to login)
        // but for now we just reject the promise
        return Promise.reject(error);
    }
);

export default api;
