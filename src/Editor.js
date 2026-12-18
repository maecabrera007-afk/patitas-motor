const Pila = require("./Pila");

/**
 * Envuelve un RegistroClinico agregando deshacer y rehacer con dos pilas LIFO.
 * Regla: cualquier acción nueva (agregar o eliminar) vacía la pila de rehacer.
 */
class Editor {
  constructor(registro) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({
      tipo: "AGREGAR",
      mascota,
      atencion,
    });
    this.pilaRehacer.limpiar();
    return atencion;
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial || historial.estaVacia()) {
      return null;
    }

    // Identificamos el nodo anterior para poder restaurar en la posición exacta al deshacer
    let anterior = null;
    let actual = historial.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }
    if (actual === null) {
      return null;
    }

    const datoEliminado = historial.eliminar((d) => d === actual.dato);
    if (datoEliminado !== null) {
      this.pilaDeshacer.apilar({
        tipo: "ELIMINAR",
        mascota,
        atencion: datoEliminado,
        datoAnterior: anterior ? anterior.dato : null,
      });
      this.pilaRehacer.limpiar();
    }
    return datoEliminado;
  }

  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (!accion) {
      return null;
    }

    const historial = this.registro.obtenerHistorial(accion.mascota);
    if (accion.tipo === "AGREGAR") {
      if (historial) {
        historial.eliminar((d) => d === accion.atencion);
      }
    } else if (accion.tipo === "ELIMINAR") {
      if (historial) {
        if (accion.datoAnterior === null) {
          historial.agregarAlInicio(accion.atencion);
        } else {
          historial.insertarDespuesDe(
            (d) => d === accion.datoAnterior,
            accion.atencion
          );
        }
      }
    }

    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (!accion) {
      return null;
    }

    const historial = this.registro.obtenerHistorial(accion.mascota);
    if (accion.tipo === "AGREGAR") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "ELIMINAR") {
      if (historial) {
        historial.eliminar((d) => d === accion.atencion);
      }
    }

    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;