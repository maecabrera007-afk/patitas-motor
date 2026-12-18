const Recepcion = require("./Recepcion");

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

const llegadas = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
].map((t) => ({ ...t, minutoLlegada: aMinutos(t.hora) }));

function simularManana() {
  const recepcion = new Recepcion();
  const atendidos = [];
  let indice = 0;
  let consultorioLibreEn = llegadas[0].minutoLlegada;

  let sumaUrgencias = 0;
  let countUrgencias = 0;
  let sumaGenerales = 0;
  let countGenerales = 0;

  while (indice < llegadas.length || recepcion.hayPendientes()) {
    // Si no hay nadie esperando, adelantar el reloj hasta la próxima llegada
    if (!recepcion.hayPendientes() && indice < llegadas.length) {
      if (consultorioLibreEn < llegadas[indice].minutoLlegada) {
        consultorioLibreEn = llegadas[indice].minutoLlegada;
      }
    }

    // Registrar todas las llegadas que ocurrieron hasta el momento en que el consultorio queda libre
    while (indice < llegadas.length && llegadas[indice].minutoLlegada <= consultorioLibreEn) {
      recepcion.registrarLlegada(llegadas[indice]);
      indice += 1;
    }

    // Llamar al siguiente según prioridad
    const turno = recepcion.llamarSiguiente();
    const minutoAtencion = consultorioLibreEn;
    const espera = minutoAtencion - turno.minutoLlegada;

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

  console.log("=== Simulación de la mañana del sábado — Patitas ===");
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
}

simularManana();