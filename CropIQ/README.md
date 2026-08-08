# CropIQ

Crop disease classification web application using React, Flask, and a TensorFlow/Keras image-classification model.

## Overview

CropIQ is a full-stack machine-learning project for classifying crop diseases from uploaded images. The React frontend handles image upload and result display, while the Flask backend performs preprocessing and TensorFlow/Keras inference before returning a structured prediction result.

## How It Works

```text
Image Upload
↓
React Frontend
↓
Flask API
↓
Image Preprocessing
↓
TensorFlow/Keras Model
↓
Disease Prediction
↓
Confidence + Health Status + Remedy + Severity
↓
Frontend Result
```

## Features

- Image-based crop disease prediction
- Prediction confidence score
- Healthy vs diseased classification
- Formatted disease/class naming for readability
- Remedy information in prediction output
- Severity indication based on backend logic
- Disease listing endpoint
- API health/status endpoint

## Project Structure

```text
CropIQ/
├── backend/
│   ├── app.py
│   └── requirements.txt
├── frontend/
│   ├── package.json
│   ├── package-lock.json
│   ├── public/
│   └── src/
└── model/
    ├── crop_disease_model.h5
    ├── class_names.json
    ├── crop_disease_model.ipynb
    └── accuracy_graph.png
```

## API

### `GET /`
Root endpoint for basic API information.

### `GET /health`
Health/status endpoint for backend availability checks.

### `GET /diseases`
Returns the list of supported disease/class labels.

### `POST /predict`
Runs prediction on an uploaded image.

- Content type: `multipart/form-data`
- Required upload field: `image`

## Technology

**Frontend**
- React

**Backend**
- Python
- Flask
- Flask-CORS

**Machine Learning**
- TensorFlow / Keras
- NumPy

**Image Processing**
- Pillow

## Getting Started

### 1) Backend setup

```bash
cd CropIQ/backend
python -m venv .venv
source .venv/bin/activate
```

On Windows (PowerShell):

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 2) Run Flask API

```bash
python app.py
```

The backend starts locally using the host/port configured in `backend/app.py`.

### 3) Frontend setup

```bash
cd ../frontend
npm install
```

### 4) Run React frontend

```bash
npm start
```

The frontend development server runs locally and communicates with the Flask API.

## Model

The `model/` directory includes:

- Trained TensorFlow/Keras model file (`crop_disease_model.h5`)
- Class-name mapping (`class_names.json`)
- Training notebook (`crop_disease_model.ipynb`)
- Accuracy graph image (`accuracy_graph.png`)

## Project Status

Working local project with React frontend, Flask API, and TensorFlow/Keras inference pipeline.

## Future Improvements

- Expand model evaluation and validation reporting
- Enrich disease/remedy information returned to users
- Improve frontend result presentation and clarity
- Add deployment configuration for reproducible environments

CropIQ is a practical exploration of machine learning, image classification, API development, and usable full-stack software.