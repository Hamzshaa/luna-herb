from django.urls import path

from .views import (
    GalleryImageBulkUploadView,
    GalleryImageDetailView,
    GalleryImageListCreateView,
    GalleryImagePublicDetailView,
    GalleryImagePublicListView,
)

urlpatterns = [
    path('', GalleryImageListCreateView.as_view(), name='gallery_image_list_create'),
    path('<int:pk>/', GalleryImageDetailView.as_view(), name='gallery_image_detail'),
    path('bulk-upload/', GalleryImageBulkUploadView.as_view(), name='gallery_image_bulk_upload'),
    path('public/', GalleryImagePublicListView.as_view(), name='gallery_image_public_list'),
    path('public/<int:pk>/', GalleryImagePublicDetailView.as_view(), name='gallery_image_public_detail'),
]

