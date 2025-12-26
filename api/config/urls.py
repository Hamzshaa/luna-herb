from django.contrib import admin
from django.urls import path, include, re_path
from django.views.static import serve
from django.conf.urls.static import static
from django.contrib.staticfiles.urls import staticfiles_urlpatterns
from django.conf import settings
from django.views.generic import TemplateView
from drf_spectacular.views import SpectacularAPIView, SpectacularRedocView, SpectacularSwaggerView

urlpatterns = [
    path('admin/', admin.site.urls),

    # API V1
    path('api/v1/auth/', include('users.urls')),
    path('api/v1/core/', include('core.urls')),
    path('api/v1/messages/', include('contact_messages.urls')),
    path('api/v1/news/', include('news.urls')),
    path('api/v1/testimonials/', include('testimonials.urls')),
    path('api/v1/gallery/', include('gallery.urls')),


    # API Documentation
    path('api/v1/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/v1/schema/swagger-ui/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('api/v1/schema/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
]

# Serve static files (both in development and production)
urlpatterns += staticfiles_urlpatterns()

if settings.DEBUG:
    # Serve media files in development
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
else:
    # Serve media files in production (NOT RECOMMENDED)
    urlpatterns += [
        re_path(r'^(?P<path>uploads/.*)$', serve, {
            'document_root': settings.MEDIA_ROOT,
        })
    ]

# Catch-all route for React app (exclude API and admin routes)
urlpatterns += [
  re_path(r'^(?!api/|admin/|static/|media/).*$', TemplateView.as_view(template_name="index.html"), name='react_app'),
]