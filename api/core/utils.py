from rest_framework.response import Response

def create_success_response(data, status_code=200):
    """
    Creates a standardized success response.
    """
    return Response({
        'status_code': status_code,
        'data': data
    }, status=status_code)