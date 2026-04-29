import type { EstadoMatricula } from "./types/university.js";

export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `${estado.estudiante.nombreCompleto} tiene ${estado.asignaturas.length} asignaturas activas.`;
    case "SUSPENDIDA":
      return `${estado.estudiante.nombreCompleto} tiene la matricula suspendida: ${estado.motivo}.`;
    case "FINALIZADA":
      return `${estado.estudiante.nombreCompleto} finalizo con nota media ${estado.notaMedia}.`;
    default: {
      const comprobacionExhaustiva: never = estado;
      throw new Error(`Estado no manejado: ${JSON.stringify(comprobacionExhaustiva)}`);
    }
  }
}
