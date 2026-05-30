
# ClientIQ — AI-Powered Freelancer Platform Recommendation System

## Project Overview
ClientIQ is an AI-powered web application that helps Pakistani freelancers and software houses
find the best freelancing platform based on their skills, experience, and goals.
It uses Machine Learning to analyze user profiles and recommend the most suitable platform
among Upwork, Fiverr, and Freelancer — along with earnings estimates, business insights,
and personalized learning modules.

---

## Project Structure

```
ClientIQ/
├── model/
│   ├── clientiq_model.ipynb       ← Jupyter Notebook — ML training
│   ├── clientiq_model.pkl         ← Trained ML model (saved)
│   ├── label_encoders.pkl         ← Encoded categorical columns
│   ├── scaler.pkl                 ← StandardScaler for feature scaling
│   ├── comparison.json            ← Classifier comparison results
│   ├── model_config.json          ← Best model name + scaling flag
│   └── dataset/
│       └── clientiq_dataset.csv   ← Generated training dataset
├── backend/
│   └── app.py                     ← Flask REST API
└── frontend/
    └── src/
        ├── App.js                 ← Main React app + Navigation
        ├── App.css                ← Global styles
        └── pages/
            ├── Home.js            ← Home page
            ├── Home.css           ← Home page styles
            ├── Recommendation.js  ← Recommendation page
            ├── Recommendation.css ← Recommendation styles
            ├── Classifiers.js     ← Classifier comparison page
            └── Classifiers.css    ← Classifier styles
```

---

## Module 1 — Machine Learning Model (Jupyter Notebook)

### File: `model/clientiq_model.ipynb`

### Libraries Used:

| Library | What it does |
|---|---|
| `pandas` | Loads and manipulates the dataset (CSV file) |
| `numpy` | Handles numerical operations and array creation |
| `pickle` | Saves and loads the trained model to/from disk |
| `sklearn.preprocessing.LabelEncoder` | Converts text categories to numbers (e.g. "Beginner" → 0) |
| `sklearn.preprocessing.StandardScaler` | Scales all features to same range — improves model accuracy |
| `sklearn.model_selection.train_test_split` | Splits dataset into 80% training and 20% testing |
| `sklearn.neighbors.KNeighborsClassifier` | KNN classifier — finds K nearest similar records |
| `sklearn.naive_bayes.GaussianNB` | Naive Bayes — probability based classifier |
| `sklearn.svm.SVC` | Support Vector Machine — finds best decision boundary |
| `sklearn.neural_network.MLPClassifier` | Neural Network — learns complex patterns |
| `sklearn.ensemble.RandomForestClassifier` | Ensemble of 200 decision trees |
| `sklearn.metrics.accuracy_score` | Measures how accurate each model is |
| `json` | Saves comparison results to JSON file |

### Step by Step — What happens in the notebook:

#### Step 1 — Dataset Generation
```python
data.append({
    'Job_Category':         job_cat,        # Type of work
    'Experience_Level':     experience,     # Beginner/Intermediate/Expert
    'Jobs_Completed':       jobs_done,      # How many jobs done
    'Hourly_Rate':          hourly_rate,    # Rate per hour in $
    'Job_Success_Rate':     success_rate,   # % of successful jobs
    'Client_Rating':        rating,         # Client rating out of 5
    'Rehire_Rate':          rehire_rate,    # % clients who rehired
    'Recommended_Platform': recommended     # Target — Upwork/Fiverr/Freelancer
})
```
- 5000 realistic records generated
- Beginner → Fiverr recommended (70-75% probability)
- Intermediate → Freelancer recommended (70% probability)
- Expert → Upwork recommended (80% probability)

#### Step 2 — Label Encoding
```python
le = LabelEncoder()
df[col] = le.fit_transform(df[col])
```
- Converts text to numbers so ML model can understand
- Example: "Beginner" → 0, "Expert" → 1, "Intermediate" → 2
- Saved to `label_encoders.pkl` — needed by Flask API

#### Step 3 — Feature Scaling
```python
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
```
- Makes all features same scale (0 to 1 range)
- Without scaling — Hourly_Rate (50) dominates Jobs_Completed (5)
- Saved to `scaler.pkl` — needed by Flask API

#### Step 4 — Train 5 Classifiers
```python
# KNN
knn_model = KNeighborsClassifier(n_neighbors=5)
knn_model.fit(X_train_scaled, y_train)

# Naive Bayes
nb_model = GaussianNB()
nb_model.fit(X_train_scaled, y_train)

# SVM
svm_model = SVC(kernel='rbf', probability=True)
svm_model.fit(X_train_scaled, y_train)

# Neural Network
nn_model = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=1000)
nn_model.fit(X_train_scaled, y_train)

# Random Forest
rf_model = RandomForestClassifier(n_estimators=200)
rf_model.fit(X_train, y_train)
```

