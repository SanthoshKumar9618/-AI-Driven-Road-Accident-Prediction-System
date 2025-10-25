import API_BASE_URL from "./config.js";

const RegisterUser = async (userData) => {
  const payload = {
    ...userData,
    age: parseInt(userData.age),
    user_type_id: userData.user_type_id ?? 0,
  };

  try {
    const response = await fetch(`${API_BASE_URL}api/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const responseData = await response.json();

    if (!response.ok) {
      const errorMessage = responseData.message || "Registration failed. Please try again.";
      throw new Error(errorMessage);
    }

    return responseData;

  } catch (error) {
    console.error("Register API Error:", error);
    throw new Error(error.message || "Something went wrong during registration.");
  }
};

export default RegisterUser;
