from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, generics, permissions, status
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response

from core.permissions import CanManageCMS
from .models import GalleryImage
from .serializers import (
    BulkGalleryImageSerializer,
    GalleryImagePublicSerializer,
    GalleryImageSerializer,
)


class GalleryImageListCreateView(generics.ListCreateAPIView):
    """Management view for gallery images."""
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImageSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    parser_classes = [MultiPartParser, FormParser]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = {
        'created_at': ['date__gte', 'date__lte'],
        'media_type': ['exact'],
    }
    search_fields = [
        'en_title',
        'en_description',
        'am_title',
        'am_description',
        'or_title',
        'or_description',
        'ar_title',
        'ar_description',
    ]
    ordering_fields = ['created_at', 'updated_at', 'en_title', 'media_type']
    ordering = ['-created_at']


class GalleryImageDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Detail view for gallery images."""
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImageSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    parser_classes = [MultiPartParser, FormParser]


class GalleryImageBulkUploadView(generics.GenericAPIView):
    """Bulk upload endpoint for gallery images."""
    serializer_class = BulkGalleryImageSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        images_data = serializer.validated_data['images']
        created_images = []
        errors = []

        for idx, image_data in enumerate(images_data):
            try:
                # Create gallery image with all fields from validated data
                gallery_image = GalleryImage.objects.create(
                    en_title=image_data['en_title'],
                    en_description=image_data.get('en_description') or '',
                    am_title=image_data.get('am_title'),
                    am_description=image_data.get('am_description'),
                    or_title=image_data.get('or_title'),
                    or_description=image_data.get('or_description'),
                    ar_title=image_data.get('ar_title'),
                    ar_description=image_data.get('ar_description'),
                    media_type=image_data.get('media_type', GalleryImage.MediaType.IMAGE),
                    image=image_data.get('image'),
                    video_url=image_data.get('video_url'),
                )
                created_images.append(GalleryImageSerializer(gallery_image).data)
            except Exception as e:
                errors.append({
                    'index': idx,
                    'error': str(e)
                })

        response_data = {
            'created': len(created_images),
            'failed': len(errors),
            'images': created_images,
        }

        if errors:
            response_data['errors'] = errors

        status_code = status.HTTP_201_CREATED if created_images else status.HTTP_400_BAD_REQUEST
        return Response(response_data, status=status_code)


class GalleryImagePublicListView(generics.ListAPIView):
    """Public view for gallery images."""
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImagePublicSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = {
        'media_type': ['exact'],
    }
    ordering_fields = ['created_at']
    ordering = ['-created_at']


class GalleryImagePublicDetailView(generics.RetrieveAPIView):
    """Public detail view for gallery images."""
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImagePublicSerializer
    permission_classes = [permissions.AllowAny]

