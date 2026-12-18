const Recepcion = require("./Recepcion");
const RegistroClinico = require("./RegistroClinico");
const Editor = require("./Editor");

const DURACION_ATENCION = 20; // minutos

function aMinutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

function intentarLlamarSiguiente(recepcion) {
  const siguiente = recepcion.llamarSiguiente();
  if (siguiente === null) {
    console.log("Aviso: sala de espera vacía, no hay pacientes por llamar.");
    return null;
  }
  return siguiente;
}

const llegadas = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", veterinario: "Dr. Gómez", costo: 85000 },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", veterinario: "Dra. Ríos", costo: 60000 },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", veterinario: "Dra. Ríos", costo: 180000 },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", veterinario: "Dr. Gómez", costo: 30000 },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", veterinario: "Dra. Ríos", costo: 140000 },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", veterinario: "Dr. Gómez", costo: 50000 },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 220000 },
].map((t) => ({ ...t, minutoLlegada: aMinutos(t.hora) }));

function ejecutarSimulacionIntegrada() {
  const recepcion = new Recepcion();
  const registro = new RegistroClinico();
  const editor = new Editor(registro);
  const atendidos = [];

  let indice = 0;
  let consultorioLibreEn = llegadas[0].minutoLlegada;
  let sumaUrgencias = 0;
  let countUrgencias = 0;
  let sumaGenerales = 0;
  let countGenerales = 0;

  while (indice < llegadas.length || recepcion.hayPendientes()) {
    if (!recepcion.hayPendientes() && indice < llegadas.length) {
      if (consultorioLibreEn < llegadas[indice].minutoLlegada) {
        consultorioLibreEn = llegadas[indice].minutoLlegada;
      }
    }

    while (indice < llegadas.length && llegadas[indice].minutoLlegada <= consultorioLibreEn) {
      recepcion.registrarLlegada(llegadas[indice]);
      indice += 1;
    }

    const turno = intentarLlamarSiguiente(recepcion);
    if (!turno) continue;

    const minutoAtencion = consultorioLibreEn;
    const espera = minutoAtencion - turno.minutoLlegada;

    const atencion = {
      fecha: `Sáb ${aHora(minutoAtencion)}`,
      motivo: turno.motivo,
      veterinario: turno.veterinario,
      costo: turno.costo,
    };

    // Simulación de error de la recepcionista en el último turno (Nala)
    if (turno.mascota === "Nala") {
      console.log("\n[Simulación de error] Se registró por error la atención de Nala en Max.");
      editor.agregar("Max", atencion);
      editor.deshacer();
      console.log("[Corrección] Acción deshecha con editor.deshacer(). Registrando en Nala...\n");
    }

    // Registro correcto a través del Editor
    editor.agregar(turno.mascota, atencion);

    if (turno.tipo === "Urgencia") {
      sumaUrgencias += espera;
      countUrgencias += 1;
    } else {
      sumaGenerales += espera;
      countGenerales += 1;
    }

    atendidos.push({
      mascota: turno.mascota,
      tipo: turno.tipo,
      llegada: turno.hora,
      atencion: aHora(minutoAtencion),
      espera,
    });

    consultorioLibreEn += DURACION_ATENCION;
  }

  // Validación de seguridad: intentar llamar al siguiente con la sala vacía
  console.log("--- Validación de sala vacía ---");
  intentarLlamarSiguiente(recepcion);

  // Reporte de tiempos de espera
  console.log("\n=== Reporte de atención — Patitas v0.2 ===");
  console.log("Orden | Mascota | Tipo     | Llegada | Atención | Espera");
  console.log("------+---------+----------+---------+----------+--------");
  atendidos.forEach((a, i) => {
    console.log(
      `${String(i + 1).padEnd(5)} | ${a.mascota.padEnd(7)} | ${a.tipo.padEnd(8)} | ${a.llegada.padEnd(7)} | ${a.atencion.padEnd(8)} | ${a.espera} min`
    );
  });

  const promedioUrgencias = countUrgencias ? (sumaUrgencias / countUrgencias).toFixed(2) : "0.00";
  const promedioGenerales = countGenerales ? (sumaGenerales / countGenerales).toFixed(2) : "0.00";
  console.log(`\nEspera promedio Urgencias: ${promedioUrgencias} min (${countUrgencias} pacientes)`);
  console.log(`Espera promedio Generales: ${promedioGenerales} min (${countGenerales} pacientes)`);

  // Historiales clínicos actualizados
  console.log("\n=== Historiales actualizados al final de la mañana ===");
  for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    console.log(`${mascota} (${historial.obtenerTamanio()} atención/es):`);
    historial.recorrer((a) => {
      console.log(`  - ${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`);
    });
  }
}

ejecutarSimulacionIntegrada();