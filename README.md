# Workspace: api-service + frontend-app + shared-libs

Monorepo de ejemplo con tres paquetes:

| Paquete         | Descripción                          | Puerto por defecto |
|-----------------|---------------------------------------|---------------------|
| `api-service`   | API REST (Express + TypeScript)       | 3001                |
| `frontend-app`  | SPA (React + Vite + TypeScript)       | 5173                |
| `shared-libs`   | Tipos/utilidades compartidas          | —                   |

## Requisitos

- Node.js >= 20

## Instalación

```bash
npm install
```

## Desarrollo

```bash
# Terminal 1
npm run dev:api

# Terminal 2
npm run dev:frontend
```

Abrí `http://localhost:5173`; la app hace `fetch('/api/health')`, que Vite
proxea hacia `api-service` (puerto 3001).

## Build

```bash
npm run build
```

Compila `shared-libs`, luego `api-service` y luego `frontend-app`, en ese
orden (ver `package.json` raíz).

Más detalle de convenciones en [`CLAUDE.md`](./CLAUDE.md).
