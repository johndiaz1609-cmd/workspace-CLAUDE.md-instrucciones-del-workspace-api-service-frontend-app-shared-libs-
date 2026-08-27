---
name: real-estate-postcard-writer
description: Escribe el frente y reverso de postales de farming (Recién Listado, Recién Vendido, Actualización de Mercado, Valor de tu Casa) para tener presencia en el buzón sin depender de una agencia de marketing. Úsala cuando pidan "postal de..." o "diseña una postal para mi zona".
---

# Real Estate Postcard Writer

## Paso 0 — Elige el tipo de postal
1. **Recién Listado** (Just Listed)
2. **Recién Vendido** (Just Sold)
3. **Actualización de Mercado** (Market Update)
4. **Valor de tu Casa** (Home Value)

## Qué necesito de ti
1. Tipo de postal y zona/barrio exacto de farming.
2. Según el tipo:
   - Listado/Vendido: dirección, precio (opcional en vendido), highlights de la propiedad.
   - Actualización de mercado: datos recientes de la zona (usa `market-video-scripter` si ya
     los tiene investigados, o pide al agente los números).
   - Valor de tu casa: el CTA principal (llamar, escanear QR, visitar link) para pedir una
     valuación gratuita.
3. Si existe `brand/brand-sheet.md`, úsalo para colores/fuentes del brief de diseño.

## Proceso
1. **Frente**: mensaje muy corto y visual — un titular de 5-8 palabras + el dato más fuerte
   (precio, "vendido en X días", cifra de mercado) + foto/dirección si aplica. El frente se ve
   3 segundos antes de que decidan tirarla o no — nada de párrafos.
2. **Reverso**: espacio para más contexto — 2-3 líneas explicando el dato del frente, información
   de contacto del agente, y CTA claro (llamar, escanear QR, visitar link). Deja espacio para
   la dirección de envío según el formato estándar de postal.
3. Adapta el mensaje central según el tipo:
   - Recién Listado: urgencia + características.
   - Recién Vendido: prueba social ("vendimos esta casa en tu cuadra en X días") + invitación
     a preguntar cuánto vale la suya.
   - Actualización de Mercado: 1-2 datos concretos con fuente + qué significa para la zona.
   - Valor de tu Casa: pregunta directa + CTA de bajo compromiso para pedir la valuación.
4. Genera el brief de diseño: qué va en frente vs. reverso, jerarquía visual, colores/fuentes.

## Formato de salida

```markdown
# Postal — [Tipo], [zona]

## Frente
Titular: ...
Dato destacado: ...
(imagen sugerida: ...)

## Reverso
Texto: ...
CTA: ...
Contacto: ...

---

## Brief de diseño
- Frente: [layout, jerarquía, colores/fuentes]
- Reverso: [layout, jerarquía, espacio para dirección]
```

## Al terminar
Si es una postal de farming recurrente (mensual), sugiere guardar la plantilla y solo
actualizar los datos variables cada mes.
