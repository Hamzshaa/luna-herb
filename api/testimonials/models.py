from django.db import models


class Testimonial(models.Model):
    # Required English fields
    en_full_name = models.CharField(max_length=255)
    en_location = models.CharField(max_length=255)
    en_quote = models.TextField()

    # Optional Amharic fields
    am_full_name = models.CharField(max_length=255, blank=True, null=True)
    am_location = models.CharField(max_length=255, blank=True, null=True)
    am_quote = models.TextField(blank=True, null=True)

    # Optional Oromiffa fields
    or_full_name = models.CharField(max_length=255, blank=True, null=True)
    or_location = models.CharField(max_length=255, blank=True, null=True)
    or_quote = models.TextField(blank=True, null=True)

    # Optional Arabic fields
    ar_full_name = models.CharField(max_length=255, blank=True, null=True)
    ar_location = models.CharField(max_length=255, blank=True, null=True)
    ar_quote = models.TextField(blank=True, null=True)

    # Optional image
    image = models.FileField(upload_to='uploads/testimonials/', blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Testimonial'
        verbose_name_plural = 'Testimonials'

    def __str__(self):
        return self.en_full_name

