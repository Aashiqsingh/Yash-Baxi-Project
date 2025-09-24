import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const OtpVerification = ({ onVerify }) => {
  const [otp, setOtp] = useState('');

  let navigate = useNavigate();

  const handleChange = (e) => {
    // Allow only numbers (or letters if token is alphanumeric)
    const value = e.target.value.replace(/[^0-9]/g, '');
    setOtp(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert('Please enter a 6-digit OTP');
      return;
    }

    let email = localStorage.getItem("email")

    try {
      const response = await axios.post("http://localhost:3000/user/verify-otp", { email, resetToken: otp });
      if (response.data.success) {
        alert("OTP verified successfully!");
        navigate("/resetPassword")
      } else {
        alert("Invalid OTP");
      }
    } catch (error) {
      console.error("OTP verification failed:", error);
      alert("Invalid OTP. Please try again.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>OTP Verification</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={handleChange}
          style={styles.input}
          maxLength={6}
          required
        />
        <button type="submit" style={styles.button}>
          Verify OTP
        </button>
      </form>
    </div>
  );
};

// Inline styles (replace with CSS if needed)
const styles = {
  container: {
    width: '300px',
    margin: '50px auto',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif'
  },
  form: {
    marginTop: '15px'
  },
  input: {
    width: '100%',
    padding: '10px',
    fontSize: '16px',
    marginBottom: '10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    textAlign: 'center'
  },
  button: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#007bff',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};
