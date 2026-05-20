import app from './app';
import { logger } from './config/logger';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

app.listen(PORT, () => {
  logger.info(`=== Servidor Transporte Escolar API Iniciado ===`);
  logger.info(`Entorno: ${NODE_ENV}`);
  logger.info(`Puerto: http://localhost:${PORT}`);
  logger.info(`Ruta de salud disponible en: http://localhost:${PORT}/health`);
  logger.info(`Rutas API de estudiantes en: http://localhost:${PORT}/api/v1/students`);
  logger.info(`Rutas API de vehículos en: http://localhost:${PORT}/api/v1/vehicles`);
  logger.info(`Rutas API de conductores en: http://localhost:${PORT}/api/v1/drivers`);
  logger.info(`Rutas API de rutas en: http://localhost:${PORT}/api/v1/routes`);
});
