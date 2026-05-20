"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const logger_1 = require("./config/logger");
const students_routes_1 = __importDefault(require("./routes/students.routes"));
const notFound_1 = require("./middlewares/notFound");
const errorHandler_1 = require("./middlewares/errorHandler");
const app = (0, express_1.default)();
// 1. HTTP Logging con Winston + Morgan
app.use(logger_1.morganMiddleware);
// 2. Middlewares de Parser y Seguridad Básica
app.use(express_1.default.json());
app.use((0, cors_1.default)());
// 3. Ruta de Diagnóstico / Salud
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            status: 'OK',
            domain: 'Transporte Escolar API (School Transport Domain)',
            timestamp: new Date().toISOString()
        }
    });
});
// 4. Recursos del Dominio Asignado
// Recurso Principal (CRUD Completo con validación, errores y logs)
app.use('/api/v1/students', students_routes_1.default);
// Otros recursos del dominio (Stubs/Placeholders solicitados)
app.use('/api/v1/vehicles', (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            message: 'Vehicles resource pending (Stub)',
            entity: 'Vehicle',
            status: 'upcoming'
        }
    });
});
app.use('/api/v1/drivers', (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            message: 'Drivers resource pending (Stub)',
            entity: 'Driver',
            status: 'upcoming'
        }
    });
});
app.use('/api/v1/routes', (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            message: 'Transport Routes resource pending (Stub)',
            entity: 'Route',
            status: 'upcoming'
        }
    });
});
// 5. Captura de Rutas 404 (No Encontradas)
app.use(notFound_1.notFound);
// 6. Middleware Global para Respuestas de Fallo (Centralizado)
app.use(errorHandler_1.errorHandler);
exports.default = app;
