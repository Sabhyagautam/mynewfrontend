import axios from 'axios';

const instance = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL || 'https://rapidcare-backend-5rut.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

export default instance;
