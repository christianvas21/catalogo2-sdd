<!--
Sync Impact Report
- Version change: (plantilla sin versión) → 1.0.0
- Principios definidos (antes eran marcadores de la plantilla):
  - [PRINCIPLE_1_NAME] → I. Primero el celular
  - [PRINCIPLE_2_NAME] → II. Sencillez: sin servidor ni base de datos
  - [PRINCIPLE_3_NAME] → III. Interfaz en español
  - [PRINCIPLE_4_NAME] → IV. Código fácil de entender para quien aprende
  - [PRINCIPLE_5_NAME] → V. Toda función se prueba manualmente en el navegador
- Secciones añadidas: Restricciones técnicas, Flujo de trabajo y verificación, Gobernanza
- Secciones eliminadas: ninguna
- TODOs pendientes:
  - Nombre del proyecto tomado de la carpeta ("catalogo2-sdd" → "Catálogo"); confirmar.
  - Fecha de ratificación fijada en la fecha de adopción (2026-12-10).
-->

# Constitución del Catálogo

## Core Principles

### I. Primero el celular

La aplicación DEBE diseñarse y probarse primero en una pantalla de celular (ancho de
referencia: 360 px) y luego adaptarse a pantallas más grandes.

- Los estilos base DEBEN escribirse para celular; las pantallas grandes se agregan con
  `@media (min-width: ...)`.
- Todo botón o elemento tocable DEBE medir al menos 44 × 44 px.
- No DEBE aparecer desplazamiento horizontal a 360 px de ancho.
- El texto principal DEBE medir al menos 16 px para leerse sin hacer zoom.

**Razón**: la mayoría de las personas usará la aplicación desde su teléfono.

### II. Sencillez: sin servidor ni base de datos

La aplicación DEBE funcionar solo con archivos estáticos (HTML, CSS y JavaScript) abiertos
en el navegador.

- NO DEBE existir código de servidor, API propia ni base de datos.
- Los datos DEBEN vivir en archivos del proyecto (por ejemplo, JSON o un arreglo en JS) y,
  si hace falta guardar algo del usuario, en `localStorage`.
- NO DEBEN usarse frameworks ni pasos de compilación salvo que se justifiquen por escrito
  en el plan de la funcionalidad (ver Gobernanza).
- Ante dos soluciones, DEBE elegirse la más simple que cumpla el requisito.

**Razón**: menos piezas significa menos fallas, despliegue gratuito y un proyecto que se
entiende completo.

### III. Interfaz en español

Todo texto visible para el usuario DEBE estar en español: etiquetas, botones, mensajes de
error, textos alternativos (`alt`), títulos y avisos.

- La página DEBE declarar `<html lang="es">`.
- Precios, fechas y números DEBEN mostrarse con formato local en español.
- Los mensajes de error DEBEN explicar qué pasó y qué puede hacer la persona.

**Razón**: el público de la aplicación habla español.

### IV. Código fácil de entender para quien aprende

El código DEBE poder leerlo y modificarlo alguien que está aprendiendo a programar.

- Las funciones DEBEN ser cortas y hacer una sola cosa; nombres descriptivos y completos
  (nada de `x`, `tmp` o abreviaturas oscuras).
- Cada archivo y cada función no evidente DEBE tener un comentario breve que diga para qué
  sirve.
- Se DEBE preferir código explícito sobre trucos: sin cadenas largas de operaciones en una
  sola línea ni sintaxis rebuscada cuando existe una forma más clara.
- La estructura de carpetas DEBE ser plana y predecible (por ejemplo, `index.html`,
  `css/`, `js/`, `datos/`).

**Razón**: el proyecto también es un medio de aprendizaje; el código confuso frena a quien
lo mantiene.

### V. Toda función se prueba manualmente en el navegador

Cada funcionalidad DEBE poder verificarse abriendo la aplicación en el navegador, sin
instalar herramientas adicionales.

- Cada funcionalidad DEBE incluir pasos de prueba manual escritos: qué hacer, qué se
  espera ver y en qué tamaño de pantalla (celular y escritorio).
- La prueba DEBE incluir el modo de celular de las herramientas de desarrollo del navegador.
- La consola del navegador NO DEBE mostrar errores al usar la funcionalidad.
- Una funcionalidad no se considera terminada hasta que sus pasos de prueba manual pasen.

**Razón**: una persona que aprende necesita poder comprobar por sí misma que todo funciona.

## Restricciones técnicas

- Tecnologías permitidas: HTML, CSS y JavaScript estándar compatibles con navegadores
  modernos (Chrome, Firefox, Safari y Edge en celular y escritorio).
- La aplicación DEBE poder abrirse con un servidor estático simple o publicarse en un
  hosting estático (por ejemplo, GitHub Pages).
- No se DEBEN guardar datos personales sensibles; `localStorage` solo para preferencias o
  datos no sensibles.
- Las imágenes DEBEN estar optimizadas para conexiones móviles.

## Flujo de trabajo y verificación

- Cada funcionalidad sigue el ciclo Spec Kit: especificación → plan → tareas →
  implementación.
- El plan de cada funcionalidad DEBE revisar el cumplimiento de los cinco principios antes
  de implementar.
- Antes de dar por terminada una tarea se DEBE: ejecutar los pasos de prueba manual en modo
  celular y escritorio, revisar que la consola no tenga errores y confirmar que todo texto
  visible está en español.

## Governance

Esta constitución tiene prioridad sobre cualquier otra práctica o guía del proyecto.

- **Enmiendas**: cualquier cambio DEBE documentarse en este archivo, con la razón del cambio
  y la fecha, y actualizar la versión.
- **Versionado** (semántico):
  - MAYOR: se elimina o redefine un principio de forma incompatible.
  - MENOR: se agrega un principio o sección, o se amplía una guía de forma importante.
  - PARCHE: aclaraciones, redacción o correcciones sin cambio de significado.
- **Cumplimiento**: cada plan y cada revisión DEBE verificar estos principios. Toda excepción
  (por ejemplo, usar una librería externa) DEBE justificarse por escrito en el plan de la
  funcionalidad, explicando por qué la alternativa simple no basta.

**Version**: 1.0.0 | **Ratified**: 2026-12-10 | **Last Amended**: 2026-12-10
