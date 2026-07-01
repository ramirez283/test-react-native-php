# Prueba Tecnica para Desarrollador Fullstack web PHP/React Native

# Entregables

## Tiempo

La prueba deberá completarse en un máximo de 24 horas.

No es necesario finalizar el 100% de la funcionalidad.
Se evaluará la calidad de la solución y las decisiones técnicas.

---

## Entregables

El candidato deberá entregar:

- Proyecto Backend Laravel funcional.
- Proyecto React Native funcional.
- Código fuente completo.
- Historial de Git.
- README.md con instrucciones de instalación.
- NOTES.md describiendo:
  - Herramientas de IA utilizadas.
  - Qué código fue generado por IA.
  - Qué modificó.
  - Qué mejoraría con más tiempo.

 
### IMPORTANTE
No hacer fork de este proyecto, entregarlo en un repo independiente.

---

## Consideraciones

- Puede utilizar cualquier herramienta de desarrollo.
- Puede utilizar herramientas de IA.
- Se evaluará la calidad del código, no únicamente que funcione.
- Si alguna funcionalidad queda pendiente, documentarla en NOTES.md.

---

## Instalación

### Backend — Laravel 12 (`LMS/`)

**Requisitos:** Docker con PHP 8.3, MariaDB 10.6 y Apache.

```bash
# 1. Instalar dependencias dentro del contenedor PHP
docker exec lamp-php83 composer install --working-dir=/var/www/html/Prueba-Tecnica-para-Desarrollador-Fullstack-master/LMS

# 2. Copiar el archivo de entorno
cp LMS/.env.example LMS/.env

# 3. Configurar variables en LMS/.env
DB_CONNECTION=mysql
DB_HOST=lamp-mariadb106
DB_PORT=3306
DB_DATABASE=lms_base
DB_USERNAME=maria
DB_PASSWORD=maria

# 4. Generar clave de aplicación
docker exec lamp-php83 php /var/www/html/Prueba-Tecnica-para-Desarrollador-Fullstack-master/LMS/artisan key:generate

# 5. Ejecutar migraciones y seeders
docker exec lamp-php83 php /var/www/html/Prueba-Tecnica-para-Desarrollador-Fullstack-master/LMS/artisan migrate --seed
```

**Endpoint disponible:**
```
GET http://localhost/Prueba-Tecnica-para-Desarrollador-Fullstack-master/LMS/public/api/students/{id}/grades
```

---

### Frontend — React Native 0.86 (`APP/`)

**Requisitos:** Node.js 20+, Android Studio con un AVD configurado, Android SDK.

```bash
cd APP
npm install
```

**Nota para Windows:** Las rutas largas superan el límite de 260 caracteres de CMake.  
Crear una unidad virtual antes de compilar:

```cmd
subst Z: "D:\ruta\al\repositorio"
```

**Compilar e instalar en el emulador (desde `Z:\APP\android`):**

```cmd
.\gradlew.bat app:installDebug -PreactNativeDevServerPort=8081
```

**Iniciar el servidor Metro (desde la ruta real del proyecto):**

```bash
npm start
```

Abrir la app en el emulador y presionar **Load Courses**.
