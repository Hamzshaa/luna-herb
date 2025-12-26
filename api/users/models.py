import sys
from io import BytesIO

from django.contrib.auth.models import AbstractUser
from django.core.files.uploadedfile import InMemoryUploadedFile
from django.db import models
from PIL import Image

from core.permission_sets import ALL_PERMISSIONS, ROLE_PERMISSION_DEFAULTS

class CustomUser(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = "ADMIN", "Admin"
        STAFF = "STAFF", "Staff"
    
    email = models.EmailField(blank=True, null=True)
    full_name = models.CharField(max_length=255, blank=True)
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    avatar = models.FileField(upload_to='uploads/avatars/', blank=True, null=True)
    permissions = models.JSONField(default=list)  # Stores the array of permission strings
    role = models.CharField(max_length=50, choices=Role.choices, default=Role.STAFF)
    is_active = models.BooleanField(
        "active",
        default=True,
        help_text=(
            "Designates whether this user should be treated as active. "
            "Unselect this instead of deleting accounts."
        ),
    )
    created_by = models.ForeignKey(
        "self",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="created_users",
    )
    
    def has_permission(self, permission):
        """Check if user has a specific permission"""
        return permission in self.permissions
    
    def is_admin(self):
        """Check if user is an admin"""
        return self.is_superuser or self.role == self.Role.ADMIN
    
    def can_manage_users(self):
        """Check if user can manage other users."""
        return self.is_admin() or self.has_permission("USER_MANAGE")

    def save(self, *args, **kwargs):
        # Ensure superusers created via `createsuperuser` get ADMIN role and all permissions
        if self.is_superuser:
            if self.role != self.Role.ADMIN:
                self.role = self.Role.ADMIN
            # Superusers get all permissions
            self.permissions = list(ALL_PERMISSIONS)

        # Compress avatar image before saving
        if self.avatar:
            img = Image.open(self.avatar)
            output = BytesIO()

            # Preserve original format, but save with 75% quality
            original_format = img.format
            if original_format not in ['JPEG', 'PNG']:
                original_format = 'JPEG' # Default to JPEG

            img.save(output, format=original_format, quality=75, optimize=True)
            output.seek(0)

            # Replace the in-memory file with the compressed one
            self.avatar = InMemoryUploadedFile(
                output,
                'ImageField',
                "%s.%s" % (self.avatar.name.split('.')[0], original_format.lower()),
                f'image/{original_format.lower()}',
                sys.getsizeof(output),
                None
            )

        if not self.permissions and not self.is_superuser:
            default_permissions = ROLE_PERMISSION_DEFAULTS.get(self.role, [])
            self.permissions = list(default_permissions)

        if not self.full_name:
            composed_name = " ".join(
                part for part in [self.first_name, self.last_name] if part
            ).strip()
            self.full_name = composed_name or self.username

        invalid_permissions = set(self.permissions) - set(ALL_PERMISSIONS)
        if invalid_permissions:
            self.permissions = [
                permission for permission in self.permissions if permission in ALL_PERMISSIONS
            ]

        super().save(*args, **kwargs)