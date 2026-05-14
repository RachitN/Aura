from django.contrib import admin
from .models import User, Profile, Photo, Prompt, Preference, OTP


class PhotoInline(admin.TabularInline):
    model = Photo
    extra = 0


class PromptInline(admin.TabularInline):
    model = Prompt
    extra = 0


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['email', 'is_verified', 'is_active', 'created_at']
    list_filter = ['is_verified', 'is_active']
    search_fields = ['email']


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ['first_name', 'user', 'gender', 'location_city', 'is_profile_complete']
    list_filter = ['gender', 'is_profile_complete', 'is_visible']
    inlines = [PhotoInline, PromptInline]
