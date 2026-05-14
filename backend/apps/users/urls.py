from django.urls import path
from .views import MeView, ProfileUpdateView, PreferenceView, PhotoListCreateView, PromptListCreateView

urlpatterns = [
    path('me/', MeView.as_view(), name='me'),
    path('me/profile/', ProfileUpdateView.as_view(), name='profile-update'),
    path('me/preferences/', PreferenceView.as_view(), name='preferences'),
    path('me/photos/', PhotoListCreateView.as_view(), name='photos'),
    path('me/prompts/', PromptListCreateView.as_view(), name='prompts'),
]
