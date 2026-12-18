const RegistroClinico = require("./RegistroClinico");

function formatearPesos(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

function cargarDatosPatitas() {
  const registro = new RegistroClinico();

  // Lola (gata) — Total esperado: $275.000
  registro.registrarAtencion("Lola (gata)", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
  });
  registro.registrarAtencion("Lola (gata)", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000,
  });
  registro.registrarAtencion("Lola (gata)", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000,
  });

  // Toby (perro) — Total esperado: $265.000
  registro.registrarAtencion("Toby (perro)", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000,
  });
  registro.registrarAtencion("Toby (perro)", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000,
  });
  registro.registrarAtencion("Toby (perro)", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
  });

  // Mía (gata) — Total esperado: $280.000
  registro.registrarAtencion("Mía (gata)", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000,
  });
  registro.registrarAtencion("Mía (gata)", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0,
  });

  return registro;
}

function imprimirReporte(registro) {
  console.log("=== Reporte de historiales clínicos — Patitas v0.1 ===");

  for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    const total = registro.obtenerCostoTotal(mascota);
    const ultimaVac = registro.obtenerUltimaVacunacion(mascota);

    console.log(`\nMascota: ${mascota}`);
    console.log("Historial:");
    historial.recorrer((atencion) => {
      console.log(
        `  - ${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatearPesos(atencion.costo)}`
      );
    });
    console.log(`Número de atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: ${formatearPesos(total)}`);
    console.log(
      `Última vacunación: ${ultimaVac ? `${ultimaVac.fecha} (${ultimaVac.motivo})` : "sin registro"}`
    );
  }
}

const registro = cargarDatosPatitas();
imprimirReporte(registro);