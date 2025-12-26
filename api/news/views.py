from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, generics, permissions
from rest_framework.parsers import FormParser, MultiPartParser

from core.permissions import CanManageCMS
from .models import NewsArticle, NewsCategory
from .serializers import (
    NewsArticlePublicSerializer,
    NewsArticleSerializer,
    NewsCategoryPublicSerializer,
    NewsCategorySerializer,
)


class NewsCategoryListCreateView(generics.ListCreateAPIView):
    queryset = NewsCategory.objects.all()
    serializer_class = NewsCategorySerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    filterset_fields = [
        'en_title',
        'am_title',
        'or_title',
        'ar_title',
    ]
    search_fields = ['en_title', 'am_title', 'or_title', 'ar_title']
    ordering_fields = ['en_title', 'created_at', 'updated_at']


class NewsCategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = NewsCategory.objects.all()
    serializer_class = NewsCategorySerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]


class NewsCategoryPublicListView(generics.ListAPIView):
    queryset = NewsCategory.objects.all()
    serializer_class = NewsCategoryPublicSerializer
    permission_classes = [permissions.AllowAny]
    ordering = ['en_title']


class NewsArticleListCreateView(generics.ListCreateAPIView):
    queryset = NewsArticle.objects.select_related('category').all()
    serializer_class = NewsArticleSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    parser_classes = [MultiPartParser, FormParser]
    filterset_fields = {
        'status': ['exact'],
        'category': ['exact'],
        'created_at': ['date__gte', 'date__lte'],
    }
    search_fields = [
        'en_title',
        'en_content',
        'am_title',
        'am_content',
        'or_title',
        'or_content',
        'ar_title',
        'ar_content',
    ]
    ordering_fields = ['created_at', 'updated_at', 'en_title']
    ordering = ['-created_at']


class NewsArticleDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = NewsArticle.objects.select_related('category').all()
    serializer_class = NewsArticleSerializer
    permission_classes = [permissions.IsAuthenticated, CanManageCMS]
    parser_classes = [MultiPartParser, FormParser]


class NewsArticlePublicListView(generics.ListAPIView):
    serializer_class = NewsArticlePublicSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = {
        'category': ['exact'],
    }
    search_fields = ['en_title', 'en_content', 'am_title', 'or_title', 'ar_title']
    ordering_fields = ['created_at']
    ordering = ['-created_at']

    def get_queryset(self):
        queryset = NewsArticle.objects.select_related('category').filter(status=NewsArticle.Status.PUBLISHED)
        category_param = self.request.query_params.get('category')
        if category_param and category_param.isdigit():
            queryset = queryset.filter(category__id=category_param)
        return queryset


class NewsArticlePublicDetailView(generics.RetrieveAPIView):
    serializer_class = NewsArticlePublicSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return NewsArticle.objects.select_related('category').filter(status=NewsArticle.Status.PUBLISHED)

