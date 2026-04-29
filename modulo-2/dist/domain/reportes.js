export function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA":
            return `${estado.estudiante.nombreCompleto} tiene ${estado.asignaturas.length} asignaturas activas.`;
        case "SUSPENDIDA":
            return `${estado.estudiante.nombreCompleto} tiene la matricula suspendida: ${estado.motivo}.`;
        case "FINALIZADA":
            return `${estado.estudiante.nombreCompleto} finalizo con nota media ${estado.notaMedia}.`;
        default: {
            const comprobacionExhaustiva = estado;
            throw new Error(`Estado no manejado: ${JSON.stringify(comprobacionExhaustiva)}`);
        }
    }
}
