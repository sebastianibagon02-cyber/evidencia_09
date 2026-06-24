from django.db import models



# Create your models here.

class Persona(models.Model):
    nombres=models.CharField(max_length=200)
    apellidos=models.CharField(max_length=200)
    Correo=models.EmailField()
    numero_celular=models.CharField(max_length=200)
