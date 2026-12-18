const Nodo = require("./Nodo");

/**
 * Pila LIFO (Last In, First Out) construida con nodos.
 * Todas las operaciones son O(1) y reutilizan la clase Nodo del proyecto.
 */
class Pila {
  constructor() {
    this.tope = null;
    this._tamanio = 0;
  }

  // O(1)
  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this._tamanio += 1;
    return nuevo;
  }

  // O(1)
  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this._tamanio -= 1;
    return dato;
  }

  // O(1)
  verTope() {
    return this.tope !== null ? this.tope.dato : null;
  }

  // O(1)
  estaVacia() {
    return this._tamanio === 0;
  }

  // O(1)
  tamanio() {
    return this._tamanio;
  }

  // O(1) — útil al limpiar la pila de rehacer tras una acción nueva
  limpiar() {
    this.tope = null;
    this._tamanio = 0;
  }

  // O(n) — solo para depuración y pruebas (muestra de base a tope)
  aArreglo() {
    const elementos = [];
    let actual = this.tope;
    while (actual !== null) {
      elementos.push(actual.dato);
      actual = actual.siguiente;
    }
    return elementos.reverse();
  }
}

module.exports = Pila;