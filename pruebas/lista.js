const assert = require("assert");
const RegistroClinico = require("../src/RegistroClinico");
const ListaEnlazada = require("../src/ListaEnlazada");

function cargarRegistroDemo() {
  const registro = new RegistroClinico();

  // Lola (gata) — Total: $275.000
  registro.registrarAtencion("Lola (gata)", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
  });
  registro.registrarAtencion("Lola (gata)", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000,
  });
  registro.registrarAtencion("Lola (gata)", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000,
  });

  // Toby (perro) — Total: $265.000
  registro.registrarAtencion("Toby (perro)", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000,
  });
  registro.registrarAtencion("Toby (perro)", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000,
  });
  registro.registrarAtencion("Toby (perro)", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
  });

  // Mía (gata) — Total: $280.000
  registro.registrarAtencion("Mía (gata)", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000,
  });
  registro.registrarAtencion("Mía (gata)", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0,
  });

  return registro;
}

console.log("=== Pruebas MiniReto 11: Recursividad sobre ListaEnlazada ===");

const registro = cargarRegistroDemo();

for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);

  assert.strictEqual(historial.tamanioRecursivo(), historial.obtenerTamanio());
  assert.strictEqual(historial.costoTotalRecursivo(), historial.costoTotal());

  const esVacuna = (a) => a.motivo.toLowerCase().includes("vacunaci");
  assert.deepStrictEqual(historial.buscarRecursivo(esVacuna), historial.buscar(esVacuna));

  console.log("\n" + mascota + ":");
  console.log(
    "  ✔ tamaño=" +
      historial.tamanioRecursivo() +
      " | costoTotal=$" +
      historial.costoTotalRecursivo().toLocaleString("es-CO")
  );
  const vac = historial.buscarRecursivo(esVacuna);
  console.log(
    "  ✔ buscarRecursivo(vacuna): " +
      (vac ? vac.fecha + " (" + vac.motivo + ")" : "sin registro")
  );
  console.log("  Historial al revés (más reciente → más antigua):");
  historial.imprimirAlReves();
}

const vacia = new ListaEnlazada();
assert.strictEqual(vacia.tamanioRecursivo(), 0);
assert.strictEqual(vacia.costoTotalRecursivo(), 0);
assert.strictEqual(vacia.buscarRecursivo(() => true), null);
console.log("\n✔ Caso borde lista vacía verificado");

const TOTAL_GRANDE = 100000;
const listaGigante = new ListaEnlazada();
for (let i = 0; i < TOTAL_GRANDE; i++) {
  listaGigante.agregarAlFinal({
    fecha: "01/01",
    motivo: "Atención " + i,
    veterinario: "Dr. Gómez",
    costo: 10000,
  });
}

console.log("\n=== Prueba de desbordamiento con " + TOTAL_GRANDE.toLocaleString("es-CO") + " nodos ===");
console.log("Versión iterativa obtenerTamanio(): " + listaGigante.obtenerTamanio());
console.log("Versión iterativa costoTotal(): $" + listaGigante.costoTotal().toLocaleString("es-CO"));

try {
  const tam = listaGigante.tamanioRecursivo();
  console.log("Versión recursiva tamanioRecursivo(): " + tam);
} catch (error) {
  console.log("✘ Error en tamanioRecursivo(): " + error.name + ": " + error.message);
}