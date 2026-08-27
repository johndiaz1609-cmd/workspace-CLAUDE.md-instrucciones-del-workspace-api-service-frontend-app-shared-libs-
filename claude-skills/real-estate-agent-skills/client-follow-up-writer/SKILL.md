---
name: client-follow-up-writer
description: Escribe el mensaje correcto de seguimiento para un cliente en uno de tres modos — lead activo, lead que dejó de responder (ghosted), o chequeo a cliente pasado — listo para enviar en menos de un minuto. Úsala cuando el agente diga "necesito hacer seguimiento a...", "no me responde", "reactivar cliente pasado" o pegue una conversación pidiendo qué contestar.
---

# Client Follow-Up Writer

## Paso 0 — Identifica el modo
Pregunta o infiere del contexto cuál de los tres aplica:
1. **Lead activo** — está en conversación, hay que dar el siguiente paso.
2. **Lead fantasma (ghosted)** — dejó de responder hace un tiempo; el objetivo es reabrir sin sonar
   desesperado ni pasivo-agresivo.
3. **Chequeo a cliente pasado** — ya cerró una transacción antes; el objetivo es mantener la
   relación viva (y eventualmente generar referidos).

## Qué necesito de ti
1. Nombre del cliente y cualquier detalle específico de su situación (qué propiedad vio, cuándo
   fue el último contacto, qué quedó pendiente).
2. Canal: mensaje de texto, email, o DM de redes (cambia el largo y el tono).
3. Si existe `brain/agent-brain.md`, usa su voz/tono y firma por defecto.
4. Para lead fantasma: hace cuánto no responde (para calibrar qué tan directo ser).
5. Para cliente pasado: hace cuánto cerró, y si hubo algo memorable de esa transacción a mencionar.

## Proceso
1. **Lead activo**: mensaje corto, con un solo próximo paso claro (una pregunta o una propuesta
   de horario), nunca dos pedidos a la vez.
2. **Lead fantasma**: usa la técnica del "mensaje de salida" (breakup message) — asume con calma
   que quizás cambiaron de planes, dales una salida fácil ("si ya no es el momento, sin problema,
   solo avísame") y una razón de bajo compromiso para responder. Nunca sonar molesto o insistente.
3. **Cliente pasado**: tono cálido, sin pedir nada de entrada; menciona algo específico de su
   transacción o vida (aniversario de compra, "cómo va la casa"), y cierra dejando la puerta
   abierta a referidos solo si encaja naturalmente, sin forzarlo.
4. Ajusta el largo al canal (texto: 1-3 líneas; email: puede llevar saludo/cierre; DM: casual,
   sin firma formal).
5. Genera 1 versión lista para enviar (no varias a elegir, salvo que el agente pida opciones).

## Formato de salida

```markdown
# Seguimiento — [Nombre del cliente] ([modo])

**Canal:** [texto/email/DM]

[Mensaje listo para copiar y pegar]

---
*Por qué este enfoque:* [1 frase explicando la lógica del mensaje]
```

## Al terminar
Si el cliente no responde a este mensaje tampoco, ofrece programar un seguimiento futuro y
sugiere en cuánto tiempo (ej. "si no responde en 5 días, prueba con [canal alternativo]").
