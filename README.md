# 🚀 Semana 04 — Proyecto: Validación, Errores y Logging (Dominio: Empresa de Transporte Escolar)

¡Bienvenido a la entrega del proyecto de la **Semana 04**! En esta versión, la API se ha adaptado por completo a tu dominio asignado: **Empresa de transporte escolar** (recurso principal: `Student` / estudiantes, con stubs integrados para `vehicles`, `drivers` y `routes`).

La API cuenta con una arquitectura robusta en 4 capas (`Routes → Controllers → Services → Repositories`) y se le han integrado las siguientes características de nivel de producción:
1. **Validación de Datos con Zod** en todos los endpoints, query strings y parámetros de rutas.
2. **Manejo Estructurado de Errores** mediante la clase `AppError` y un middleware global de captura de errores de 4 parámetros.
3. **Manejo de rutas 404** devolviendo respuestas JSON estructuradas.
4. **Logging Profesional** con **Winston** (configuración dinámica por entorno) y Morgan redireccionando peticiones HTTP al stream de Winston.

---

## 📋 Información del Dominio y Entidades

- **Dominio Asignado**: Empresa de Transporte Escolar (School Transport Company)
- **Recurso Principal (CRUD Completo)**: Estudiantes (`Student` / `students`)
- **Otros Recursos (Stubs/Placeholders)**: Vehículos (`vehicles`), Conductores (`drivers`) y Rutas (`routes`).

### Campos del Recurso Principal `Student`

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | `number` | Identificador único autoincremental (positivo y entero) |
| `name` | `string` | Nombre completo del estudiante registrado |
| `grade` | `string` | Grado escolar que cursa el estudiante (ej: "5to Primaria") |
| `parentContact` | `string` | Teléfono o información de contacto del acudiente/padre de familia |
| `status` | `'active' \| 'inactive'` | Estado del servicio para el estudiante (activo/inactivo) |
| `routeId` | `number` | Identificador numérico de la ruta de autobús asignada |
| `createdAt` | `string` | Fecha y hora ISO en que se registró el estudiante |

---

## 🔍 Esquemas de Validación (Zod)

Los esquemas de validación están ubicados en `src/schemas/student.schema.ts` y aplican las siguientes reglas:

### 1. `createStudentSchema` (Creación de Estudiantes)
- **`name`**: Obligatorio, tipo texto (`string`), no vacío (`.min(1)`), máximo 100 caracteres, y limpiado de espacios extra (`.trim()`).
- **`grade`**: Obligatorio, tipo texto (`string`), no vacío (`.min(1)`), máximo 50 caracteres, y limpiado de espacios extra (`.trim()`).
- **`parentContact`**: Obligatorio, tipo texto (`string`), no vacío (`.min(1)`), máximo 50 caracteres, y limpiado de espacios extra (`.trim()`).
- **`routeId`**: Obligatorio, tipo número (`number`), debe ser un entero positivo (`.int()`, `.positive()`).
- **`status`**: Opcional, tipo enum (`'active' \| 'inactive'`), con valor por defecto `'active'`.

### 2. `updateStudentSchema` (Actualización de Estudiantes)
- Reutiliza el esquema de creación aplicando `.partial()`, lo que hace que **todos los campos sean opcionales**, pero mantiene las validaciones de formato si los campos son enviados en el body de la petición PUT.

### 3. `studentIdSchema` (Validación del Parámetro `:id`)
- Valida que el parámetro de ruta `:id` sea un entero positivo mayor que cero (`z.coerce.number().int().positive()`). Si se envía un valor no convertible (ej: `/abc`), es rechazado automáticamente.

---

## 🛠️ Estructura del Proyecto

El proyecto sigue una arquitectura limpia y modular en capas:

```
semana-04-transporte-escolar/
├── src/
│   ├── config/
│   │   └── logger.ts            # Configuración de Winston Logger y middleware de Morgan
│   ├── controllers/
│   │   └── students.controller.ts # Controlador (extracción de datos + validación safeParse + next)
│   ├── errors/
│   │   └── AppError.ts          # Clase de error operacional del dominio
│   ├── middlewares/
│   │   ├── errorHandler.ts      # Middleware global de control de errores (4 parámetros)
│   │   └── notFound.ts          # Middleware para capturar rutas 404
│   ├── repositories/
│   │   └── students.repository.ts # Persistencia en memoria (simula asincronía y siembra inicial de 8 estudiantes)
│   ├── routes/
│   │   └── students.routes.ts   # Enrutamiento de peticiones de estudiantes
│   ├── services/
│   │   └── students.service.ts  # Lógica de negocio (Nombres únicos, cálculo de paginación y errores operacionales)
│   ├── app.ts                   # Configuración de Express, stubs y orden de middlewares
│   ├── server.ts                # Inicialización/arranque de la aplicación
│   └── types.ts                 # Definición de tipos de entidades e interfaces API
├── .env                         # Variables de entorno (Puerto, NODE_ENV)
├── tsconfig.json                # Configuración del compilador de TypeScript
└── package.json                 # Dependencias del proyecto
```

