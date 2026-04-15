import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const searchStockSymbol = async (query) => {
  if (!query || query.trim() === '') {
    return [];
  }

  try {
    const response = await apiClient.get(`/symbols/${encodeURIComponent(query)}`);
    return response.data;
  } catch (error) {
    console.error('Error searching stock symbols:', error);
    throw error;
  }
};
