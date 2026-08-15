import os
import json
import re
import logging
from typing import Dict, Any

logger = logging.getLogger("resume_ai")

PROMPT_TEMPLATE = """You are an expert ATS (Applicant Tracking System) and professional HR resume evaluator.
Analyze the following resume text objectively. The candidate can be from ANY professional field (IT, Business, Healthcare, Finance, Education, Engineering, Marketing, Hospitality, Administration, Sales, etc.).

RESUME TEXT:
\"\"\"
{resume_text}
\"\"\"

CRITICAL INSTRUCTIONS:
1. Provide an objective, realistic analysis strictly based on the provided resume text. Do NOT invent achievements or experience not present in the text.
2. Calculate an estimated ATS Compatibility score (0-100) based on section completeness, formatting clarity, key industry skills, quantifiable achievements, and readability.
3. Calculate an Overall Resume Quality score (0-100).
4. Identify candidate skills, separating them into technical/domain-specific skills and soft skills.
5. Extract key industry keywords present in the text, and list relevant recommended keywords that would genuinely strengthen this resume.
6. List 3-5 concrete strengths and 2-4 weaknesses/areas for improvement.
7. Provide 3-5 clear, actionable recommendations.
8. Output MUST be strictly valid JSON with no markdown formatting fence (do NOT use ```json).

JSON Output Schema:
{{
    "overall_score": 85,
    "ats_score": 82,
    "professional_summary": "Comprehensive 2-3 sentence overview of the candidate's professional profile and background.",
    "career_level": "Entry Level | Mid Level | Senior Level | Executive | Student / Intern",
    "skills": ["Skill 1", "Skill 2"],
    "technical_skills": ["Domain/Tech Skill 1", "Domain/Tech Skill 2"],
    "soft_skills": ["Soft Skill 1", "Soft Skill 2"],
    "experience_analysis": "Detailed evaluation of employment history, career progression, and achievement impact.",
    "education_analysis": "Evaluation of academic qualifications, relevant coursework, or certifications.",
    "strengths": ["Strength 1", "Strength 2"],
    "weaknesses": ["Weakness 1", "Weakness 2"],
    "keywords": ["Keyword 1", "Keyword 2"],
    "missing_keywords": ["Recommended Keyword 1", "Recommended Keyword 2"],
    "recommendations": ["Recommendation 1", "Recommendation 2"]
}}
"""

def clean_json_response(text: str) -> str:
    """Remove markdown code block syntax if returned by AI."""
    text = text.strip()
    # Strip markdown ```json ... ```
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*", "", text, flags=re.IGNORECASE)
        text = re.sub(r"\s*```$", "", text)
    return text.strip()


def validate_and_sanitize_analysis(data: Dict[str, Any]) -> Dict[str, Any]:
    """Ensure all required fields exist with valid types."""
    def to_int_score(val, default=70):
        try:
            num = int(val)
            return max(0, min(100, num))
        except (ValueError, TypeError):
            return default

    def to_list(val):
        if isinstance(val, list):
            return [str(x).strip() for x in val if x]
        if isinstance(val, str) and val.strip():
            return [val.strip()]
        return []

    def to_str(val, default=""):
        if isinstance(val, str):
            return val.strip()
        if isinstance(val, list):
            return " ".join(str(x) for x in val)
        return default

    return {
        "overall_score": to_int_score(data.get("overall_score"), 75),
        "ats_score": to_int_score(data.get("ats_score"), 70),
        "professional_summary": to_str(data.get("professional_summary"), "Professional resume uploaded for evaluation."),
        "career_level": to_str(data.get("career_level"), "Professional"),
        "skills": to_list(data.get("skills")),
        "technical_skills": to_list(data.get("technical_skills")),
        "soft_skills": to_list(data.get("soft_skills")),
        "experience_analysis": to_str(data.get("experience_analysis"), "Experience analysis completed."),
        "education_analysis": to_str(data.get("education_analysis"), "Education analysis completed."),
        "strengths": to_list(data.get("strengths")),
        "weaknesses": to_list(data.get("weaknesses")),
        "keywords": to_list(data.get("keywords")),
        "missing_keywords": to_list(data.get("missing_keywords")),
        "recommendations": to_list(data.get("recommendations")),
    }


from dotenv import load_dotenv

