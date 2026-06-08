# Barbería API

API REST para la gestión de una barbería. Permite realizar operaciones CRUD completas sobre clientes, barberos, servicios y turnos. La persistencia de datos se maneja mediante un archivo JSON local.

---

## Instalación y ejecución

```bash
# Clonar el repositorio
git clone <repo-url>
cd turnos-barber

# Instalar dependencias
npm install

# Ejecutar en desarrollo (con recarga automática)
npm run dev

# Ejecutar en producción
npm start
```

El servidor se iniciará en `http://localhost:3000` (o el puerto definido en `.env`).

---

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```
PORT=3000
NODE_ENV=development
```

| Variable | Descripción | Valor por defecto |
|---|---|---|
| `PORT` | Puerto del servidor | `3000` |
| `NODE_ENV` | Entorno de ejecución | `development` |

---

## Dependencias principales

| Librería | Propósito |
|---|---|
| [express](https://expressjs.com/) | Framework HTTP para el ruteo y manejo de solicitudes |
| [joi](https://joi.dev/) | Validación de esquemas de entrada en los endpoints |
| [dotenv](https://github.com/motdotla/dotenv) | Carga de variables de entorno desde `.env` |
| [helmet](https://helmetjs.github.io/) | Seguridad mediante headers HTTP |
| [cors](https://github.com/expressjs/cors) | Control de acceso cross-origin |
| [morgan](https://github.com/expressjs/morgan) | Logging de requests HTTP |
| [nodemon](https://nodemon.io/) | Recarga automática del servidor en desarrollo |

---

## Estructura del repositorio

```
turnos-barber/
├── data/
│   └── mockData.json         # Archivo de persistencia (base de datos JSON)
├── src/
│   ├── config/               # Configuraciones globales
│   ├── controllers/          # Handlers de rutas (req → res)
│   ├── middlewares/           # Middleware de validación con Joi
│   ├── models/               # Capa de acceso a datos (CRUD sobre JSON)
│   ├── routes/               # Definición de endpoints Express
│   ├── services/             # Reglas de negocio
│   ├── utils/                # Utilidades (manejo del archivo JSON)
│   ├── validators/           # Schemas de validación Joi
│   ├── app.js                # Configuración de Express
│   └── server.js             # Punto de entrada del servidor
├── .env                      # Variables de entorno
├── .gitignore
├── package.json
└── README.md
```

---

## Documentación de API

### Clientes — `/api/clientes`

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/clientes` | Obtener todos los clientes |
| `GET` | `/api/clientes/:id` | Obtener un cliente por ID |
| `POST` | `/api/clientes` | Crear un nuevo cliente |
| `PUT` | `/api/clientes/:id` | Actualizar un cliente |
| `DELETE` | `/api/clientes/:id` | Eliminar un cliente |

### Barberos — `/api/barberos`

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/barberos` | Obtener todos los barberos |
| `GET` | `/api/barberos/:id` | Obtener un barbero por ID |
| `POST` | `/api/barberos` | Crear un nuevo barbero |
| `PUT` | `/api/barberos/:id` | Actualizar un barbero |
| `DELETE` | `/api/barberos/:id` | Eliminar un barbero |

### Servicios — `/api/servicios`

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/servicios` | Obtener todos los servicios |
| `GET` | `/api/servicios/:id` | Obtener un servicio por ID |
| `POST` | `/api/servicios` | Crear un nuevo servicio |
| `PUT` | `/api/servicios/:id` | Actualizar un servicio |
| `DELETE` | `/api/servicios/:id` | Eliminar un servicio |

### Turnos — `/api/turnos`

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/turnos` | Obtener todos los turnos |
| `GET` | `/api/turnos/:id` | Obtener un turno por ID |
| `POST` | `/api/turnos` | Crear un nuevo turno |
| `PUT` | `/api/turnos/:id` | Actualizar un turno |
| `DELETE` | `/api/turnos/:id` | Eliminar un turno |

---

## Limitaciones conocidas

- **Race conditions por concurrencia asíncrona**: Al utilizar un archivo JSON como mecanismo de persistencia, las operaciones de lectura y escritura no son atómicas. Si múltiples requests llegan simultáneamente, es posible que se produzcan condiciones de carrera que resulten en datos inconsistentes o pérdida de escrituras. La mitigación de esto está planificada para la fase de migración a una base de datos relacional, donde se utilizarán índices únicos y transacciones ACID.

- **Sin autenticación ni autorización**: Actualmente la API no implementa ningún mecanismo de seguridad. Cualquier cliente puede acceder y modificar todos los recursos sin restricciones.

- **Sin paginación**: Los endpoints de listado devuelven todos los registros en una sola respuesta, lo que puede volverse problemático a medida que crece el volumen de datos.

- **Sin migraciones**: La estructura de los datos está definida implícitamente en el código de los modelos, sin un sistema de migraciones que permita versionar y aplicar cambios controlados al esquema.
