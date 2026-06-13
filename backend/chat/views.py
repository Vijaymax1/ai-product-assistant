import uuid
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Conversation, Message
from .ai_service import chat_with_ai


@api_view(['POST'])
def chat(request):
    """
    POST /api/chat/
    Body: { "message": "...", "session_id": "optional-uuid" }
    """
    user_message = request.data.get('message', '').strip()
    session_id = request.data.get('session_id') or str(uuid.uuid4())

    if not user_message:
        return Response({'error': 'Message cannot be empty.'}, status=status.HTTP_400_BAD_REQUEST)

    # Get or create conversation
    conversation, _ = Conversation.objects.get_or_create(session_id=session_id)

    # Fetch history for context
    history = list(
        conversation.messages.values('role', 'content').order_by('created_at')
    )

    # Save user message
    Message.objects.create(conversation=conversation, role='user', content=user_message)

    # Get AI response
    ai_response = chat_with_ai(user_message, history)

    # Save AI response
    Message.objects.create(conversation=conversation, role='assistant', content=ai_response)

    return Response({
        'session_id': session_id,
        'message': ai_response,
    })


@api_view(['GET'])
def history(request, session_id):
    """
    GET /api/chat/history/<session_id>/
    Returns full conversation history.
    """
    try:
        conversation = Conversation.objects.get(session_id=session_id)
        messages = conversation.messages.values('role', 'content', 'created_at')
        return Response({'session_id': session_id, 'messages': list(messages)})
    except Conversation.DoesNotExist:
        return Response({'session_id': session_id, 'messages': []})


@api_view(['DELETE'])
def clear_history(request, session_id):
    """
    DELETE /api/chat/history/<session_id>/
    Clears a conversation.
    """
    Conversation.objects.filter(session_id=session_id).delete()
    return Response({'message': 'Conversation cleared.'})
