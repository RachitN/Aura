"""
Recommendation Engine — Placeholder Architecture

This module will house:
- AI compatibility scoring
- Personality-based matching algorithms
- Behavioral recommendation logic
- Conversation quality analysis
- Safety moderation hooks

Currently, the picks system uses basic filtering.
This module is designed to plug in ML models in the future.
"""


class RecommendationEngine:
    """
    Placeholder for smart recommendation logic.
    Will be replaced with ML-based scoring.
    """

    @staticmethod
    def score_compatibility(user_a, user_b) -> float:
        """Calculate compatibility score between two users (0.0 - 1.0)."""
        # TODO: Implement with ML model
        return 0.5

    @staticmethod
    def get_recommendations(user, limit=5):
        """Get recommended profiles for a user."""
        # TODO: Replace with intelligent recommendation
        from apps.users.models import Profile
        from apps.matches.models import Like

        interacted = Like.objects.filter(from_user=user).values_list('to_user_id', flat=True)
        return Profile.objects.filter(
            is_visible=True, is_profile_complete=True
        ).exclude(user=user).exclude(user_id__in=interacted)[:limit]
