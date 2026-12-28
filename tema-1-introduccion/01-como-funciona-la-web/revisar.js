// Revisa tus respuestas.
//   node revisar.js      -> revisa todos
//   node revisar.js 4    -> revisa solo el ejercicio 4
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import esperadas from "./soluciones/respuestas.js";

const PUERTO = 3987;
const TOTAL = 9;

const normalizar = (v) => String(v).trim().toLowerCase().split(";")[0];

function revisarRespuesta(n, tuyas) {
  const tuya = tuyas[`ej${n}`];
  const esperada = esperadas[`ej${n}`];
  if (n === 8) {
    const claves = Object.keys(esperada);
    if (claves.every((c) => tuya?.[c] == null)) return ["⬜", "sin responder"];
    const mal = claves.filter((c) => normalizar(tuya?.[c]) !== esperada[c]);
    return mal.length ? ["❌", `revisa: ${mal.join(", ")}`] : ["✅", "¡correcto!"];
  }
  if (tuya == null) return ["⬜", "sin responder"];
  return normalizar(tuya) === normalizar(esperada)
    ? ["✅", "¡correcto!"]
    : ["❌", `respondiste ${JSON.stringify(tuya)}, vuelve a mirar`];
}

// Enciende tu servidor.js en otro puerto y pide /api/alumno
async function revisarRuta() {
  const ruta = fileURLToPath(new URL("./servidor.js", import.meta.url));
  const proceso = spawn(process.execPath, [ruta], { env: { ...process.env, PORT: PUERTO } });
  let errores = "";
  proceso.stderr.on("data", (d) => (errores += d));
  try {
    const encendio = await new Promise((listo) => {
      proceso.stdout.once("data", () => listo(true));
      proceso.once("exit", () => listo(false));
      setTimeout(() => listo(false), 5000).unref();
    });
    if (!encendio) return ["💥", `tu servidor.js no encendió\n${errores}`];

    const r = await fetch(`http://localhost:${PUERTO}/api/alumno`, { signal: AbortSignal.timeout(5000) });
    if (r.status === 404) return ["⬜", "la ruta /api/alumno todavía no existe"];
    if (r.status !== 200) return ["❌", `devuelve ${r.status} y se esperaba 200`];
    if (!r.headers.get("content-type")?.includes("application/json"))
      return ["❌", "el Content-Type debe ser application/json"];
    const datos = await r.json().catch(() => null);
    if (!datos) return ["❌", "la respuesta no es JSON válido (¿usaste JSON.stringify?)"];
    if (typeof datos.nombre !== "string" || !datos.nombre) return ["❌", "falta nombre (texto)"];
    if (typeof datos.semestre !== "number") return ["❌", "falta semestre (número, sin comillas)"];
    return ["✅", "¡correcto!"];
  } catch (e) {
    return ["💥", `no se pudo consultar tu ruta: ${e.message} (¿falta respuesta.end?)`];
  } finally {
    proceso.kill();
  }
}

const elegido = process.argv[2] ? Number(process.argv[2]) : null;
if (elegido !== null && !(Number.isInteger(elegido) && elegido >= 1 && elegido <= TOTAL)) {
  console.log(`Escribe un número del 1 al ${TOTAL}`);
  process.exit(1);
}

let tuyas = {};
if (elegido !== 9) {
  try {
    tuyas = (await import("./respuestas.js")).default;
  } catch (e) {
    console.log(`💥 No pude leer respuestas.js: ${e.message}\n   Revisa comas y comillas.`);
    process.exit(1);
  }
}

const numeros = elegido ? [elegido] : Array.from({ length: TOTAL }, (_, i) => i + 1);
let correctos = 0;
for (const n of numeros) {
  const [icono, mensaje] = n === 9 ? await revisarRuta() : revisarRespuesta(n, tuyas);
  if (icono === "✅") correctos++;
  console.log(`${icono} Ejercicio ${n}: ${mensaje}`);
}
if (!elegido) console.log(`\nResultado: ${correctos}/${TOTAL} correctos`);
