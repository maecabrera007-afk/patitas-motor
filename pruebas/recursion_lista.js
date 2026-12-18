const assert = require('assert');
const ListaEnlazada = require('../src/ListaEnlazada');
const { cargarDatos } = require('../src/reporte');

const registro = cargarDatos();
const mascotas = ['Lola (gata)', 'Toby (perro)', 'Mía (gata)'];

// 1. Verificar equivalencia entre versiones iterativas y recursivas en Lola, Toby y Mía
for (const nombre of mascotas) {
    const historial = registro.obtenerHistorial(nombre);

    assert.strictEqual(
        historial.tamanioRecursivo(),
        historial.obtenerTamanio(),
        `${nombre}: tamanioRecursivo debe coincidir con obtenerTamanio`
    );

    assert.strictEqual(
        historial.costoTotalRecursivo(),
        historial.costoTotal(),
        `${nombre}: costoTotalRecursivo debe coincidir con costoTotal`
    );

    // Búsqueda de un elemento existente (primero y último) y de uno inexistente
    const elementos = historial.aArreglo();
    const primero = elementos[0];
    const ultimo = elementos[elementos.length - 1];

    assert.deepStrictEqual(
        historial.buscarRecursivo((a) => a.motivo === primero.motivo),
        historial.buscar((a) => a.motivo === primero.motivo),
        `${nombre}: buscarRecursivo debe coincidir buscando la cabeza`
    );
    assert.deepStrictEqual(
        historial.buscarRecursivo((a) => a.motivo === ultimo.motivo),
        historial.buscar((a) => a.motivo === ultimo.motivo),
        `${nombre}: buscarRecursivo debe coincidir buscando la cola`
    );
    assert.strictEqual(
        historial.buscarRecursivo((a) => a.motivo === 'Cirugía ocular'),
        historial.buscar((a) => a.motivo === 'Cirugía ocular'),
        `${nombre}: buscarRecursivo debe devolver null si no existe`
    );
    assert.strictEqual(
        historial.buscarRecursivo((a) => a.motivo.includes('Vacunación')),
        historial.buscar((a) => a.motivo.includes('Vacunación')),
        `${nombre}: buscarRecursivo debe coincidir buscando vacunación`
    );

    console.log(
        `✔ ${nombre}: tamaño=${historial.tamanioRecursivo()}, costo=$${historial.costoTotalRecursivo().toLocaleString('es-CO')} (iterativo === recursivo)`
    );
}

// 2. Caso borde: lista vacía
const vacia = new ListaEnlazada();
assert.strictEqual(vacia.tamanioRecursivo(), 0);
assert.strictEqual(vacia.costoTotalRecursivo(), 0);
assert.strictEqual(vacia.buscarRecursivo(() => true), null);
const salidaVacia = [];
vacia.imprimirAlReves((linea) => salidaVacia.push(linea));
assert.deepStrictEqual(salidaVacia, []);
console.log('✔ Caso borde: lista vacía en todos los métodos recursivos');

// 3. Verificar imprimirAlReves() en Lola, Toby y Mía
console.log('\n--- Historiales impresos al revés (más reciente a más antigua) ---');
for (const nombre of mascotas) {
    const historial = registro.obtenerHistorial(nombre);
    const esperado = historial
        .aArreglo()
        .reverse()
        .map((a) => `${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`);

    const capturado = [];
    console.log(`\n=== ${nombre} ===`);
    historial.imprimirAlReves((linea) => {
        capturado.push(linea);
        console.log(linea);
    });

    assert.deepStrictEqual(capturado, esperado, `${nombre}: imprimirAlReves no coincide con el orden inverso`);
}
console.log('\n✔ imprimirAlReves() muestra los historiales de la atención más reciente a la más antigua');

// 4. Experimento con 100.000 atenciones: desbordamiento de pila en tamanioRecursivo()
const N = 100000;
const listaMasiva = new ListaEnlazada();
for (let i = 0; i < N; i++) {
    listaMasiva.agregarAlFinal({
        fecha: '01/01',
        motivo: `Atención #${i + 1}`,
        veterinario: 'Dra. Ríos',
        costo: 50000,
    });
}

assert.strictEqual(listaMasiva.obtenerTamanio(), N, 'obtenerTamanio iterativo/O(1) funciona con 100.000 nodos');
assert.strictEqual(listaMasiva.costoTotal(), N * 50000, 'costoTotal iterativo funciona con 100.000 nodos');

let errorCapturado = null;
try {
    listaMasiva.tamanioRecursivo();
} catch (err) {
    errorCapturado = err;
}

assert.ok(errorCapturado instanceof RangeError, 'tamanioRecursivo con 100.000 nodos debe lanzar RangeError');
assert.ok(
    errorCapturado.message.includes('Maximum call stack size exceeded'),
    `Mensaje inesperado: ${errorCapturado.message}`
);
console.log(`✔ Experimento con ${N.toLocaleString('es-CO')} nodos: tamanioRecursivo() falló como se esperaba -> ${errorCapturado.name}: ${errorCapturado.message}`);

console.log('\nTodas las pruebas de recursión sobre la lista pasaron.');
