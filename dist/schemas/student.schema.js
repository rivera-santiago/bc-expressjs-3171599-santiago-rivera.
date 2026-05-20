"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentIdSchema = exports.updateStudentSchema = exports.createStudentSchema = void 0;
const zod_1 = require("zod");
// Esquema para creación de un Estudiante
exports.createStudentSchema = zod_1.z.object({
    name: zod_1.z
        .string({
        required_error: 'El nombre del estudiante es obligatorio',
        invalid_type_error: 'El nombre debe ser un texto'
    })
        .min(1, 'El nombre no puede estar vacío')
        .max(100, 'El nombre no puede exceder los 100 caracteres')
        .trim(),
    grade: zod_1.z
        .string({
        required_error: 'El grado escolar es obligatorio',
        invalid_type_error: 'El grado debe ser un texto'
    })
        .min(1, 'El grado escolar no puede estar vacío')
        .max(50, 'El grado escolar no puede exceder los 50 caracteres')
        .trim(),
    parentContact: zod_1.z
        .string({
        required_error: 'El contacto del acudiente es obligatorio',
        invalid_type_error: 'El contacto debe ser un texto'
    })
        .min(1, 'El contacto del acudiente no puede estar vacío')
        .max(50, 'El contacto no puede exceder los 50 caracteres')
        .trim(),
    routeId: zod_1.z
        .number({
        required_error: 'El ID de la ruta de transporte es obligatorio',
        invalid_type_error: 'El ID de la ruta debe ser un número'
    })
        .int('El ID de la ruta debe ser un número entero')
        .positive('El ID de la ruta debe ser un número positivo'),
    status: zod_1.z
        .enum(['active', 'inactive'], {
        invalid_type_error: "El estado debe ser 'active' o 'inactive'"
    })
        .default('active')
});
// Esquema para actualización de estudiantes (parcial)
exports.updateStudentSchema = exports.createStudentSchema.partial();
// Esquema para validar el ID en parámetros de ruta
exports.studentIdSchema = zod_1.z.object({
    id: zod_1.z.coerce
        .number({
        invalid_type_error: 'El ID del estudiante debe ser numérico'
    })
        .int('El ID del estudiante debe ser un número entero')
        .positive('El ID del estudiante debe ser un número positivo mayor que cero')
});
