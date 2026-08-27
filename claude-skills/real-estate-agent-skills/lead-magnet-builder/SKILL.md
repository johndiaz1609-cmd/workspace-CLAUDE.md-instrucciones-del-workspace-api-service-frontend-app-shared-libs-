---
name: lead-magnet-builder
description: Escribe una guía local descargable (para comprador, vendedor, reubicación, o barrio específico) más su brief de diseño — el "freebie" que convierte visitantes en leads. Úsala cuando pidan "lead magnet", "guía descargable" o "freebie para captar leads".
---

# Lead Magnet Builder

## Paso 0 — Elige el tipo de guía
Pregunta cuál de estos aplica (o infierélo del contexto):
1. **Guía para comprador** (ej. "10 pasos para comprar tu primera casa en [ciudad]")
2. **Guía para vendedor** (ej. "Cómo vender tu casa por más dinero en [ciudad]")
3. **Guía de reubicación** (ej. "Guía de mudanza a [ciudad] para quien viene de fuera")
4. **Guía de barrio/zona** (ej. "Guía completa de [barrio]: escuelas, vida, precios")

## Qué necesito de ti
1. Tipo de guía (arriba) y zona/ciudad exacta.
2. Si existe `brain/agent-brain.md` y `brand/brand-sheet.md`, úsalos para nicho, tono y estilo visual.
3. 2-3 preguntas o dudas reales que sus clientes le hacen más seguido sobre ese tema — para que
   la guía resuelva problemas reales, no genéricos de internet.

## Proceso
1. Define el título de la guía como una promesa concreta (no "Guía de compra de vivienda" sino
   algo como "Los 7 errores que le cuestan miles de dólares a compradores primerizos en [ciudad]").
2. Estructura el contenido en 5-8 secciones cortas y accionables, cada una resolviendo una duda
   real (usa las que dio el agente si las compartió).
3. Incluye al menos una sección con información hiperlocal (no genérica) que solo un agente local
   podría saber — esto es lo que hace la guía valiosa y no copiable de internet.
4. Cierra la guía con una sección de "próximos pasos" que invite a agendar una llamada con el agente.
5. Genera el brief de diseño: cuántas páginas/secciones, qué va en la portada, qué elementos
   visuales por sección (usa `brand/brand-sheet.md` si existe para colores/fuentes).

## Formato de salida

```markdown
# Lead magnet: "[título de la guía]"

## Contenido completo
### Portada
Título: ...
Subtítulo: ...

### Sección 1: [nombre]
...
### Sección 2: [nombre]
...
(continúa con 5-8 secciones)

### Próximos pasos (cierre)
...

---

## Brief de diseño (para Claude Design / Canva / Gamma)
- Formato: [PDF de X páginas / carrusel / one-pager]
- Portada: [qué texto, qué imagen, colores de marca]
- Por sección: [estilo de layout sugerido]
- Colores/fuentes: [de brand-sheet.md si existe]
```

## Al terminar
Ofrece encadenar con `lead-magnet-delivery-scripts` (los textos para entregarla) y
`lead-follow-up-email-writer` (los emails de seguimiento a quien la descargue).
