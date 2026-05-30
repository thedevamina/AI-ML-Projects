import React, { useState, useEffect } from 'react';
import './Classifiers.css';

function Classifiers() {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/comparison')
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => { setError('Cannot connect to API!'); setLoading(false); });
  }, []);

  if (loading) return <div className="cls-loading">Loading classifier data...</div>;
  if (error)   return <div className="cls-error">⚠️ {error}</div>;

  const maxAcc = Math.max(...data.classifiers.map(c => c.accuracy));

  const classifierInfo = {
    'KNN': {
      full:  'K-Nearest Neighbors',
      icon:  '🔵',
      desc:  'Classifies based on similarity to K nearest training examples. Simple and intuitive.',
      pros:  ['Easy to understand', 'No training time', 'Works well with small data'],
      cons:  ['Slow prediction', 'Sensitive to irrelevant features', 'Memory intensive'],
    },
    'Naive Bayes': {
      full:  'Gaussian Naive Bayes',
      icon:  '🟢',
      desc:  'Probabilistic classifier based on Bayes theorem. Assumes feature independence.',
      pros:  ['Very fast', 'Works well with small data', 'Good baseline model'],
      cons:  ['Assumes independence', 'Less accurate with correlated features'],
    },
    'SVM': {
      full:  'Support Vector Machine',
      icon:  '🟡',
      desc:  'Finds optimal hyperplane to separate classes. Uses RBF kernel for non-linear data.',
      pros:  ['Effective in high dimensions', 'Robust to overfitting', 'Versatile kernels'],
      cons:  ['Slow on large datasets', 'Sensitive to feature scaling'],
    },
    'Neural Network': {
      full:  'Multi-Layer Perceptron',
      icon:  '🔴',
      desc:  'Deep learning model with 2 hidden layers (64, 32 neurons). Learns complex patterns.',
      pros:  ['Learns complex patterns', 'Flexible architecture', 'High accuracy potential'],
      cons:  ['Needs more data', 'Computationally expensive', 'Hard to interpret'],
    },
    'Random Forest': {
      full:  'Random Forest Classifier',
      icon:  '🟣',
      desc:  'Ensemble of 200 decision trees. Each tree votes and majority wins.',
      pros:  ['Handles overfitting well', 'Feature importance', 'No scaling needed'],
      cons:  ['Slower than single tree', 'Less interpretable'],
    },
  };

  return (
    <div className="cls-page">
      <div className="cls-header">
        <h1> Classifier Comparison</h1>
        <p>Compare all 5 ML classifiers trained on ClientIQ dataset</p>
      </div>

      {/* Summary Cards */}
      <div className="cls-summary">
        <div className="summary-card">
          <span className="summary-icon">🏆</span>
          <span className="summary-label">Best Model</span>
          <span className="summary-value">{data.best_model}</span>
        </div>
        <div className="summary-card">
          <span className="summary-icon">🎯</span>
          <span className="summary-label">Best Accuracy</span>
          <span className="summary-value">{data.best_accuracy}%</span>
        </div>
        <div className="summary-card">
          <span className="summary-icon">📦</span>
          <span className="summary-label">Training Records</span>
          <span className="summary-value">{data.total_records.toLocaleString()}</span>
        </div>
        <div className="summary-card">
          <span className="summary-icon">🔧</span>
          <span className="summary-label">Features Used</span>
          <span className="summary-value">{data.features.length}</span>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="card cls-chart-card">
        <h2>Accuracy Comparison Chart</h2>
        <div className="bar-chart">
          {data.classifiers.map((c, i) => (
            <div key={i} className="bar-item">
              <div className="bar-label">
                <span>{classifierInfo[c.name]?.icon} {c.name}</span>
                <span className={`bar-acc ${c.accuracy === maxAcc ? 'best' : ''}`}>
                  {c.accuracy}%
                  {c.accuracy === maxAcc && ' 🏆'}
                </span>
              </div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${c.accuracy === maxAcc ? 'bar-best' : ''}`}
                  style={{ width: `${c.accuracy}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Classifier Cards */}
      <div className="cls-cards">
        {data.classifiers.map((c, i) => {
          const info = classifierInfo[c.name] || {};
          const isBest = c.accuracy === maxAcc;
          return (
            <div key={i} className={`cls-card card ${isBest ? 'cls-card-best' : ''}`}>
              {isBest && <div className="best-badge">🏆 Best Model</div>}
              <div className="cls-card-header">
                <span className="cls-icon">{info.icon}</span>
                <div>
                  <h3>{c.name}</h3>
                  <p className="cls-full">{info.full}</p>
                </div>
                <span className={`cls-acc ${isBest ? 'cls-acc-best' : ''}`}>
                  {c.accuracy}%
                </span>
              </div>

              <p className="cls-desc">{info.desc}</p>

              <div className="cls-pros-cons">
                <div className="cls-pros">
                  <h4> Pros</h4>
                  <ul>
                    {info.pros?.map((p, j) => <li key={j}>{p}</li>)}
                  </ul>
                </div>
                <div className="cls-cons">
                  <h4>Cons</h4>
                  <ul>
                    {info.cons?.map((c, j) => <li key={j}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Features Used */}
      <div className="card cls-features-card">
        <h2>Features Used for Training</h2>
        <div className="features-list">
          {data.features.map((f, i) => (
            <div key={i} className="feature-item">
              <span className="feature-num">{i + 1}</span>
              <span className="feature-name">{f.replace(/_/g, ' ')}</span>
              <span className="feature-type">Numerical</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Classifiers;