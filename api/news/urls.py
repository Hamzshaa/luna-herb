from django.urls import path

from .views import (
    NewsArticleDetailView,
    NewsArticleListCreateView,
    NewsArticlePublicDetailView,
    NewsArticlePublicListView,
    NewsCategoryDetailView,
    NewsCategoryListCreateView,
    NewsCategoryPublicListView,
)

urlpatterns = [
    # Category endpoints
    path('categories/', NewsCategoryListCreateView.as_view(), name='news_category_list_create'),
    path('categories/<int:pk>/', NewsCategoryDetailView.as_view(), name='news_category_detail'),
    path('categories/public/', NewsCategoryPublicListView.as_view(), name='news_category_public_list'),

    # Management endpoints
    path('articles/', NewsArticleListCreateView.as_view(), name='news_article_list_create'),
    path('articles/<int:pk>/', NewsArticleDetailView.as_view(), name='news_article_detail'),

    # Public endpoints
    path('public/', NewsArticlePublicListView.as_view(), name='news_public_list'),
    path('public/<int:pk>/', NewsArticlePublicDetailView.as_view(), name='news_public_detail'),
]

