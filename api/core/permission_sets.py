"""
Centralized permission catalog for the backend.

The CMS permission covers CRUD access for content-driven resources such as
Contact messages, News, Programs, Testimonials, Gallery assets, and other
marketing copy. Features that require bespoke workflows (teams, volunteers,
bank accounts, analytics, etc.) receive their own dedicated permissions.
"""

CMS_FEATURES = [
    "Contact message triage",
    "News publishing",
    "Program listings",
    "Testimonials",
    "Gallery assets",
]

ALL_PERMISSIONS = [
    "PROFILE_MANAGE",        # Edit personal and staff profiles
    "USER_MANAGE",           # Create/update/delete platform users
    "TEAM_MANAGE",           # CRUD operations for team members
    "CMS_MANAGE",            # Generic CMS content listed in CMS_FEATURES
    "VOLUNTEER_MANAGE",      # Public volunteer form review + actions
    "BANK_ACCOUNT_MANAGE",   # Manage published donation bank accounts
    "ANALYTICS_VIEW",        # Access analytics dashboard
]

DEFAULT_ADMIN_PERMISSIONS = list(ALL_PERMISSIONS)
DEFAULT_STAFF_PERMISSIONS = [
    "PROFILE_MANAGE",
    "CMS_MANAGE",
    "VOLUNTEER_MANAGE",
]

# Handy mapping for serializers/services that auto-populate permissions
ROLE_PERMISSION_DEFAULTS = {
    "ADMIN": list(DEFAULT_ADMIN_PERMISSIONS),
    "STAFF": list(DEFAULT_STAFF_PERMISSIONS),
}

