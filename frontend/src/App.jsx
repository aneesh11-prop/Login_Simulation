import React from 'react';
import Login from './Login'; 

function App() {
  return (
    <div className="App" style={styles.appContainer}>
      {

      }
      <header style={styles.header}>
        <h1>MERN Login Simulation</h1>
      </header>
      
      <main>
        <Login />
      </main>
      
      <footer>
        <p>Frontend interacts with Express backend on port 3000.</p>
      </footer>
    </div>
  );
}

// Simple styles for the overall layout
const styles = {
  appContainer: {
    textAlign: 'center',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    padding: '10px 0',
    borderBottom: '1px solid #eee'
  }
};

export default App;