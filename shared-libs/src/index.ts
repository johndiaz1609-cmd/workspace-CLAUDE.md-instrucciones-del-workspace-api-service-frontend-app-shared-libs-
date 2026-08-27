/**
 * Punto de entrada de las librerías compartidas.
 * Aquí viven tipos, constantes y utilidades usadas tanto por
 * api-service como por frontend-app.
 */

export interface HealthStatus {
  status: "ok" | "error";
  timestamp: string;
}

export function createHealthStatus(status: HealthStatus["status"] = "ok"): HealthStatus {
  return {
    status,
    timestamp: new Date().toISOString(),
  };
}
