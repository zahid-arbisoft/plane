from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import AuthenticationSettings
from .serializers import AuthenticationSettingsSerializer

class AuthenticationSettingsView(APIView):
    def get(self, request):
        settings = AuthenticationSettings.objects.first()
        serializer = AuthenticationSettingsSerializer(settings)
        return Response(serializer.data)

    def patch(self, request):
        settings = AuthenticationSettings.objects.first()
        serializer = AuthenticationSettingsSerializer(settings, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            # Clear cache if applicable
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST