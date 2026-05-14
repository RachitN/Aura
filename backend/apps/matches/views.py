from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.conf import settings
from django.utils import timezone
from datetime import timedelta
from .models import Like, Match, PickSession
from .serializers import LikeSerializer, MatchSerializer
from apps.users.serializers import ProfileSerializer
from apps.users.models import Profile


class PicksView(APIView):
    """Get curated profiles for the user (daily/periodic picks)."""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        limit = settings.DAILY_PICKS_LIMIT
        refresh_hours = settings.PICKS_REFRESH_HOURS

        # Check for active session
        active_session = user.pick_sessions.filter(
            expires_at__gt=timezone.now()
        ).first()

        if active_session:
            profiles = [u.profile for u in active_session.profiles_shown.all()]
            return Response({
                "picks": ProfileSerializer(profiles, many=True).data,
                "expires_at": active_session.expires_at,
                "refreshes_in_hours": refresh_hours,
            })

        # Generate new picks — exclude already interacted profiles
        interacted_ids = Like.objects.filter(from_user=user).values_list('to_user_id', flat=True)
        
        candidates = Profile.objects.filter(
            is_visible=True,
            is_profile_complete=True,
        ).exclude(
            user=user
        ).exclude(
            user_id__in=interacted_ids
        ).select_related('user').prefetch_related('photos')[:limit]

        # Create session
        session = PickSession.objects.create(
            user=user,
            expires_at=timezone.now() + timedelta(hours=refresh_hours)
        )
        session.profiles_shown.set([p.user for p in candidates])

        return Response({
            "picks": ProfileSerializer(candidates, many=True).data,
            "expires_at": session.expires_at,
            "refreshes_in_hours": refresh_hours,
        })


class LikeView(APIView):
    """Like a profile."""
    permission_classes = [IsAuthenticated]

    def post(self, request):
        to_user_id = request.data.get('to_user')
        if not to_user_id:
            return Response({"error": "to_user is required."}, status=400)

        like, created = Like.objects.get_or_create(
            from_user=request.user,
            to_user_id=to_user_id,
            defaults={'action': 'like'}
        )
        if not created:
            return Response({"error": "Already interacted with this profile."}, status=400)

        # Check for mutual like
        mutual = Like.objects.filter(
            from_user_id=to_user_id,
            to_user=request.user,
            action='like'
        ).exists()

        if mutual:
            match = Match.objects.create(user1=request.user, user2_id=to_user_id)
            return Response({"matched": True, "match_id": str(match.id)}, status=201)

        return Response({"matched": False}, status=201)


class PassView(APIView):
    """Pass on a profile."""
    permission_classes = [IsAuthenticated]

    def post(self, request):
        to_user_id = request.data.get('to_user')
        if not to_user_id:
            return Response({"error": "to_user is required."}, status=400)

        Like.objects.get_or_create(
            from_user=request.user,
            to_user_id=to_user_id,
            defaults={'action': 'pass'}
        )
        return Response({"status": "passed"}, status=200)


class MatchListView(APIView):
    """List all active matches."""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        from django.db.models import Q
        matches = Match.objects.filter(
            Q(user1=request.user) | Q(user2=request.user),
            is_active=True
        )
        serializer = MatchSerializer(matches, many=True, context={'request': request})
        return Response(serializer.data)
