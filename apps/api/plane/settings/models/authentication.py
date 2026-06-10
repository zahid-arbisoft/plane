from django.db import models

class AuthenticationSettings(models.Model):
    google_enabled = models.BooleanField(default=False)

    class Meta:
        db_table = 'authentication_settings'