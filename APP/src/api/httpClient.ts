import axios from 'axios';

const BASE_URL = 'http://10.0.2.2/Prueba-Tecnica-para-Desarrollador-Fullstack-master/LMS/public/api';

export const httpClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
