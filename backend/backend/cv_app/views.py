from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from .models import Persona

@csrf_exempt
def crear_persona(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            
            # Guardamos directamente con los campos exactos de tu modelo
            nueva_persona = Persona.objects.create(
                nombres=data.get('nombres'),
                apellidos=data.get('apellidos'),
                Correo=data.get('Correo'),
                numero_celular=data.get('numero_celular')
            )
            
            return JsonResponse({'status': 'ok', 'id': nueva_persona.id}, status=201)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)
            
    return JsonResponse({'error': 'Método no permitido'}, status=405)