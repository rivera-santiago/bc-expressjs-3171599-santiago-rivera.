import { z } from 'zod';

// Esquema para creación de un Estudiante
export const createStudentSchema = z.object({
  name: z
    .string({
      required_error: 'El nombre del estudiante es obligatorio',
      invalid_type_error: 'El nombre debe ser un texto'
    })
    .min(1, 'El nombre no puede estar vacío')
    .max(100, 'El nombre no puede exceder los 100 caracteres')
    .trim(),
  grade: z
    .string({
      required_error: 'El grado escolar es obligatorio',
      invalid_type_error: 'El grado debe ser un texto'
    })
    .min(1, 'El grado escolar no puede estar vacío')
    .max(50, 'El grado escolar no puede exceder los 50 caracteres')
    .trim(),
  parentContact: z
    .string({
      required_error: 'El contacto del acudiente es obligatorio',
      invalid_type_error: 'El contacto debe ser un texto'
    })
    .min(1, 'El contacto del acudiente no puede estar vacío')
    .max(50, 'El contacto no puede exceder los 50 caracteres')
    .trim(),
  routeId: z
    .number({
      required_error: 'El ID de la ruta de transporte es obligatorio',
      invalid_type_error: 'El ID de la ruta debe ser un número'
    })
    .int('El ID de la ruta debe ser un número entero')
    .positive('El ID de la ruta debe ser un número positivo'),
  status: z
    .enum(['active', 'inactive'], {
      invalid_type_error: "El estado debe ser 'active' o 'inactive'"
    })
    .default('active')
});

// Esquema para actualización de estudiantes (parcial)
export const updateStudentSchema = createStudentSchema.partial();

// Esquema para validar el ID en parámetros de ruta
export const studentIdSchema = z.object({
  id: z.coerce
    .number({
      invalid_type_error: 'El ID del estudiante debe ser numérico'
    })
    .int('El ID del estudiante debe ser un número entero')
    .positive('El ID del estudiante debe ser un número positivo mayor que cero')
});

// Tipos inferidos
export type CreateStudentInput = z.infer<typeof createStudentSchema>;
export type UpdateStudentInput = z.infer<typeof updateStudentSchema>;
export type StudentIdInput = z.infer<typeof studentIdSchema>;
