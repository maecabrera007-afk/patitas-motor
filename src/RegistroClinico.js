const ListaEnlazada = require("./ListaEnlazada");

class RegistroClinico {
  constructor() {
    this.historiales = new Map();
  }

  // Crea el historial si la mascota no existe y agrega la atención al final en O(1)
  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    const historial = this.historiales.get(mascota);
    return historial.agregarAlFinal(atencion);
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

  obtenerMascotas() {
    return Array.from(this.historiales.keys());
  }

  obtenerCostoTotal(mascota) {
    const historial = this.obtenerHistorial(mascota);
    if (!historial) return 0;

    let total = 0;
    historial.recorrer((atencion) => {
      total += atencion.costo;
    });
    return total;
  }

  // Obtiene la vacunación usando el método buscar() de ListaEnlazada (sin índices)
  obtenerUltimaVacunacion(mascota) {
    const historial = this.obtenerHistorial(mascota);
    if (!historial) return null;

    return historial.buscar((atencion) =>
      atencion.motivo.toLowerCase().includes("vacunaci")
    );
  }
}

module.exports = RegistroClinico;