from django.contrib import admin

from .models import Testimonial


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ['en_full_name', 'en_location', 'created_at']
    search_fields = [
        'en_full_name', 'en_location', 'en_quote',
        'am_full_name', 'am_location', 'am_quote',
        'or_full_name', 'or_location', 'or_quote',
        'ar_full_name', 'ar_location', 'ar_quote',
    ]
    list_filter = ['created_at', 'updated_at']
    ordering = ['-created_at']

