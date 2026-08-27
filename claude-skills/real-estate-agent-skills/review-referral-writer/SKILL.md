---
name: review-referral-writer
description: Pide la reseña, responde a la reseña recibida, y la convierte en un post de prueba social — un motor de reseñas a partir de cada cliente contento. Úsala cuando el agente diga "pedir reseña", "me dejaron una reseña" o "convierte esta reseña en contenido".
---

# Review & Referral Writer

## Paso 0 — Determina qué necesita
Pregunta o infiere cuál de las 3 tareas aplica (puede ser más de una en la misma conversación):
1. Pedir la reseña a un cliente que acaba de cerrar.
2. Responder una reseña que ya recibió.
3. Convertir una reseña existente en un post para redes.

## Qué necesito de ti
- Para **pedir reseña**: nombre del cliente, algo específico y memorable de la transacción, y en
  qué plataforma quiere la reseña (Google, Zillow, Facebook).
- Para **responder reseña**: el texto exacto de la reseña recibida.
- Para **convertir en post**: el texto exacto de la reseña, y si tiene permiso/foto del cliente
  para mostrar (si no, usa solo iniciales o "un cliente reciente").

## Proceso
1. **Pedir reseña**: mensaje corto, se envía cuando el buen sentimiento está fresco (justo al
   cierre o poco después), menciona algo específico de la experiencia (no un pedido genérico),
   incluye el link directo a la plataforma elegida, y deja claro que toma menos de 2 minutos.
2. **Responder reseña**:
   - Si es positiva: agradece por algo específico que mencionó (no un "¡gracias!" genérico),
     refuerza en 1 frase el tipo de cliente al que ayuda (útil para quien lea la reseña después),
     tono cálido y breve.
   - Si es negativa/neutral: reconoce la preocupación sin ponerse defensivo, ofrece resolverlo
     fuera de la plataforma (invita a contactarlo directo), nunca discutas los hechos en público
     ni culpes al cliente.
3. **Convertir en post**: extrae la frase más fuerte de la reseña como cita destacada, arma un
   post breve alrededor de ella (contexto de 1 línea + la cita + CTA a quien esté en situación
   similar), respetando qué datos del cliente se pueden mostrar según el permiso indicado.

## Formato de salida

```markdown
# Reseñas y referidos — [Nombre del cliente]

## (si aplica) Mensaje pidiendo la reseña
[texto + link a la plataforma]

## (si aplica) Respuesta a la reseña
[texto]

## (si aplica) Post de prueba social
[cita destacada + contexto + CTA]
```

## Al terminar
Si es una reseña muy fuerte, sugiere también usarla como insumo para `client-case-study-writer`.
