"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentsController = void 0;
const students_service_1 = require("../services/students.service");
const student_schema_1 = require("../schemas/student.schema");
class StudentsController {
    constructor() {
        // GET /api/v1/students (Listar con paginación)
        this.getAll = async (req, res, next) => {
            try {
                const page = req.query.page ? parseInt(req.query.page, 10) : 1;
                const limit = req.query.limit ? parseInt(req.query.limit, 10) : 5;
                const result = await this.service.getAllStudents(isNaN(page) ? 1 : page, isNaN(limit) ? 5 : limit);
                res.status(200).json(result);
            }
            catch (error) {
                next(error);
            }
        };
        // GET /api/v1/students/:id (Obtener por id)
        this.getOne = async (req, res, next) => {
            try {
                const paramResult = student_schema_1.studentIdSchema.safeParse(req.params);
                if (!paramResult.success) {
                    throw paramResult.error;
                }
                const { id } = paramResult.data;
                const result = await this.service.getStudentById(id);
                res.status(200).json(result);
            }
            catch (error) {
                next(error);
            }
        };
        // POST /api/v1/students (Crear con validación Zod)
        this.create = async (req, res, next) => {
            try {
                const bodyResult = student_schema_1.createStudentSchema.safeParse(req.body);
                if (!bodyResult.success) {
                    throw bodyResult.error;
                }
                const result = await this.service.createStudent(bodyResult.data);
                res.status(201).json(result);
            }
            catch (error) {
                next(error);
            }
        };
        // PUT /api/v1/students/:id (Actualizar parcial)
        this.update = async (req, res, next) => {
            try {
                const paramResult = student_schema_1.studentIdSchema.safeParse(req.params);
                if (!paramResult.success) {
                    throw paramResult.error;
                }
                const bodyResult = student_schema_1.updateStudentSchema.safeParse(req.body);
                if (!bodyResult.success) {
                    throw bodyResult.error;
                }
                const { id } = paramResult.data;
                const result = await this.service.updateStudent(id, bodyResult.data);
                res.status(200).json(result);
            }
            catch (error) {
                next(error);
            }
        };
        // DELETE /api/v1/students/:id (Eliminar)
        this.delete = async (req, res, next) => {
            try {
                const paramResult = student_schema_1.studentIdSchema.safeParse(req.params);
                if (!paramResult.success) {
                    throw paramResult.error;
                }
                const { id } = paramResult.data;
                const result = await this.service.deleteStudent(id);
                res.status(200).json(result);
            }
            catch (error) {
                next(error);
            }
        };
        this.service = new students_service_1.StudentsService();
    }
}
exports.StudentsController = StudentsController;
