from rest_framework import serializers
from .models import Like, Match, PickSession
from apps.users.serializers import ProfileSerializer


class LikeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Like
        fields = ['id', 'to_user', 'action', 'created_at']
        read_only_fields = ['id', 'created_at']


class MatchSerializer(serializers.ModelSerializer):
    other_profile = serializers.SerializerMethodField()

    class Meta:
        model = Match
        fields = ['id', 'other_profile', 'compatibility_score', 'is_active', 'created_at']

    def get_other_profile(self, obj):
        request_user = self.context['request'].user
        other_user = obj.user2 if obj.user1 == request_user else obj.user1
        return ProfileSerializer(other_user.profile).data


class PickProfileSerializer(serializers.Serializer):
    """Serializes a curated profile for the picks feed."""
    user_id = serializers.UUIDField(source='user.id')
    profile = ProfileSerializer()
