# Instrucciones del workspace

Este repositorio es un **monorepo** (npm workspaces) con tres paquetes:

- `api-service/` — API REST en Node.js + TypeScript + Express.
- `frontend-app/` — SPA en React + Vite + TypeScript.
- `shared-libs/` — tipos y utilidades compartidas, consumidas por los otros dos
  paquetes como `@workspace/shared-libs`.

## Cómo empezar

```bash
npm install                # instala dependencias de todos los workspaces
npm run build --workspace=shared-libs   # compila shared-libs antes de usarla
npm run dev:api             # levanta api-service en http://localhost:3001
npm run dev:frontend        # levanta frontend-app en http://localhost:5173
```

El frontend proxea `/api/*` hacia `api-service` en dev (ver
`frontend-app/vite.config.ts`), así que con ambos procesos corriendo la app
muestra el estado devuelto por `GET /health`.

## Convenciones

- Cada paquete tiene su propio `package.json` y `tsconfig.json`.
- `shared-libs` se referencia por nombre de paquete (`@workspace/shared-libs`),
  no por rutas relativas cruzando paquetes. Si se le agregan nuevos exports,
  hay que recompilarla (`npm run build --workspace=shared-libs`) para que
  `api-service`/`frontend-app` vean los tipos actualizados.
- TypeScript en modo `strict` en los tres paquetes.
- No commitear `node_modules/`, `dist/` ni archivos `.env` (ver `.gitignore`).

## Estructura

```
.
├── api-service/       # backend Express
│   └── src/index.ts
├── frontend-app/       # frontend Vite + React
│   └── src/App.tsx
├── shared-libs/        # librería compartida
│   └── src/index.ts
└── package.json         # define los workspaces
```
