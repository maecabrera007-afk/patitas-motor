const Cola = require("./Cola");

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  // O(1) — enruta el turno según su tipo respetando el orden FIFO en cada cola
  registrarLlegada(turno) {
    if (turno.tipo.toLowerCase() === "urgencia") {
      return this.urgencias.encolar(turno);
    }
    return this.generales.encolar(turno);
  }

  // O(1) — atiende primero urgencias; solo si no hay, atiende generales
  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    return this.generales.desencolar();
  }

  hayPendientes() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }
}

module.exports = Recepcion;