# Notes

## Herramientas de IA utilizadas

- **Claude (Anthropic)** — asistente principal durante el desarrollo, utilizado a través de Claude Code (extensión de VSCode).

---

## Qué código fue generado por IA

### Backend (Laravel)

- `LMS/artisan` — reescrito por IA para corregir incompatibilidad con el patrón de arranque de Laravel 12.
- `LMS/public/.htaccess` — generado por IA (faltaba en el repositorio base).
- `LMS/bootstrap/app.php` — IA agregó el bloque `withExceptions` para retornar JSON 404 en rutas de API.
- `LMS/app/Http/Resources/StudentGradeResource.php` — generado por IA para formatear la respuesta en camelCase y redondear promedios.

### Frontend (React Native)

- `APP/src/screens/HomeScreen.tsx` — generado por IA (estados de carga, error y datos; lista de cursos con `FlatList`; promedio general).
- `APP/src/types/navigation.ts` — modificado por IA para pasar el objeto `Course` completo en los parámetros de navegación.

---

## Qué modificó la IA

- Identificó y corrigió bugs en el código escrito manualmente:
  - `$student->grades` → `$student->courses` en el servicio (propiedad incorrecta del modelo).
  - `$course->title` → `$course->name` (el modelo `Course` no tiene campo `title`).
  - Eliminó inyección de `UserRepository` sin usar en el controlador.
  - Agregó prop `onPress` faltante en `CourseCard` que causaba error de TypeScript.
  - Agregó tipo genérico `<Course>` a `FlatList` para eliminar error de tipado implícito.
  - `APP/src/components/CourseCard.tsx` — Interfaz actualizada por IA.
  - `APP/src/components/ActivityItem.tsx` — Interfaz actualizada por IA.
  - `APP/src/screens/CourseDetailScreen.tsx` — Interfaz actualizada por IA.
- Actualizó los archivos `README.md` (raíz, `LMS/` y `APP/`) documentando los pasos para hacer funcionar el proyecto en Windows con Docker, incluyendo la solución al límite de rutas largas de CMake y la versión de NDK requerida.
- Ayudó a redactar mensajes de commit descriptivos y bien estructurados siguiendo buenas prácticas (tipo de cambio, alcance y descripción del por qué).
- Resolvió problemas de build en Android:
  - Detectó límite de 260 caracteres de Windows en rutas CMake → solución con `subst`.
  - Identificó incompatibilidad entre NDK 27 y React Native 0.86 → cambio a NDK 28.
  - Diagnosticó error de espacio insuficiente en el emulador.

---

## Qué mejoraría con más tiempo

### Backend
- Agregar autenticación con **Laravel Sanctum** para proteger el endpoint por token.
- Implementar paginación en la lista de cursos para estudiantes con muchos registros.
- Escribir **tests con Pest** cubriendo casos: estudiante con cursos, sin cursos, ID inexistente.
- Agregar caché con Redis para evitar recalcular promedios en cada request.
- Versionar la API (`/api/v1/`) para facilitar cambios futuros sin romper clientes.

### Frontend
- Agregar **pantalla de login** para que cada estudiante vea sus propias notas.
- Implementar **pull-to-refresh** en `HomeScreen` para actualizar sin reabrir la app.
- Persistir los datos con **AsyncStorage** para mostrarlos offline.
- Mejorar el manejo de errores mostrando mensajes distintos según el tipo de falla (red vs. servidor).
- Añadir animaciones de transición entre pantallas.
- Escribir tests con **Jest + React Native Testing Library** para los componentes principales.
