from django.contrib import admin
from django.apps import apps

# Auto-register all models in core app (if any are added later)
core_app = apps.get_app_config('core')
for model in core_app.get_models():
    try:
        admin.site.register(model)
    except admin.sites.AlreadyRegistered:
        pass
