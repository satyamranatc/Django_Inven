from django.contrib import admin
from django.urls import path,include

urlpatterns = [
    path('api/product/', include('Product.urls')),
    path('admin/', admin.site.urls),
]