---

## ⚙️ Configuración y Ejecución del Proyecto

### Prerrequisitos
- Node.js instalado (v18 o superior)
- Gestión de paquetes mediante `pnpm`

### Paso 1: Instalar Dependencias
Instala los paquetes necesarios ejecutando:
```bash
pnpm install
```

### Paso 2: Ejecutar en Ambiente de Desarrollo
Usa `tsx` para levantar el servidor y refrescar instantáneamente al guardar cambios:
```bash
pnpm dev
```

El servidor iniciará imprimiendo en la consola (usando Winston):
```text
2026-05-20 12:28:01 [info]: === Servidor Transporte Escolar API Iniciado ===
2026-05-20 12:28:01 [info]: Entorno: development
2026-05-20 12:28:01 [info]: Puerto: http://localhost:3000
2026-05-20 12:28:01 [info]: Ruta de salud disponible en: http://localhost:3000/health
2026-05-20 12:28:01 [info]: Rutas API de estudiantes en: http://localhost:3000/api/v1/students
```

### Paso 3: Compilar y Ejecutar en Producción
```bash
pnpm build
pnpm start
```

---

## 📊 Endpoints Disponibles y Pruebas Realizadas

### 1. Ruta de Salud / Diagnóstico (`GET /health`)
- **Descripción**: Comprobación rápida del estado general de la API.
- **Respuesta Exitosa (200 OK)**:
```json
{
  "success": true,
  "data": {
    "status": "OK",
    "domain": "Transporte Escolar API (School Transport Domain)",
    "timestamp": "2026-05-20T15:28:13.780Z"
  }
}
```

