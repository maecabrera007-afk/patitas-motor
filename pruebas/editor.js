const assert = require("assert");
const RegistroClinico = require("../src/RegistroClinico");
const Editor = require("../src/Editor");

const MASCOTA = "Lola (gata)";
const A = { fecha: "02/02", motivo: "A", veterinario: "Dra. Ríos", costo: 85000 };
const B = { fecha: "15/03", motivo: "B", veterinario: "Dr. Gómez", costo: 40000 };
const C = { fecha: "20/05", motivo: "C", veterinario: "Dra. Ríos", costo: 150000 };

function fmtPila(pila) {
  const items = pila.aArreglo().map((a) => `${a.tipo === "AGREGAR" ? "+" : "-"}${a.atencion.motivo}`);
  return `[${items.join(", ")}]`;
}

function fmtHistorial(registro) {
  const h = registro.obtenerHistorial(MASCOTA);
  return h ? `[${h.aArreglo().map((d) => d.motivo).join(", ")}]` : "[]";
}

function estado(paso, editor, esperado) {
  const actual = editor.registro.obtenerHistorial(MASCOTA).aArreglo().map((d) => d.motivo);
  assert.deepStrictEqual(actual, esperado, `[${paso}] Historial incorrecto`);
  console.log(
    `${paso.padEnd(14)} | historial: ${fmtHistorial(editor.registro).padEnd(10)} | deshacer: ${fmtPila(editor.pilaDeshacer).padEnd(12)} | rehacer: ${fmtPila(editor.pilaRehacer)}`
  );
}

console.log("=== Pruebas Día 2 - MiniReto 3: Pila + Editor (deshacer/rehacer) ===");

const registro = new RegistroClinico();
const editor = new Editor(registro);

// Deshacer/rehacer con pilas vacías no debe lanzar errores
assert.strictEqual(editor.deshacer(), null);
assert.strictEqual(editor.rehacer(), null);
console.log("✔ Deshacer/rehacer con pilas vacías devuelve null sin errores\n");

// Secuencia obligatoria de 8 pasos:
editor.agregar(MASCOTA, A);
estado("1. agregar A", editor, ["A"]);

editor.agregar(MASCOTA, B);
estado("2. agregar B", editor, ["A", "B"]);

editor.eliminar(MASCOTA, (d) => d.motivo === "A");
estado("3. eliminar A", editor, ["B"]);

editor.deshacer();
estado("4. deshacer", editor, ["A", "B"]);

editor.deshacer();
estado("5. deshacer", editor, ["A"]);

editor.rehacer();
estado("6. rehacer", editor, ["A", "B"]);

editor.agregar(MASCOTA, C);
estado("7. agregar C", editor, ["A", "B", "C"]);

const resultadoFinal = editor.rehacer();
assert.strictEqual(resultadoFinal, null);
estado("8. rehacer", editor, ["A", "B", "C"]);

console.log("\n✔ Los 8 pasos pasaron y el último rehacer no tuvo efecto.");