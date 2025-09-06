import axios from 'axios';

// Create an axios instance with default config
const api = axios.create({
  baseURL: 'http://localhost:5000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  // Add withCredentials for CORS support
  withCredentials: true
});

// Add a flag to track if we've shown the connection error message
let hasShownConnectionError = false;

// Add a request interceptor for logging purposes
api.interceptors.request.use(
  config => {
    console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  error => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add a response interceptor
api.interceptors.response.use(
  response => {
    console.log(`API Response from ${response.config.url}:`, response.status);
    return response;
  },
  error => {
    // Create a more user-friendly error message
    let errorMessage = 'An unexpected error occurred';
    
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      console.error('API Error Response:', error.response.status, error.response.data);
      errorMessage = error.response.data.message || `Server error: ${error.response.status}`;
    } else if (error.request) {
      // The request was made but no response was received
      console.error('API No Response:', error.request);
      errorMessage = 'No response from server. Please check if the backend is running.';
      
      // Show a more visible error message for connection issues
      if (!hasShownConnectionError) {
        alert('Cannot connect to the backend server. Please make sure the backend is running at http://localhost:5000');
        console.error('---------------------------------------');
        console.error('BACKEND CONNECTION ERROR');
        console.error('Please make sure you started the backend server with ./start-backend.ps1');
        console.error('or by running the launcher script with option 1 or 3.');
        console.error('The backend should be running at: http://localhost:5000');
        console.error('---------------------------------------');
        hasShownConnectionError = true; // Only show once per session
      }
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error('API Request Setup Error:', error.message);
      errorMessage = `Request error: ${error.message}`;
    }
    
    error.userMessage = errorMessage;
    return Promise.reject(error);
  }
);

export default api;
