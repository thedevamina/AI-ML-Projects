import React, { useState } from 'react';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handlePredict = async () => {
    if (!image) {
      setError('Please select an image first!');
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('image', image);

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError('Could not connect to API. Make sure Flask is running!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>🌿 CropIQ</h1>
        <p>AI-Powered Crop Disease Detection</p>
      </header>

      <div className="container">
        {/* Upload Section */}
        <div className="card upload-card">
          <h2>Upload Crop Leaf Image</h2>
          <p>Take a photo of your crop leaf and our AI will detect any disease</p>

          <label className="upload-box">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
            {preview ? (
              <img src={preview} alt="Preview" className="preview-img" />
            ) : (
              <div className="upload-placeholder">
                <span>📷</span>
                <p>Click to upload image</p>
                <small>JPG, PNG supported</small>
              </div>
            )}
          </label>

          <button
            className={`btn ${loading ? 'btn-loading' : 'btn-primary'}`}
            onClick={handlePredict}
            disabled={loading || !image}
          >
            {loading ? '🔄 Analyzing...' : '🔍 Detect Disease'}
          </button>

          {error && <div className="error-box">⚠️ {error}</div>}
        </div>

        {/* Result Section */}
        {result && (
          <div className={`card result-card ${result.is_healthy ? 'healthy' : 'diseased'}`}>
            <h2>{result.is_healthy ? '✅ Healthy Crop!' : '⚠️ Disease Detected!'}</h2>

            <div className="result-item">
              <span className="label">Disease:</span>
              <span className="value">{result.disease}</span>
            </div>

            <div className="result-item">
              <span className="label">Confidence:</span>
              <div className="confidence-bar">
                <div
                  className="confidence-fill"
                  style={{ width: `${result.confidence}%` }}
                />
                <span>{result.confidence}%</span>
              </div>
            </div>

            <div className="result-item">
              <span className="label">Severity:</span>
              <span className={`badge ${result.severity.toLowerCase()}`}>
                {result.severity}
              </span>
            </div>

            <div className="remedy-box">
              <h3>💊 Recommended Treatment</h3>
              <p>{result.remedy}</p>
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="features">
          <div className="feature">
            <span>🌾</span>
            <h3>38 Diseases</h3>
            <p>Detects diseases across multiple crops</p>
          </div>
          <div className="feature">
            <span>⚡</span>
            <h3>Fast Detection</h3>
            <p>Results in seconds using AI</p>
          </div>
          <div className="feature">
            <span>💊</span>
            <h3>Treatment Guide</h3>
            <p>Get instant remedy recommendations</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>CropIQ — Helping farmers detect crop diseases using AI</p>
      </footer>
    </div>
  );
}

export default App;