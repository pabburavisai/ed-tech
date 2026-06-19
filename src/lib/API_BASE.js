import axios from 'axios';

const API_BASE = 'http://localhost:5000';

// Create axios instance with credentials enabled by default
export const axiosInstance = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // This enables cookies to be sent and received
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API_BASE;