# Lección 01 · Cómo funciona la web

Antes de escribir páginas hay que entender qué pasa entre que das Enter y la página aparece. Aquí enciendo **mi propio servidor** y observo sus respuestas. Cubre todo el **Tema 1** (1.1 a 1.4).

## ▶️ Cómo trabajar

Desde la carpeta `tema-1-introduccion/01-como-funciona-la-web`:

```powershell
node servidor.js
```

Déjalo encendido, abre <http://localhost:3000> y usa **otra terminal** para revisar:

```powershell
node revisar.js
```

1. Lee la teoría de cada sección.
2. Contesta en `respuestas.js` y guarda.
3. `node revisar.js 4` revisa solo el ejercicio 4.
4. `soluciones/` solo después de intentarlo.

---

## 📚 Teoría

### 1. Cliente y servidor → *ej1*

Piensa en un restaurante:

| Restaurante | Web |
|---|---|
| Tú, que pides | **Cliente**: el navegador |
| El mesero y el lenguaje para pedir | **HTTP**: las reglas para pedir y responder |
| La cocina | **Servidor**: el programa que prepara la respuesta |
| La despensa | **Base de datos** |

```
┌───────────┐   petición:  GET /hora      ┌───────────┐         ┌───────────┐
│  CLIENTE  │ ──────────────────────────► │ SERVIDOR  │ ◄─────► │   BASE    │
│ navegador │ ◄────────────────────────── │           │         │ DE DATOS  │
└───────────┘   respuesta: 200 + HTML     └───────────┘         └───────────┘
```

El cliente **siempre** empieza. En HTTP, el servidor solo contesta.

### 2. Partes de una URL

```
http://localhost:3000/hora
└─┬─┘  └───┬───┘ └┬─┘└─┬─┘
protocolo  host puerto ruta
```

- **host**: en qué computadora. `localhost` es la tuya. En internet, el **DNS** traduce el nombre a una dirección IP.
- **puerto**: a qué programa de esa computadora. Si no se escribe, es 80 en `http` y 443 en `https`.
- **ruta**: qué le pides.

### 3. Métodos HTTP → *ej1*

| Método | Para qué |
|---|---|
| `GET` | Pedir algo |
| `POST` | Enviar datos nuevos, como un formulario |
| `PUT` / `PATCH` | Actualizar |
| `DELETE` | Borrar |

Son los mismos cuatro movimientos de una base de datos: `SELECT`, `INSERT`, `UPDATE`, `DELETE`.

### 4. Códigos de estado → *ej2, ej3, ej4, ej6*

| Familia | Significa | Ejemplo |
|---|---|---|
| **2xx** | Todo bien | 200 |
| **3xx** | Está en otro lado | 301 |
| **4xx** | Se equivocó el **cliente** | 404 |
| **5xx** | Falló el **servidor** | 500 |

### 5. Encabezados → *ej4, ej5, ej7*

Son datos **sobre** la respuesta, como la etiqueta de un paquete. `Content-Type` dice qué trae adentro: `text/html`, `application/json`, `image/png`...

Dos formas de verlos:

- **Navegador:** F12 → pestaña **Network** (Red) → recarga → clic en la petición → **Headers**.
- **Terminal:** `curl.exe -i http://localhost:3000/hora`

> 💡 En PowerShell escribe `curl.exe` con el `.exe`. En Windows PowerShell, `curl` a secas es otro comando.

### 6. Evolución de las aplicaciones web (1.1)

| Etapa | Cómo era | Ejemplo |
|---|---|---|
| **Estática** (Web 1.0, años 90) | Archivos HTML fijos, solo lectura | Página informativa |
| **Dinámica** | El servidor arma la página con datos | Tienda con catálogo |
| **Web 2.0** (años 2000) | Los usuarios publican; AJAX actualiza sin recargar | Redes sociales |
| **SPA y nube** | El navegador arma la interfaz y pide JSON a APIs | Gmail, Google Maps |

**Estática** es igual para todos. **Dinámica** se arma en el momento. Por eso `/hora` cambia cada vez que recargas.

### 7. Arquitectura en 3 capas (1.2) → *ej8*

| Capa | Qué hace | Tecnologías (1.3) |
|---|---|---|
| **Presentación** (frontend) | Lo que ves | HTML, CSS, JavaScript |
| **Lógica** (backend) | Reglas y permisos | PHP, Node.js, Java, Python |
| **Datos** | Guardar y consultar | MySQL, PostgreSQL, MongoDB |

Se separan para poder cambiar una sin rehacer las demás, y por seguridad: **el navegador nunca habla directo con la base de datos**.

Para tus cuadros comparativos de la materia:

- **Servidores web:** Apache (el que trae XAMPP), Nginx, IIS (de Microsoft).
- **Interpretado y compilado:** uno interpretado se ejecuta desde el código fuente (PHP); uno compilado se traduce antes (Java, a *bytecode*). Hoy la línea es borrosa, porque muchos motores compilan mientras ejecutan.

### 8. Planificación (1.4)

1. **Requisitos**: qué problema y para quién
2. **Diseño**: pantallas y tablas
3. **Desarrollo**: por partes pequeñas, con Git
4. **Pruebas**
5. **Publicación y mantenimiento**

---

## ✏️ Ejercicios

**1 al 8:** en `respuestas.js`.

**9 · Tu primera ruta.** En `servidor.js`, busca el comentario del ejercicio 9 y agrega `/api/alumno`. Debe devolver código **200**, tipo **`application/json`**, y un JSON con tu `nombre` (texto) y tu `semestre` (número). Guíate con `/api/materia`.

⚠️ Después de editar `servidor.js`, deténlo con **Ctrl + C** y enciéndelo otra vez.

**Proyecto:** llena `plan-proyecto.md`.

---

## 🧪 Mini test (sin ver la teoría)

1. Te sale un 404. ¿Quién se equivocó, el cliente o el servidor?
2. ¿Por qué `/hora` es dinámica y una foto no?
3. ¿Por qué no conviene que el navegador se conecte directo a MySQL?

## 📝 Lo que aprendí
*(escríbelo con tus palabras)*
