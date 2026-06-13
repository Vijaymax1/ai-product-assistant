from django.urls import path
from . import views

urlpatterns = [
    path('', views.chat, name='chat'),
    path('history/<str:session_id>/', views.history, name='chat-history'),
    path('history/<str:session_id>/clear/', views.clear_history, name='chat-clear'),
]
