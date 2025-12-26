from django.urls import path

from .views import (
    ContactMessageDeleteView,
    ContactMessageDetailView,
    ContactMessageListView,
    ContactMessageStatusUpdateView,
    PublicContactMessageCreateView,
)

urlpatterns = [
    path('', PublicContactMessageCreateView.as_view(), name='public_contact_message_create'),
    path('submissions/', ContactMessageListView.as_view(), name='contact_message_list'),
    path('submissions/<int:pk>/', ContactMessageDetailView.as_view(), name='contact_message_detail'),
    path('submissions/<int:pk>/delete/', ContactMessageDeleteView.as_view(), name='contact_message_delete'),
    path('submissions/<int:pk>/status/', ContactMessageStatusUpdateView.as_view(), name='contact_message_status'),
]

