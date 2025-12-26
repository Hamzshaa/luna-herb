from rest_framework import exceptions, serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from core.permission_sets import ALL_PERMISSIONS, ROLE_PERMISSION_DEFAULTS
from .models import CustomUser

class UserProfileSerializer(serializers.ModelSerializer):
    created_by = serializers.SerializerMethodField()

    class Meta:
        model = CustomUser
        fields = [
            'id', 'username', 'first_name', 'last_name', 'full_name',
            'email', 'phone_number', 'avatar', 'role', 'permissions',
            'is_active', 'created_by'
        ]
        read_only_fields = ['username', 'role', 'permissions', 'is_active', 'created_by']

    def get_created_by(self, obj):
        return obj.created_by.username if obj.created_by else None

class UserManagementSerializer(serializers.ModelSerializer):
    """Serializer for admin user management - allows editing role and permissions"""
    created_by = serializers.SerializerMethodField()

    class Meta:
        model = CustomUser
        fields = [
            'id', 'username', 'first_name', 'last_name', 'full_name',
            'email', 'phone_number', 'avatar', 'role', 'permissions',
            'is_active', 'created_by'
        ]
        read_only_fields = ['username', 'created_by'] # Only username cannot be changed
    
    def validate_permissions(self, value):
        """Validate that permissions are from the allowed list"""
        allowed_permissions = ALL_PERMISSIONS
        for permission in value:
            if permission not in allowed_permissions:
                raise serializers.ValidationError(f"Invalid permission: {permission}")
        return value
    
    def validate_role(self, value):
        """Validate role is from allowed choices"""
        if value not in [choice[0] for choice in CustomUser.Role.choices]:
            raise serializers.ValidationError("Invalid role")
        return value

    def get_created_by(self, obj):
        return obj.created_by.username if obj.created_by else None

class CreateUserSerializer(serializers.ModelSerializer):
    """Serializer for creating new users (admin only)"""
    password = serializers.CharField(write_only=True, required=True)
    
    class Meta:
        model = CustomUser
        fields = [
            'username', 'password', 'first_name', 'last_name', 'full_name',
            'email', 'phone_number', 'role', 'permissions', 'is_active'
        ]
    
    def validate_permissions(self, value):
        """Validate that permissions are from the allowed list"""
        allowed_permissions = ALL_PERMISSIONS
        for permission in value:
            if permission not in allowed_permissions:
                raise serializers.ValidationError(f"Invalid permission: {permission}")
        return value
    
    def validate_role(self, value):
        """Validate role is from allowed choices"""
        if value not in [choice[0] for choice in CustomUser.Role.choices]:
            raise serializers.ValidationError("Invalid role")
        return value
    
    def create(self, validated_data):
        """Create a new user with the provided data"""
        password = validated_data.pop('password')

        if not validated_data.get('permissions'):
            default_perms = ROLE_PERMISSION_DEFAULTS.get(validated_data.get('role'), [])
            validated_data['permissions'] = list(default_perms)

        request = self.context.get('request')
        if request and getattr(request, 'user', None) and request.user.is_authenticated:
            validated_data['created_by'] = request.user

        user = CustomUser.objects.create_user(**validated_data)
        user.set_password(password)
        user.save()
        return user

class ChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(required=True)
    new_password = serializers.CharField(required=True)
    
    def validate_current_password(self, value):
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError("Current password is incorrect.")
        return value
    
    def validate_new_password(self, value):
        # No server-side password strength validation as requested
        return value
    
    def save(self):
        user = self.context['request'].user
        user.set_password(self.validated_data['new_password'])
        user.save()
        return user


class ActiveUserTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Ensure inactive accounts cannot receive JWTs."""

    def validate(self, attrs):
        data = super().validate(attrs)
        if not self.user.is_active:
            raise exceptions.AuthenticationFailed(
                "Account is inactive. Please contact an administrator."
            )
        return data