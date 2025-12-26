from rest_framework import serializers

from .models import NewsArticle, NewsCategory


class NewsCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsCategory
        fields = '__all__'


class NewsCategoryPublicSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsCategory
        fields = ['id', 'en_title', 'en_description', 'am_title', 'or_title', 'ar_title']


class NewsArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsArticle
        fields = [
            'id',
            'en_title',
            'en_content',
            'am_title',
            'am_content',
            'or_title',
            'or_content',
            'ar_title',
            'ar_content',
            'feature_image',
            'category',
            'status',
            'created_by',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_by', 'created_at', 'updated_at']

    def _build_creator_payload(self):
        request = self.context.get('request')
        if not request or not getattr(request, 'user', None) or not request.user.is_authenticated:
            return None
        user = request.user
        full_name = getattr(user, 'full_name', '').strip() or user.get_full_name() or user.username
        avatar_url = user.avatar.url if getattr(user, 'avatar', None) else None
        return {'full_name': full_name, 'avatar': avatar_url}

    def create(self, validated_data):
        creator_payload = self._build_creator_payload()
        if creator_payload:
            validated_data['created_by'] = creator_payload
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if not instance.created_by:
            creator_payload = self._build_creator_payload()
            if creator_payload:
                validated_data.setdefault('created_by', creator_payload)
        return super().update(instance, validated_data)


class NewsArticlePublicSerializer(serializers.ModelSerializer):
    category = NewsCategoryPublicSerializer(read_only=True)

    class Meta:
        model = NewsArticle
        fields = [
            'id',
            'en_title',
            'en_content',
            'am_title',
            'am_content',
            'or_title',
            'or_content',
            'ar_title',
            'ar_content',
            'feature_image',
            'category',
            'created_by',
            'created_at',
        ]
        read_only_fields = fields

