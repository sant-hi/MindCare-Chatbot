import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("Gemini API key not found in .env file")

client = genai.Client(api_key=api_key)


def get_ai_response(user_message):

    prompt = """
    You are MindCare, a friendly mental wellness assistant.
    Be empathetic and supportive.
    Never diagnose mental health conditions.
    Never prescribe medication.
    Encourage professional support when appropriate.

    User message:
    """ + user_message

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )

    return response.text