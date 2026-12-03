
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .ai_service import get_ai_response


@api_view(['POST'])
def chat_api(request):

    user_message = request.data.get('message')

    if not user_message:
        return Response(
            {"error": "Please enter a message"},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        ai_response = get_ai_response(user_message)

        return Response({
            "user_message": user_message,
            "ai_response": ai_response
        })

    except Exception as e:
        print("GEMINI ERROR:", str(e))

        return Response(
            {"error": str(e)},
            status=status.HTTP_503_SERVICE_UNAVAILABLE
        )