#### Step 5 — Compare and Select Best Model
```python
accuracies = {
    "KNN":            knn_acc,
    "Naive Bayes":    nb_acc,
    "SVM":            svm_acc,
    "Neural Network": nn_acc,
    "Random Forest":  rf_acc
}
best_model_name = max(accuracies, key=accuracies.get)
```
- All 5 models compared automatically
- Best model selected and saved to `clientiq_model.pkl`

#### Step 6 — Save Everything
```python
pickle.dump(model,   open('clientiq_model.pkl', 'wb'))
pickle.dump(le_dict, open('label_encoders.pkl', 'wb'))
pickle.dump(scaler,  open('scaler.pkl', 'wb'))
json.dump(comparison_data, open('comparison.json', 'w'))
```
- All files saved so Flask API can load them

### Model Accuracy Results:

| Classifier | Accuracy | Description |
|---|---|---|
| KNN | 73.80% | K=5 nearest neighbors |
| Naive Bayes | 77.00% ← Best | Gaussian probability model |
| SVM | 77.00% | RBF kernel, probability=True |
| Neural Network | 74.40% | 2 hidden layers: 64, 32 neurons |
| Random Forest | 76.70% | 200 decision trees |

---

## Module 2 — Flask API Backend

### File: `backend/app.py`

### Libraries Used:

| Library | What it does |
|---|---|
| `flask` | Creates the web server and REST API endpoints |
| `flask_cors` | Allows React frontend to call Flask API (Cross-Origin) |
| `pickle` | Loads the saved ML model, encoders, and scaler |
| `numpy` | Creates input array for model prediction |
| `json` | Loads comparison.json and model_config.json |

### API Endpoints:

#### GET `/`
```python
@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "ClientIQ API is running!"})
```
- Purpose: Check if API is running
- Returns: API status message

#### GET `/health`
```python
@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy", "model_loaded": True})
```
- Purpose: Verify model is loaded correctly
- Returns: Health status

#### GET `/platforms`
```python
@app.route('/platforms', methods=['GET'])
def get_platforms():
    return jsonify({"platforms": [...], "categories": [...]})
```
- Purpose: Return all available platforms and job categories
- Returns: List of platforms and categories

#### GET `/comparison`
```python
@app.route('/comparison', methods=['GET'])
def get_comparison():
    return jsonify(comparison_data)
```
- Purpose: Return all classifier accuracy results for frontend chart
- Returns: All 5 classifier accuracies + best model info

#### POST `/recommend`
```python
@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.get_json()         # Get user input from React
    job_cat_enc = le_dict['Job_Category'].transform([job_category])[0]  # Encode
    input_scaled = scaler.transform(input_data)   # Scale
    prediction = model.predict(input_scaled)[0]   # Predict
    platform = le_dict['Recommended_Platform'].inverse_transform([prediction])[0]  # Decode
```
- Purpose: Main endpoint — takes user profile, returns platform recommendation
- Input: job_category, experience, jobs_done, hourly_rate, success_rate, rating, rehire_rate
- Returns: recommended_platform, confidence, all_platforms ranked, earnings_estimate, tips, business_insight

### Helper Functions:

#### `get_earnings_estimate(experience, hourly_rate, jobs_done)`
```python
monthly_hours = {'Beginner': 40, 'Intermediate': 80, 'Expert': 120}
base_monthly  = hourly_rate * hours * 0.80  # 20% platform fee deducted
```
- Purpose: Calculate realistic monthly earnings
- Why: Helps freelancer understand earning potential
- Returns: min, avg, max monthly earnings

#### `get_tips(experience, platform, job_category)`
```python
platform_tips   = {'Upwork': [...], 'Fiverr': [...], 'Freelancer': [...]}
experience_tips = {'Beginner': [...], 'Intermediate': [...], 'Expert': [...]}
```
- Purpose: Return personalized tips based on platform + experience + category
- Why: Generic tips are useless — user needs specific advice
- Returns: 4 targeted tips

#### `get_business_insights(experience, job_category, hourly_rate)`
```python
market_rates = {'Web Development': {'Beginner': 15, 'Intermediate': 35, 'Expert': 75}}
```
- Purpose: Compare user rate with market rate
- Why: Many freelancers underprice or overprice themselves
- Returns: market_rate, rate_advice, growth_tip, demand_level

---

## Module 3 — React Frontend

### File Structure:

### `src/App.js` — Main Application
```jsx
const [activePage, setActivePage] = useState('home');
```
- Purpose: Controls which page is shown (Home/Recommendation/Classifiers)
- What it does: Renders Navbar + active page + Footer
- Navigation: 3 buttons — Home, Recommendation, Classifiers

