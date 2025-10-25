import React, { useState, useEffect, useCallback } from "react";
import RegisterUser from "../../services/RegisterApi";
import LoginScreen from "../Login/LoginScreen"
import { FaEye, FaEyeSlash, FaInfoCircle } from "react-icons/fa";
import indianStatesDistricts from "../../assets/indian_states_districts.json";
import "./RegisterScreen.css";
import background from '../../assets/bag.png';
import { useNavigate } from 'react-router-dom'; 

const RegisterScreen = () => {
  const navigate = useNavigate(); // Initialize useNavigate hook
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone_number: "",
    age: "",
    address: "",
    state: "",
    city: "",
    password: "",
    confirmPassword: ""
  });


  const [errors, setErrors] = useState({});

  const [touched, setTouched] = useState({});

  const [cities, setCities] = useState([]);

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isFormValid, setIsFormValid] = useState(false);

  const [showLogin, setShowLogin] = useState(false);

    

  const validateForm = useCallback(() => {
    const newErrors = {};

    if (!form.name) newErrors.name = "Name is required";

    if (!form.email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/))
      newErrors.email = "Invalid email";

    if (!form.phone_number.match(/^\d{10}$/))
      newErrors.phone_number = "Phone must be 10 digits";

    if (!form.age || parseInt(form.age) <= 12)
      newErrors.age = "Age must be over 12";

    if (!form.state) newErrors.state = "State is required";

    if (!form.city) newErrors.city = "City is required";


    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,100}$/;

    if (!passwordRegex.test(form.password))
      newErrors.password =
        "Password must be 8+ characters with uppercase, lowercase, number, and special character";

    if (form.confirmPassword !== form.password)
      newErrors.confirmPassword = "Passwords do not match";


    return newErrors;
  }, [form]);



  useEffect(() => {
    const currentErrors = validateForm();
    setErrors(currentErrors);
    setIsFormValid(Object.keys(currentErrors).length === 0);
  }, [form, validateForm]);


  if (showLogin) {
    return <LoginScreen />; 
  }


  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === "state") {
      setCities(indianStatesDistricts[value] || []);
      setForm((prev) => ({ ...prev, city: "" }));
    }
  };



  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    // Line 111 - Additional Validation Example
    if (form.address.trim().length < 5) {
      setErrors((prev) => ({ ...prev, address: "Address too short" }));
      setTouched((prev) => ({ ...prev, address: true }));
      return;
    }

    const payload = {
      name: form.name,
      email: form.email,
      phone_number: form.phone_number,
      age: parseInt(form.age),
      address: form.address,
      city: form.city,
      state: form.state,
      password: form.password,
      user_type_id: 1
    };

    try {
      await RegisterUser(payload);
      console.log("Registration successful");
      navigate('/login');
    } catch (err) {
      console.error("Registration error:", err);
    }
  };



  return (
    
      <div className="register-container" style={{ backgroundImage: `url(${background})` }}>
  <div className="register-form-container">
      <h2 className="register-form-title">Safe Road AI</h2>
      <p className="register-form-description">Create your account</p>

      <form onSubmit={handleSubmit} className="register-register-form">

        {/* Name */}
        <label className="register-form-label">
          Name
          <input type="text" name="name" value={form.name} onChange={handleChange} onBlur={handleBlur} className="register-form-input" placeholder="Enter your name" />
          {touched.name && errors.name && <span className="register-error-message">{errors.name}</span>}
        </label>

        {/* Email */}
        <label className="register-form-label">
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} onBlur={handleBlur} className="register-form-input" placeholder="example@email.com" />
          {touched.email && errors.email && <span className="register-error-message">{errors.email}</span>}
        </label>

        {/* Phone Number */}
        <label className="register-form-label">
          Phone Number
          <input type="text" name="phone_number" value={form.phone_number} onChange={handleChange} onBlur={handleBlur} className="register-form-input" placeholder="10-digit phone number" />
          {touched.phone_number && errors.phone_number && <span className="register-error-message">{errors.phone_number}</span>}
        </label>

        {/* Age */}
        <label className="register-form-label">
          Age
          <input type="number" name="age" value={form.age} onChange={handleChange} onBlur={handleBlur} className="register-form-input" placeholder="Enter your age" />
          <small className="form-note">Must be greater than 12</small>
          {touched.age && errors.age && <span className="register-error-message">{errors.age}</span>}
        </label>

        {/* Address */}
        <label className="register-form-label">
          Address
          <textarea name="address" value={form.address} onChange={handleChange} onBlur={handleBlur} className="register-form-textarea" placeholder="Enter your address" />
          {touched.address && errors.address && <span className="register-error-message">{errors.address}</span>}
        </label>

        {/* State */}
        <label className="register-form-label">
          State
          <select name="state" value={form.state} onChange={handleChange} onBlur={handleBlur} className="register-form-select">
            <option value="">Select State</option>
            {Object.keys(indianStatesDistricts).map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
          {touched.state && errors.state && <span className="register-error-message">{errors.state}</span>}
        </label>

        {/* City */}
        <label className="register-form-label">
          City
          <select name="city" value={form.city} onChange={handleChange} onBlur={handleBlur} className="register-form-select">
            <option value="">Select City</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          {touched.city && errors.city && <span className="register-error-message">{errors.city}</span>}
        </label>

        {/* Password */}
        <label className="register-form-label">
          Password
          <div className="register-password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="register-form-input"
              placeholder="Enter password"
            />
            <span className="register-eye-icon" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          {touched.password && errors.password && (
            <div className="register-error-with-info">
              <span className="register-error-message">{errors.password}</span>
              <span className="register-info-icon-inline" title="At least 8 characters, uppercase, lowercase, number, special char">
                <FaInfoCircle />
              </span>
            </div>
          )}
        </label>

        {/* Confirm Password */}
        <label className="register-form-label">
          Confirm Password
          <div className="register-password-wrapper">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              className="register-form-input"
              placeholder="Confirm password"
            />
            <span className="register-eye-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          {touched.confirmPassword && errors.confirmPassword && <span className="register-error-message">{errors.confirmPassword}</span>}
        </label>

        <button type="submit" className="register-form-button" disabled={!isFormValid}>
          Register
        </button>
      </form>

       <p className="register-login-link">
        Already have an account?{" "}
        <span onClick={() => setShowLogin(true)} style={{ cursor: 'pointer', color: 'blue' }}>
          Login
        </span>
      </p>
    </div>
    </div>
  );
};


export default RegisterScreen;
