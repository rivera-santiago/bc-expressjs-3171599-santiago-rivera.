"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = void 0;
const AppError_1 = require("../errors/AppError");
const notFound = (req, res, next) => {
    const error = new AppError_1.AppError(404, `Ruta no encontrada: ${req.method} ${req.originalUrl}`);
    next(error);
};
exports.notFound = notFound;
