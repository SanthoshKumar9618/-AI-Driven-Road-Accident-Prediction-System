// This file can be used for common API calls or setting up an Axios instance
import { toast } from 'react-toastify';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust if your backend runs on a different port

const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
};

const apiCall = async (url, method = 'GET', data = null, authRequired = true) => {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (authRequired) {
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    } else {
      toast.error("Authentication required. Please log in.");
      // Optionally redirect to login page
      // window.location.href = '/login';
      throw new Error("No authentication token found.");
    }
  }

  const config = {
    method,
    headers,
    body: data ? JSON.stringify(data) : null,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, config);
    const responseData = await handleResponse(response);

    if (!response.ok) {
      const errorMessage = responseData.message || responseData.error || `HTTP error! status: ${response.status}`;
      toast.error(errorMessage);
      throw new Error(errorMessage);
    }
    return responseData;
  } catch (error) {
    console.error("API call failed:", error);
    if (!error.message.includes("Authentication required")) { // Avoid double toast for auth errors
      toast.error(`Error: ${error.message}`);
    }
    throw error;
  }
};

export default apiCall;