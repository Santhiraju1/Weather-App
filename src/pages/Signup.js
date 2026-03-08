import React, { useState } from 'react';
import './Signup.css';
import { Link } from 'react-router-dom';

function Signup({ toggleForm }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    role: '',
  });

  const [error, setError] = useState(''); // For error messages
  const [isRegistered, setIsRegistered] = useState(false);
  const existingUsers = ['existingUser1']; // Dummy existing users

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const validatePassword = (password) => {
    // Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one special character
    const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*]).{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsRegistered(false);
    setError('');

    // Validation checks
    if (!formData.username) {
      setError('User Name is required.');
    } else if (!formData.password || !validatePassword(formData.password)) {
      setError('Password must contain at least 8 characters, 1 uppercase letter, and 1 special character.');
    } else if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
    } else if (existingUsers.includes(formData.username)) {
      setError('User already exists.');
    } else {
      setIsRegistered(true);
      alert('Registered successfully!');
      setFormData({
        username: '',
        password: '',
        confirmPassword: '',
        role: ''
      });
      // Redirect to home page
      window.location.href = '/';
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2 className='signup-title text-3xl font-bold mb-4'>Signup</h2>

        {/* Username */}
        <div className="form-group">
          <label className='form-label'>User Name:</label>
          <input
            type="text"
            name="username"
            placeholder="Enter User Name"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <span className="required-field">User name is a required field</span>
        </div>

        {/* Password */}
        <div className="form-group">
          <label className='form-label'>Password:</label>
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <span className="required-field">Password is a required field</span>
          {/* Display error message */}
          {error && <div className='error-message'>{error}</div>}
        </div>
        
        {/* Confirm Password */}
        <div className="form-group">
          <label className='form-label'>Confirm Password:</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>

        {/* Role Dropdown */}
        <div className="form-group">
          <label className='form-label'>Role:</label>
          <select name="role" value={formData.role} onChange={handleChange} required>
            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="Normal">Normal</option>
          </select>
        </div>
        
        {/* Registration success and buttons */}
        {isRegistered && <div className="success-message">Registered successfully!</div>}
        <div className="button-group">
          <button type="submit" className="register-button">
            Register
          </button>
          <Link to="/login">
          <button
          
            type="button"
            className="existing-user-button"
             // Switch to login form
          >
            Existing User? Login here
          </button>
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Signup;













