from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import generics, permissions, filters

from core.permissions import CanManageCMS
from .models import ContactMessage
from .serializers import (
    ContactMessageAdminSerializer,
    ContactMessageStatusSerializer,
    PublicContactMessageSerializer,
)


class PublicContactMessageCreateView(generics.CreateAPIView):
    """Public endpoint for website visitors to send messages."""

    queryset = ContactMessage.objects.all()
    serializer_class = PublicContactMessageSerializer
    permission_classes = [permissions.AllowAny]


class ContactMessageListView(generics.ListAPIView):
    """Protected view for staff/admin to review submissions."""

    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageAdminSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['full_name', 'email', 'subject', 'message']
    ordering = ['-created_at']
    filterset_fields = ['is_viewed', 'is_replied']


class ContactMessageDetailView(generics.RetrieveAPIView):
    """Read-only detail view for individual submissions."""

    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageAdminSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]


class ContactMessageDeleteView(generics.DestroyAPIView):
    """Allow admins/staff to delete spam or resolved entries."""

    queryset = ContactMessage.objects.all()
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]


class ContactMessageStatusUpdateView(generics.UpdateAPIView):
    """Toggle viewed/replied flags without editing message content."""

    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageStatusSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    http_method_names = ['patch', 'put']