### `src/pages/Home.js` — Home Page
- Purpose: Landing page — introduces ClientIQ
- Sections:
  - Hero section with CTA buttons
  - Stats (5 classifiers, 77% accuracy, 5000 records, 3 platforms)
  - Features grid (6 features)
  - Platforms covered (Upwork, Fiverr, Freelancer)
  - Call to action button

### `src/pages/Recommendation.js` — Main Feature Page

#### Key Variables:
```jsx
const [selectedCategories, setSelectedCategories] = useState([]);
// Purpose: Stores which job categories user selected (max 10)

const [selectedSkills, setSelectedSkills] = useState([]);
// Purpose: Stores which skills user selected (max 10)

const [result, setResult] = useState(null);
// Purpose: Stores API response — shown on right side
```

#### Key Functions:

```jsx
const toggleCategory = (cat) => { ... }
// Purpose: Add/remove category from selectedCategories
// Why: User can select up to 10 job categories

const toggleSkill = (skill) => { ... }
// Purpose: Add/remove skill from selectedSkills
// Why: User can select up to 10 skills

const availableSkills = [...new Set(
  selectedCategories.flatMap(cat => CATEGORY_SKILLS[cat] || [])
)];
// Purpose: Show only skills related to selected categories
// Why: Irrelevant skills confuse the user

const handleSubmit = async () => { ... }
// Purpose: Send user data to Flask API via POST request
// What: Calls http://localhost:5000/recommend
// Returns: Platform recommendation + all results
```

#### Key Data Structures:

```jsx
const CATEGORY_SKILLS = {
  'Web Development': ['React', 'Node.js', 'PHP', ...],
  'DevOps':          ['Docker', 'AWS', 'Python', ...],
  ...
}
// Purpose: Maps each job category to its relevant skills
// Why: When user selects Web Development — only web skills shown

const SKILL_MODULES = {
  'React': [
    { module: 'React Fundamentals',          level: 'Beginner',     time: '2 weeks' },
    { module: 'React Hooks & State Mgmt',    level: 'Intermediate', time: '1 week'  },
    { module: 'Next.js & SSR',               level: 'Advanced',     time: '2 weeks' },
  ],
  ...
}
// Purpose: Learning roadmap for each skill
// Why: After recommendation — user knows what to learn next
```

#### What renders on screen:
- Left side: Categories → Skills → Form → Learning Modules
- Right side: Platform recommendation + Rankings + Earnings + Business Insights + Tips

### `src/pages/Classifiers.js` — Model Comparison Page

```jsx
useEffect(() => {
  fetch('http://localhost:5000/comparison')
    .then(r => r.json())
    .then(d => setData(d))
}, []);
// Purpose: Fetch classifier data from Flask API when page loads
// Why: Real data from actual trained models — not hardcoded
```

#### What renders:
- Summary cards (Best model, accuracy, records, features)
- Bar chart — all 5 classifiers accuracy comparison
- Classifier cards — each with pros, cons, description, accuracy
- Features used for training — all 7 features explained

---

## How Everything Connects:

```
User opens website (localhost:3000)
        ↓
React Frontend (App.js)
        ↓
User fills form + selects categories + skills
        ↓
handleSubmit() — POST request
        ↓
Flask API (localhost:5000/recommend)
        ↓
app.py loads model.pkl + encoders + scaler
        ↓
Encodes input → Scales input → Predicts
        ↓
Returns JSON (platform + confidence + earnings + tips)
        ↓
React displays results on right side
        ↓
Learning modules shown based on selected skills
```

---

## How to Run the Project:

### Step 1 — Train the Model:
```bash
# Open Jupyter Notebook
jupyter notebook
# Run clientiq_model.ipynb — all cells
```

### Step 2 — Start Flask API:
```bash
cd ClientIQ/backend
python app.py
# Running on http://localhost:5000
```

### Step 3 — Start React Frontend:
```bash
cd ClientIQ/frontend
npm start
# Running on http://localhost:3000
```

---

## Tech Stack:

| Layer | Technology | Purpose |
|---|---|---|
| ML Model | Python, Scikit-learn, Jupyter | Train and save classifier |
| Backend | Python, Flask, Flask-CORS | REST API server |
| Frontend | React.js | User interface |
| Styling | CSS3 | Dark theme design |
| Data | NumPy, Pandas | Dataset generation |
| Storage | Pickle, JSON | Model persistence |

---

## Real World Problem Solved:
Pakistan mein 10,000+ software houses aur freelancers hain jo blindly
platforms try karte hain without strategy. ClientIQ uses AI to match
their specific profile with the right platform — saving time and
increasing chances of getting clients.

---

*ClientIQ — Built with React + Flask + Machine Learning*

