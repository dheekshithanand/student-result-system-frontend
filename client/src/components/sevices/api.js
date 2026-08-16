import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080', // Change this if your Spring Boot app uses a context path like /api
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API;