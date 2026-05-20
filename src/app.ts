import express from 'express';
import cors from 'cors';
import { morganMiddleware } from './config/logger';
import studentRoutes from './routes/students.routes';
import { notFound } from './middlewares/notFound';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// 1. HTTP Logging con Winston + Morgan
app.use(morganMiddleware);

// 2. Middlewares de Parser y Seguridad Básica
app.use(express.json());
app.use(cors());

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
app.use('/api/v1/students', studentRoutes);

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
app.use(notFound);

// 6. Middleware Global para Respuestas de Fallo (Centralizado)
app.use(errorHandler);

export default app;
