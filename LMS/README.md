# LMS — Backend Laravel 12

API REST para consultar el resumen académico de un estudiante.

## Requisitos

- Docker con contenedor PHP 8.3 (`lamp-php83`)
- MariaDB 10.6 accesible en `lamp-mariadb106:3306`
- Base de datos `lms_base` con migraciones y seeders del proyecto base

## Instalación

```bash
# 1. Instalar dependencias de PHP
docker exec lamp-php83 composer install \
  --working-dir=/var/www/html/Prueba-Tecnica-para-Desarrollador-Fullstack-master/LMS

# 2. Configurar el entorno
cp .env.example .env
```

Editar `LMS/.env` con las variables de base de datos:

```env
DB_CONNECTION=mysql
DB_HOST=lamp-mariadb106
DB_PORT=3306
DB_DATABASE=lms_base
DB_USERNAME=maria
DB_PASSWORD=maria
```

```bash
# 3. Generar clave de aplicación
docker exec lamp-php83 php /var/www/html/.../LMS/artisan key:generate

# 4. Ejecutar migraciones y seeders
docker exec lamp-php83 php /var/www/html/.../LMS/artisan migrate --seed
```

## Endpoint

```
GET /api/students/{id}/grades
```

| Código | Descripción |
|--------|-------------|
| 200 | Resumen académico del estudiante |
| 404 | Estudiante no encontrado |

**Respuesta exitosa:**
```json
{
  "student": {
    "id": 19,
    "name": "Jane Doe",
    "email": "jane@example.com"
  },
  "courses": [
    {
      "id": 1,
      "name": "Matemáticas",
      "average": 85.10,
      "activities": [
        { "id": 1, "title": "Tarea 1", "score": 90.0,  "maxScore": 100.0 },
        { "id": 2, "title": "Examen",  "score": null,   "maxScore": 100.0 }
      ]
    }
  ],
  "generalAverage": 85.36
}
```

> El promedio por curso y el promedio general solo consideran actividades con nota registrada.

## Arquitectura

```
app/
├── Http/
│   ├── Controllers/Api/StudentGradesController.php
│   └── Resources/StudentGradeResource.php
├── Services/
│   └── StudentGradeService.php
└── Repositories/
    └── UserRepository.php
```

El flujo es: `Controller → Service → Repository → Eloquent`.
