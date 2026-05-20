"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const logger_1 = require("./config/logger");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
app_1.default.listen(PORT, () => {
    logger_1.logger.info(`=== Servidor Transporte Escolar API Iniciado ===`);
    logger_1.logger.info(`Entorno: ${NODE_ENV}`);
    logger_1.logger.info(`Puerto: http://localhost:${PORT}`);
    logger_1.logger.info(`Ruta de salud disponible en: http://localhost:${PORT}/health`);
    logger_1.logger.info(`Rutas API de estudiantes en: http://localhost:${PORT}/api/v1/students`);
    logger_1.logger.info(`Rutas API de vehículos en: http://localhost:${PORT}/api/v1/vehicles`);
    logger_1.logger.info(`Rutas API de conductores en: http://localhost:${PORT}/api/v1/drivers`);
    logger_1.logger.info(`Rutas API de rutas en: http://localhost:${PORT}/api/v1/routes`);
});
