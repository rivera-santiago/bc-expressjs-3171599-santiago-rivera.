import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

export const notFound = (req: Request, res: Response, next: NextFunction) => {
  const error = new AppError(404, `Ruta no encontrada: ${req.method} ${req.originalUrl}`);
  next(error);
};
