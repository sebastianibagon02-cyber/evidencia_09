from rest_framework import serializers
from .models import Persona # El punto (.) busca en la misma carpeta cv_app

class ContactoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Persona
        fields = '__all__'