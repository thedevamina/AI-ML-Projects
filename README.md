<div align="center">

# AI-ML-Projects

**ML-powered web applications built with Flask, React, and scikit-learn.**

<p>
  <strong>Python</strong> · <strong>JavaScript</strong> · <strong>Flask</strong> · <strong>React</strong> · <strong>Jupyter</strong>
</p>

</div>

---

## Projects

### ClientIQ
A machine-learning web application focused on recommending freelancing platforms based on a user profile (experience, job category, rates, outcomes, and related inputs).

From the repository contents, ClientIQ includes:
- a **model training workflow** in a Jupyter notebook (`ClientIQ/model/clientiq_model.ipynb`)
- persisted model artifacts (`.pkl`) and comparison/config JSON files in `ClientIQ/model/`
- a **Flask API** in `ClientIQ/backend/app.py`
- a **React frontend** in `ClientIQ/frontend/` with pages for recommendations and classifier comparison

**Built with:** Python · Flask �� scikit-learn · NumPy · Pandas · React · CSS

**Directory:** [`./ClientIQ`](./ClientIQ)

### CropIQ
A crop-disease classification web app described in the project README as taking uploaded images and returning predictions.

From the repository contents, CropIQ currently includes:
- a project-level README (`CropIQ/README.md`)
- a documented Flask + React structure
- a note that the trained model file is excluded due to size

**Built with:** React · Flask (Python)

**Directory:** [`./CropIQ`](./CropIQ)

---

## Repository Structure

```text
AI-ML-Projects/
├── ClientIQ/
│   ├── backend/
│   ├── frontend/
│   └── model/
├── CropIQ/
├── backend/
│   ├── app.py
│   └── requirements.txt
├── frontend/
│   ├── package.json
│   ├── package-lock.json
│   ├── public/
│   ├── src/
│   └── README.md
└── README.md
```

The repository contains project-specific app folders (`ClientIQ`, `CropIQ`) and also root-level `backend/` and `frontend/` directories, which provide an additional Flask/React codebase structure in this repo.

---

## Technology

**Languages**  
Python · JavaScript · CSS · HTML · Jupyter Notebook

**ML / Data**  
scikit-learn · Pandas · NumPy

**Backend**  
Flask · Flask-CORS

**Frontend**  
React (Create React App structure)

---

## How It Works

Based on the implemented ClientIQ flow:

1. User inputs are collected in the React UI.
2. Frontend sends a request to Flask API endpoints (e.g., recommendation/comparison routes).
3. Backend loads trained artifacts (model, encoders, scaler) from `ClientIQ/model/`.
4. Backend performs preprocessing + inference and returns JSON results.
5. Frontend renders recommendation and model-comparison outputs.

---

## Getting Started

### 1) Backend (root-level Flask app)

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### 2) Frontend (root-level React app)

```bash
cd frontend
npm install
npm start
```

### 3) ClientIQ app (project-specific)

```bash
# Backend
cd ClientIQ/backend
python app.py

# Frontend (separate terminal)
cd ClientIQ/frontend
npm install
npm start
```

### 4) ClientIQ model workflow (optional retraining)

The repository includes `ClientIQ/model/clientiq_model.ipynb` and saved artifacts (`clientiq_model.pkl`, encoders/scaler, JSON configs). If you want to retrain, run the notebook locally.

> Note: This repository does not include a single unified root setup script that wires every subproject automatically.

---

## Project Notes

- `CropIQ/README.md` explicitly notes that its trained model file is excluded due to size.
- The root `frontend/` README is the default Create React App documentation.
- ClientIQ includes serialized model and preprocessing artifacts under `ClientIQ/model/`, indicating an already-prepared inference pipeline in-repo.

---

## Future Improvements

- Add dedicated READMEs for root-level `backend/` and `frontend/` to clarify their relationship to ClientIQ/CropIQ.
- Standardize run scripts (for example via Makefile or npm scripts) for quicker multi-service startup.
- Add environment-variable templates (`.env.example`) where runtime configuration is required.

---

These projects are part of my practical exploration of machine learning, APIs, and usable software products.
