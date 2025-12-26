from django.db.models import Q
from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView

from core.permission_sets import ALL_PERMISSIONS, ROLE_PERMISSION_DEFAULTS
from core.permissions import CanManageUsers
from .models import CustomUser
from .serializers import (
    ActiveUserTokenObtainPairSerializer,
    ChangePasswordSerializer,
    CreateUserSerializer,
    UserManagementSerializer,
    UserProfileSerializer,
)

class UserProfileView(generics.RetrieveUpdateAPIView):
    """
    API endpoint for the logged-in user to view and update their profile.
    """
    queryset = CustomUser.objects.all()
    serializer_class = UserProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        # The view will always return the profile of the currently authenticated user
        return self.request.user

class ChangePasswordView(generics.GenericAPIView):
    """
    API endpoint for the logged-in user to change their password.
    """
    serializer_class = ChangePasswordSerializer
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Password changed successfully."}, 
                status=status.HTTP_200_OK
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserListView(generics.ListCreateAPIView):
    """
    API endpoint to list and create users.
    Admins see everything; staff are limited to records they created.
    """
    permission_classes = [permissions.IsAuthenticated, CanManageUsers]
    
    def get_queryset(self):
        user = self.request.user
        queryset = CustomUser.objects.all()
        if user.is_admin():
            return queryset
        return queryset.filter(Q(created_by=user) | Q(id=user.id))

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateUserSerializer
        return UserManagementSerializer
    
    def create(self, request, *args, **kwargs):
        """Override create to return user data and credentials"""
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            # Return user data and credentials
            user_data = UserManagementSerializer(user).data
            credentials = {
                'username': user.username,
                'password': request.data.get('password')  # Return the original password
            }
            return Response({
                'user': user_data,
                'credentials': credentials
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserDetailView(generics.RetrieveUpdateAPIView):
    """
    API endpoint to view and update a specific user.
    Non-admins can only access records they created or themselves.
    """
    serializer_class = UserManagementSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageUsers]

    def get_queryset(self):
        user = self.request.user
        queryset = CustomUser.objects.all()
        if user.is_admin():
            return queryset
        return queryset.filter(Q(created_by=user) | Q(id=user.id))

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_permissions(request):
    """
    API endpoint to get all available permissions.
    """
    return Response({
        'permissions': ALL_PERMISSIONS,
        'roles': [{'value': choice[0], 'label': choice[1]} for choice in CustomUser.Role.choices],
        'defaults': {role: list(perms) for role, perms in ROLE_PERMISSION_DEFAULTS.items()},
    })


class ActiveUserTokenObtainPairView(TokenObtainPairView):
    serializer_class = ActiveUserTokenObtainPairSerializer