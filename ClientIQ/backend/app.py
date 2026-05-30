from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import json

app = Flask(__name__)
CORS(app)

# ==========================================
# LOAD MODEL FILES
# ==========================================

print("Loading model...")

with open('../model/clientiq_model.pkl', 'rb') as f:
    model = pickle.load(f)

with open('../model/label_encoders.pkl', 'rb') as f:
    le_dict = pickle.load(f)

with open('../model/scaler.pkl', 'rb') as f:
    scaler = pickle.load(f)

with open('../model/comparison.json', 'r') as f:
    comparison_data = json.load(f)

with open('../model/model_config.json', 'r') as f:
    model_config = json.load(f)

needs_scaling = model_config['needs_scaling']

print("Model loaded successfully!")

# ==========================================
# HELPER FUNCTIONS
# ==========================================

def get_earnings_estimate(experience, hourly_rate, jobs_done):
    monthly_hours = {
        'Beginner':     40,
        'Intermediate': 80,
        'Expert':       120,
    }
    platform_fee  = 0.80
    hours         = monthly_hours.get(experience, 40)
    base_monthly  = hourly_rate * hours * platform_fee

    return {
        'min':        int(base_monthly * 0.5),
        'max':        int(base_monthly * 1.5 + (jobs_done * hourly_rate * 0.1)),
        'avg':        int(base_monthly),
        'calculated': int(hourly_rate * jobs_done)
    }


def get_tips(experience, platform, job_category):
    platform_tips = {
        'Upwork': [
            "Personalize your cover letter — avoid generic proposals",
            "Maintain Job Success Score above 90% for algorithm boost",
        ],
        'Fiverr': [
            "Create an attractive gig thumbnail — first impression matters",
            "Use Fiverr packages (Basic/Standard/Premium) for easy upselling",
        ],
        'Freelancer': [
            "Participate in contests for better visibility",
            "Always use milestone payments to avoid scams",
        ],
    }

    experience_tips = {
        'Beginner': [
            "Focus on getting your first 5 reviews — raise rates after",
            f"Choose a specific niche in {job_category} — avoid being too broad",
        ],
        'Intermediate': [
            "Find long-term retainer clients for monthly guaranteed income",
            f"Add certifications for {job_category} on your profile",
        ],
        'Expert': [
            "Build your own website and personal brand beyond platforms",
            f"Establish thought leadership in {job_category} via LinkedIn",
        ],
    }

    return platform_tips.get(platform, [])[:2] + \
           experience_tips.get(experience, experience_tips['Beginner'])[:2]


def get_business_insights(experience, job_category, hourly_rate):
    """Business related insights for freelancers"""
    
    market_rates = {
        'Web Development':    {'Beginner': 15,  'Intermediate': 35,  'Expert': 75},
        'App Development':    {'Beginner': 20,  'Intermediate': 45,  'Expert': 90},
        'Data Science':       {'Beginner': 25,  'Intermediate': 55,  'Expert': 110},
        'Graphic Design':     {'Beginner': 10,  'Intermediate': 25,  'Expert': 55},
        'Digital Marketing':  {'Beginner': 12,  'Intermediate': 28,  'Expert': 60},
        'Content Writing':    {'Beginner': 8,   'Intermediate': 20,  'Expert': 45},
        'SEO':                {'Beginner': 10,  'Intermediate': 25,  'Expert': 55},
        'UI/UX Design':       {'Beginner': 15,  'Intermediate': 35,  'Expert': 80},
    }

    market_rate = market_rates.get(
        job_category, {'Beginner': 15, 'Intermediate': 35, 'Expert': 75}
    )[experience]

    if hourly_rate < market_rate * 0.8:
        rate_advice = f"Your rate ${hourly_rate}/hr is below market. Consider raising to ${market_rate}/hr."
    elif hourly_rate > market_rate * 1.2:
        rate_advice = f"Your rate ${hourly_rate}/hr is above market. Ensure strong portfolio to justify it."
    else:
        rate_advice = f"Your rate ${hourly_rate}/hr is competitive for {job_category} {experience}."

    return {
        "market_rate":   market_rate,
        "rate_advice":   rate_advice,
        "growth_tip":    f"Top {job_category} experts earn up to ${market_rates.get(job_category, {}).get('Expert', 100)}/hr",
        "demand_level":  "High" if job_category in ['Web Development', 'App Development', 'Data Science'] else "Medium"
    }

# ==========================================
# ROUTES
# ==========================================

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        "message":   "ClientIQ API is running!",
        "version":   "2.0",
        "endpoints": ["/recommend", "/comparison", "/platforms", "/health"]
    })


@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        "status":       "healthy",
        "model_loaded": True,
        "best_model":   model_config['best_model']
    })


@app.route('/platforms', methods=['GET'])
def get_platforms():
    return jsonify({
        "platforms": ["Upwork", "Fiverr", "Freelancer"],
        "categories": [
            "Web Development", "App Development",
            "Graphic Design",  "Digital Marketing",
            "Content Writing", "Data Science",
            "SEO",             "UI/UX Design"
        ]
    })


@app.route('/comparison', methods=['GET'])
def get_comparison():
    """Return classifier comparison data for frontend charts"""
    return jsonify(comparison_data)


@app.route('/recommend', methods=['POST'])
def recommend():
    try:
        data = request.get_json()

        job_category = data.get('job_category', 'Web Development')
        experience   = data.get('experience',   'Beginner')
        jobs_done    = int(data.get('jobs_done',      10))
        hourly_rate  = int(data.get('hourly_rate',    15))
        success_rate = float(data.get('success_rate', 70))
        rating       = float(data.get('rating',       4.0))
        rehire_rate  = float(data.get('rehire_rate',  30))

        # Encode
        job_cat_enc = le_dict['Job_Category'].transform([job_category])[0]
        exp_enc     = le_dict['Experience_Level'].transform([experience])[0]

        # Build input
        input_data = np.array([[
            job_cat_enc, exp_enc, jobs_done,
            hourly_rate, success_rate, rating, rehire_rate
        ]])

        # Scale if needed
        if needs_scaling:
            input_data = scaler.transform(input_data)

        # Predict
        prediction = model.predict(input_data)[0]
        platform   = le_dict['Recommended_Platform'].inverse_transform([prediction])[0]
        proba      = model.predict_proba(input_data)[0]
        confidence = round(max(proba) * 100, 2)

        # Rank all platforms
        platforms_list  = le_dict['Recommended_Platform'].classes_
        platform_scores = []
        for i, plat in enumerate(platforms_list):
            platform_scores.append({
                "platform": plat,
                "score":    round(proba[i] * 100, 2)
            })
        platform_scores.sort(key=lambda x: x['score'], reverse=True)

        # Get earnings, tips, business insights
        earnings         = get_earnings_estimate(experience, hourly_rate, jobs_done)
        tips             = get_tips(experience, platform, job_category)
        business_insight = get_business_insights(experience, job_category, hourly_rate)

        return jsonify({
            "success":              True,
            "recommended_platform": platform,
            "confidence":           confidence,
            "all_platforms":        platform_scores,
            "earnings_estimate":    earnings,
            "tips":                 tips,
            "business_insight":     business_insight,
            "profile": {
                "job_category": job_category,
                "experience":   experience,
                "jobs_done":    jobs_done,
                "hourly_rate":  hourly_rate
            }
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)