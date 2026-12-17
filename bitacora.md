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
