from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import uvicorn
import os
import logging
from dotenv import load_dotenv

from app.services.analyzer import analyze_resume_text, direct_gemini_test

load_dotenv(override=True)

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("ai_service")

app = FastAPI(
    title="ResumeAI AI Service",
    description="AI microservice for resume analysis, job matching, and ATS scoring using Gemini",
    version="1.0.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeResumeRequest(BaseModel):
    resume_id: int
    resume_text: str = Field(..., min_length=1)


@app.get("/health")
def health_check():
    load_dotenv(override=True)
    api_key_set = bool(os.getenv("GEMINI_API_KEY", "").strip())
    return {
        "status":  "success",
        "message":  "ResumeAI AI Service is running",
        "gemini_api_key_configured": api_key_set
    }


@app.get("/api/test-gemini")
def test_gemini_connection():
    """Direct minimal test ('Say hello') to inspect raw Google API response."""
    result = direct_gemini_test()
    return result


@app.post("/api/analyze-resume")
def analyze_resume(req: AnalyzeResumeRequest):
    logger.info(f"[ResumeAI] Analysis requested for resume_id={req.resume_id}")

    if not req.resume_text or len(req.resume_text.strip()) < 10:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"success": False, "message": "Resume text is empty or too short for analysis."}
        )

    try:
        analysis_result = analyze_resume_text(req.resume_text)
        logger.info(f"[ResumeAI] Analysis completed successfully for resume_id={req.resume_id}")
        return analysis_result

    except ValueError as ve:
        logger.error(f"[ResumeAI] Validation error for resume_id={req.resume_id}: {ve}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"success": False, "message": str(ve)}
        )
    except Exception as e:
        err_msg = str(e)
        logger.exception(f"[ResumeAI] Gemini analysis failed for resume_id={req.resume_id}: {err_msg}")

        if "API_KEY" in err_msg or "API key" in err_msg or "UNAUTHENTICATED" in err_msg or "401" in err_msg or "403" in err_msg:
            user_msg = "Gemini authentication failed."
        elif "RESOURCE_EXHAUSTED" in err_msg or "quota" in err_msg.lower() or "429" in err_msg:
            user_msg = "Gemini API rate limit or quota exceeded. Please wait a minute and try again."
        else:
            user_msg = "AI analysis service is temporarily unavailable."

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"success": False, "message": user_msg}
        )


if __name__ == "__main__":
    port = int(os.getenv("AI_SERVICE_PORT", 8001))
    uvicorn.run("app.main:app", host="127.0.0.1", port=port, reload=True)

