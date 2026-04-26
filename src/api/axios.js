import axios from 'axios';

const instance = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL || 'https://mynewbackend.vercel.app',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

export default instance;
