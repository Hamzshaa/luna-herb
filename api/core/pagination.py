from rest_framework.pagination import PageNumberPagination


class StandardResultsSetPagination(PageNumberPagination):
	# Default page size (fallback)
	page_size = 10
	# Enable clients to control page size via ?page_size=
	page_size_query_param = "page_size"
	# Sensible upper bound to prevent abuse
	max_page_size = 1000
	# Allow alias 'page' as usual
	page_query_param = "page"


