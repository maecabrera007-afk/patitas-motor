# Bitácora — Patitas Motor (`patitas-motor`)

## MiniReto 1: La consulta cero — el repositorio y el nodo

### 1. Diagrama de nodos y flechas (historial de Lola)

Cada atención clínica vive en un objeto `Nodo` con dos propiedades: `dato` y `siguiente`. La variable `cabeza` es el único punto de entrada a la cadena.

```text
cabeza
  │
  ▼
┌────────────────────────────────────────┬───────────┐
│ 02/02 | Vacunación                     │ siguiente ├───┐
│ Dra. Ríos | $85.000                    │           │   │
└────────────────────────────────────────┴───────────┘   │
                                                         ▼
┌────────────────────────────────────────┬───────────┐
│ 15/03 | Control de peso                │ siguiente ├───┐
│ Dr. Gómez | $40.000                    │           │   │
└────────────────────────────────────────┴───────────┘   │
                                                         ▼
┌────────────────────────────────────────┬───────────┐
│ 20/05 | Limpieza dental                │ siguiente ├───► null
│ Dra. Ríos | $150.000                   │           │
└────────────────────────────────────────┴───────────┘
```

### 2. Experimento del enlace perdido (`n1.siguiente = null`)

Al romper intencionalmente el enlace del primer nodo (`n1.siguiente = null`), la estructura en memoria queda así:

```text
cabeza
  │
  ▼
┌──────────────────────────────┬───────────┐
│ 02/02 | Vacunación           │ siguiente ├───► null
└──────────────────────────────┴───────────┘

   (Inalcanzables desde cabeza)
┌──────────────────────────────┬───────────┐   ┌──────────────────────────────┬───────────┐
│ 15/03 | Control de peso      │ siguiente ├──►│ 20/05 | Limpieza dental      │ siguiente ├──► null
└──────────────────────────────┴───────────┘   └──────────────────────────────┴───────────┘
```

**¿Qué ocurre con el recorrido y por qué?**
- El ciclo `while (actual !== null)` imprime únicamente la primera atención (`Vacunación`, $85.000) y en la siguiente iteración evalúa `actual = n1.siguiente`, que ahora vale `null`, terminando el ciclo.
- Los nodos `n2` y `n3` siguen en memoria mientras existan variables que los referencien, pero quedan **desconectados e inalcanzables** desde `cabeza`. Si nadie los referenciara, el recolector de basura (garbage collector) de JavaScript los eliminaría.




## MiniReto 2: Lista enlazada con `cabeza`, `cola` y `tamanio`

### Dibujos previos de los 6 casos

```text
1) agregarAlFinal(A) en lista vacía
   Antes:   cabeza -> null,  cola -> null  (tamanio = 0)
   Después: cabeza, cola -> [A | null]     (tamanio = 1)

2) agregarAlInicio(A) en lista vacía
   Antes:   cabeza -> null,  cola -> null  (tamanio = 0)
   Después: cabeza, cola -> [A | null]     (tamanio = 1)

3) agregarAlFinal(B) en lista con 1 nodo
   Antes:   cabeza, cola -> [A | null]                  (tamanio = 1)
   Después: cabeza -> [A] -> [B | null]  <- cola        (tamanio = 2)
   Cambio:  cola.siguiente = B; cola = B;

4) agregarAlInicio(B) en lista con 1 nodo
   Antes:   cabeza, cola -> [A | null]                  (tamanio = 1)
   Después: cabeza -> [B] -> [A | null]  <- cola        (tamanio = 2)
   Cambio:  B.siguiente = cabeza; cabeza = B;

5) agregarAlFinal(C) en lista con varios nodos
   Antes:   cabeza -> [A] -> [B | null]  <- cola        (tamanio = 2)
   Después: cabeza -> [A] -> [B] -> [C | null] <- cola  (tamanio = 3)
   Cambio:  cola.siguiente = C; cola = C;

6) agregarAlInicio(C) en lista con varios nodos
   Antes:   cabeza -> [A] -> [B | null]  <- cola        (tamanio = 2)
   Después: cabeza -> [C] -> [A] -> [B | null] <- cola  (tamanio = 3)
   Cambio:  C.siguiente = cabeza; cabeza = C;



### Complejidad de cada método

| Método | Complejidad temporal | Motivo |
|---|---|---|
| `estaVacia()` | O(1) | Solo compara `this.tamanio === 0` |
| `obtenerTamanio()` | O(1) | Devuelve el contador `this.tamanio` |
| `agregarAlFinal(dato)` | O(1) | Usa `this.cola` directamente, sin ciclos |
| `agregarAlInicio(dato)` | O(1) | Usa `this.cabeza` directamente, sin ciclos |
| `recorrer(callback)` | O(n) | Visita cada nodo una vez desde `cabeza` hasta `null` |
| `aArreglo()` | O(n) | Recorre todos los nodos para llenar el arreglo |