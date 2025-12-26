from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, generics, permissions
from rest_framework.parsers import FormParser, MultiPartParser

from core.permissions import CanManageCMS
from .models import Testimonial
from .serializers import TestimonialPublicSerializer, TestimonialSerializer


class TestimonialListCreateView(generics.ListCreateAPIView):
    """Management view for testimonials."""
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    parser_classes = [MultiPartParser, FormParser]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = {
        'created_at': ['date__gte', 'date__lte'],
    }
    search_fields = [
        'en_full_name',
        'en_location',
        'en_quote',
        'am_full_name',
        'am_location',
        'am_quote',
        'or_full_name',
        'or_location',
        'or_quote',
        'ar_full_name',
        'ar_location',
        'ar_quote',
    ]
    ordering_fields = ['created_at', 'updated_at', 'en_full_name']
    ordering = ['-created_at']


class TestimonialDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Detail view for testimonials."""
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    parser_classes = [MultiPartParser, FormParser]


class TestimonialPublicListView(generics.ListAPIView):
    """Public view for testimonials."""
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialPublicSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['created_at']
    ordering = ['-created_at']


class TestimonialPublicDetailView(generics.RetrieveAPIView):
    """Public detail view for testimonials."""
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialPublicSerializer
    permission_classes = [permissions.AllowAny]

