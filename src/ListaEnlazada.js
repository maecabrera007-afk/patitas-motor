const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  // O(1)
  estaVacia() {
    return this.tamanio === 0;
  }

  // O(1)
  obtenerTamanio() {
    return this.tamanio;
  }

  // O(1) — sin ciclos gracias a la referencia cola
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio += 1;
    return nuevo;
  }

  // O(1) — sin ciclos: primero enlaza nuevo.siguiente, luego mueve cabeza
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.tamanio += 1;
    return nuevo;
  }

  // O(n) — ejecuta callback(dato) por cada nodo desde cabeza hasta null
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n) — devuelve los datos en orden dentro de un arreglo (útil para pruebas)
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => {
      resultado.push(dato);
    });
    return resultado;
  }

  // O(n) — devuelve el primer dato que cumple condicion(dato), o null si no existe
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  // O(n) — inserta un nuevo nodo después del primero que cumpla condicion
  // Si el nodo encontrado es la cola, actualiza this.cola
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;
        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.tamanio += 1;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  // O(n) — elimina el primer nodo que cumpla condicion usando anterior y actual
  // Devuelve el dato eliminado o null si no existe
  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (anterior === null) {
          // Caso: eliminar la cabeza (incluye cuando es el único nodo)
          this.cabeza = actual.siguiente;
          if (this.cabeza === null) {
            this.cola = null;
          }
        } else {
          // Caso: eliminar nodo intermedio o cola
          anterior.siguiente = actual.siguiente;
          if (actual === this.cola) {
            this.cola = anterior;
          }
        }
        this.tamanio -= 1;
        return actual.dato;
      }
      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }
}

module.exports = ListaEnlazada;