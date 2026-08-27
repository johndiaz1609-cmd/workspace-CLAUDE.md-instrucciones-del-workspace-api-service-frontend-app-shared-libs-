---
name: this-week-in-city-writer
description: Busca en la web las noticias y eventos de la ciudad de esta semana y escribe un resumen local listo para publicar, con fuentes, para que el agente sea "el insider del pueblo" sin tener que leer nada. Úsala cuando pidan "resumen de esta semana en [ciudad]" o "novedades locales".
---

# This Week in [City] Writer

## Qué necesito de ti
1. Ciudad/zona exacta (usa `brain/agent-brain.md` si ya está definida).
2. Semana o rango de fechas a cubrir (por defecto: la semana actual/próxima).
3. Si tiene alguna categoría de interés particular (eventos familiares, apertura de negocios,
   desarrollo urbano, mercado inmobiliario local) para priorizar en la búsqueda.

## Proceso
1. Usa la herramienta de búsqueda web para encontrar noticias y eventos reales y recientes de
   esa ciudad/zona: aperturas de negocios, eventos comunitarios, obras/desarrollo, noticias
   locales relevantes, y si aplica, algo de mercado inmobiliario local.
2. Prioriza fuentes locales confiables (medios locales, sitios oficiales de la ciudad, páginas
   de eventos) sobre agregadores genéricos.
3. Nunca inventes un evento, fecha o negocio — si la búsqueda no arroja suficiente contenido
   verificable para esa semana exacta, dilo explícitamente en vez de rellenar con contenido
   genérico o desactualizado.
4. Selecciona 4-6 ítems variados (no todos de la misma categoría) que sean útiles o interesantes
   para alguien que vive en la zona.
5. Escribe el resumen en tono de "vecino bien informado", no de comunicado de prensa — cada ítem
   en 1-2 líneas con la fuente citada.
6. Cierra con un CTA suave conectando el rol del agente como experto local (sin forzar venta).

## Formato de salida

```markdown
# Esta semana en [Ciudad] — [fechas]

1. **[Título del ítem]** — [1-2 líneas]. *Fuente: [nombre, fecha]*
2. ...
3. ...
4. ...
(4-6 ítems)

## Cierre
[1-2 líneas conectando con el rol del agente como experto local + CTA suave]

## Caption para publicar
[versión resumida lista para redes, con hashtags locales]
```

## Al terminar
Si algún dato relevante de mercado local salió en la búsqueda, sugiere complementarlo con
`market-video-scripter` para un contenido más completo ese mes.
