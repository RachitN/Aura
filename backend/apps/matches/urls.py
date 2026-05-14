from django.urls import path
from .views import PicksView, LikeView, PassView, MatchListView

urlpatterns = [
    path('picks/', PicksView.as_view(), name='picks'),
    path('like/', LikeView.as_view(), name='like'),
    path('pass/', PassView.as_view(), name='pass'),
    path('', MatchListView.as_view(), name='matches'),
]
