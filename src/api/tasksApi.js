import apiClient from './client';
import { cleanParams } from './params';

/**
 * Tasks come only from the backend, which does the searching, filtering,
 * sorting and paging. Errors are passed on so pages can show them.
 */
export const tasksApi = {
  /**
   * @param {{ search?: string, category_id?: number, client_id?: number, status_filter?: string,
   *   min_budget?: number, max_budget?: number,
   *   sort_by?: 'newest'|'oldest'|'budget_high'|'budget_low'|'alphabetical', page?: number, size?: number }} params
   * @returns {Promise<{ total: number, page: number, size: number, pages: number, items: object[] }>}
   */
  getTasks: async (params = {}) => {
    const response = await apiClient.get('/api/tasks', { params: cleanParams(params) });
    return response.data;
  },

  getTaskById: async (id) => {
    const response = await apiClient.get(`/api/tasks/${id}`);
    return response.data;
  },

  /** @param {{ title: string, description: string, budget: number, category_id: number }} taskData */
  createTask: async (taskData) => {
    const response = await apiClient.post('/api/tasks', taskData);
    return response.data;
  },

  updateTask: async (id, taskData) => {
    const response = await apiClient.put(`/api/tasks/${id}`, taskData);
    return response.data;
  },

  deleteTask: async (id) => {
    await apiClient.delete(`/api/tasks/${id}`);
  },
};
