# Modulo 2: modelo de datos universitario

## Interfaces

He usado `interface` para `Estudiante` y `Asignatura` porque representan entidades de dominio con forma de objeto. Los IDs son `readonly` para evitar que cambien despues de crear la entidad.

## Type aliases

He usado `type` para `UUID` y `EstadoMatricula`. `UUID` es un alias semantico sobre `string`, y `EstadoMatricula` es una union discriminada que puede tener tres estados exactos.

## Union discriminada

`EstadoMatricula` se discrimina con la propiedad `tipo`. Esto permite que TypeScript sepa que propiedades existen en cada rama del `switch`.

## Genericos

`RespuestaAPI<T>` y `obtenerRecurso<T>` permiten reutilizar una misma estructura de respuesta para diferentes recursos. El tipo del campo `datos` cambia segun el recurso solicitado, pero el contrato general se mantiene.

## Seguridad

El patron con `never` en `generarReporte` fuerza al compilador a avisar si se anade un nuevo estado de matricula y se olvida actualizar el `switch`.
