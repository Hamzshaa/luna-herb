from django.contrib import admin

from .models import NewsArticle, NewsCategory


@admin.register(NewsCategory)
class NewsCategoryAdmin(admin.ModelAdmin):
    list_display = ('en_title', 'created_at', 'updated_at')
    search_fields = ('en_title', 'am_title', 'or_title', 'ar_title')


@admin.register(NewsArticle)
class NewsArticleAdmin(admin.ModelAdmin):
    list_display = ('en_title', 'status', 'category', 'created_at')
    list_filter = ('status', 'category')
    search_fields = (
        'en_title',
        'en_content',
        'am_title',
        'am_content',
        'or_title',
        'or_content',
        'ar_title',
        'ar_content',
    )
    readonly_fields = ('created_at', 'updated_at', 'created_by')

