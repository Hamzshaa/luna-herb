from rest_framework.views import exception_handler
from rest_framework.response import Response

def custom_exception_handler(exc, context):
    # Call REST framework's default exception handler first
    response = exception_handler(exc, context)

    # Now, customize the response data
    if response is not None:
        # Normalize message and errors for different shapes of response.data
        data = response.data

        # Derive a human-friendly top-level message
        if isinstance(data, dict):
            message = data.get('detail') or data.get('message') or 'An error occurred.'
            errors = data
        elif isinstance(data, list):
            # Often DRF returns a list of error strings
            message = "; ".join([str(x) for x in data if x]) or 'An error occurred.'
            errors = {'non_field_errors': data}
        else:
            # Fallback for unexpected shapes
            message = str(data) if data is not None else 'An error occurred.'
            errors = {'detail': data}

        custom_data = {
            'success': False,
            'message': message,
            'errors': errors
        }
        response.data = custom_data

    return response