// src/features/products/services/productService.js
import axiosClient from '../../../../api/axiosClient';

const ENDPOINT = '/products';

export const productService = {
  getAll: (params) => axiosClient.get(ENDPOINT, { params }),
  getById: (id) => axiosClient.get(`${ENDPOINT}/${id}`),
  create: (payload) => axiosClient.post(ENDPOINT, payload),
  update: (id, payload) => axiosClient.put(`${ENDPOINT}/${id}`, payload),
  remove: (id) => axiosClient.delete(`${ENDPOINT}/${id}`),
};