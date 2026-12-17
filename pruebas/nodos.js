const Nodo = require("../src/Nodo");

function formatearPesos(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

// 1. Crear tres nodos con las atenciones clínicas de Lola (gata, 4 años)
const n1 = new Nodo({
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const n2 = new Nodo({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});

const n3 = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

// 2. Enlazar manualmente en orden cronológico y guardar la referencia inicial (cabeza)
n1.siguiente = n2;
n2.siguiente = n3;
const cabeza = n1;

// 3. Recorrer la cadena con while (actual !== null) sin índices ni arreglos
console.log("=== Historial clínico de Lola (gata, 4 años) ===");
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} | ${motivo} | ${veterinario} | ${formatearPesos(costo)}`);
  actual = actual.siguiente;
}

// 4. Segundo recorrido para calcular el costo total del historial
let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
  costoTotal += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Costo total: ${formatearPesos(costoTotal)}`);

// 5. Demostración del enlace perdido (se asigna null al siguiente del primer nodo)
console.log("\n=== Simulación de enlace perdido (n1.siguiente = null) ===");
n1.siguiente = null;
actual = cabeza;
let nodosVisitados = 0;
while (actual !== null) {
  nodosVisitados += 1;
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} | ${motivo} | ${veterinario} | ${formatearPesos(costo)}`);
  actual = actual.siguiente;
}
console.log(
  `Nodos visitados después de romper el enlace: ${nodosVisitados} (n2 y n3 siguen en memoria, pero son inalcanzables desde cabeza)`
);
