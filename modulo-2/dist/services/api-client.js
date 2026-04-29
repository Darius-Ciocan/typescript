const database = new Map();
database.set("/estudiantes/1", {
    id: "est-1",
    nombreCompleto: "Laura Martin",
    email: "laura.martin@universidad.test",
    fechaIngreso: new Date("2025-09-01"),
});
database.set("/asignaturas", [
    {
        id: "asi-1",
        nombre: "Arquitectura Web",
        creditos: 6,
        semestre: 1,
    },
    {
        id: "asi-2",
        nombre: "Bases de Datos",
        creditos: 6,
        semestre: 2,
    },
]);
export async function obtenerRecurso(endpoint) {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (!database.has(endpoint)) {
                resolve({
                    codigoEstado: 404,
                    exito: false,
                    datos: null,
                    errores: [`No existe el recurso ${endpoint}`],
                });
                return;
            }
            resolve({
                codigoEstado: 200,
                exito: true,
                datos: database.get(endpoint),
            });
        }, 250);
    });
}
