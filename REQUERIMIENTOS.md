# Prueba Técnica - Requerimiento Funcional

## Contexto

La empresa desarrolla una plataforma educativa utilizada por instituciones académicas para administrar cursos y consultar el desempeño de los alumnos desde una aplicación móvil.

Actualmente existe un backend desarrollado en Laravel y una aplicación móvil desarrollada con React Native.

Como parte de una nueva funcionalidad, se requiere desarrollar un módulo que permita a un alumno consultar el resumen de sus calificaciones por curso.

El backend y la aplicación móvil ya cuentan con una estructura base; sin embargo, la funcionalidad aún no ha sido implementada.

---

# Objetivo

Implementar la funcionalidad que permita consultar y visualizar el historial académico de un alumno.

La solución deberá desarrollarse tanto en el backend como en la aplicación móvil utilizando la estructura proporcionada.

---

# Backend

## Endpoint

Implementar el siguiente endpoint:

```http
GET /api/students/{id}/grades
```

El endpoint deberá validar la existencia del alumno y devolver la información académica correspondiente.

---

## Reglas de negocio

Para cada curso en el que el alumno se encuentre inscrito deberá incluirse:

* Identificador del curso.
* Nombre del curso.
* Listado de actividades.
* Calificación obtenida en cada actividad.
* Promedio del curso.

Adicionalmente deberá calcularse el promedio general del alumno considerando todos sus cursos.

---

## Consideraciones

* Utilizar las relaciones Eloquent existentes.
* Evitar consultas N+1.
* Mantener una estructura de código limpia y organizada.
* Manejar adecuadamente los casos donde un alumno no tenga cursos inscritos.
* Manejar actividades sin calificación registrada.
* Utilizar los códigos HTTP apropiados.
* La respuesta debe estar en formato JSON.

---

# Aplicación móvil

La aplicación deberá consumir el endpoint desarrollado y presentar la información al usuario.

---

## Pantalla principal

Al iniciar la aplicación deberá mostrarse un botón para consultar la información académica del alumno.

Al presionar el botón deberá realizarse la consulta al backend.

Mientras se obtiene la información deberá mostrarse un indicador de carga.

Si ocurre un error deberá mostrarse un mensaje amigable para el usuario.

---

## Información a mostrar

Para cada curso deberán visualizarse:

* Nombre del curso.
* Promedio del curso.
* Número de actividades.

Al seleccionar un curso deberá mostrarse una pantalla con el detalle de sus actividades.

Cada actividad deberá mostrar:

* Nombre.
* Calificación obtenida.

Al final de la pantalla principal deberá mostrarse el promedio general del alumno.

---

# Manejo de errores

La aplicación deberá contemplar, al menos, los siguientes escenarios:

* El alumno no existe.
* El alumno no tiene cursos inscritos.
* Error de comunicación con el servidor.
* Respuesta vacía del servicio.

El comportamiento esperado en cada caso queda a criterio del candidato, procurando ofrecer una experiencia de usuario adecuada.

---

# Calidad del código

Se espera que la solución:

* Mantenga una arquitectura clara y organizada.
* Sea fácil de mantener.
* Utilice nombres descriptivos.
* Evite duplicación de código.
* Siga buenas prácticas de Laravel y React Native.
* Mantenga separación de responsabilidades.

---

# Uso de Inteligencia Artificial

Durante la prueba es válido utilizar herramientas de inteligencia artificial como apoyo al desarrollo.

Al finalizar, el candidato deberá entregar un archivo llamado **NOTES.md** que responda brevemente las siguientes preguntas:

1. ¿Qué herramientas de IA utilizaste durante la prueba?
2. ¿En qué partes del desarrollo las utilizaste?
3. ¿Qué código generado por la IA decidiste modificar o descartar y por qué?
4. ¿Qué mejorarías si tuvieras dos horas adicionales?

No existe una respuesta correcta; el objetivo es conocer el proceso de trabajo del candidato.

---

# Entregables

El candidato deberá entregar:

* Proyecto backend funcional.
* Proyecto React Native funcional.
* Código fuente completo.
* Historial de commits en Git.
* Archivo **NOTES.md** respondiendo las preguntas indicadas anteriormente.

---

# Criterios de evaluación

La evaluación considerará los siguientes aspectos:

* Correcta implementación de la funcionalidad.
* Calidad y organización del código.
* Diseño de la solución.
* Uso adecuado de React Native y Laravel.
* Manejo de errores.
* Optimización de consultas.
* Legibilidad y mantenibilidad.
* Uso efectivo de Git.
* Capacidad para utilizar herramientas de IA de forma crítica y responsable.

La prueba no busca una única solución correcta. Se valorará especialmente la capacidad del candidato para tomar decisiones técnicas fundamentadas, escribir código limpio y justificar su enfoque de implementación.

---

# Consideraciones

- Se evaluará la calidad del código, no únicamente que funcione.
- Si alguna funcionalidad queda pendiente, documentarla en NOTES.md.