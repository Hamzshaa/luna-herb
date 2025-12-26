from django.contrib import admin

from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('subject', 'email', 'is_viewed', 'is_replied', 'created_at')
    search_fields = ('subject', 'email', 'full_name')
    list_filter = ('is_viewed', 'is_replied')
    readonly_fields = ('full_name', 'email', 'subject', 'message', 'created_at')

