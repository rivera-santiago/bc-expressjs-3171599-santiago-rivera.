# 🚌 API de Transporte Escolar - Semana 03

API REST para la gestión de una empresa de transporte escolar, construida con una **Arquitectura en 4 Capas**.

## 🏗️ Arquitectura
La aplicación sigue el flujo:
`Routes` -> `Controllers` -> `Services` -> `Repositories`

## 🚍 Dominio
Recursos implementados:
- **Students**: Gestión completa (CRUD).
- **Vehicles**: Estructura base.
- **Drivers**: Placeholder.
- **Routes**: Placeholder.

## 🚀 Endpoints Principales
- `GET /api/v1/students` - Listar estudiantes (paginado).
- `GET /api/v1/students/:id` - Detalle de estudiante.
- `POST /api/v1/students` - Registrar estudiante.
- `PUT /api/v1/students/:id` - Actualizar datos.
- `DELETE /api/v1/students/:id` - Dar de baja.

## 🛠️ Ejecución
```bash
npm run dev
```
