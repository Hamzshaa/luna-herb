from django.contrib import admin

from .models import GalleryImage


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ['en_title', 'media_type', 'created_at']
    search_fields = [
        'en_title', 'en_description',
        'am_title', 'am_description',
        'or_title', 'or_description',
        'ar_title', 'ar_description',
    ]
    list_filter = ['media_type', 'created_at', 'updated_at']
    ordering = ['-created_at']

