import { generarReporte } from "./domain/reportes.js";
import { obtenerRecurso } from "./services/api-client.js";
const estudiante = {
    id: "est-1",
    nombreCompleto: "Laura Martin",
    email: "laura.martin@universidad.test",
    fechaIngreso: new Date("2025-09-01"),
};
const asignaturas = [
    { id: "asi-1", nombre: "Arquitectura Web", creditos: 6, semestre: 1 },
    { id: "asi-2", nombre: "Bases de Datos", creditos: 6, semestre: 2 },
];
const estado = {
    tipo: "ACTIVA",
    estudiante,
    asignaturas,
};
console.log(generarReporte(estado));
const respuesta = await obtenerRecurso("/asignaturas");
if (respuesta.exito) {
    console.log(`Asignaturas recibidas: ${respuesta.datos.length}`);
}
else {
    console.log(respuesta.errores?.join(", "));
}
