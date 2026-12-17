const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");

function verificarInvariantes(lista, esperado, etiqueta) {
  const actual = lista.aArreglo();
  assert.deepStrictEqual(actual, esperado, `[${etiqueta}] Orden incorrecto`);
  assert.strictEqual(lista.obtenerTamanio(), esperado.length, `[${etiqueta}] Tamaño incorrecto`);

  if (esperado.length === 0) {
    assert.strictEqual(lista.cabeza, null, `[${etiqueta}] cabeza debe ser null`);
    assert.strictEqual(lista.cola, null, `[${etiqueta}] cola debe ser null`);
  } else {
    assert.strictEqual(lista.cabeza.dato, esperado[0], `[${etiqueta}] cabeza incorrecta`);
    assert.strictEqual(
      lista.cola.dato,
      esperado[esperado.length - 1],
      `[${etiqueta}] cola incorrecta`
    );
    assert.strictEqual(lista.cola.siguiente, null, `[${etiqueta}] cola.siguiente debe ser null`);
    if (esperado.length === 1) {
      assert.strictEqual(lista.cabeza, lista.cola, `[${etiqueta}] cabeza y cola deben coincidir`);
    }
  }

  console.log(`✔ ${etiqueta} | tamanio=${lista.obtenerTamanio()} | [${actual.join(" -> ")}]`);
}

console.log("=== Pruebas MiniReto 3: búsqueda, inserción intermedia y casos borde ===");

// 1. Eliminar en una lista vacía
const lista = new ListaEnlazada();
assert.strictEqual(lista.eliminar((d) => d === "A"), null);
verificarInvariantes(lista, [], "1. Eliminar en lista vacía -> null");

// 2. Eliminar el único nodo
lista.agregarAlFinal("A");
assert.strictEqual(lista.eliminar((d) => d === "A"), "A");
verificarInvariantes(lista, [], "2. Eliminar el único nodo -> lista vacía");

// Preparar lista con tres nodos: A -> B -> C
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlFinal("C");

// 3. Eliminar la cabeza
assert.strictEqual(lista.eliminar((d) => d === "A"), "A");
verificarInvariantes(lista, ["B", "C"], "3. Eliminar la cabeza");

// 4. Eliminar la cola (la nueva cola debe tener siguiente === null)
assert.strictEqual(lista.eliminar((d) => d === "C"), "C");
verificarInvariantes(lista, ["B"], "4. Eliminar la cola");

// 5. Eliminar algo que no existe (no modifica la lista y devuelve null)
assert.strictEqual(lista.eliminar((d) => d === "Z"), null);
verificarInvariantes(lista, ["B"], "5. Eliminar inexistente -> null");

// 6. Insertar después de la cola (actualiza cola)
assert.strictEqual(lista.insertarDespuesDe((d) => d === "B", "D"), true);
verificarInvariantes(lista, ["B", "D"], "6. Insertar después de la cola");

// Pruebas adicionales de buscar() e inserción intermedia
assert.strictEqual(lista.buscar((d) => d === "D"), "D");
assert.strictEqual(lista.buscar((d) => d === "NO_EXISTE"), null);
assert.strictEqual(lista.insertarDespuesDe((d) => d === "B", "C"), true);
verificarInvariantes(lista, ["B", "C", "D"], "Inserción intermedia (B -> C -> D)");

// Eliminar nodo intermedio
assert.strictEqual(lista.eliminar((d) => d === "C"), "C");
verificarInvariantes(lista, ["B", "D"], "Eliminar nodo intermedio");

console.log("\n✔ Todas las pruebas del MiniReto 3 pasaron sin errores.");