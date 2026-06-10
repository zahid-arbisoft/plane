from rest_framework import serializers
from .models import AuthenticationSettings

class AuthenticationSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = AuthenticationSettings
        fields = ['google_enabled']