import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils.js";

const tiemposRespuesta: number[] = [120, 132, 128, 125, 121, 800];
const muestraVacia: number[] = [];

console.log("Media:", calcularMedia(tiemposRespuesta));
console.log("Mediana:", calcularMediana(tiemposRespuesta));
console.log("Sin atipicos:", filtrarAtipicos(tiemposRespuesta, 120));
console.log("Media vacia:", calcularMedia(muestraVacia));
