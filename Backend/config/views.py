from rest_framework.decorators import api_view
from rest_framework import status
from apps.shared.response_handlers import success_response

# root api endpoint
@api_view(['GET'])
def api_root(request):
    """
    API root endpoint that returns a welcome message
    """
    return success_response(
        message="Welcome to the ENE API",
        data="Version 1.0",
        status=status.HTTP_200_OK
    )