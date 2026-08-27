---
name: listing-marketing-skill
description: Genera el paquete de marketing de un listado en dos modos — "gánalo" (presentación de listado + brief de diseño para ganar la representación) y "lánzalo" (descripción MLS ajustada al límite de caracteres + post de "recién listado"). Úsala cuando el agente diga "presentación de listado", "gana este listado", "descripción MLS" o "lanza este listado".
---

# Listing Marketing Skill

## Paso 0 — Determina el modo
Pregunta o infiere del mensaje si el agente necesita:
- **GÁNALO**: todavía no tiene la representación, va a presentarse ante el vendedor.
- **LÁNZALO**: ya tiene el listado firmado y necesita publicarlo.
Si no queda claro, pregunta directamente.

## Qué necesito de ti (ambos modos)
1. Dirección y tipo de propiedad, precio (o precio estimado), metros/pies cuadrados, habitaciones/baños.
2. 3-5 características que más destacan de la propiedad (renovaciones, ubicación, vista, escuela, etc.)
3. Si existe `brand/brand-sheet.md`, úsalo para tono y reglas visuales del brief de diseño.
4. Límite de caracteres del MLS local, si lo conoce (si no, usa 500 caracteres como default seguro
   y acláralo).

## Modo GÁNALO — qué produce
1. Un guion de presentación de listado (5-7 secciones): por qué este agente, análisis comparativo
   de mercado en palabras (pide al agente los datos si los tiene, o dile qué necesita conseguir),
   estrategia de precio, plan de marketing (dónde se va a promocionar), timeline esperado, y cierre
   con próximos pasos.
2. Un brief de diseño listo para pegar en una herramienta de diseño (Claude Design/Canva/Gamma):
   estructura de slides, qué texto va en cada una, y qué colores/fuentes usar (de `brand-sheet.md`
   si existe).

## Modo LÁNZALO — qué produce
1. Descripción MLS: escrita para vender, no solo listar datos; empieza con el gancho más fuerte,
   incluye las 3-5 características clave, cierra con llamado a agendar visita. Debe respetar el
   límite de caracteres exacto que indicó el agente — cuenta los caracteres y ajusta si se pasa.
2. Post de "Recién Listado" para redes: hook + 3-4 líneas de highlights + CTA + hasta 10 hashtags
   locales relevantes (ciudad, barrio, tipo de propiedad).

## Formato de salida

```markdown
# Marketing de listado — [Dirección]

## Modo: [GÁNALO | LÁNZALO]

### (GÁNALO) Guion de presentación
1. Apertura — por qué yo
2. Análisis de mercado
3. Estrategia de precio
4. Plan de marketing
5. Timeline
6. Cierre / próximos pasos

### (GÁNALO) Brief de diseño
- Slide 1: ...
- Slide 2: ...
(colores/fuentes de brand-sheet.md si existe)

### (LÁNZALO) Descripción MLS ([X]/[límite] caracteres)
[texto]

### (LÁNZALO) Post "Recién Listado"
[hook]
[highlights]
[CTA]
#hashtags
```

## Al terminar
Si corriste el modo LÁNZALO, ofrece encadenar con `real-estate-postcard-writer` (postal de
"Just Listed") y `client-case-study-writer` cuando cierre, para reusar los mismos datos de la
propiedad.
