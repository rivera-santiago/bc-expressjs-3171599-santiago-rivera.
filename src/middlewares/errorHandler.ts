import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors/AppError';
import { logger } from '../config/logger';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
) => {
  // 1. Errores de Validación de Zod
  if (err instanceof ZodError) {
    logger.warn(`Error de Validación en ${req.method} ${req.originalUrl}:`, {
      issues: err.errors.map(i => ({ path: i.path.join('.'), message: i.message }))
    });

    return res.status(400).json({
      success: false,
      error: {
        message: 'Datos de entrada inválidos',
        code: 'VALIDATION_ERROR',
        details: err.errors.map(issue => ({
          field: issue.path.join('.'),
          message: issue.message
        }))
      }
    });
  }

  // 2. Errores Operacionales de Transporte Escolar (AppError)
  if (err instanceof AppError) {
    logger.warn(`AppError [${err.statusCode}] en ${req.method} ${req.originalUrl}: ${err.message}`);

    return res.status(err.statusCode).json({
      success: false,
      error: {
        message: err.message,
        code: err.statusCode === 404 ? 'NOT_FOUND' : 'BAD_REQUEST'
      }
    });
  }

  // 3. Errores Críticos/Inesperados del Servidor (500)
  logger.error(`Error no controlado (500) en ${req.method} ${req.originalUrl}: ${err.message}`, {
    stack: err.stack
  });

  const response: any = {
    success: false,
    error: {
      message: 'Ocurrió un error interno en el servidor',
      code: 'INTERNAL_SERVER_ERROR'
    }
  };

  if (process.env.NODE_ENV === 'development') {
    response.error.details = err.stack;
  }

  return res.status(500).json(response);
};
