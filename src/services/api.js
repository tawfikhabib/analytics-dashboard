import axios from 'axios';
import { mockDashboard } from '../mocks/data';

const baseURL = import.meta.env.VITE_API_BASE_URL || ''; // empty = use mock

export async function fetchDashboard(filters = { range: '14d', category: 'All' }) {
  // Use real API if configured, else use mock
  if (baseURL) {
    const { data } = await axios.get(`${baseURL}/dashboard`, { params: filters });
    return data;
  }
  // Simulate latency for realism
  await new Promise((r) => setTimeout(r, 300));
  return mockDashboard(filters);
}