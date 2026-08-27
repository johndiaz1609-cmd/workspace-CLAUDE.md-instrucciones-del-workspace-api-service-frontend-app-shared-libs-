---
name: reel-script-writer
description: A partir de un solo hook, escribe un guion de reel de 45 segundos con notas de b-roll y caption, para que grabar tome 10 minutos y no una tarde. Úsala cuando el agente ya tenga un hook (de `hook-generator` o propio) y pida "escribe el guion" o "dame el reel completo".
---

# Reel Script Writer

## Qué necesito de ti
1. El hook elegido (si no lo tiene, sugiere correr primero `hook-generator`).
2. El tema/mensaje completo que quiere comunicar en el reel.
3. Si existe `brain/agent-brain.md`, úsalo para tono y CTA por defecto.
4. ¿Aparece hablando a cámara, o es voz en off sobre imágenes/b-roll? Cambia cómo se escriben
   las notas de producción.

## Proceso
1. Estructura el guion en bloques de tiempo dentro de los 45 segundos:
   - 0-3s: el hook, tal cual, sin relleno antes.
   - 3-30s: 2-3 puntos que desarrollan la idea, en frases cortas y habladas (no escritas como
     ensayo — deben sonar naturales al decirlas en voz alta).
   - 30-40s: el "entonces qué hago con esto" — la utilidad práctica para quien mira.
   - 40-45s: CTA claro y único (comentar, guardar, DM, agendar — uno solo, no varios).
2. Después de cada bloque, agrega una nota de b-roll entre corchetes sugiriendo qué mostrar en
   pantalla (ej. "[B-ROLL: mostrando la cocina renovada]", "[B-ROLL: texto en pantalla con la cifra]").
3. Escribe el caption: 2-3 líneas que resuman el valor del video + CTA + hasta 8 hashtags locales
   y de nicho relevantes.
4. Verifica que el guion, leído en voz alta a ritmo normal, entre en 45 segundos — si es muy
   largo, recórtalo antes de entregarlo.

## Formato de salida

```markdown
# Guion de reel — "[hook]"

## Guion
[0-3s] HOOK: ...
[B-ROLL]: ...

[3-30s] Desarrollo: ...
[B-ROLL]: ...

[30-40s] Por qué te importa: ...
[B-ROLL]: ...

[40-45s] CTA: ...

## Caption
[texto]
#hashtags

## Checklist antes de grabar
- [ ] Hook dicho en los primeros 3 segundos, sin intro
- [ ] Un solo CTA
- [ ] Cabe en 45 seg leído en voz alta
```

## Al terminar
Recuérdale grabar el hook primero y varias veces — es la parte que más determina si el video
se ve completo.
