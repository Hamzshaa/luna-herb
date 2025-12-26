from django.urls import path

from .views import (
    TestimonialDetailView,
    TestimonialListCreateView,
    TestimonialPublicDetailView,
    TestimonialPublicListView,
)

urlpatterns = [
    path('', TestimonialListCreateView.as_view(), name='testimonial_list_create'),
    path('<int:pk>/', TestimonialDetailView.as_view(), name='testimonial_detail'),
    path('public/', TestimonialPublicListView.as_view(), name='testimonial_public_list'),
    path('public/<int:pk>/', TestimonialPublicDetailView.as_view(), name='testimonial_public_detail'),
]

