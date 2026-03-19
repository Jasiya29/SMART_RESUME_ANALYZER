# import json
# import requests
# from flask import Blueprint, request, jsonify
# from pypdf import PdfReader

# ai_blueprint = Blueprint('ai_blueprint', __name__)

# OLLAMA_URL = "http://localhost:11434/api/generate"

# @ai_blueprint.route('/analyze', methods=['POST'])
# def analyze():
#     if 'file' not in request.files:
#         return jsonify({"error": "No file uploaded"}), 400
    
#     file = request.files['file']
#     jd = request.form.get('jd', 'No job description provided')

#     try:
#         # 1. Extract Text from PDF
#         reader = PdfReader(file)
#         resume_text = ""
#         for page in reader.pages:
#             resume_text += page.extract_text() or ""

#         # 2. Prepare Prompt for Llama 3
#         # We ask for a specific JSON structure to match your Java Entity
#         prompt = f"""
# Act as a Senior Technical Recruiter and ATS Expert. 
# Analyze the following Resume against the Job Description (JD).

# INPUT DATA:
# - JD: {jd}
# - Resume: {resume_text}

# OUTPUT INSTRUCTIONS:
# Return ONLY a valid JSON object with these exact keys:
# - atsScore: (integer 0-100 based on core tech match)
# - missingKeywords: (string, comma-separated list of critical missing tech)
# - suggestions: (string, a professional, justified paragraph of advice)
# - role_suitability: (string, a 1-sentence executive summary of the match)
# - power_verbs_to_add: (list of 3-5 high-impact action verbs like 'Architected', 'Optimized')
# - technical_readiness: (string, choose ONE: 'High', 'Medium', or 'Low')
# - estimated_market_level: (string, choose ONE: 'Junior', 'Mid', or 'Senior')

# STRICT RULES:
# 1. If the JD is for Java/Backend, ignore missing 'React' or 'Frontend' skills.
# 2. The 'suggestions' must be a cohesive, justified paragraph, not a list.
# 3. No conversational filler before or after the JSON.
# """

#         # 3. Call Ollama (Llama 3)
#         response = requests.post(OLLAMA_URL, json={
#             "model": "llama3",
#             "prompt": prompt,
#             "stream": False,
#             "format": "json"
#         }, timeout=1200)
#         # 4. Parse Ollama's inner 'response' string into a JSON object
#         ollama_data = response.json()
#         ai_content_str = ollama_data.get('response', '{}')
#         ai_json_object = json.loads(ai_content_str)

#         return jsonify(ai_json_object), 200

#     except Exception as e:
#         print(f"Error in AI Service: {e}")
#         return jsonify({"error": str(e)}), 500
import json
import requests
from flask import Blueprint, request, jsonify
from pypdf import PdfReader

ai_blueprint = Blueprint('ai_blueprint', __name__)

OLLAMA_URL = "http://localhost:11434/api/generate"

@ai_blueprint.route('/analyze', methods=['POST'])
def analyze():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    
    file = request.files['file']
    jd = request.form.get('jd', 'No job description provided')

    try:
        # 1. Extract Text from PDF
        reader = PdfReader(file)
        resume_text = ""
        for page in reader.pages:
            resume_text += page.extract_text() or ""

        # 2. Prepare Prompt
        prompt = f"""
Act as a Senior Technical Recruiter and ATS Expert. 
Analyze the following Resume against the Job Description (JD).

INPUT DATA:
- JD: {jd}
- Resume: {resume_text}

OUTPUT INSTRUCTIONS:
Return ONLY a valid JSON object with these exact keys:
- atsScore: (integer 0-100)
- missingKeywords: (string, comma-separated)
- suggestions: (string, a professional justified paragraph)
- role_suitability: (string, 1-sentence summary)
- power_verbs_to_add: (list of 3-5 verbs)
- technical_readiness: (string, 'High', 'Medium', or 'Low')
- estimated_market_level: (string, 'Junior', 'Mid', or 'Senior')

STRICT RULES:
1. Return ONLY valid JSON.
2. No conversational filler.
"""

        # 3. Failover Mechanism with 5-Minute Timeout
        try:
            # Attempt LLAMA 3 (Primary)
            print("Attempting Llama 3 (Timeout: 5 mins)...")
            # 300 seconds = 5 minutes
            response = requests.post(OLLAMA_URL, json={
                "model": "llama3",
                "prompt": prompt,
                "stream": False,
                "format": "json"
            }, timeout=300) 
            
            model_used = "Llama 3 (Primary)"

        except (requests.exceptions.Timeout, requests.exceptions.ConnectionError) as e:
            # Fallback to PHI-3 (Backup)
            print(f"Llama 3 issue: {str(e)}. Switching to Phi-3...")
            # We'll give the backup 2 minutes to respond
            response = requests.post(OLLAMA_URL, json={
                "model": "phi3",
                "prompt": prompt,
                "stream": False,
                "format": "json"
            }, timeout=120)
            
            model_used = "Phi-3 (Backup)"

        # 4. Parse & Return
        ollama_data = response.json()
        ai_content_str = ollama_data.get('response', '{}')
        ai_json_object = json.loads(ai_content_str)
        
        # Tag the result with the successful engine
        ai_json_object['model_used'] = model_used

        return jsonify(ai_json_object), 200

    except Exception as e:
        print(f"Error in AI Service: {e}")
        return jsonify({"error": str(e)}), 500