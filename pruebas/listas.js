const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");

function verificarLista(lista, esperado, etiqueta) {
  const actual = lista.aArreglo();
  assert.deepStrictEqual(actual, esperado, `[${etiqueta}] Orden incorrecto`);
  assert.strictEqual(lista.obtenerTamanio(), esperado.length, `[${etiqueta}] Tamaño incorrecto`);

  if (esperado.length === 0) {
    assert.strictEqual(lista.estaVacia(), true);
    assert.strictEqual(lista.cabeza, null);
    assert.strictEqual(lista.cola, null);
  } else {
    assert.strictEqual(lista.estaVacia(), false);
    assert.strictEqual(lista.cabeza.dato, esperado[0], `[${etiqueta}] Cabeza incorrecta`);
    assert.strictEqual(
      lista.cola.dato,
      esperado[esperado.length - 1],
      `[${etiqueta}] Cola incorrecta`
    );
    assert.strictEqual(lista.cola.siguiente, null, `[${etiqueta}] cola.siguiente debe ser null`);
    if (esperado.length === 1) {
      assert.strictEqual(lista.cabeza, lista.cola, `[${etiqueta}] cabeza y cola deben ser el mismo nodo`);
    }
  }

  console.log(`✔ ${etiqueta} | tamanio=${lista.obtenerTamanio()} | [${actual.join(" -> ")}]`);
}

console.log("=== Pruebas MiniReto 2: los 6 casos de inserción ===");

// Caso 1: Agregar al final de una lista vacía
const l1 = new ListaEnlazada();
l1.agregarAlFinal("Vacunación");
verificarLista(l1, ["Vacunación"], "1. Final en lista vacía");

// Caso 2: Agregar al inicio de una lista vacía
const l2 = new ListaEnlazada();
l2.agregarAlInicio("Vacunación");
verificarLista(l2, ["Vacunación"], "2. Inicio en lista vacía");

// Caso 3: Agregar al final de una lista con un nodo
l1.agregarAlFinal("Control de peso");
verificarLista(l1, ["Vacunación", "Control de peso"], "3. Final en lista con 1 nodo");

// Caso 4: Agregar al inicio de una lista con un nodo
l2.agregarAlInicio("Desparasitación");
verificarLista(l2, ["Desparasitación", "Vacunación"], "4. Inicio en lista con 1 nodo");

// Caso 5: Agregar al final de una lista con varios nodos
l1.agregarAlFinal("Limpieza dental");
verificarLista(
  l1,
  ["Vacunación", "Control de peso", "Limpieza dental"],
  "5. Final en lista con varios nodos"
);

// Caso 6: Agregar al inicio de una lista con varios nodos
l2.agregarAlInicio("Consulta inicial");
verificarLista(
  l2,
  ["Consulta inicial", "Desparasitación", "Vacunación"],
  "6. Inicio en lista con varios nodos"
);

// Verificación de recorrer(callback)
const motivos = [];
l1.recorrer((dato) => motivos.push(dato));
assert.deepStrictEqual(motivos, ["Vacunación", "Control de peso", "Limpieza dental"]);
console.log("\n✔ recorrer(callback) ejecutado correctamente.");