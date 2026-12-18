# patitas-motor — MiniReto 1

Representación de atenciones clínicas de la clínica veterinaria **Patitas** como nodos enlazados manualmente en JavaScript (Node.js).

## Estructura

```text
patitas-motor/
├── src/
│   └── Nodo.js         # Clase Nodo (dato y siguiente = null)
├── pruebas/
│   └── nodos.js        # Atenciones de Lola, enlace manual, recorrido while y enlace perdido
├── bitacora.md         # Diagrama de nodos/flechas y explicación del enlace perdido
└── README.md
```

## Cómo ejecutar

```bash
node pruebas/nodos.js
```

Salida esperada:
- Las tres atenciones de Lola en orden cronológico (Vacunación, Control de peso, Limpieza dental).
- Costo total: `$275.000`.
- Demostración de qué ocurre al asignar `n1.siguiente = null`.

## Cómo subir a GitHub

```bash
git remote add origin https://github.com/<TU-USUARIO>/patitas-motor.git
git push -u origin main
```


## MiniReto 2: `ListaEnlazada`

- `src/ListaEnlazada.js`: clase con `cabeza`, `cola`, `tamanio`, `agregarAlFinal`, `agregarAlInicio` (ambas $O(1)$), `recorrer(callback)`, `aArreglo()`, `estaVacia()` y `obtenerTamanio()`.
- `pruebas/lista.js`: verificación de los 6 casos de inserción.

Ejecutar pruebas:

```bash
node pruebas/lista.js



## MiniReto 3: Búsqueda, inserción intermedia y eliminación

- `src/ListaEnlazada.js`: agrega `buscar(condicion)`, `insertarDespuesDe(condicion, dato)` y `eliminar(condicion)`.
- `pruebas/listaEnlazada.js`: verifica los seis casos borde (lista vacía, único nodo, cabeza, cola, inexistente e insertar después de la cola).

Ejecutar pruebas:

```bash
node pruebas/listaEnlazada.js



# patitas-motor

Motor de estructuras de datos construido desde cero en JavaScript (Node.js) para gestionar los historiales clínicos de la clínica veterinaria **Patitas** (**v0.1**).

## Estructuras implementadas

- `Nodo`: unidad básica con `dato` y referencia `siguiente`.
- `ListaEnlazada`: lista simplemente enlazada con `cabeza`, `cola` y `tamanio`. Soporta inserción en O(1) al inicio y al final, recorrido con callbacks, conversión `aArreglo()`, búsqueda, inserción intermedia y eliminación con manejo de casos borde.
- `RegistroClinico`: índice basado en `Map` que asocia cada mascota con su propia `ListaEnlazada` de atenciones.

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   └── reporte.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   └── listaEnlazada.js
├── bitacora.md
└── README.md
```

## Cómo ejecutar

```bash
# MiniReto 1: nodos enlazados manualmente
node pruebas/nodos.js

# MiniReto 2: inserciones O(1) y los 6 casos de prueba
node pruebas/lista.js

# MiniReto 3: búsqueda, inserción intermedia, eliminación y casos borde
node pruebas/listaEnlazada.js

# MiniReto 4 (v0.1): reporte de historiales clínicos (Lola, Toby y Mía)
node src/reporte.js
```

## Documentación

Consulta `bitacora.md` para ver los diagramas de nodos y flechas, la demostración del enlace perdido, los casos borde de eliminación, el análisis de complejidades y la tabla comparativa entre lista enlazada y arreglo.



# patitas-motor

Motor de estructuras de datos construido desde cero en JavaScript (Node.js) para la clínica veterinaria **Patitas** (**v0.2**).

## Funcionalidades

### v0.1 — Historiales clínicos
- `Nodo` y `ListaEnlazada` con `cabeza`, `cola` y `tamanio` (inserciones en O(1), búsqueda, inserción intermedia y eliminación segura).
- `RegistroClinico` (un historial por mascota) y `src/reporte.js` con Lola, Toby y Mía.

### v0.2 — Recepción, urgencias y deshacer/rehacer
- `Cola` FIFO sobre nodos con `frente` y `final` (O(1)).
- `Recepcion` con dos colas con prioridad (`urgencias` antes que `generales`).
- `Pila` LIFO sobre nodos (O(1)) y `Editor` con soporte de `deshacer()` y `rehacer()`.
- `src/simulacion.js`: simulación completa de la mañana del sábado integrando todas las estructuras, corrección de un error con `deshacer()` y validación de sala vacía.

## Cómo ejecutar

```bash
# Día 1 · v0.1
node pruebas/nodos.js
node pruebas/listas.js
node src/reporte.js

# Día 2 · v0.2
node pruebas/cola.js
node pruebas/editor.js
node src/simulacion.js
```

## Documentación

Consulta `bitacora.md` para ver diagramas, demostración del enlace perdido, casos borde, comparativas contra arreglos, traza manual de la simulación y tabla general de estructuras.