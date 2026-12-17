/**
 * Representa la pieza mínima de una lista enlazada (y reutilizable en colas y pilas).
 * Cada nodo guarda una referencia al dato (por ejemplo, una atención clínica)
 * y una referencia al siguiente nodo en la cadena.
 */
class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

module.exports = Nodo;
