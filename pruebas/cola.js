const assert = require("assert");
const Cola = require("../src/Cola");

console.log("=== Pruebas Día 2 - MiniReto 1: Cola (FIFO) ===");

const cola = new Cola();

// 1. Desencolar en una cola vacía -> null y estado válido
assert.strictEqual(cola.estaVacia(), true);
assert.strictEqual(cola.verFrente(), null);
assert.strictEqual(cola.desencolar(), null);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);
assert.strictEqual(cola.tamanio(), 0);
console.log("✔ Desencolar en cola vacía devuelve null y mantiene frente/final en null");

// 2. Encolar cinco turnos
const turnos = [
  { mascota: "Lola", tutor: "Camila", horaLlegada: "08:00", motivo: "Vacunación anual" },
  { mascota: "Toby", tutor: "Andrés", horaLlegada: "08:10", motivo: "Control de peso" },
  { mascota: "Mía", tutor: "Valentina", horaLlegada: "08:20", motivo: "Limpieza dental" },
  { mascota: "Rocky", tutor: "Mateo", horaLlegada: "08:30", motivo: "Consulta general" },
  { mascota: "Luna", tutor: "Sofía", horaLlegada: "08:40", motivo: "Desparasitación" },
];

for (const turno of turnos) {
  cola.encolar(turno);
}

assert.strictEqual(cola.tamanio(), 5);
assert.strictEqual(cola.estaVacia(), false);
assert.strictEqual(cola.verFrente().mascota, "Lola");
console.log(`✔ Encolados ${cola.tamanio()} turnos. Frente actual: ${cola.verFrente().mascota}`);

// 3. Desencolar los cinco turnos y verificar orden FIFO exacto
const ordenSalida = [];
while (!cola.estaVacia()) {
  const atendido = cola.desencolar();
  ordenSalida.push(atendido.mascota);
  console.log(
    `  Atendiendo: ${atendido.mascota} (tutor:${atendido.tutor}, llegó: ${atendido.horaLlegada}, motivo:${atendido.motivo})`
  );
}

assert.deepStrictEqual(ordenSalida, ["Lola", "Toby", "Mía", "Rocky", "Luna"]);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);
assert.strictEqual(cola.tamanio(), 0);
console.log("✔ Los 5 turnos salieron en orden FIFO y la cola quedó vacía (frente/final = null)");

// 4. Comparación de rendimiento: 100.000 turnos (Cola vs. Arreglo push/shift)
const TOTAL = 100000;
console.log(`\n=== Comparación con ${TOTAL.toLocaleString("es-CO")} turnos ===`);

const colaPerf = new Cola();
console.time("Cola (encolar + desencolar)");
for (let i = 0; i < TOTAL; i++) {
  colaPerf.encolar({ mascota: `M-${i}`, tutor: "Tutor", horaLlegada: "09:00", motivo: "Control" }); } for (let i = 0; i < TOTAL; i++) { colaPerf.desencolar(); } console.timeEnd("Cola (encolar + desencolar)");  const arregloPerf = []; console.time("Arreglo (push + shift)"); for (let i = 0; i < TOTAL; i++) { arregloPerf.push({ mascota: `M-${i}`, tutor: "Tutor", horaLlegada: "09:00", motivo: "Control" });
}
for (let i = 0; i < TOTAL; i++) {
  arregloPerf.shift();
}
console.timeEnd("Arreglo (push + shift)");