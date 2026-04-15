import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const queryLlmService = async (query, ticker, year) => {
  if (!query) {
    return "Please provide a query";
  }
  try {
    const response = await apiClient.post(`/query/${ticker}/${year}`, {
      query: query,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return "No results found";
    }
    console.error('Error querying LLM:', error);
    throw error;
  }
};

