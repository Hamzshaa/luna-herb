from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name='NewsCategory',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('en_title', models.CharField(max_length=255)),
                ('en_description', models.TextField(blank=True)),
                ('am_title', models.CharField(blank=True, max_length=255)),
                ('am_description', models.TextField(blank=True)),
                ('or_title', models.CharField(blank=True, max_length=255)),
                ('or_description', models.TextField(blank=True)),
                ('ar_title', models.CharField(blank=True, max_length=255)),
                ('ar_description', models.TextField(blank=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
            ],
            options={
                'ordering': ['en_title'],
                'verbose_name': 'News Category',
                'verbose_name_plural': 'News Categories',
            },
        ),
        migrations.CreateModel(
            name='NewsArticle',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('en_title', models.CharField(max_length=255)),
                ('en_content', models.TextField()),
                ('am_title', models.CharField(blank=True, max_length=255)),
                ('am_content', models.TextField(blank=True)),
                ('or_title', models.CharField(blank=True, max_length=255)),
                ('or_content', models.TextField(blank=True)),
                ('ar_title', models.CharField(blank=True, max_length=255)),
                ('ar_content', models.TextField(blank=True)),
                ('feature_image', models.FileField(blank=True, null=True, upload_to='uploads/news/')),
                ('status', models.CharField(choices=[('DRAFT', 'Draft'), ('PUBLISHED', 'Published')], default='DRAFT', max_length=20)),
                ('created_by', models.JSONField(blank=True, null=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('category', models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name='articles', to='news.newscategory')),
            ],
            options={
                'ordering': ['-created_at'],
                'verbose_name': 'News Article',
                'verbose_name_plural': 'News Articles',
            },
        ),
    ]

