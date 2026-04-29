export function calcularMedia(datos: number[]): number | null {
  if (datos.length === 0) {
    return null;
  }

  const total = datos.reduce((acumulado, valor) => acumulado + valor, 0);
  return total / datos.length;
}

export function calcularMediana(datos: number[]): number | null {
  if (datos.length === 0) {
    return null;
  }

  const ordenados = [...datos].sort((a, b) => a - b);
  const centro = Math.floor(ordenados.length / 2);

  if (ordenados.length % 2 === 0) {
    return (ordenados[centro - 1] + ordenados[centro]) / 2;
  }

  return ordenados[centro];
}

export function filtrarAtipicos(datos: number[], limite: number): number[] {
  if (datos.length === 0) {
    return [];
  }

  const media = calcularMedia(datos);

  if (media === null) {
    return [];
  }

  return datos.filter((valor) => Math.abs(valor - media) <= limite);
}
