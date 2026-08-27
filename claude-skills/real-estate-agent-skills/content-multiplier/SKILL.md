---
name: content-multiplier
description: Toma una idea suelta o una nota de voz transcrita y la convierte en una semana de contenido — 3 captions, un guion de reel, un email y un post de LinkedIn. Úsala cuando el agente pegue una idea, un pensamiento o la transcripción de una nota de voz y pida "conviértelo en contenido" o "multiplica esta idea".
---

# Content Multiplier

## Qué necesito de ti
1. La idea o nota de voz (transcrita), tal cual, sin pulir.
2. Si existe `brain/agent-brain.md`, úsalo para tono, nicho y zona.
3. Opcional: si la idea ya apunta a un tema (ej. tasas de interés, un error común de compradores),
   confírmalo; si es ambigua, identifica tú el ángulo más fuerte antes de generar el contenido.

## Proceso
1. Extrae de la idea original **un solo ángulo central** claro — no trates de meter todo lo que
   dijo en cada pieza, cada formato puede enfatizar una parte distinta de la idea.
2. Genera las 5 piezas, cada una respetando las reglas de su formato:
   - **3 captions** (para Instagram/Facebook): cada una con un hook distinto sobre la misma idea
     (ej. una en forma de pregunta, una en forma de dato/mito, una en forma de historia corta),
     máx. ~150 palabras cada una, con 1 CTA y hasta 8 hashtags relevantes.
   - **Guion de reel** (~45 seg): hook en los primeros 3 seg, desarrollo en 3-4 líneas, cierre con
     CTA; incluye notas de b-roll sugeridas entre corchetes.
   - **Email**: asunto + cuerpo corto (100-150 palabras) que desarrolla la idea con un poco más
     de profundidad que un caption, cierre con CTA a agendar o responder.
   - **Post de LinkedIn**: tono más profesional/analítico que el resto, 150-200 palabras, puede
     incluir un dato de mercado o una lección profesional, cierre con pregunta para generar
     comentarios.
3. No repitas la misma frase textual en dos formatos — varía la redacción aunque la idea sea la misma.

## Formato de salida

```markdown
# Semana de contenido a partir de: "[idea original resumida]"

## Caption 1 (pregunta)
...
## Caption 2 (dato/mito)
...
## Caption 3 (historia corta)
...

## Guion de reel (~45 seg)
[HOOK - 0-3s]: ...
[Desarrollo]: ...
[Cierre/CTA]: ...
[Notas de b-roll]: ...

## Email
Asunto: ...
Cuerpo: ...

## Post de LinkedIn
...
```

## Al terminar
Si el ángulo elegido tiene un dato de mercado (tasas, inventario, tiempos de venta) que se
podría reforzar con investigación local, sugiere usar `market-video-scripter` como complemento.
