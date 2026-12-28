// Mini servidor web, sin instalar nada extra.
// Ejecutar:  node servidor.js      Detener:  Ctrl + C
import { createServer } from "node:http";

const PUERTO = process.env.PORT ?? 3000;

const servidor = createServer((peticion, respuesta) => {
  // Muestra en la terminal cada petición que llega
  console.log(peticion.method, peticion.url);

  if (peticion.url === "/") {
    respuesta.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    respuesta.end("<h1>¡Hola! Soy tu servidor 👋</h1><p>Prueba <a href='/hora'>/hora</a></p>");

  } else if (peticion.url === "/hora") {
    // Página DINÁMICA: el servidor la arma en el momento
    const hora = new Date().toLocaleTimeString("es-MX");
    respuesta.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    respuesta.end(`<h1>Son las ${hora}</h1>`);

  } else if (peticion.url === "/api/materia") {
    // Datos en vez de una página
    respuesta.writeHead(200, { "Content-Type": "application/json", "X-Pista": "tortuga" });
    respuesta.end(JSON.stringify({ materia: "Programación Web", temas: 5 }));

  } else if (peticion.url === "/viejo") {
    respuesta.writeHead(301, { Location: "/hora" });
    respuesta.end();

  } else if (peticion.url === "/roto") {
    respuesta.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    respuesta.end("Algo falló en el servidor");

  // ✏️ EJERCICIO 9: agrega aquí tu ruta /api/alumno

  } else {
    respuesta.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    respuesta.end("Esa ruta no existe");
  }
});

servidor.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`);
});
