---
name: newsletter-writer
description: A partir de 6 datos rápidos, escribe el newsletter mensual por email que vale la pena leer, más un artefacto de vista previa formateada, para que la base de datos del agente no se olvide de que existe. Úsala cuando pidan "newsletter de este mes" o "boletín mensual".
---

# Newsletter Writer

## Qué necesito de ti (6 inputs rápidos)
1. Un dato o tendencia de mercado local reciente (puede venir de `market-video-scripter` si ya
   se corrió, o pídeselo directo).
2. Una actualización personal/profesional breve (un cierre reciente, algo que esté haciendo,
   nada obligatoriamente de venta).
3. Un tip útil para compradores o vendedores (rotar el enfoque mes a mes).
4. Algo pasando en la comunidad/ciudad este mes (evento, apertura, dato local) — usa
   `this-week-in-city-writer` si ya tiene ese contenido, o pregunta directo.
5. Una propiedad destacada (si tiene un listado activo o uno reciente vendido) — opcional.
6. El CTA del mes (a qué quiere invitar: agendar llamada, responder con una pregunta, visitar
   un open house).

## Proceso
1. Estructura el newsletter en secciones cortas y escaneables — nadie lee un boletín como un
   ensayo, cada sección debe poder leerse en 10-15 segundos.
2. Empieza con la actualización personal (genera conexión humana antes que datos), sigue con
   el dato de mercado, el tip, la nota de comunidad, la propiedad destacada si hay, y cierra
   con el CTA.
3. Usa un tono conversacional de principio a fin — el objetivo es que se sienta como un
   email de alguien que conocen, no un boletín corporativo.
4. Escribe también el asunto del email (corto, con curiosidad genuina, sin sonar a spam) y
   un preview text (la línea que se ve junto al asunto en la bandeja de entrada).
5. Genera el artefacto de vista previa: un HTML simple que muestre cómo se vería el email
   formateado (útil para revisar antes de mandarlo por la plataforma de email real).

## Formato de salida (texto)

```markdown
# Newsletter — [Mes/Año]

**Asunto:** ...
**Preview text:** ...

## Cómo me ha ido
...

## Lo que está pasando en el mercado
...

## Tip del mes
...

## Novedades en [ciudad/barrio]
...

## Propiedad destacada (si aplica)
...

## [CTA del mes]
...
```

## Artefacto — vista previa formateada
Genera un archivo HTML de una sola página (`newsletter-[mes]-preview.html`) que muestre el
contenido de arriba con estilo de email real (encabezados, espaciado, un botón de CTA), usando
los colores/fuentes de `brand/brand-sheet.md` si existe.

## Al terminar
Recuérdale mandarlo el mismo día/semana cada mes — la consistencia importa más que la perfección
en un newsletter de base de datos.
