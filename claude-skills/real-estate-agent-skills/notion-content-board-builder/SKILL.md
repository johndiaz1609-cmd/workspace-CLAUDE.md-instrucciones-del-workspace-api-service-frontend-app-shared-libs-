---
name: notion-content-board-builder
description: Se conecta a Notion (vía el conector/MCP de Notion) y construye todo el sistema de contenido del agente — tablero de pipeline, vista de calendario, 20 ideas de video cargadas, con guion ya escrito en las primeras 5 — para no volver a empezar de cero cada mes. Úsala cuando pidan "tablero de contenido en Notion" o "organiza mi contenido en Notion".
---

# Notion Content Board Builder

## Requisito previo
Esta skill requiere que el agente tenga el conector de Notion habilitado en esta sesión. Si las
herramientas de Notion no están disponibles, dile explícitamente que debe conectar Notion
primero (Configuración → Conectores) antes de continuar — no intentes simularlo en otro lugar.

## Qué necesito de ti
1. ¿Ya tiene un workspace/página de Notion donde crear esto, o hay que crear una página nueva?
   Si no lo especifica, crea una página nueva llamada "[Nombre del agente] — Content Hub".
2. Nichos/temas de contenido recurrentes (ej. tips de compra, tips de venta, mercado local,
   vida personal/detrás de cámara, testimonios) — para repartir las 20 ideas entre categorías.
3. Si existe `brain/agent-brain.md`, úsalo para tono y zona al generar las ideas y guiones.
4. Frecuencia de publicación deseada (para dimensionar la vista de calendario).

## Proceso
1. Crea (o usa) la página raíz de Notion para el content hub.
2. Crea una **base de datos de Pipeline** con las propiedades: Título, Estado (Idea → Guion →
   Grabado → Editado → Publicado), Categoría, Formato (reel/carrusel/post/email), Fecha objetivo,
   Link al asset final.
3. Crea una **vista de calendario** sobre esa misma base de datos, agrupada por fecha objetivo,
   para planear visualmente el mes.
4. Genera **20 ideas de contenido** repartidas entre las categorías que dio el agente, cada una
   como una entrada en la base de datos con Estado = "Idea" y su categoría/formato asignado.
5. Para las **primeras 5 ideas**, escribe el guion completo (usando la misma lógica que
   `reel-script-writer` si el formato es video, o el copy completo si es carrusel/post) y
   actualiza su Estado a "Guion".
6. Confirma al final cuántos ítems se crearon y en qué vista revisar cada cosa (pipeline vs.
   calendario).

## Formato de salida (resumen en el chat, además de lo creado en Notion)

```markdown
# Content Hub creado en Notion — [Nombre del agente]

## Estructura creada
- Página: [link]
- Base de datos "Pipeline": [link] — propiedades: Título, Estado, Categoría, Formato, Fecha, Link
- Vista "Calendario": agrupada por fecha objetivo

## 20 ideas cargadas
| # | Título | Categoría | Formato |
|---|---|---|---|
| 1 | ... | ... | ... |
...(20)

## Guion completo en las primeras 5
1. [Título] — guion añadido en la entrada de Notion
...
```

## Al terminar
Sugiere revisar y reordenar el calendario según prioridades reales del mes (lanzamientos,
cierres, eventos) antes de empezar a grabar.