def analyze_resume_text(resume_text: str) -> Dict[str, Any]:
    """
    Calls Gemini API using google-genai or google-generativeai SDK to analyze resume text.
    Returns structured analysis dict.
    """
    load_dotenv(override=True)
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise ValueError("GEMINI_API_KEY is not configured in the AI service environment.")

    prefix = api_key[:2] if len(api_key) >= 2 else "??"
    logger.info(f"[ResumeAI] GEMINI_API_KEY configured: YES (prefix: {prefix})")

    if not resume_text or len(resume_text.strip()) < 10:
        raise ValueError("Resume text is empty or too short for meaningful AI analysis.")

    # Limit max text length to avoid token explosion
    max_len = 15000
    trimmed_text = resume_text[:max_len]
    prompt = PROMPT_TEMPLATE.format(resume_text=trimmed_text)

    raw_response_text = ""
    error_last = None

    # Try 1: google-genai SDK (Official current SDK)
    try:
        from google import genai
        from google.genai import types

        logger.info("[ResumeAI] Requesting Gemini analysis using google.genai SDK...")
        client = genai.Client(api_key=api_key)

        # Models to attempt in order
        models_to_try = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"]
        for model_name in models_to_try:
            try:
                logger.info(f"[ResumeAI] Calling Google Gemini API model: {model_name}")
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        response_mime_type="application/json",
                        temperature=0.2,
                    )
                )
                if response and response.text:
                    raw_response_text = response.text
                    logger.info(f"[ResumeAI] Gemini response received successfully from {model_name}")
                    break
            except Exception as e:
                logger.exception(f"[ResumeAI] google.genai model {model_name} failed: {e}")
                error_last = e

    except ImportError:
        logger.info("[ResumeAI] google.genai not found, attempting google.generativeai fallback...")

    # Try 2: google.generativeai SDK fallback
    if not raw_response_text:
        try:
            import google.generativeai as genai_legacy

            genai_legacy.configure(api_key=api_key)
            models_to_try = ["gemini-1.5-flash", "gemini-2.0-flash", "gemini-pro"]
            for m in models_to_try:
                try:
                    logger.info(f"[ResumeAI] Calling legacy Google Gemini API model: {m}")
                    model = genai_legacy.GenerativeModel(m)
                    res = model.generate_content(
                        prompt,
                        generation_config={"response_mime_type": "application/json", "temperature": 0.2}
                    )
                    if res and res.text:
                        raw_response_text = res.text
                        logger.info(f"[ResumeAI] Gemini response received from legacy SDK ({m})")
                        break
                except Exception as e:
                    logger.exception(f"[ResumeAI] Legacy model {m} failed: {e}")
                    error_last = e
        except Exception as e:
            logger.exception(f"[ResumeAI] Legacy SDK initialization failed: {e}")
            error_last = e

    if not raw_response_text:
        raise RuntimeError(f"Failed to obtain Gemini analysis: {error_last or 'API call failed'}")

    cleaned = clean_json_response(raw_response_text)
    try:
        parsed = json.loads(cleaned)
    except json.JSONDecodeError as err:
        logger.error(f"[ResumeAI] Invalid JSON from Gemini: {err}\nRaw text: {raw_response_text}")
        raise ValueError("Gemini returned invalid JSON output.") from err

    validated = validate_and_sanitize_analysis(parsed)
    validated["raw_ai_response"] = raw_response_text
    return validated


def direct_gemini_test() -> Dict[str, Any]:
    """
    Makes a minimal 'Say hello' test call to Gemini using the configured GEMINI_API_KEY.
    Returns status and model response or full exception details.
    """
    load_dotenv(override=True)
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return {"status": "FAIL", "error": "GEMINI_API_KEY is not configured in .env"}

    prefix = api_key[:2] if len(api_key) >= 2 else "??"
    logger.info(f"[ResumeAI-Test] Testing direct Gemini connection with key prefix: {prefix}")

    try:
        from google import genai
        client = genai.Client(api_key=api_key)
        model = "gemini-2.5-flash"
        logger.info(f"[ResumeAI-Test] Sending 'Say hello' to {model} via google-genai...")
        res = client.models.generate_content(
            model=model,
            contents="Say hello in 5 words or less."
        )
        return {
            "status": "PASS",
            "sdk": "google-genai",
            "model": model,
            "response": res.text
        }
    except Exception as e:
        logger.exception(f"[ResumeAI-Test] Direct test with google-genai failed: {e}")
        try:
            import google.generativeai as genai_legacy
            genai_legacy.configure(api_key=api_key)
            model = "gemini-1.5-flash"
            logger.info(f"[ResumeAI-Test] Sending 'Say hello' to {model} via legacy google.generativeai...")
            m = genai_legacy.GenerativeModel(model)
            res = m.generate_content("Say hello in 5 words or less.")
            return {
                "status": "PASS",
                "sdk": "google-generativeai",
                "model": model,
                "response": res.text
            }
        except Exception as e2:
            logger.exception(f"[ResumeAI-Test] Direct test with legacy SDK failed: {e2}")
            return {
                "status": "FAIL",
                "error_primary": str(e),
                "error_primary_type": type(e).__name__,
                "error_fallback": str(e2),
                "error_fallback_type": type(e2).__name__,
            }

