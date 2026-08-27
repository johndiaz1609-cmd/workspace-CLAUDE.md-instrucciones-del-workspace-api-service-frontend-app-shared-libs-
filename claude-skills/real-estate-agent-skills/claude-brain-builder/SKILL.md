---
name: claude-brain-builder
description: Entrevista a un agente inmobiliario sobre sí mismo, su mercado y su voz, y escribe el archivo de contexto permanente (brain file) que Claude debe leer en todas las conversaciones futuras. Úsala cuando el agente diga "configura mi Claude", "crea mi brain file", "quiero que Claude me conozca" o al iniciar cualquier otra skill de este set si aún no existe ese archivo.
---

# Claude Brain Builder

## Cuándo usar esta skill
- El agente pide configurar Claude por primera vez ("onboarding").
- Otra skill de este set necesita contexto del agente (mercado, voz, marca) y no existe todavía `brain/agent-brain.md`.
- El agente quiere actualizar su información (cambió de mercado, de nicho, de tono).

## Qué necesito de ti (pregunta lo que falte, una tanda de preguntas por vez, no interrogues todo de golpe)

**Identidad**
1. Nombre completo y cómo firma sus mensajes.
2. Empresa/franquicia (si aplica) y años de experiencia.
3. Licencia/certificaciones relevantes.

**Mercado**
4. Ciudad(es)/zonas donde trabaja (sé específico: barrios, códigos postales).
5. Tipo de mercado: comprador, vendedor, o equilibrado — y por qué lo describe así.
6. Rango de precio típico de sus transacciones.

**Nicho y cliente ideal**
7. ¿A quién sirve mejor? (primeros compradores, reubicación, lujo, inversionistas, familias, etc.)
8. El problema #1 que resuelve para ese cliente.

**Voz y tono**
9. Tres adjetivos que describan cómo quiere sonar (ej. cercano, directo, elegante).
10. Algo que NUNCA diría o haría en su marketing (líneas rojas de tono).
11. Un ejemplo de un mensaje/post suyo que le encantó cómo sonó (pégalo si lo tiene).

**Contacto y CTAs**
12. Teléfono, email, sitio, redes — los que se deben usar como llamado a la acción.

## Proceso
1. Haz las preguntas agrupadas por sección; si el agente ya dio algo en el chat previamente, no lo repreguntes.
2. Si el agente no sabe responder algo (ej. "no sé qué tono"), ofrécele 2-3 opciones concretas para elegir en vez de dejar el campo vacío.
3. Redacta el archivo `brain/agent-brain.md` con la estructura de salida de abajo.
4. Muéstraselo y pregunta si algo suena mal o falta corregir antes de darlo por definitivo.
5. Guarda el archivo y recuérdale que las demás skills de este set lo van a usar automáticamente como contexto — debe mantenerlo actualizado si algo cambia.

## Formato de salida — `brain/agent-brain.md`

```markdown
# [Nombre del agente] — Contexto para Claude

## Identidad
- Nombre / firma: ...
- Empresa: ... | Años de experiencia: ...
- Licencia/certificaciones: ...

## Mercado
- Zonas: ...
- Tipo de mercado actual: ...
- Rango de precios típico: ...

## Cliente ideal
- A quién sirve: ...
- Problema #1 que resuelve: ...

## Voz y tono
- Suena: [adjetivo 1], [adjetivo 2], [adjetivo 3]
- Nunca: ...
- Ejemplo de referencia: "..."

## Contacto / CTAs estándar
- Teléfono: ... | Email: ... | Web: ... | Redes: ...

## Notas para Claude
Usa este archivo como contexto por defecto en cualquier skill de contenido, marketing
o seguimiento para este agente. Si algo en una conversación contradice este archivo,
pregunta antes de asumir que cambió.
```

## Al terminar
Confirma en una frase que el brain file quedó listo y que las demás skills (bio, marca,
plan de negocio, contenido, etc.) ahora pueden usarlo como fuente de verdad.
