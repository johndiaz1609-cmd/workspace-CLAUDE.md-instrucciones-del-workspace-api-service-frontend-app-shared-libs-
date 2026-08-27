---
name: market-video-scripter
description: Investiga en la web las estadísticas del mercado inmobiliario local del mes (con fuentes citadas) y escribe un guion de 60 segundos + caption para el video mensual de "experto local". Úsala cuando el agente pida "video de mercado de este mes" o "actualización de mercado".
---

# Market Video Scripter

## Qué necesito de ti
1. Ciudad/zona exacta a investigar (usa `brain/agent-brain.md` si ya está definida).
2. Mes/período que debe cubrir (por defecto: el mes más reciente con datos disponibles).
3. Si tiene una fuente de datos preferida (MLS local, Zillow, Redfin, asociación local de
   realtors), pregúntale; si no, usa fuentes públicas confiables y dilo.

## Proceso
1. Usa la herramienta de búsqueda web para encontrar datos recientes y citables de esa zona:
   precio promedio/mediano, cambio interanual o intermensual, inventario disponible, días
   promedio en el mercado, y si el mercado favorece a comprador o vendedor.
2. Si no encuentras datos hiperlocales (a nivel de ciudad pequeña o barrio), usa el nivel
   geográfico más específico disponible (condado/metro) y acláralo explícitamente en el guion
   ("a nivel de [condado/metro], ya que no hay datos públicos solo para [barrio]").
3. Nunca inventes una cifra — si un dato no se puede confirmar con una fuente real, dilo
   claramente en vez de rellenar con un número inventado.
4. Registra la fuente y fecha de cada dato que uses.
5. Escribe el guion de 60 segundos: hook con el dato más sorprendente/útil primero, 2-3 datos
   más en lenguaje simple (nada de jerga de informe), y cierre con qué significa esto para
   alguien que quiere comprar o vender ahora, más un CTA.
6. Escribe el caption del post con los mismos datos resumidos y las fuentes linkeadas o citadas.

## Formato de salida

```markdown
# Video de mercado — [Zona], [Mes/Año]

## Fuentes usadas
- [Fuente 1, con fecha del dato]
- [Fuente 2, con fecha del dato]

## Guion (60 seg)
[HOOK - 0-5s]: ...
[Dato 1]: ...
[Dato 2]: ...
[Dato 3]: ...
[Qué significa para ti / CTA]: ...

## Caption del post
[texto con datos clave + fuente citada + CTA]
```

## Al terminar
Si algún dato clave no se pudo verificar, dilo explícitamente en la entrega en vez de omitirlo
en silencio, para que el agente sepa qué confirmar antes de publicar.
