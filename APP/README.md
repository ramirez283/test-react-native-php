# APP — React Native 0.86

Aplicación móvil Android para consultar el resumen académico de un estudiante.

## Requisitos

- Node.js 20.19.4 o superior
- Android Studio con un AVD (emulador) configurado
- Android SDK con NDK **28.2.13676358** instalado

## Instalación

```bash
cd APP
npm install
```

## Configuración

La URL del backend se configura en [src/api/httpClient.ts](src/api/httpClient.ts):

```typescript
const BASE_URL = 'http://10.0.2.2/Prueba-Tecnica-para-Desarrollador-Fullstack-master/LMS/public/api';
```

> `10.0.2.2` es la IP del host desde el emulador Android. Cambiar si se usa un dispositivo físico.

El ID del estudiante se configura en [src/constants/app.ts](src/constants/app.ts):

```typescript
export const STUDENT_ID = 19;
```

## Ejecución en Android

### Nota para Windows — rutas largas

El compilador CMake de Android tiene un límite de 260 caracteres en las rutas de archivo.  
Si el proyecto está en una ruta larga, crear una unidad virtual antes de compilar:

```cmd
subst Z: "D:\ruta\completa\al\repositorio"
```

### 1. Lanzar el emulador

Abrir Android Studio → Device Manager → iniciar el AVD.

### 2. Compilar e instalar la APK

```cmd
cd Z:\APP\android
.\gradlew.bat app:installDebug -PreactNativeDevServerPort=8081
```

### 3. Iniciar Metro

Ejecutar desde la ruta **real** del proyecto (no desde Z:):

```bash
cd APP
npm start
```

### 4. Abrir la app

Buscar **Student Grades Starter** en el emulador y presionar **Load Courses**.

## Estructura del proyecto

```
src/
├── api/            # httpClient (axios) y llamadas al backend
├── components/     # CourseCard, ActivityItem
├── constants/      # APP_TITLE, STUDENT_ID, ROUTES
├── navigation/     # Stack navigator
├── screens/        # HomeScreen, CourseDetailScreen
└── types/          # Interfaces TypeScript (Student, Course, Activity, GradeResponse)
```

## Pantallas

| Pantalla | Descripción |
|---|---|
| HomeScreen | Lista de cursos con promedio. Botón para cargar datos. |
| CourseDetailScreen | Actividades del curso con nota individual y promedio. |
