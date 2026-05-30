import React, { useState } from 'react';
import './Recommendation.css';

const ALL_CATEGORIES = [
  'Web Development',
  'App Development',
  'Graphic Design',
  'Digital Marketing',
  'Content Writing',
  'Data Science',
  'SEO',
  'UI/UX Design',
  'Machine Learning',
  'DevOps'
];

const CATEGORY_SKILLS = {
  'Web Development':   ['React', 'Node.js', 'PHP', 'Laravel', 'Vue.js', 'Angular', 'MongoDB', 'PostgreSQL', 'MySQL', 'Docker', 'AWS', 'WordPress'],
  'App Development':   ['Flutter', 'Swift', 'Kotlin', 'React', 'Node.js', 'MongoDB', 'PostgreSQL', 'Docker', 'AWS'],
  'Graphic Design':    ['Photoshop', 'Figma', 'Adobe XD'],
  'Digital Marketing': ['Google Analytics', 'SEO Tools', 'WordPress', 'Shopify', 'Copywriting', 'Excel','LinkedIn'],
  'Content Writing':   ['Copywriting', 'WordPress', 'SEO Tools', 'Google Analytics', 'Excel'],
  'Data Science':      ['Python', 'TensorFlow', 'Machine Learning', 'Data Analysis', 'MongoDB', 'Post`greSQL', 'MySQL', 'Docker', 'AWS', 'Excel'],
  'SEO':               ['SEO Tools', 'Google Analytics', 'WordPress', 'Copywriting', 'Excel'],
  'UI/UX Design':      ['Figma', 'Adobe XD', 'Photoshop', 'React', 'Vue.js', 'Angular'],
  'Machine Learning':  ['Python', 'TensorFlow', 'Machine Learning', 'Data Analysis', 'MongoDB', 'PostgreSQL', 'Docker', 'AWS', 'Excel'],
  'DevOps':            ['Docker', 'AWS', 'Python', 'MySQL', 'PostgreSQL', 'MongoDB', 'Node.js', 'Angular', 'React'],
};

