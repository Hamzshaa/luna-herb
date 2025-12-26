from django.db import models


class GalleryImage(models.Model):
    class MediaType(models.TextChoices):
        IMAGE = 'IMAGE', 'Image'
        VIDEO = 'VIDEO', 'Video'

    # Required English fields
    en_title = models.CharField(max_length=255)
    en_description = models.TextField(blank=True, null=True)

    # Optional Amharic fields
    am_title = models.CharField(max_length=255, blank=True, null=True)
    am_description = models.TextField(blank=True, null=True)

    # Optional Oromiffa fields
    or_title = models.CharField(max_length=255, blank=True, null=True)
    or_description = models.TextField(blank=True, null=True)

    # Optional Arabic fields
    ar_title = models.CharField(max_length=255, blank=True, null=True)
    ar_description = models.TextField(blank=True, null=True)

    media_type = models.CharField(
        max_length=10,
        choices=MediaType.choices,
        default=MediaType.IMAGE,
    )
    image = models.FileField(upload_to='uploads/gallery/', blank=True, null=True)
    video_url = models.URLField(blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Gallery Media'
        verbose_name_plural = 'Gallery Media'

    def __str__(self):
        return self.en_title