### 2. Listar Estudiantes con Paginación (`GET /api/v1/students`)
- **Descripción**: Recupera el catálogo de estudiantes paginado mediante query params `page` y `limit`.
- **Ejemplo**: `GET /api/v1/students?page=1&limit=5`
- **Respuesta (200 OK)**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Juan Pérez",
      "grade": "5to Primaria",
      "parentContact": "555-0101",
      "status": "active",
      "routeId": 101,
      "createdAt": "2026-05-20T15:28:01.695Z"
    },
    {
      "id": 2,
      "name": "Maria Garcia",
      "grade": "3ro Secundaria",
      "parentContact": "555-0102",
      "status": "active",
      "routeId": 102,
      "createdAt": "2026-05-20T15:28:01.696Z"
    },
    {
      "id": 3,
      "name": "Carlos Mendoza",
      "grade": "1ro Primaria",
      "parentContact": "555-0103",
      "status": "active",
      "routeId": 101,
      "createdAt": "2026-05-20T15:28:01.696Z"
    },
    {
      "id": 4,
      "name": "Ana Gómez",
      "grade": "4to Primaria",
      "parentContact": "555-0104",
      "status": "active",
      "routeId": 103,
      "createdAt": "2026-05-20T15:28:01.696Z"
    },
    {
      "id": 5,
      "name": "Luis Martínez",
      "grade": "2do Secundaria",
      "parentContact": "555-0105",
      "status": "inactive",
      "routeId": 102,
      "createdAt": "2026-05-20T15:28:01.696Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 5,
    "total": 8,
    "totalPages": 2
  }
}
```

### 3. Crear un Estudiante con Validación Zod (`POST /api/v1/students`)
- **Ejemplo Fallido (Cuerpo vacío `{}`)**:
- **Respuesta (400 Bad Request)**:
```json
{
  "success": false,
  "error": {
    "message": "Datos de entrada inválidos",
    "code": "VALIDATION_ERROR",
    "details": [
      { "field": "name", "message": "El nombre del estudiante es obligatorio" },
      { "field": "grade", "message": "El grado escolar es obligatorio" },
      { "field": "parentContact", "message": "El contacto del acudiente es obligatorio" },
      { "field": "routeId", "message": "El ID de la ruta de transporte es obligatorio" }
    ]
  }
}
```

- **Ejemplo Exitoso**:
  - Body:
  ```json
  {
    "name": "Santiago Rivera",
    "grade": "6to Primaria",
    "parentContact": "555-0999",
    "routeId": 103
  }
  ```
- **Respuesta (201 Created)**:
```json
{
  "success": true,
  "data": {
    "id": 9,
    "name": "Santiago Rivera",
    "grade": "6to Primaria",
    "parentContact": "555-0999",
    "routeId": 103,
    "status": "active",
    "createdAt": "2026-05-20T15:28:42.616Z"
  }
}
```

- **Ejemplo de Nombre Duplicado**: Registrar el mismo estudiante recién creado (mismo nombre `Santiago Rivera`).
- **Respuesta (400 Bad Request - Operational AppError)**:
```json
{
  "success": false,
  "error": {
    "message": "Ya existe un estudiante registrado con el nombre 'Santiago Rivera'",
    "code": "BAD_REQUEST"
  }
}
```

### 4. Obtener Estudiante por ID e ID Inexistente (`GET /api/v1/students/:id`)
- **Ejemplo ID Inexistente**: `GET /api/v1/students/999`
- **Respuesta (404 Not Found - AppError)**:
```json
{
  "success": false,
  "error": {
    "message": "El estudiante con ID 999 no está registrado en el sistema de transporte",
    "code": "NOT_FOUND"
  }
}
```

### 5. Recursos de Soporte / Stubs (`GET /api/v1/vehicles`)
- **Descripción**: Mantiene consistencia con la arquitectura del dominio.
- **Respuesta (200 OK)**:
```json
{
  "success": true,
  "data": {
    "message": "Vehicles resource pending (Stub)",
    "entity": "Vehicle",
    "status": "upcoming"
  }
}
```

### 6. Intentar Acceder a una Ruta no Existente (`GET /api/v1/invalid-route`)
- **Respuesta (404 Not Found)**:
```json
{
  "success": false,
  "error": {
    "message": "Ruta no encontrada: GET /api/v1/invalid-route",
    "code": "NOT_FOUND"
  }
}
```

---

## 📈 Logs Emitidos por Winston en la Consola del Servidor

Durante el ciclo de pruebas anterior, la consola del servidor imprimió en tiempo real los logs formateados gracias a Winston y Morgan:

```text
2026-05-20 12:28:01 [info]: === Servidor Transporte Escolar API Iniciado ===
2026-05-20 12:28:01 [info]: Entorno: development
2026-05-20 12:28:01 [info]: Puerto: http://localhost:3000
2026-05-20 12:28:01 [info]: Ruta de salud disponible en: http://localhost:3000/health
2026-05-20 12:28:01 [info]: Rutas API de estudiantes en: http://localhost:3000/api/v1/students
2026-05-20 12:28:01 [info]: Rutas API de vehículos en: http://localhost:3000/api/v1/vehicles
2026-05-20 12:28:01 [info]: Rutas API de conductores en: http://localhost:3000/api/v1/drivers
2026-05-20 12:28:01 [info]: Rutas API de rutas en: http://localhost:3000/api/v1/routes
2026-05-20 12:28:13 [http]: ::ffff:127.0.0.1 - GET /health 200 138 - 2.981 ms
2026-05-20 12:28:28 [http]: ::ffff:127.0.0.1 - GET /api/v1/students 200 851 - 0.952 ms
2026-05-20 12:28:33 [warn]: Error de Validación en POST /api/v1/students: {"issues":[{"path":"name","message":"El nombre del estudiante es obligatorio"},{"path":"grade","message":"El grado escolar es obligatorio"},{"path":"parentContact","message":"El contacto del acudiente es obligatorio"},{"path":"routeId","message":"El ID de la ruta de transporte es obligatorio"}]}
2026-05-20 12:28:33 [http]: ::ffff:127.0.0.1 - POST /api/v1/students 400 393 - 27.055 ms
2026-05-20 12:28:42 [http]: ::ffff:127.0.0.1 - POST /api/v1/students 201 178 - 2.538 ms
2026-05-20 12:29:17 [warn]: AppError [400] en POST /api/v1/students: Ya existe un estudiante registrado con el nombre 'Santiago Rivera'
2026-05-20 12:29:17 [http]: ::ffff:127.0.0.1 - POST /api/v1/students 400 127 - 1.558 ms
2026-05-20 12:29:25 [warn]: AppError [404] en GET /api/v1/students/999: El estudiante con ID 999 no está registrado en el sistema de transporte
2026-05-20 12:29:25 [http]: ::ffff:127.0.0.1 - GET /api/v1/students/999 404 131 - 1.118 ms
2026-05-20 12:29:32 [http]: ::ffff:127.0.0.1 - GET /api/v1/vehicles 200 109 - 0.292 ms
```

> [!NOTE]
> Todos los `console.log` del servidor han sido eliminados por completo y reemplazados con el logger Winston para cumplir de forma íntegra con las especificaciones de entrega de la Semana 04.
