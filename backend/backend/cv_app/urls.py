from django.urls import path
from .views import crear_persona

urlpatterns = [
    # Cuando React apunte a http://localhost:8000/api/contacto/ caerá aquí
    path('api/personas/', crear_persona, name='crear_persona'),
]