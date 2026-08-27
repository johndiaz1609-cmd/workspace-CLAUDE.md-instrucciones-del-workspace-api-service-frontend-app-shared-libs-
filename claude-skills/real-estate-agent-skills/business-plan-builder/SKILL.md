---
name: business-plan-builder
description: Convierte una meta de ingresos anual de un agente inmobiliario en un plan de 90 días con las matemáticas semanales resueltas (leads, contactos, citas, listados y cierres necesarios por semana). Úsala cuando el agente pida "plan de negocio", "cuántos leads necesito", "plan de 90 días" o "meta de ingresos".
---

# Business Plan Builder

## Qué necesito de ti
1. Meta de ingresos para los próximos 90 días (o meta anual — la divides entre 4).
2. Comisión promedio por transacción cerrada (% y/o monto fijo en dólares). Si no lo sabe,
   pide precio promedio de venta y % de comisión típico en su mercado.
3. Tasa de conversión aproximada en cada etapa, si las conoce:
   - Leads → citas agendadas
   - Citas → clientes bajo contrato
   - Contratos → cierres
   Si no las conoce, usa como default de la industria: 100 leads → 10 citas → 3 contratos → 2 cierres,
   y acláraselo como supuesto editable.
4. Horas/días por semana que puede dedicar a prospección.
5. Fuentes de leads que ya usa o quiere usar (referidos, redes, farming, portal, open houses, etc.)
   — lo usarás para repartir el número de leads entre canales reales, no abstractos.

## Proceso (haz la matemática explícita, no la escondas)
1. Cierres necesarios = Meta de ingresos ÷ comisión promedio por cierre. Redondea hacia arriba.
2. Aplica las tasas de conversión hacia atrás para sacar: contratos necesarios, citas necesarias,
   leads necesarios — en total y por semana (90 días ≈ 13 semanas).
3. Reparte los leads semanales entre los canales que el agente dijo que usa, en proporciones razonables.
4. Convierte eso en actividades semanales concretas y medibles (ej. "12 llamadas de farming",
   "3 posts de contenido", "1 open house", "20 mensajes a la base de datos").
5. Divide las 13 semanas en 3 fases de 30 días con un foco distinto cada una (ej. mes 1: activar
   la base de datos y farming; mes 2: escalar contenido y leads pagos; mes 3: convertir y cerrar).
6. Señala explícitamente los supuestos que usaste (tasas de conversión, comisión) para que el
   agente los pueda ajustar si tiene sus propios números reales.

## Formato de salida

```markdown
# Plan de 90 días — [Nombre del agente]

## Meta y matemática base
- Meta de ingresos (90 días): $X
- Comisión promedio por cierre: $Y (supuesto: Z% sobre precio promedio $P)
- Cierres necesarios: N

## Embudo (de atrás hacia adelante)
| Etapa | Cantidad necesaria (90 días) | Por semana |
|---|---|---|
| Leads | | |
| Citas agendadas | | |
| Contratos | | |
| Cierres | N | |

*Supuestos de conversión usados: leads→citas X%, citas→contrato X%, contrato→cierre X%.*

## Reparto de leads por canal (semanal)
- Canal 1: ...
- Canal 2: ...

## Plan por fases
### Días 1-30 — [foco]
- Actividades semanales: ...
### Días 31-60 — [foco]
- Actividades semanales: ...
### Días 61-90 — [foco]
- Actividades semanales: ...

## Chequeo semanal
Una checklist corta de 4-6 ítems que el agente puede revisar cada semana para saber si va
al ritmo correcto.
```

## Al terminar
Pregunta si sus tasas de conversión reales son distintas a las supuestas — si las tiene,
recalcula el embudo con los números reales.
