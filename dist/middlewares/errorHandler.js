"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const zod_1 = require("zod");
const AppError_1 = require("../errors/AppError");
const logger_1 = require("../config/logger");
const errorHandler = (err, req, res, 
// eslint-disable-next-line @typescript-eslint/no-unused-vars
next) => {
    // 1. Errores de Validación de Zod
    if (err instanceof zod_1.ZodError) {
        logger_1.logger.warn(`Error de Validación en ${req.method} ${req.originalUrl}:`, {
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
    if (err instanceof AppError_1.AppError) {
        logger_1.logger.warn(`AppError [${err.statusCode}] en ${req.method} ${req.originalUrl}: ${err.message}`);
        return res.status(err.statusCode).json({
            success: false,
            error: {
                message: err.message,
                code: err.statusCode === 404 ? 'NOT_FOUND' : 'BAD_REQUEST'
            }
        });
    }
    // 3. Errores Críticos/Inesperados del Servidor (500)
    logger_1.logger.error(`Error no controlado (500) en ${req.method} ${req.originalUrl}: ${err.message}`, {
        stack: err.stack
    });
    const response = {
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
exports.errorHandler = errorHandler;
