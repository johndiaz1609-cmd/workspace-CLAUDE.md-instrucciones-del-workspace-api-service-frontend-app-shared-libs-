---
name: hook-generator
description: Genera 30 líneas de apertura ("hooks") que detienen el scroll para cualquier tema que el agente quiera grabar, para nunca empezar un video con los primeros 3 segundos débiles. Úsala cuando pidan "hooks para..." o "ganchos para un video sobre...".
---

# Hook Generator

## Qué necesito de ti
1. El tema del video (ej. "por qué esperar a que bajen las tasas te puede salir caro").
2. Si existe `brain/agent-brain.md`, úsalo para tono y nicho (los hooks deben sonar como él/ella,
   no genéricos).
3. Opcional: formato del video (reel corto, video largo, en cámara vs. voz en off) — cambia qué
   tipo de hook funciona mejor.

## Proceso
1. Genera 30 hooks distintos sobre el mismo tema, cubriendo al menos estas 6 categorías (5 de
   cada una) para que no se repitan de estructura:
   1. **Pregunta directa** ("¿Sabías que...?", "¿Por qué nadie te dice que...?")
   2. **Dato o mito** ("El 90% de compradores cree esto, y están equivocados")
   3. **Historia/gancho personal** ("Ayer un cliente casi pierde $15,000 por esto")
   4. **Contraintuitivo/polémico** ("Dejar de esperar a que baje la tasa te está costando dinero")
   5. **Lista/promesa** ("3 cosas que nadie te dice antes de vender tu casa")
   6. **Urgencia/FOMO** ("Si estás pensando en [X], mira esto antes de [fecha/evento]")
2. Cada hook debe caber en la primera línea hablada de un video (máx. ~12-15 palabras) — nada
   de hooks que sean párrafos.
3. Evita hooks clickbait que no se puedan cumplir en el video — el gancho tiene que ser honesto
   con el contenido real.
4. Marca con ⭐ los 3 hooks que consideras más fuertes para ese tema/nicho específico.

## Formato de salida

```markdown
# 30 hooks — "[tema]"

## Pregunta directa
1. ...
...

## Dato o mito
6. ...
...

## Historia/gancho personal
11. ...
...

## Contraintuitivo/polémico
16. ...
...

## Lista/promesa
21. ...
...

## Urgencia/FOMO
26. ...
...

## ⭐ Los 3 más fuertes para este tema
- ...
```

## Al terminar
Ofrece encadenar con `reel-script-writer` usando el hook ⭐ elegido para completar el guion.
