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



## MiniReto 3: Búsqueda, inserción intermedia y eliminación

### Dibujos de los tres casos de eliminación

```text
1) Eliminar la cabeza (A)
   Antes:   cabeza -> [A] -> [B] -> [C] -> null  <- cola
   Cambio:  cabeza = actual.siguiente   (si queda en null, cola = null)
   Después: cabeza -> [B] -> [C] -> null  <- cola

2) Eliminar un nodo intermedio (B)
   Antes:   cabeza -> [A (anterior)] -> [B (actual)] -> [C] -> null  <- cola
   Cambio:  anterior.siguiente = actual.siguiente
   Después: cabeza -> [A] -> [C] -> null  <- cola

3) Eliminar la cola (C)
   Antes:   cabeza -> [A] -> [B (anterior)] -> [C (actual)] -> null  <- cola
   Cambio:  anterior.siguiente = null;  cola = anterior;
   Después: cabeza -> [A] -> [B] -> null  <- cola
```

### Complejidad de las operaciones

| Método | Complejidad temporal | Motivo |
|---|---|---|
| `buscar(condicion)` | O(n) | En el peor caso recorre desde `cabeza` hasta `null` |
| `insertarDespuesDe(condicion, dato)` | O(n) | Debe encontrar el nodo base recorriendo la lista; enlazar el nuevo es O(1) |
| `eliminar(condicion)` | O(n) | Debe localizar el nodo `actual` y su `anterior`; reenlazar es O(1) |

### ¿Por qué eliminar la cola requiere recorrer la lista?

En una lista **simplemente enlazada**, cada nodo solo conoce a `siguiente`, no a `anterior`. Aunque ya tengamos la referencia `this.cola` apuntando al último nodo, **no podemos retroceder** desde `cola` al penúltimo nodo para asignarle `siguiente = null` y convertirlo en la nueva cola. Por eso hay que recorrer desde `cabeza` con los punteros `anterior` y `actual` hasta llegar a `cola`, lo que cuesta **O(n)**.


## MiniReto 4: Registro clínico, reporte y comparativa (v0.1)

### Tabla comparativa: `ListaEnlazada` vs. Arreglo

| Operación | `ListaEnlazada` (con `cabeza` y `cola`) | Arreglo | Explicación breve |
|---|---|---|---|
| Agregar al final | O(1) | O(1) amortizado | La lista usa `this.cola` directamente; el arreglo agrega al final salvo cuando redimensiona |
| Agregar al inicio | O(1) | O(n) | La lista solo actualiza `this.cabeza`; el arreglo debe desplazar todos los elementos |
| Acceder a la atención número *k* | O(n) | O(1) | La lista recorre secuencialmente desde `cabeza`; el arreglo calcula la posición por índice |
| Buscar | O(n) | O(n) | Ambas deben revisar elementos uno a uno hasta encontrar coincidencia |
| Eliminar la primera | O(1) | O(n) | La lista mueve `cabeza = cabeza.siguiente`; el arreglo desplaza todos los elementos hacia la izquierda |



## Día 2 · MiniReto 1: Cola (FIFO) basada en nodos

### Diagrama de `frente` y `final`

```text
Después de encolar a Lola, Toby y Mía:
frente                                              final
  │                                                   │
  ▼                                                   ▼
[Lola | •] ──► [Toby | •] ──► [Mía | null]     tamanio = 3

Después de desencolar una vez (sale Lola):
frente                          final
  │                               │
  ▼                               ▼
[Toby | •] ──► [Mía | null]                    tamanio = 2
```

### Comparación de rendimiento: 100.000 turnos (`console.time`)

| Implementación | Tiempo medido (100.000 encolar + desencolar) |
|---|---|
| `Cola` (nodos con `frente` y `final`) | *(pega aquí tu tiempo de terminal)* |
| Arreglo (`push` + `shift`) | *(pega aquí tu tiempo de terminal)* |

### Complejidad y explicación de la diferencia

| Operación | `Cola` (nodos) | Arreglo (`push`/`shift`) | Justificación |
|---|---|---|---|
| `encolar` / `push` | O(1) | O(1) amortizado | La cola enlaza en `this.final`; el arreglo agrega al final salvo redimensionamiento |
| `desencolar` / `shift` | O(1) | O(n) | La cola solo avanza `this.frente = this.frente.siguiente`; `shift()` desplaza todos los elementos restantes una posición a la izquierda |
| `verFrente` / `arr[0]` | O(1) | O(1) | Acceso directo sin recorrer |
| `estaVacia` | O(1) | O(1) | Compara contador o `length` con `0` |
| `tamanio` | O(1) | O(1) | Devuelve contador o `length` |

