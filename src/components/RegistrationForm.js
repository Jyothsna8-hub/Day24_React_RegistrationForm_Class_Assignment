import React, { useState } from 'react';
import './RegistrationForm.css';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    gender: '',
    skills: [],
    country: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter((skill) => skill !== value)
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
  };

  return (
    <div className="form-container">
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />

        <label>Password:</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} />

        <label>Gender:</label>
        <div>
          <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
          <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
        </div>

        <label>Skills:</label>
        <div>
          <input type="checkbox" name="skills" value="HTML" onChange={handleChange} /> HTML
          <input type="checkbox" name="skills" value="CSS" onChange={handleChange} /> CSS
          <input type="checkbox" name="skills" value="JavaScript" onChange={handleChange} /> JavaScript
          <input type="checkbox" name="skills" value="React" onChange={handleChange} /> React
        </div>

        <label>Country:</label>
        <select name="country" value={formData.country} onChange={handleChange}>
          <option value="">Select</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
          <option value="Canada">Canada</option>
        </select>

        <button type="submit">Register</button>
      </form>

      {/* Display details */}
      <div className="result">
        <h3>User Details</h3>
        <p><b>Name:</b> {formData.name}</p>
        <p><b>Email:</b> {formData.email}</p>
        <p><b>Password:</b> {formData.password}</p>
        <p><b>Gender:</b> {formData.gender}</p>
        <p><b>Skills:</b> {formData.skills.join(', ')}</p>
        <p><b>Country:</b> {formData.country}</p>
      </div>
    </div>
  );
};

export default RegistrationForm;
