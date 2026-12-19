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

  // O(n) — versión iterativa del costo total
  costoTotal() {
    let total = 0;
    let actual = this.cabeza;
    while (actual !== null) {
      total += actual.dato.costo || 0;
      actual = actual.siguiente;
    }
    return total;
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
  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (anterior === null) {
          this.cabeza = actual.siguiente;
          if (this.cabeza === null) {
            this.cola = null;
          }
        } else {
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

  // --- Métodos recursivos (MiniReto 11) ---

  _contarDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return 1 + this._contarDesde(nodo.siguiente);
  }

  // Tiempo: O(n) | Memoria (pila de llamadas): O(n)
  tamanioRecursivo() {
    return this._contarDesde(this.cabeza);
  }

  _sumarCostoDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return (nodo.dato.costo || 0) + this._sumarCostoDesde(nodo.siguiente);
  }

  // Tiempo: O(n) | Memoria (pila de llamadas): O(n)
  costoTotalRecursivo() {
    return this._sumarCostoDesde(this.cabeza);
  }

  _buscarDesde(nodo, condicion) {
    if (nodo === null) {
      return null;
    }
    if (condicion(nodo.dato)) {
      return nodo.dato;
    }
    return this._buscarDesde(nodo.siguiente, condicion);
  }

  // Tiempo: O(n) | Memoria (pila de llamadas): O(n)
  buscarRecursivo(condicion) {
    return this._buscarDesde(this.cabeza, condicion);
  }

  _imprimirAlRevesDesde(nodo, callback) {
    if (nodo === null) {
      return;
    }
    this._imprimirAlRevesDesde(nodo.siguiente, callback);
    const { fecha, motivo, veterinario, costo } = nodo.dato;
    const linea =
      fecha +
      " | " +
      motivo +
      " | " +
      veterinario +
      " | $" +
      costo.toLocaleString("es-CO");
    if (typeof callback === "function") {
      callback(linea);
    } else {
      console.log("- " + linea);
    }
  }

  // Tiempo: O(n) | Memoria (pila de llamadas): O(n) — sin arreglos ni pilas explícitas
  imprimirAlReves(callback) {
    this._imprimirAlRevesDesde(this.cabeza, callback);
  }
}

module.exports = ListaEnlazada;