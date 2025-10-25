import API_BASE_URL from "./config.js";
 // Change this to your backend URL

export async function login_user(email, password) {
  try {
    const response = await fetch(`${API_BASE_URL}api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
      credentials: 'include', // If backend uses session cookies
    });

    const data = await response.json();
    return response.ok
      ? { success: true, data }
      : { success: false, error: data.error || 'Login failed' };
  } catch (error) {
    return { success: false, error: 'Network error' };
  }
}
