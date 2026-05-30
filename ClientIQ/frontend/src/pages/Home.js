import React from 'react';
import './Home.css';

function Home({ setActivePage }) {
  const stats = [
    { icon: '🤖', value: '5',     label: 'ML Classifiers Compared' },
    { icon: '📊', value: '77%',   label: 'Best Model Accuracy' },
    { icon: '💼', value: '5000',  label: 'Training Records' },
    { icon: '🎯', value: '3',     label: 'Platforms Covered' },
  ];

  const features = [
    {
      icon: '🎯',
      title: 'Smart Recommendation',
      desc: 'AI analyzes your skills, experience, and hourly rate to recommend the best freelancing platform for you.'
    },
    {
      icon: '📊',
      title: 'Classifier Comparison',
      desc: 'Compare 5 ML classifiers — KNN, Naive Bayes, SVM, Neural Network, Random Forest — with visual charts.'
    },
    {
      icon: '💰',
      title: 'Earnings Estimate',
      desc: 'Get realistic monthly earnings estimate based on your experience level and hourly rate.'
    },
    {
      icon: '💡',
      title: 'Business Insights',
      desc: 'Know your market rate, demand level, and personalized tips to grow your freelancing business.'
    },
    {
      icon: '📈',
      title: 'Platform Rankings',
      desc: 'See how all platforms rank for your profile with percentage scores and visual bars.'
    },
    {
      icon: '🔍',
      title: 'Multi-Select Skills',
      desc: 'Select up to 10 skills and get a comprehensive recommendation based on your complete profile.'
    },
  ];

  const platforms = [
     
    { name: 'Upwork',     icon: '🔵', best: 'Expert',       desc: 'Best for experienced professionals' },
    { name: 'Freelancer', icon: '🟡', best: 'Intermediate',  desc: 'Great for mid-level freelancers' },
    { name: 'Fiverr',     icon: '🟢', best: 'Beginner',     desc: 'Perfect for beginners to start' },
  ];

  return (
    <div className="home">
      {/* Hero */}
      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Find Your Perfect <br />
            <span className="gradient-text">Freelancing Platform</span>
          </h1>
          <p className="hero-subtitle">
            AI-powered recommendation system that analyzes your skills,
            experience, and goals to match you with the best platform
            for maximum earnings and success.Work on platforn that will suits you more 
          </p>
          <div className="hero-buttons">
            <button
              className="hero-btn-primary"
              onClick={() => setActivePage('recommendation')}
            >
              Get Recommendation
            </button>
            <button
              className="hero-btn-secondary"
              onClick={() => setActivePage('classifiers')}
            >
               View Model Comparison
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-header">AI Recommendation</div>
            <div className="hero-card-platform">Upwork 🔵</div>
            <div className="hero-card-confidence">Confidence: 89%</div>
            <div className="hero-card-bar">
              <div className="hero-card-fill" style={{width: '89%'}} />
            </div>
            <div className="hero-card-earnings">Est. Monthly: $3,200</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-section">
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <span className="stat-icon">{s.icon}</span>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="section">
        <h2 className="section-title">What ClientIQ Offers</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Platforms */}
      <div className="section">
        <h2 className="section-title">Platforms We Cover</h2>
        <div className="platforms-grid">
          {platforms.map((p, i) => (
            <div key={i} className="platform-card">
              <span className="platform-icon">{p.icon}</span>
              <h3>{p.name}</h3>
              <span className="platform-best">Best for: {p.best}</span>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section">
        <h2>Ready to Find Your Platform?</h2>
        <p>Get your personalized recommendation in seconds</p>
        <button
          className="hero-btn-primary"
          onClick={() => setActivePage('recommendation')}
        >
          Get Started Now
        </button>
      </div>
    </div>
  );
}

export default Home;