import React, { useState } from 'react';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(null);

  // Function to handle the form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Logging in...'); // Clear previous message and show loading

    try {
      // 1. Send a POST request to the backend /login route
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // 2. Send the username and password in the request body
        body: JSON.stringify({ username, password }),
      });

      // 3. Parse the JSON response from the server
      const data = await response.json();

      // 4. Update the state based on the server's response
      setMessage(data.message);
      setIsSuccess(data.success);

      // Optional: Clear fields on successful login
      if (data.success) {
        // In a real app, you would redirect the user here
        // setUsername('');
        // setPassword('');
      }

    } catch (error) {
      console.error('Login error:', error);
      setMessage('An error occurred while connecting to the server.');
      setIsSuccess(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Simple Login Simulation</h2>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Username Input */}
        <label style={styles.label}>
          Username:
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={styles.input}
          />
        </label>

        {/* Password Input */}
        <label style={styles.label}>
          Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
        </label>

        {/* Submit Button */}
        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>

      {/* Result Message Display */}
      {message && (
        <p style={{ 
          ...styles.message, 
          color: isSuccess ? 'green' : 'red' 
        }}>
          {message}
        </p>
      )}
      
      <div style={styles.hint}>
        **Hint:** Use **admin** / **1234**
      </div>
    </div>
  );
}

// Simple inline styles for demonstration purposes
const styles = {
  container: {
    maxWidth: '400px',
    margin: '50px auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    padding: '20px 0'
  },
  label: {
    textAlign: 'left',
    fontSize: '16px',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '10px',
    marginTop: '5px',
    boxSizing: 'border-box',
    borderRadius: '4px',
    border: '1px solid #ddd'
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  message: {
    fontWeight: 'bold',
    padding: '10px',
    border: '1px dashed',
    borderRadius: '4px'
  },
  hint: {
    marginTop: '20px',
    fontSize: '14px',
    color: '#666'
  }
};

export default Login;