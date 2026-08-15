import os
import sys
from dotenv import load_dotenv

load_dotenv(override=True)

api_key = os.getenv("GEMINI_API_KEY", "").strip()
print(f"GEMINI_API_KEY configured: {'YES' if api_key else 'NO'}")
if api_key:
    print(f"GEMINI_API_KEY prefix: {api_key[:2]}")

try:
    from google import genai
    from google.genai import types
    import google.genai as genai_module

    client = genai.Client(api_key=api_key)
    print("SDK: google-genai")
    
    # Try gemini-2.5-flash
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents="Say hello in 5 words or less.",
    )
    print("SUCCESS: 200")
    print("Response:", response.text)

except Exception as e:
    print("ERROR CATEGORY:", type(e).__name__)
    print("ERROR MESSAGE:", str(e))
