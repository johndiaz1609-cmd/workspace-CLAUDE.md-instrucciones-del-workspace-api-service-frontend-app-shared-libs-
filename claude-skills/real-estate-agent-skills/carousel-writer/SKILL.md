---
name: carousel-writer
description: A partir de un tema, escribe el copy slide por slide de un carrusel, el caption, y el brief de diseño listo para Claude Design — contenido guardable sin necesidad de filmar. Úsala cuando pidan "carrusel sobre..." o "post de carrusel".
---

# Carousel Writer

## Qué necesito de ti
1. El tema del carrusel.
2. Si existe `brain/agent-brain.md`/`brand/brand-sheet.md`, úsalos para tono y estilo visual.
3. Formato preferido si lo tiene: lista numerada, mitos vs. realidad, paso a paso, antes/después
   — si no lo sabe, elige tú el que mejor sirva al tema.

## Proceso
1. Define cuántas slides (recomendado 6-10: suficiente para dar valor real sin perder al lector).
2. **Slide 1 (portada)**: el hook más fuerte del tema, texto corto y grande, promete claramente
   qué va a aprender quien deslice.
3. **Slides 2 a N-1 (contenido)**: una idea por slide, máximo 2-3 líneas de texto por slide (un
   carrusel se lee, no se estudia), en el orden lógico del formato elegido (lista, mitos/realidad,
   pasos, etc.)
4. **Última slide (cierre)**: resume el valor en 1 línea + CTA claro (guardar, comentar, seguir,
   agendar) — nunca dos CTAs a la vez.
5. Escribe el caption: contexto de 1-2 líneas + refuerzo del CTA + hasta 10 hashtags relevantes.
6. Genera el brief de diseño para Claude Design: qué texto va en cada slide, jerarquía visual
   (qué es título vs. cuerpo en cada una), y colores/fuentes de `brand-sheet.md` si existe.

## Formato de salida

```markdown
# Carrusel — "[tema]"

## Slide 1 (portada)
[texto]

## Slide 2
[texto]
... (hasta la penúltima)

## Slide N (cierre)
[texto + CTA]

## Caption
[texto]
#hashtags

---

## Brief de diseño (Claude Design)
- Slide 1: [texto] — [nota visual, ej. tipografía grande, color de acento]
- Slide 2: [texto] — [nota visual]
...
- Colores/fuentes: [de brand-sheet.md si existe]
```

## Al terminar
Recuerda que la slide 1 es la que decide si alguien desliza — si el hook es débil, sugiere
volver a `hook-generator` antes de cerrar el carrusel.
