import React, { useState } from 'react';
import Home from './pages/Home';
import Recommendation from './pages/Recommendation';
import Classifiers from './pages/Classifiers';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand">
          <span className="nav-logo">💼</span>
          <span className="nav-title">ClientIQ</span>
        </div>
        <div className="nav-links">
          <button
            className={`nav-btn ${activePage === 'home' ? 'active' : ''}`}
            onClick={() => setActivePage('home')}
          >
            Home
          </button>
          <button
            className={`nav-btn ${activePage === 'recommendation' ? 'active' : ''}`}
            onClick={() => setActivePage('recommendation')}
          >
             Recommendation
          </button>
          <button
            className={`nav-btn ${activePage === 'classifiers' ? 'active' : ''}`}
            onClick={() => setActivePage('classifiers')}
          >
             Classifiers
          </button>
        </div>
      </nav>

      {/* Pages */}
      <div className="page-content">
        {activePage === 'home'           && <Home setActivePage={setActivePage} />}
        {activePage === 'recommendation' && <Recommendation />}
        {activePage === 'classifiers'    && <Classifiers />}
      </div>

      <footer className="footer">
        <p>ClientIQ — AI-Powered Freelancer Platform Recommendation System</p>
        <p>Built with React + Flask + Machine Learning</p>
        
      </footer>
    </div>
  );
}

export default App;