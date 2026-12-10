// src/api/axiosClient.js
import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'https://localhost:7154/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 1. Request Interceptor: Her istek çıkmadan önce token varsa header'a ekle
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 2. Response Interceptor: Yanıtı veya ortak hataları tek noktada işle
axiosClient.interceptors.response.use(
  (response) => response.data, // İstersen doğrudan data dönebilirsin
  (error) => {
    const status = error.response?.status;
    const backendMessage =
      error.response?.data?.message ||
      error.response?.data?.title ||
      'Beklenmeyen bir hata oluştu.';

    if (status === 401) {
      localStorage.removeItem('accessToken');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    // Bileşenlerin temiz mesaj okuyabilmesi için hata nesnesini zenginleştir
    const normalizedError = {
      status,
      message:
        status === 403
          ? 'Bu işlem için yetkiniz bulunmuyor.'
          : !error.response
          ? 'Sunucuya bağlanılamadı. Bağlantınızı kontrol edin.'
          : backendMessage,
      raw: error,
    };

    return Promise.reject(normalizedError);
  }
);

export default axiosClient;