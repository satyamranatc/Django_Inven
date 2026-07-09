from django.urls import path

from . import views

urlpatterns = [
    path('showAll', views.showAll),
    path('addProduct', views.addProduct),

]