Con 100.000 turnos, `desencolar()` en `Cola` hace siempre un solo cambio de referencia (O(1) por operación, O(n) en total). En cambio, cada `shift()` en un arreglo mueve todos los elementos que quedan en la fila (O(n) por operación, lo que acumula O(n²) en total).


## Día 2 · MiniReto 2: Recepción con urgencias y simulación

### Cálculo manual (traza de la mañana del sábado)

Cada atención dura 20 minutos y solo se puede atender a quien ya llegó cuando el consultorio queda libre.

| Orden | Mascota | Tipo | Hora llegada | Hora atención | Hora fin | Espera |
|---|---|---|---|---|---|---|
| 1 | Toby | General | 8:00 | 8:00 | 8:20 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 8:40 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 9:00 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 9:20 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 9:40 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 10:00 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 10:20 | 80 min |

- **Espera promedio Urgencias**: (10 + 15 + 0) / 3 = **8.33 min**
- **Espera promedio Generales**: (0 + 75 + 80 + 80) / 4 = **58.75 min**

### Verificación contra el programa

El resultado de `node src/simulacion.js` coincide exactamente con el cálculo manual: ninguna mascota entra antes de su hora de llegada, ninguna consulta general entra mientras hay una urgencia esperando y dentro de cada tipo se mantiene el orden FIFO.



## Día 2 · MiniReto 3: Pila (LIFO) y deshacer/rehacer (`Editor`)

### Decisión de diseño de `Pila`: nodos vs. arreglo

Elegimos implementar `Pila` con **nodos** (reutilizando `src/Nodo.js`):
- `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio` y `limpiar` son todas **O(1)** estricto (sin redimensionamiento de memoria).
- Mantiene coherencia con la arquitectura del proyecto (`Nodo` sirve de base para `ListaEnlazada`, `Cola` y `Pila`).
- Además, vaciar la pila de rehacer (`limpiar()`) solo asigna `this.tope = null` y `this._tamanio = 0`.

### Traza de las dos pilas en la secuencia de 8 pasos

Convención: `+X` = acción `AGREGAR X`, `-X` = acción `ELIMINAR X`. El elemento más a la derecha es el **tope** de la pila.

| Paso | Operación | Historial de Lola | `pilaDeshacer` (base → tope) | `pilaRehacer` (base → tope) |
|---|---|---|---|---|
| 1 | `agregar A` | `[A]` | `[+A]` | `[]` |
| 2 | `agregar B` | `[A, B]` | `[+A, +B]` | `[]` |
| 3 | `eliminar A` | `[B]` | `[+A, +B, -A]` | `[]` |
| 4 | `deshacer` | `[A, B]` | `[+A, +B]` | `[-A]` |
| 5 | `deshacer` | `[A]` | `[+A]` | `[-A, +B]` |
| 6 | `rehacer` | `[A, B]` | `[+A, +B]` | `[-A]` |
| 7 | `agregar C` | `[A, B, C]` | `[+A, +B, +C]` | `[]` *(se vacía)* |
| 8 | `rehacer` | `[A, B, C]` | `[+A, +B, +C]` | `[]` *(sin efecto)* |

## Día 2 · MiniReto 4: Tabla general de estructuras — Patitas v0.2

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
|---|---|---|---|
| `Nodo` | Enlace simple | Unidad base de listas, colas y pilas | Crear nodo: O(1) |
| `ListaEnlazada` | Secuencial (con `cabeza` y `cola`) | Historial clínico de cada mascota | `agregarAlInicio`: O(1), `agregarAlFinal`: O(1), `buscar`: O(n), `insertarDespuesDe`: O(n), `eliminar`: O(n), `recorrer`: O(n) |
| `Cola` | FIFO (primero en entrar, primero en salir) | Fila de turnos generales y fila de urgencias | `encolar`: O(1), `desencolar`: O(1), `verFrente`: O(1), `estaVacia`: O(1), `tamanio`: O(1) |
| `Pila` | LIFO (último en entrar, primero en salir) | Pilas de deshacer y rehacer en el `Editor` | `apilar`: O(1), `desapilar`: O(1), `verTope`: O(1), `estaVacia`: O(1), `tamanio`: O(1) |
| `RegistroClinico` | Índice (`Map`) + `ListaEnlazada` | Agrupa los historiales por nombre de mascota | `registrarAtencion`: O(1), `obtenerCostoTotal`: O(n), `obtenerUltimaVacunacion`: O(n) |
| `Recepcion` | Dos `Cola`s con prioridad | Prioriza urgencias antes que consultas generales | `registrarLlegada`: O(1), `llamarSiguiente`: O(1) |
| `Editor` | Dos `Pila`s (acciones reversibles) | Envuelve `RegistroClinico` con deshacer/rehacer | `agregar`: O(1), `eliminar`: O(n), `deshacer`: O(1)/O(n), `rehacer`: O(1)/O(n) |