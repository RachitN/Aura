from rest_framework import serializers
from .models import Conversation, Message
from apps.users.serializers import ProfileSerializer


class MessageSerializer(serializers.ModelSerializer):
    is_mine = serializers.SerializerMethodField()

    class Meta:
        model = Message
        fields = ['id', 'sender', 'content', 'is_read', 'read_at', 'is_mine', 'created_at']
        read_only_fields = ['id', 'sender', 'is_read', 'read_at', 'created_at']

    def get_is_mine(self, obj):
        request = self.context.get('request')
        return request and obj.sender == request.user


class ConversationSerializer(serializers.ModelSerializer):
    other_profile = serializers.SerializerMethodField()
    last_message = serializers.SerializerMethodField()
    unread_count = serializers.SerializerMethodField()

    class Meta:
        model = Conversation
        fields = ['id', 'other_profile', 'last_message', 'unread_count', 'is_active', 'created_at']

    def get_other_profile(self, obj):
        request_user = self.context['request'].user
        match = obj.match
        other_user = match.user2 if match.user1 == request_user else match.user1
        return ProfileSerializer(other_user.profile).data

    def get_last_message(self, obj):
        msg = obj.messages.last()
        return MessageSerializer(msg, context=self.context).data if msg else None

    def get_unread_count(self, obj):
        return obj.messages.filter(is_read=False).exclude(sender=self.context['request'].user).count()
