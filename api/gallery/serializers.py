from rest_framework import serializers

from .models import GalleryImage


class GalleryImageSerializer(serializers.ModelSerializer):
    """Serializer for gallery image management."""

    class Meta:
        model = GalleryImage
        fields = [
            'id',
            'en_title',
            'en_description',
            'am_title',
            'am_description',
            'or_title',
            'or_description',
            'ar_title',
            'ar_description',
            'media_type',
            'image',
            'video_url',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate(self, attrs):
        media_type = attrs.get('media_type') or getattr(self.instance, 'media_type', GalleryImage.MediaType.IMAGE)
        image = attrs.get('image', serializers.empty)
        video_url = attrs.get('video_url', serializers.empty)

        existing_image = getattr(self.instance, 'image', None)
        existing_video_url = getattr(self.instance, 'video_url', None)

        if media_type == GalleryImage.MediaType.IMAGE:
            final_image = existing_image if image is serializers.empty else image
            if not final_image:
                raise serializers.ValidationError({'image': 'Image file is required for image media type.'})
            attrs['video_url'] = None
        else:
            final_video = existing_video_url if video_url is serializers.empty else video_url
            if not final_video:
                raise serializers.ValidationError({'video_url': 'Video URL is required for video media type.'})
            attrs['image'] = None
        return attrs


class GalleryImagePublicSerializer(serializers.ModelSerializer):
    """Public serializer for gallery images."""

    class Meta:
        model = GalleryImage
        fields = [
            'id',
            'en_title',
            'en_description',
            'am_title',
            'am_description',
            'or_title',
            'or_description',
            'ar_title',
            'ar_description',
            'media_type',
            'image',
            'video_url',
            'created_at',
            'updated_at',
        ]


class BulkGalleryImageItemSerializer(serializers.Serializer):
    """Serializer for individual image in bulk upload."""
    en_title = serializers.CharField(max_length=255, required=True)
    en_description = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    am_title = serializers.CharField(max_length=255, required=False, allow_blank=True, allow_null=True)
    am_description = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    or_title = serializers.CharField(max_length=255, required=False, allow_blank=True, allow_null=True)
    or_description = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    ar_title = serializers.CharField(max_length=255, required=False, allow_blank=True, allow_null=True)
    ar_description = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    media_type = serializers.ChoiceField(choices=GalleryImage.MediaType.choices, default=GalleryImage.MediaType.IMAGE)
    image = serializers.FileField(required=False, allow_empty_file=False)
    video_url = serializers.URLField(required=False, allow_blank=True)

    def validate(self, attrs):
        media_type = attrs.get('media_type', GalleryImage.MediaType.IMAGE)
        if media_type == GalleryImage.MediaType.IMAGE and not attrs.get('image'):
            raise serializers.ValidationError({'image': 'Image file required for image media type.'})
        if media_type == GalleryImage.MediaType.VIDEO and not attrs.get('video_url'):
            raise serializers.ValidationError({'video_url': 'Video URL required for video media type.'})
        if media_type == GalleryImage.MediaType.VIDEO:
            attrs['image'] = None
        else:
            attrs['video_url'] = None
        return attrs


class BulkGalleryImageSerializer(serializers.Serializer):
    """Serializer for bulk upload of gallery images."""
    images = serializers.ListField(
        child=BulkGalleryImageItemSerializer(),
        required=True,
        help_text="List of image objects, each with all gallery image fields"
    )

