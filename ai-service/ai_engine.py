import requests
import json
import os
from dotenv import load_dotenv

load_dotenv()

def get_ats_analysis(resume_text, job_description):
    url = f"{os.getenv('OLLAMA_BASE_URL')}/api/generate"
    
    # prompt = f"""
    # You are an expert ATS (Applicant Tracking System). 
    # Compare the Resume against the Job Description.
    
    # Resume: {resume_text}
    # JD: {job_description}
    
    # Output strictly in JSON format with these keys:
    # - score: (an integer 0-100)
    # - missing_keywords: (list of strings)
    # - improvement_suggestions: (list of strings)
    # """
    prompt = f"""
Act as a Senior Technical Recruiter and an advanced Applicant Tracking System (ATS) Parser. 
Your goal is to perform a high-fidelity gap analysis between a Candidate's Resume and a specific Job Description (JD).

### INPUT DATA:
- **Resume Content**: {resume_text}
- **Job Description**: {job_description}

### EVALUATION CRITERIA:
1. **Context-Aware Scoring**: Calculate the 'score' (0-100) based ONLY on the core technical requirements. If the JD is for a 'Backend' role, do not penalize for missing 'Frontend' skills unless the JD explicitly marks them as 'Required'.
2. **Missing Keywords**: Extract only the CRITICAL technical stacks, tools, or certifications mentioned in the JD that are missing from the resume. Ignore generic buzzwords like "team player" or "communication".
3. **High-Impact Suggestions**: Provide 2-3 actionable improvements. Focus on:
   - Specific technical gaps (e.g., "Add 'Spring Security' as it is a key requirement in the JD").
   - Quantifiable achievements (e.g., "Your resume lacks metrics; add percentages or scale to your Java projects").

### CONSTRAINTS:
- Do NOT suggest learning new frameworks (like React) unless they are a primary requirement in the JD.
- If the resume is a 90% match, suggest formatting or advanced certifications.
- Output MUST be a valid JSON object. No conversational filler.

### OUTPUT FORMAT (STRICT):
{{
  "score": 00,
  "missing_keywords": ["Skill 1", "Skill 2"],
  "improvement_suggestions": ["Suggestion 1", "Suggestion 2"]
  "role_suitability": "A 1-sentence assessment of the match",
  "power_verbs_to_add": ["Verb 1", "Verb 2"],
  "technical_readiness": "High/Medium/Low",
  "estimated_market_level": "Junior/Mid/Senior"
}}
"""

    payload = {
        "model": os.getenv("MODEL_NAME"),
        "prompt": prompt,
        "stream": False,
        "format": "json"
    }

    try:
        response = requests.post(url, json=payload)
        return response.json().get('response')
    except Exception as e:
        return json.dumps({"error": str(e)})