import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const ingestDataService = async (ticker,year,quarter) => {
  if (!ticker || !quarter || !year) {
    return [];
  }
  try {
    const response = await apiClient.post(`/ingest/${ticker}/${year}/${quarter}`);
    return response.data;
  } catch (error) {
    console.error('Error ingesting data:', error);
    throw error;
  }
};
