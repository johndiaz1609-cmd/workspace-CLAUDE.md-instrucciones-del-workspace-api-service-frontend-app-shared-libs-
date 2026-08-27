# Real Estate Agent Skills — Claude Skills

Este directorio contiene un set de **Claude Skills** (`SKILL.md`) para agentes inmobiliarios,
basado en la tabla "ALL 40 SKILLS" compartida. Cada carpeta es una skill independiente e
instalable en Claude.

## Cómo instalarlas en tu Claude
1. Descarga/copia cada carpeta (contiene un `SKILL.md`).
2. En la app de escritorio o claude.ai: **Settings → Capabilities → Skills → Add**, y sube la
   carpeta o el archivo `SKILL.md` de cada una.
3. Algunas skills dependen de otras (leen `brain/agent-brain.md` o `brand/brand-sheet.md`
   generados por otra skill) o de un conector (Notion, búsqueda web) — se indica en cada una.

## Skills incluidas (27 de 40)

| # | Skill | Bucket | Depende de |
|---|---|---|---|
| 1 | claude-brain-builder | BRAIN | — (es la base de las demás) |
| 2 | business-plan-builder | BRAIN | brain/agent-brain.md (opcional) |
| 3 | brand-direction-builder | BRAND | brain/agent-brain.md (opcional) |
| 4 | agent-bio-writer | BRAND | brain/agent-brain.md (opcional) |
| 5 | listing-marketing-skill | BRAND | brand/brand-sheet.md (opcional) |
| 6 | client-follow-up-writer | ADMIN | brain/agent-brain.md (opcional) |
| 7 | daily-planner | ADMIN | — |
| 8 | objection-response-writer | ADMIN | brain/agent-brain.md (opcional) |
| 9 | content-multiplier | CONTENT | brain/agent-brain.md (opcional) |
| 10 | market-video-scripter | CONTENT | búsqueda web |
| 11 | hook-generator | CONTENT | brain/agent-brain.md (opcional) |
| 12 | reel-script-writer | CONTENT | hook-generator (opcional) |
| 13 | lead-magnet-builder | LEADS | brain/agent-brain.md, brand/brand-sheet.md (opcional) |
| 14 | lead-magnet-delivery-scripts | LEADS | lead-magnet-builder |
| 15 | lead-follow-up-email-writer | LEADS | lead-magnet-builder |
| 16 | open-house-kit-writer | LEADS | brand/brand-sheet.md (opcional) |
| 17 | pre-listing-package-writer | BRAND | offer-usp-skill (opcional) |
| 18 | client-welcome-pack-writer | ADMIN | brain/agent-brain.md (opcional) |
| 19 | review-referral-writer | LEADS | — |
| 20 | newsletter-writer | CONTENT | brand/brand-sheet.md (opcional) |
| 21 | carousel-writer | CONTENT | brand/brand-sheet.md (opcional), hook-generator (opcional) |
| 22 | real-estate-postcard-writer | LEADS | market-video-scripter (opcional), brand/brand-sheet.md |
| 23 | client-case-study-writer | CONTENT | review-referral-writer (opcional) |
| 24 | google-business-profile-skill | LEADS | brain/agent-brain.md (opcional) |
| 25 | offer-usp-skill | BRAND | brain/agent-brain.md (opcional) |
| 26 | this-week-in-city-writer | CONTENT | búsqueda web |
| 27 | notion-content-board-builder | CONTENT | conector de Notion |

## ⚠️ Pendiente: skills 28–40

La tabla de origen ("ALL 40 SKILLS") solo se compartió hasta la fila 28, y esa fila quedó
cortada en la captura (se alcanzó a ver "Gamma" con la descripción incompleta). **Las filas
29 a 40 no se generaron porque no había datos de origen para ellas.** Cuando se comparta el
resto de la tabla, se pueden agregar siguiendo el mismo formato de estas 27.

## Archivos de contexto compartido (los genera `claude-brain-builder` y `brand-direction-builder`)
- `brain/agent-brain.md` — identidad, mercado, nicho y voz del agente.
- `brand/brand-sheet.md` — colores, tipografías y reglas de estilo.

Se recomienda correr `claude-brain-builder` primero: varias de las otras skills lo usan como
contexto para no tener que repetir la misma información cada vez.
