# LMS Base

## Requisitos

- PHP 8.3+
- Composer
- MySQL

## Instalación

1. Instalar dependencias con `composer install`.
2. Copiar `.env.example` a `.env`.
3. Generar la clave de la aplicación con `php artisan key:generate`.

## Configuración

Configurar las variables de base de datos en `.env`:

- `DB_CONNECTION`
- `DB_HOST`
- `DB_PORT`
- `DB_DATABASE`
- `DB_USERNAME`
- `DB_PASSWORD`

## Migraciones

Ejecutar:

```bash
php artisan migrate
```

## Seeders

Ejecutar:

```bash
php artisan db:seed
```

## Cómo ejecutar el servidor

Ejecutar:

```bash
php artisan serve
```
