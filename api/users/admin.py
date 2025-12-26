from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.apps import apps
from .models import CustomUser

class CustomUserAdmin(UserAdmin):
    model = CustomUser
    # Add custom fields to the admin display
    list_display = ('username', 'full_name', 'email', 'is_active', 'is_staff')
    fieldsets = UserAdmin.fieldsets + (
        (None, {'fields': ('full_name', 'phone_number', 'avatar', 'permissions', 'role', 'created_by')}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        (None, {'fields': ('full_name', 'phone_number', 'avatar', 'permissions', 'role', 'created_by')}),
    )

admin.site.register(CustomUser, CustomUserAdmin)

# In case more models are added to users app later, auto-register them
users_app = apps.get_app_config('users')
for model in users_app.get_models():
    if model is CustomUser:
        continue
    try:
        admin.site.register(model)
    except admin.sites.AlreadyRegistered:
        pass