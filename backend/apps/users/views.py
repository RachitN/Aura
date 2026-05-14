from rest_framework import status, generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.utils import timezone
from .models import User, OTP
from .serializers import (
    RegisterSerializer, LoginSerializer, VerifyEmailSerializer,
    UserSerializer, ProfileSerializer, PreferenceSerializer, PhotoSerializer, PromptSerializer
)


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(
            {"message": "Account created. Please verify your email.", "email": user.email},
            status=status.HTTP_201_CREATED
        )


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        refresh = RefreshToken.for_user(user)
        return Response({
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "user": UserSerializer(user).data,
        })


class VerifyEmailView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = VerifyEmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            user = User.objects.get(email=serializer.validated_data['email'])
            otp = user.otps.filter(
                code=serializer.validated_data['code'],
                is_used=False,
                expires_at__gt=timezone.now()
            ).first()
            if not otp:
                return Response({"error": "Invalid or expired code."}, status=400)
            otp.is_used = True
            otp.save()
            user.is_verified = True
            user.save()
            return Response({"message": "Email verified successfully."})
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=404)


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


class ProfileUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request):
        serializer = ProfileSerializer(request.user.profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class PreferenceView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(PreferenceSerializer(request.user.preference).data)

    def put(self, request):
        serializer = PreferenceSerializer(request.user.preference, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class PhotoListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        photos = request.user.profile.photos.all()
        return Response(PhotoSerializer(photos, many=True).data)

    def post(self, request):
        serializer = PhotoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(profile=request.user.profile)
        return Response(serializer.data, status=201)


class PromptListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        prompts = request.user.profile.prompts.all()
        return Response(PromptSerializer(prompts, many=True).data)

    def post(self, request):
        serializer = PromptSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(profile=request.user.profile)
        return Response(serializer.data, status=201)
