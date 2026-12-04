import apiClient from './client';
import { cleanParams } from './params';

/**
 * Gigs come only from the backend, which does the searching, filtering,
 * sorting and paging. Errors are passed on so pages can show them.
 */
export const gigsApi = {
  /**
   * @param {{ search?: string, category_id?: number, seller_id?: number, min_price?: number,
   *   max_price?: number, sort_by?: 'newest'|'oldest'|'price_low'|'price_high'|'alphabetical',
   *   page?: number, size?: number }} params
   * @returns {Promise<{ total: number, page: number, size: number, pages: number, items: object[] }>}
   */
  getGigs: async (params = {}) => {
    const response = await apiClient.get('/api/gigs', { params: cleanParams(params) });
    return response.data;
  },

  getGigById: async (id) => {
    const response = await apiClient.get(`/api/gigs/${id}`);
    return response.data;
  },

  /** @param {{ title: string, description: string, price: number, category_id: number }} gigData */
  createGig: async (gigData) => {
    const response = await apiClient.post('/api/gigs', gigData);
    return response.data;
  },

  updateGig: async (id, gigData) => {
    const response = await apiClient.put(`/api/gigs/${id}`, gigData);
    return response.data;
  },

  deleteGig: async (id) => {
    await apiClient.delete(`/api/gigs/${id}`);
  },
};