const SKILL_MODULES = {
  'React': [
    { module: 'React Fundamentals', level: 'Beginner', time: '2 weeks' },
    { module: 'React Hooks & State Management', level: 'Intermediate', time: '1 week' },
    { module: 'Next.js & SSR', level: 'Advanced', time: '2 weeks' },
  ],
  'Node.js': [
    { module: 'Node.js Basics & Express', level: 'Beginner', time: '2 weeks' },
    { module: 'REST API Development', level: 'Intermediate', time: '1 week' },
    { module: 'Microservices & Docker', level: 'Advanced', time: '3 weeks' },
  ],
  'Python': [
    { module: 'Python Fundamentals', level: 'Beginner', time: '2 weeks' },
    { module: 'Django/Flask Web Development', level: 'Intermediate', time: '2 weeks' },
    { module: 'Python for Data Science', level: 'Advanced', time: '3 weeks' },
  ],
  'Django': [
    { module: 'Django Basics & Models', level: 'Beginner', time: '2 weeks' },
    { module: 'Django REST Framework', level: 'Intermediate', time: '1 week' },
    { module: 'Django Deployment & Security', level: 'Advanced', time: '1 week' },
  ],
  'Flutter': [
    { module: 'Flutter & Dart Basics', level: 'Beginner', time: '2 weeks' },
    { module: 'Flutter State Management', level: 'Intermediate', time: '2 weeks' },
    { module: 'Flutter Firebase Integration', level: 'Advanced', time: '2 weeks' },
  ],
  'Swift': [
    { module: 'Swift Basics & Xcode', level: 'Beginner', time: '2 weeks' },
    { module: 'iOS UI Development', level: 'Intermediate', time: '2 weeks' },
    { module: 'SwiftUI Advanced', level: 'Advanced', time: '3 weeks' },
  ],
  'Kotlin': [
    { module: 'Kotlin & Android Basics', level: 'Beginner', time: '2 weeks' },
    { module: 'Android Jetpack Components', level: 'Intermediate', time: '2 weeks' },
    { module: 'Android Architecture Patterns', level: 'Advanced', time: '2 weeks' },
  ],
  'PHP': [
    { module: 'PHP Fundamentals', level: 'Beginner', time: '1 week' },
    { module: 'PHP OOP & MVC', level: 'Intermediate', time: '1 week' },
    { module: 'PHP Security & Optimization', level: 'Advanced', time: '1 week' },
  ],
  'Laravel': [
    { module: 'Laravel Basics & Routing', level: 'Beginner', time: '2 weeks' },
    { module: 'Laravel Eloquent & APIs', level: 'Intermediate', time: '2 weeks' },
    { module: 'Laravel Advanced & Queues', level: 'Advanced', time: '2 weeks' },
  ],
  'Vue.js': [
    { module: 'Vue.js Fundamentals', level: 'Beginner', time: '1 week' },
    { module: 'Vue Router & Vuex', level: 'Intermediate', time: '1 week' },
    { module: 'Nuxt.js & SSR', level: 'Advanced', time: '2 weeks' },
  ],
  'Angular': [
    { module: 'Angular Basics & Components', level: 'Beginner', time: '2 weeks' },
    { module: 'Angular Services & RxJS', level: 'Intermediate', time: '2 weeks' },
    { module: 'Angular Performance & Testing', level: 'Advanced', time: '2 weeks' },
  ],
  'MongoDB': [
    { module: 'MongoDB Basics & CRUD', level: 'Beginner', time: '1 week' },
    { module: 'MongoDB Aggregation', level: 'Intermediate', time: '1 week' },
    { module: 'MongoDB Optimization', level: 'Advanced', time: '1 week' },
  ],
  'PostgreSQL': [
    { module: 'SQL & PostgreSQL Basics', level: 'Beginner', time: '1 week' },
    { module: 'Advanced Queries & Joins', level: 'Intermediate', time: '1 week' },
    { module: 'PostgreSQL Performance Tuning', level: 'Advanced', time: '1 week' },
  ],
  'MySQL': [
    { module: 'MySQL Basics', level: 'Beginner', time: '1 week' },
    { module: 'MySQL Stored Procedures', level: 'Intermediate', time: '1 week' },
    { module: 'MySQL Optimization', level: 'Advanced', time: '1 week' },
  ],
  'Docker': [
    { module: 'Docker Basics & Containers', level: 'Beginner', time: '1 week' },
    { module: 'Docker Compose & Networking', level: 'Intermediate', time: '1 week' },
    { module: 'Docker Swarm & Kubernetes', level: 'Advanced', time: '2 weeks' },
  ],
  'AWS': [
    { module: 'AWS Cloud Fundamentals', level: 'Beginner', time: '2 weeks' },
    { module: 'AWS EC2, S3 & RDS', level: 'Intermediate', time: '2 weeks' },
    { module: 'AWS Lambda & Serverless', level: 'Advanced', time: '2 weeks' },
  ],
  'Figma': [
    { module: 'Figma UI Design Basics', level: 'Beginner', time: '1 week' },
    { module: 'Figma Components & Prototypes', level: 'Intermediate', time: '1 week' },
    { module: 'Figma Design Systems', level: 'Advanced', time: '1 week' },
  ],
  'Adobe XD': [
    { module: 'Adobe XD Basics', level: 'Beginner', time: '1 week' },
    { module: 'Adobe XD Prototyping', level: 'Intermediate', time: '1 week' },
    { module: 'Adobe XD Advanced', level: 'Advanced', time: '1 week' },
  ],
  'Photoshop': [
    { module: 'Photoshop Basics', level: 'Beginner', time: '1 week' },
    { module: 'Photo Manipulation', level: 'Intermediate', time: '1 week' },
    { module: 'Advanced Compositing', level: 'Advanced', time: '2 weeks' },
  ],
  'SEO Tools': [
    { module: 'On-Page SEO Fundamentals', level: 'Beginner', time: '1 week' },
    { module: 'Off-Page SEO & Link Building', level: 'Intermediate', time: '1 week' },
    { module: 'Technical SEO & Analytics', level: 'Advanced', time: '2 weeks' },
  ],
  'Google Analytics': [
    { module: 'GA4 Basics & Setup', level: 'Beginner', time: '1 week' },
    { module: 'GA4 Reports & Events', level: 'Intermediate', time: '1 week' },
    { module: 'GA4 Advanced Tracking', level: 'Advanced', time: '1 week' },
  ],
  'WordPress': [
    { module: 'WordPress Setup & Themes', level: 'Beginner', time: '1 week' },
    { module: 'WordPress Plugins & WooCommerce', level: 'Intermediate', time: '1 week' },
    { module: 'WordPress Custom Development', level: 'Advanced', time: '2 weeks' },
  ],
  'Shopify': [
    { module: 'Shopify Store Setup', level: 'Beginner', time: '1 week' },
    { module: 'Shopify Liquid & Themes', level: 'Intermediate', time: '1 week' },
    { module: 'Shopify App Development', level: 'Advanced', time: '2 weeks' },
  ],
  'TensorFlow': [
    { module: 'TensorFlow Basics', level: 'Beginner', time: '2 weeks' },
    { module: 'Neural Networks with TF', level: 'Intermediate', time: '2 weeks' },
    { module: 'TF Model Deployment', level: 'Advanced', time: '2 weeks' },
  ],
  'Machine Learning': [
    { module: 'ML Fundamentals & Sklearn', level: 'Beginner', time: '2 weeks' },
    { module: 'Supervised & Unsupervised Learning', level: 'Intermediate', time: '2 weeks' },
    { module: 'Deep Learning & Neural Networks', level: 'Advanced', time: '3 weeks' },
  ],
  'Data Analysis': [
    { module: 'Pandas & NumPy Basics', level: 'Beginner', time: '1 week' },
    { module: 'Data Visualization with Matplotlib', level: 'Intermediate', time: '1 week' },
    { module: 'Advanced EDA & Statistics', level: 'Advanced', time: '2 weeks' },
  ],
  'Excel': [
    { module: 'Excel Basics & Formulas', level: 'Beginner', time: '1 week' },
    { module: 'Excel Pivot Tables & Charts', level: 'Intermediate', time: '1 week' },
    { module: 'Excel VBA & Macros', level: 'Advanced', time: '1 week' },
  ],
  'Copywriting': [
    { module: 'Copywriting Fundamentals', level: 'Beginner', time: '1 week' },
    { module: 'Sales & Email Copywriting', level: 'Intermediate', time: '1 week' },
    { module: 'Direct Response Copywriting', level: 'Advanced', time: '2 weeks' },
  ],
  'DevOps': [
    { module: 'Linux & Bash Scripting', level: 'Beginner', time: '2 weeks' },
    { module: 'CI/CD Pipelines & Jenkins', level: 'Intermediate', time: '2 weeks' },
    { module: 'Kubernetes & Orchestration', level: 'Advanced', time: '3 weeks' },
  ],
};

