from django.db import models


class NewsCategory(models.Model):
    en_title = models.CharField(max_length=255)
    en_description = models.TextField(blank=True)
    am_title = models.CharField(max_length=255, blank=True)
    am_description = models.TextField(blank=True)
    or_title = models.CharField(max_length=255, blank=True)
    or_description = models.TextField(blank=True)
    ar_title = models.CharField(max_length=255, blank=True)
    ar_description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['en_title']
        verbose_name = 'News Category'
        verbose_name_plural = 'News Categories'

    def __str__(self):
        return self.en_title


class NewsArticle(models.Model):
    class Status(models.TextChoices):
        DRAFT = 'DRAFT', 'Draft'
        PUBLISHED = 'PUBLISHED', 'Published'

    en_title = models.CharField(max_length=255)
    en_content = models.TextField()
    am_title = models.CharField(max_length=255, blank=True)
    am_content = models.TextField(blank=True)
    or_title = models.CharField(max_length=255, blank=True)
    or_content = models.TextField(blank=True)
    ar_title = models.CharField(max_length=255, blank=True)
    ar_content = models.TextField(blank=True)
    feature_image = models.FileField(upload_to='uploads/news/', blank=True, null=True)
    category = models.ForeignKey(
        NewsCategory,
        related_name='articles',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.DRAFT)
    created_by = models.JSONField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'News Article'
        verbose_name_plural = 'News Articles'

    def __str__(self):
        return self.en_title

