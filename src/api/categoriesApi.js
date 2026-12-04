import apiClient from './client';

// Categories always come from the backend: their ids must match real rows,
// otherwise creating or updating a gig/task with that category fails.
export const categoriesApi = {
  getCategories: async (params = {}) => {
    // params: { page, size }
    const response = await apiClient.get('/api/categories', { params });
    const data = response.data;
    return Array.isArray(data) ? data : (data?.items || []);
  },

  getCategoryById: async (id) => {
    const response = await apiClient.get(`/api/categories/${id}`);
    return response.data;
  },

  createCategory: async (categoryData) => {
    // categoryData: { name, description }
    const response = await apiClient.post('/api/categories', categoryData);
    return response.data;
  },

  updateCategory: async (id, categoryData) => {
    const response = await apiClient.put(`/api/categories/${id}`, categoryData);
    return response.data;
  },

  deleteCategory: async (id) => {
    const response = await apiClient.delete(`/api/categories/${id}`);
    return response.data;
  },
};