function Recommendation() {
  const [form, setForm] = useState({
    experience:   'Beginner',
    jobs_done:    '',
    hourly_rate:  '',
    success_rate: '70',
    rating:       '4.0',
    rehire_rate:  '30',
  });

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSkills,     setSelectedSkills]     = useState([]);
  const [result,             setResult]             = useState(null);
  const [loading,            setLoading]            = useState(false);
  const [error,              setError]              = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
      setSelectedSkills([]);
    } else if (selectedCategories.length < 10) {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else if (selectedSkills.length < 10) {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const availableSkills = [...new Set(
    selectedCategories.flatMap(cat => CATEGORY_SKILLS[cat] || [])
  )];

  const handleSubmit = async () => {
    if (!form.jobs_done || !form.hourly_rate) {
      setError('Please fill all required fields!');
      return;
    }
    if (selectedCategories.length === 0) {
      setError('Please select at least one job category!');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/recommend', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          job_category: selectedCategories[0],
          jobs_done:    parseInt(form.jobs_done),
          hourly_rate:  parseInt(form.hourly_rate),
          success_rate: parseFloat(form.success_rate),
          rating:       parseFloat(form.rating),
          rehire_rate:  parseFloat(form.rehire_rate),
          skills:       selectedSkills,
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError('Cannot connect to API. Make sure Flask is running!');
    } finally {
      setLoading(false);
    }
  };

  const platformIcons = {
    'Upwork': '🔵', 'Fiverr': '🟢', 'Freelancer': '🟡'
  };

  return (
    <div className="rec-page">
      <div className="rec-header">
        <h1>Get Your Recommendation</h1>
        <p>Fill in your profile — AI will find the best platform for you</p>
      </div>

      <div className="rec-container">

        {/* ===== LEFT ===== */}
        <div className="rec-left">

          <div className="rec-form card">
            <h2>Your Profile</h2>

            {/* Job Categories */}
            <div className="form-group full-width">
              <label>
                Job Categories
                <span className="skills-count">
                  {selectedCategories.length}/10 selected
                </span>
              </label>
              <div className="categories-grid">
                {ALL_CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    className={`category-btn ${selectedCategories.includes(cat) ? 'selected' : ''}`}
                    onClick={() => toggleCategory(cat)}
                    disabled={!selectedCategories.includes(cat) && selectedCategories.length >= 10}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              {selectedCategories.length === 0 && (
                <p className="skills-hint">Select at least one category</p>
              )}
            </div>

            {/* Other Fields */}
            <div className="form-grid">
              <div className="form-group">
                <label>Experience Level *</label>
                <select name="experience"
                        value={form.experience}
                        onChange={handleChange}>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>

              <div className="form-group">
                <label>Jobs Completed *</label>
                <input type="number" name="jobs_done"
                       value={form.jobs_done}
                       onChange={handleChange}
                       placeholder="e.g. 25" />
              </div>

              <div className="form-group">
                <label>Hourly Rate ($) *</label>
                <input type="number" name="hourly_rate"
                       value={form.hourly_rate}
                       onChange={handleChange}
                       placeholder="e.g. 25" />
              </div>

              <div className="form-group">
                <label>Job Success Rate (%)</label>
                <input type="number" name="success_rate"
                       value={form.success_rate}
                       onChange={handleChange}
                       placeholder="e.g. 70" />
              </div>

              <div className="form-group">
                <label>Client Rating (1-5)</label>
                <input type="number" name="rating"
                       value={form.rating}
                       onChange={handleChange}
                       placeholder="e.g. 4.0"
                       step="0.1" />
              </div>
            </div>

            {/* Skills */}
            {selectedCategories.length > 0 && (
              <div className="skills-section">
                <label>
                  Select Your Skills
                  <span className="skills-count">
                    {selectedSkills.length}/10 selected
                  </span>
                </label>
                <div className="skills-grid">
                  {availableSkills.map(skill => (
                    <button
                      key={skill}
                      className={`skill-btn ${selectedSkills.includes(skill) ? 'selected' : ''}`}
                      onClick={() => toggleSkill(skill)}
                      disabled={!selectedSkills.includes(skill) && selectedSkills.length >= 10}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
                {selectedSkills.length === 0 && (
                  <p className="skills-hint">
                    Select skills to see learning modules below
                  </p>
                )}
              </div>
            )}

            <button className="btn-primary"
                    onClick={handleSubmit}
                    disabled={loading}>
              {loading ? '🔄 Analyzing your profile...' : 'Get Recommendation'}
            </button>

            {error && <div className="error-box">⚠️ {error}</div>}
          </div>

          {/* Learning Modules */}
          {selectedSkills.length > 0 && (
            <div className="card modules-card">
              <h3>🛠️ Your Skills & Learning Modules</h3>
              {selectedSkills.map(skill => (
                <div key={skill} className="skill-module-card">
                  <div className="skill-module-header">
                    <span className="skill-tag">{skill}</span>
                  </div>
                  <div className="module-list">
                    {(SKILL_MODULES[skill] || []).map((mod, i) => (
                      <div key={i} className="module-item">
                        <div className="module-info">
                          <span className="module-name">{mod.module}</span>
                          <span className="module-time">⏱ {mod.time}</span>
                        </div>
                        <span className={`module-level level-${mod.level.toLowerCase()}`}>
                          {mod.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
        {/* ===== END LEFT ===== */}

        {/* ===== RIGHT — Results ===== */}
        {result && (
          <div className="rec-results">

            <div className="card result-main">
              <div className="result-header">
                <h2> Best Platform For You</h2>
              </div>
              <div className="result-platform">
                <span className="platform-emoji">
                  {platformIcons[result.recommended_platform]}
                </span>
                <span className="platform-name">
                  {result.recommended_platform}
                </span>
              </div>
              <div className="confidence-row">
                <span>AI Confidence</span>
                <span className="confidence-val">{result.confidence}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill"
                     style={{width: `${result.confidence}%`}} />
              </div>
            </div>

            <div className="card">
              <h3> Platform Rankings</h3>
              {result.all_platforms.map((p, i) => (
                <div key={i} className="platform-row">
                  <span className="rank-medal">
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}
                  </span>
                  <span className="rank-name">
                    {platformIcons[p.platform]} {p.platform}
                  </span>
                  <div className="progress-bar">
                    <div className="progress-fill"
                         style={{width: `${p.score}%`}} />
                  </div>
                  <span className="rank-score">{p.score}%</span>
                </div>
              ))}
            </div>

            <div className="card">
              <h3> Monthly Earnings Estimate</h3>
              <div className="earnings-grid">
                <div className="earning-box">
                  <span>Minimum</span>
                  <strong>${result.earnings_estimate.min.toLocaleString()}</strong>
                </div>
                <div className="earning-box highlight">
                  <span>Average</span>
                  <strong>${result.earnings_estimate.avg.toLocaleString()}</strong>
                </div>
                <div className="earning-box">
                  <span>Maximum</span>
                  <strong>${result.earnings_estimate.max.toLocaleString()}</strong>
                </div>
              </div>
            </div>

            {result.business_insight && (
              <div className="card">
                <h3>Business Insights</h3>
                <div className="insight-grid">
                  <div className="insight-item">
                    <span className="insight-label">Market Rate</span>
                    <span className="insight-value">
                      ${result.business_insight.market_rate}/hr
                    </span>
                  </div>
                  <div className="insight-item">
                    <span className="insight-label">Demand Level</span>
                    <span className={`badge ${result.business_insight.demand_level === 'High' ? 'badge-green' : 'badge-blue'}`}>
                      {result.business_insight.demand_level}
                    </span>
                  </div>
                </div>
                <div className="insight-advice">
                  {result.business_insight.rate_advice}
                </div>
                <div className="insight-growth">
                 {result.business_insight.growth_tip}
                </div>
              </div>
            )}

            <div className="card">
              <h3> Personalized Tips</h3>
              <ul className="tips-list">
                {result.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

          </div>
        )}
        {/* ===== END RIGHT ===== */}

      </div>
    </div>
  );
}

export default Recommendation;