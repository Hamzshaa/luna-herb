from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    ActiveUserTokenObtainPairView,
    ChangePasswordView,
    UserDetailView,
    UserListView,
    UserProfileView,
    get_permissions,
)

urlpatterns = [
    path('login/', ActiveUserTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('profile/', UserProfileView.as_view(), name='user_profile'),
    path('change-password/', ChangePasswordView.as_view(), name='change_password'),
    path('users/', UserListView.as_view(), name='user_list'),
    path('users/<int:pk>/', UserDetailView.as_view(), name='user_detail'),
    path('permissions/', get_permissions, name='get_permissions'),
]