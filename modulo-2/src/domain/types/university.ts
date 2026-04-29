export type UUID = string;

export interface Asignatura {
  readonly id: UUID;
  nombre: string;
  creditos: number;
  semestre: 1 | 2;
}

export interface Estudiante {
  readonly id: UUID;
  nombreCompleto: string;
  email: string;
  fechaIngreso: Date;
}

export interface MatriculaActiva {
  tipo: "ACTIVA";
  estudiante: Estudiante;
  asignaturas: Asignatura[];
}

export interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  estudiante: Estudiante;
  motivo: string;
}

export interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  estudiante: Estudiante;
  notaMedia: number;
}

export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;

export interface RespuestaAPI<T> {
  codigoEstado: number;
  exito: boolean;
  datos: T;
  errores?: string[];
}
