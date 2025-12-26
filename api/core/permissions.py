from rest_framework import permissions

class HasPermission(permissions.BasePermission):
    """
    Custom permission to check if user has a specific permission.
    """
    def __init__(self, permission):
        self.permission = permission

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        return request.user.has_permission(self.permission)

class IsAdminOrReadOnly(permissions.BasePermission):
    """
    Custom permission to only allow admins to edit, but allow read access to all authenticated users.
    """
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        
        # Allow read permissions for all authenticated users
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Only allow admins to edit
        return request.user.is_admin()

class CanManageUsers(permissions.BasePermission):
    """
    Custom permission to only allow admins to manage users.
    """
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        return request.user.can_manage_users()

class CanManageRefillRequests(permissions.BasePermission):
    """
    Custom permission to only allow users with MANAGE_REFILL_REQUESTS permission to update refill requests.
    """
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        
        # Allow read permissions for all authenticated users
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # For update operations, check if user has MANAGE_REFILL_REQUESTS permission or is admin
        if request.method in ['PATCH', 'PUT']:
            return request.user.has_permission('MANAGE_REFILL_REQUESTS') or request.user.is_admin()
        
        return True


class CanManageExpenses(permissions.BasePermission):
    """
    Custom permission to only allow users with MANAGE_EXPENSES permission to manage expenses.
    """
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        
        # Allow read permissions for all authenticated users
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # For create/update/delete operations, check if user has MANAGE_EXPENSES permission or is admin
        if request.method in ['POST', 'PATCH', 'PUT', 'DELETE']:
            return request.user.has_permission('MANAGE_EXPENSES') or request.user.is_admin()
        
        return True


class CanManageCMS(permissions.BasePermission):
    """
    Restrict access to CMS resources (contact messages, news, etc.).
    """

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        if request.user.is_admin():
            return True
        return request.user.has_permission('CMS_MANAGE')


class CanManageTeam(permissions.BasePermission):
    """
    Restrict access to team management endpoints.
    """

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        # Superusers and admins have full access
        if request.user.is_superuser or request.user.is_admin():
            return True
        return request.user.has_permission('TEAM_MANAGE')


class CanManageVolunteer(permissions.BasePermission):
    """
    Restrict access to volunteer management endpoints.
    """

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        if request.user.is_admin():
            return True
        return request.user.has_permission('VOLUNTEER_MANAGE')


class CanViewAnalytics(permissions.BasePermission):
    """
    Restrict access to analytics/dashboard endpoints.
    """

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        if request.user.is_admin():
            return True
        return request.user.has_permission('ANALYTICS_VIEW')