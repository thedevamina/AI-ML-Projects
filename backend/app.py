from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image
import json
import os

app = Flask(__name__)
CORS(app)

# Load model and class names
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, '..', 'model', 'crop_disease_model.h5')
CLASS_NAMES_PATH = os.path.join(BASE_DIR, '..', 'model', 'class_names.json')

print("Loading model...")
model = tf.keras.models.load_model(MODEL_PATH)

with open(CLASS_NAMES_PATH, 'r') as f:
    class_names = json.load(f)

print("Model loaded successfully!")

def preprocess_image(image):
    """Prepare image for model prediction"""
    image = image.resize((224, 224))
    image = np.array(image) / 255.0
    image = np.expand_dims(image, axis=0)
    return image

def get_remedy(disease_name):
    """Return remedy for detected disease"""
    remedies = {
        "healthy": "Your crop is healthy! Keep maintaining good farming practices.",
        "Apple___Apple_scab": "Apply fungicide spray. Remove infected leaves immediately.",
        "Apple___Black_rot": "Prune infected branches. Apply copper-based fungicide.",
        "Tomato___Early_blight": "Apply fungicide. Remove lower infected leaves. Avoid overhead watering.",
        "Tomato___Late_blight": "Apply copper fungicide immediately. Remove infected plants.",
        "Potato___Early_blight": "Apply mancozeb fungicide. Maintain proper plant spacing.",
        "Potato___Late_blight": "Apply fungicide immediately. Destroy infected plants.",
        "Corn_(maize)___Common_rust_": "Apply fungicide at early stages. Use resistant varieties.",
        "Wheat___Leaf_rust": "Apply triazole fungicide. Monitor crop regularly.",
    }
    
    # Check if disease in remedies, otherwise give general remedy
    for key in remedies:
        if key.lower() in disease_name.lower():
            return remedies[key]
    
    return "Consult your local agricultural officer for treatment. Remove infected parts immediately."

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        "message": "CropIQ API is running!",
        "endpoints": ["/predict", "/diseases", "/health"]
    })

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        "status": "healthy",
        "model_loaded": True,
        "total_classes": len(class_names)
    })

@app.route('/diseases', methods=['GET'])
def get_diseases():
    """Return all detectable diseases"""
    return jsonify({
        "total": len(class_names),
        "diseases": list(class_names.values())
    })

@app.route('/predict', methods=['POST'])
def predict():
    """Main endpoint - receive image, return disease prediction"""
    
    # Check if image was sent
    if 'image' not in request.files:
        return jsonify({"error": "No image provided"}), 400
    
    file = request.files['image']
    
    if file.filename == '':
        return jsonify({"error": "No image selected"}), 400
    
    try:
        # Open and preprocess image
        image = Image.open(file.stream).convert('RGB')
        processed_image = preprocess_image(image)
        
        # Get prediction
        predictions = model.predict(processed_image)
        predicted_class_index = str(np.argmax(predictions[0]))
        confidence = float(np.max(predictions[0])) * 100
        
        # Get disease name
        disease_name = class_names.get(predicted_class_index, "Unknown")
        
        # Format disease name nicely
        display_name = disease_name.replace('___', ' - ').replace('_', ' ')
        
        # Get remedy
        remedy = get_remedy(disease_name)
        
        # Is it healthy or diseased?
        is_healthy = 'healthy' in disease_name.lower()
        
        return jsonify({
            "success": True,
            "disease": display_name,
            "raw_disease": disease_name,
            "confidence": round(confidence, 2),
            "is_healthy": is_healthy,
            "remedy": remedy,
            "severity": "None" if is_healthy else "Moderate" if confidence > 80 else "Low"
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)