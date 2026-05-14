from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import User, Profile, Photo, Prompt, Preference, OTP
import random
from django.utils import timezone
from datetime import timedelta


class RegisterSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, write_only=True)
    first_name = serializers.CharField(max_length=100)

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already registered.")
        return value

    def create(self, validated_data):
        first_name = validated_data.pop('first_name')
        user = User.objects.create_user(**validated_data)
        user.profile.first_name = first_name
        user.profile.save()
        # Generate OTP
        otp = OTP.objects.create(
            user=user,
            code=str(random.randint(100000, 999999)),
            expires_at=timezone.now() + timedelta(minutes=10)
        )
        # TODO: Send email with OTP
        return user


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField()

    def validate(self, data):
        user = authenticate(email=data['email'], password=data['password'])
        if not user:
            raise serializers.ValidationError("Invalid credentials.")
        if not user.is_active:
            raise serializers.ValidationError("Account is disabled.")
        data['user'] = user
        return data


class VerifyEmailSerializer(serializers.Serializer):
    email = serializers.EmailField()
    code = serializers.CharField(max_length=6)


class PhotoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Photo
        fields = ['id', 'image', 'is_primary', 'order', 'created_at']
        read_only_fields = ['id', 'created_at']


class PromptSerializer(serializers.ModelSerializer):
    class Meta:
        model = Prompt
        fields = ['id', 'question', 'answer', 'order']
        read_only_fields = ['id']


class ProfileSerializer(serializers.ModelSerializer):
    photos = PhotoSerializer(many=True, read_only=True)
    prompts = PromptSerializer(many=True, read_only=True)
    age = serializers.ReadOnlyField()

    class Meta:
        model = Profile
        fields = [
            'first_name', 'last_name', 'date_of_birth', 'age', 'gender',
            'location_city', 'location_country', 'latitude', 'longitude',
            'profession', 'education', 'about', 'height_cm', 'languages',
            'religion', 'interests', 'lifestyle', 'is_profile_complete',
            'photos', 'prompts', 'last_active',
        ]
        read_only_fields = ['is_profile_complete', 'last_active']


class PreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Preference
        fields = ['preferred_genders', 'age_min', 'age_max', 'distance_km',
                  'preferred_languages', 'preferred_religions']


class UserSerializer(serializers.ModelSerializer):
    profile = ProfileSerializer(read_only=True)
    preference = PreferenceSerializer(read_only=True)

    class Meta:
        model = User
        fields = ['id', 'email', 'is_verified', 'profile', 'preference', 'created_at']
        read_only_fields = ['id', 'email', 'is_verified', 'created_at']
