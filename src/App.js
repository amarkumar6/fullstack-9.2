import React from 'react';
import Home from './components/Home';

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🚀 CI/CD Pipeline Demo</h1>
      <p>This React app auto-deploys using GitHub Actions!</p>
      <Home />
    </div>
  );
}

export default App;
