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
