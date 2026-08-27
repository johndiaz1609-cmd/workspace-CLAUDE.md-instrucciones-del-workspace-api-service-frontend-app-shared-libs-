---
name: brand-direction-builder
description: Define colores, tipografías y reglas de estilo de marca para un agente inmobiliario según a quién sirve, y produce una página única de dirección de marca ("brand sheet") que todo el contenido posterior debe respetar. Úsala cuando pidan "mi marca", "guía de marca", "colores y fuentes" o antes de generar cualquier pieza visual (bio, carrusel, postal, brief de diseño).
---

# Brand Direction Builder

## Qué necesito de ti
1. Si existe `brain/agent-brain.md`, léelo primero (nicho, cliente ideal, tono) — no repreguntes
   lo que ya está ahí.
2. Cliente ideal / segmento (lujo, primeros compradores, familias, inversionistas, etc.) si no
   está ya definido.
3. Referencias visuales: 2-3 marcas o cuentas (inmobiliarias o no) cuyo estilo le gusten, o
   fotos/pantallazos si las tiene.
4. Colores que le gustan/odia, si tiene preferencia (opcional — si no, tú propones según el nicho).
5. ¿Ya tiene logo o paleta de su franquicia que deba respetar? Si sí, pide los códigos de color
   existentes en vez de inventar unos nuevos.

## Proceso
1. Traduce el nicho/cliente ideal en un mood: por ejemplo lujo → paleta oscura + dorado + serif
   elegante; primeros compradores → paleta cálida y accesible + sans-serif redondeada;
   familias/suburbios → tonos tierra/verdes + tipografía cálida y legible.
2. Propón una paleta de 4-5 colores con nombre y código HEX: 1 color primario, 1-2 secundarios,
   1 de acento (CTA), 1 neutro para texto/fondo. Verifica que primario y neutro tengan buen
   contraste para texto legible.
3. Propón 2 fuentes: una para títulos (con personalidad) y una para cuerpo de texto (muy legible),
   con alternativas de sistema si no son fuentes gratuitas de Google Fonts.
4. Define 4-5 reglas de estilo simples y verificables (ej. "las fotos de propiedades siempre
   con luz natural, nunca con filtros saturados"; "el logo nunca va sobre fondos de color
   secundario"; "los textos en imágenes siempre en mayúsculas para títulos").
5. Redacta la página de marca en el formato de salida y guárdala.

## Formato de salida — `brand/brand-sheet.md`

```markdown
# Dirección de marca — [Nombre del agente]

## Para quién es esta marca
[1-2 frases: nicho + qué debe transmitir la marca a ese cliente]

## Paleta de colores
| Uso | Color | HEX |
|---|---|---|
| Primario | | |
| Secundario | | |
| Acento (CTA) | | |
| Neutro / texto | | |

## Tipografía
- Títulos: [fuente] — por qué encaja
- Cuerpo: [fuente] — por qué encaja

## Reglas de estilo (no negociables)
1. ...
2. ...
3. ...
4. ...

## Tono visual en una frase
"[Una frase resumen que cualquier diseñador o Claude pueda usar como brújula rápida]"
```

## Al terminar
Dile al agente que esta página es la fuente de verdad: cualquier otra skill que genere un
"design brief" (carrusel, postal, listing marketing) debe leer y respetar `brand/brand-sheet.md`.
