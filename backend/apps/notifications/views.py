from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import serializers
from .models import Notification


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = ['id', 'type', 'title', 'body', 'data', 'is_read', 'created_at']


class NotificationListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        notifications = request.user.notifications.all()[:50]
        return Response(NotificationSerializer(notifications, many=True).data)

    def patch(self, request):
        """Mark all as read."""
        request.user.notifications.filter(is_read=False).update(is_read=True)
        return Response({"status": "ok"})
