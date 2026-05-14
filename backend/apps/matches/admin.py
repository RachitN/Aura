from django.contrib import admin
from .models import Like, Match, PickSession


@admin.register(Like)
class LikeAdmin(admin.ModelAdmin):
    list_display = ['from_user', 'to_user', 'action', 'created_at']
    list_filter = ['action']


@admin.register(Match)
class MatchAdmin(admin.ModelAdmin):
    list_display = ['user1', 'user2', 'is_active', 'created_at']
    list_filter = ['is_active']
