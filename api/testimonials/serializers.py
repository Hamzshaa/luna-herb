from rest_framework import serializers

from .models import Testimonial


class TestimonialSerializer(serializers.ModelSerializer):
    """Serializer for testimonial management."""

    class Meta:
        model = Testimonial
        fields = [
            'id',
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
            'image',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class TestimonialPublicSerializer(serializers.ModelSerializer):
    """Public serializer for testimonials."""

    class Meta:
        model = Testimonial
        fields = [
            'id',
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
            'image',
            'created_at',
            'updated_at',
        ]

