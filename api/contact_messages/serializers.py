from rest_framework import serializers

from .models import ContactMessage


class PublicContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'full_name', 'email', 'subject', 'message']
        read_only_fields = ['id']


class ContactMessageAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = [
            'id',
            'full_name',
            'email',
            'subject',
            'message',
            'is_viewed',
            'is_replied',
            'created_at',
        ]
        read_only_fields = ['id', 'full_name', 'email', 'subject', 'message', 'created_at']


class ContactMessageStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'is_viewed', 'is_replied']
        read_only_fields = ['id']

