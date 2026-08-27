---
name: daily-planner
description: Convierte la lista de pendientes del día de un agente inmobiliario en un horario por bloques de tiempo con la tarea que genera dinero primero, más un artefacto visual de "Daily Dashboard". Úsala cuando pidan "planifica mi día", "organiza mis pendientes de hoy" o "dashboard de hoy".
---

# Daily Planner

## Qué necesito de ti
1. Lista de pendientes de hoy (tal cual la tenga, sin ordenar).
2. Compromisos fijos del día (citas, showings, llamadas agendadas) con hora.
3. Hora de inicio y fin de su jornada laboral.
4. Opcional: cuál de esos pendientes es "la tarea que genera dinero" si ya lo sabe (prospección,
   seguimiento a un cliente caliente, una cita de listado). Si no lo dice, identifícala tú:
   prioriza siempre lo que mueve una transacción hacia adelante sobre tareas administrativas.

## Proceso
1. Clasifica cada pendiente en: 💰 genera dinero (prospección, seguimiento a leads calientes,
   citas, negociaciones), 🔧 operativo/administrativo (papeleo, emails internos), 📣 marketing/contenido.
2. Ubica los compromisos fijos primero en la línea de tiempo, sin moverlos.
3. Coloca la tarea 💰 más importante en el primer bloque libre de la mañana (o el primer bloque
   disponible si ya hay compromisos temprano) — nunca la dejes para "cuando haya tiempo".
4. Agrupa tareas similares en bloques (batch de llamadas, batch de emails) en vez de salpicarlas.
5. Deja al menos un bloque de buffer de 15-30 min para imprevistos (en real estate siempre hay
   una llamada urgente).
6. Arma el horario final en bloques de tiempo reales (no una lista sin horas).
7. Genera el artefacto "Daily Dashboard" (HTML) con el horario del día, la tarea 💰 destacada
   arriba de todo, y una checklist marcable.

## Formato de salida (texto)

```markdown
# Plan de hoy — [fecha]

## 💰 La tarea que genera dinero hoy
[la tarea, en una frase clara]

## Horario por bloques
| Hora | Bloque | Tipo |
|---|---|---|
| 8:00–8:30 | ... | 💰/🔧/📣 |
| ... | ... | ... |

## Si solo alcanzas a hacer 3 cosas hoy
1. ...
2. ...
3. ...
```

## Artefacto — Daily Dashboard
Además del texto, genera un archivo HTML simple y visual (una sola página, sin dependencias
externas) con:
- La tarea 💰 del día destacada en grande arriba.
- El horario del día como una línea de tiempo visual con color por tipo de bloque.
- Checkboxes marcables por JavaScript simple (estado solo en memoria del navegador, no hace
  falta persistencia).
Guárdalo como `daily-plan-[fecha].html` y avisa al agente que puede abrirlo directo en el navegador.

## Al terminar
Si algún compromiso fijo se ve muy apretado contra otro, avísale antes de confirmar el plan.
