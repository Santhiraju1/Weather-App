
import React, { useState } from 'react'; 
import './Login.css';
import { Link } from 'react-router-dom';

function Login({ toggleForm }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful login
    alert(`Login successful! Username: ${formData.username}`);
    // Assuming you want to redirect or close the form
    // For example, redirect to home page:
    window.location.href = "/";
    // Or close the form:
    // toggleForm();  
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className='login-font text-3xl font-bold mb-4'>Login</h2>
        <div className="form-group">
          <label className='user-font'>User Name:</label>
          <input
            type="text"
            name="username"
            placeholder="Enter User Name"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label className='user-font'>Password:</label>
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group-remember">
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
          />
          <label className='user-font'>Remember Me</label>
        </div>
        <div className="button-group">
          <button type="submit" className="login-button">
            Login
          </button>
          <Link to="/signup">
      <button
        type="button"
        className="new-user-button"
      >
        New User? Register here
      </button>
    </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;



