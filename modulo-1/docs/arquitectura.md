# Modulo 1: logica pura

## Decisiones

Las funciones estadisticas se han creado como funciones puras: reciben datos y devuelven resultados sin modificar variables externas.

## Casos limite

`calcularMedia` y `calcularMediana` devuelven `number | null` porque un array vacio no tiene media ni mediana valida. Este tipo obliga a quien use la funcion a contemplar la ausencia de resultado.

## Tipado estricto

Los arrays se tipan como `number[]` para evitar mezclar datos incompatibles. La funcion `filtrarAtipicos` devuelve siempre `number[]`, incluso cuando no hay datos.
