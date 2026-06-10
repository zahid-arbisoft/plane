from django.db import migrations, models

class Migration(migrations.Migration):

    dependencies = [
        ('settings', '0001_initial'),
    ]

    operations = [
        migrations.CreateModel(
            name='AuthenticationSettings',
            fields=[
                ('id', models.AutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('google_enabled', models.BooleanField(default=False)),
            ],
            options={
                'db_table': 'authentication_settings',
            },
        ),
    ]