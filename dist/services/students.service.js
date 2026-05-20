"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentsService = void 0;
const students_repository_1 = require("../repositories/students.repository");
const AppError_1 = require("../errors/AppError");
class StudentsService {
    constructor() {
        this.repository = new students_repository_1.StudentRepository();
    }
    // Obtener todos los estudiantes paginados
    async getAllStudents(page = 1, limit = 5) {
        const validatedPage = Math.max(1, page);
        const validatedLimit = Math.max(1, Math.min(50, limit));
        const { students, total } = await this.repository.findAll(validatedPage, validatedLimit);
        const totalPages = Math.ceil(total / validatedLimit);
        return {
            success: true,
            data: students,
            pagination: {
                page: validatedPage,
                limit: validatedLimit,
                total,
                totalPages
            }
        };
    }
    // Obtener un estudiante por ID (404 si no existe)
    async getStudentById(id) {
        const student = await this.repository.findById(id);
        if (!student) {
            throw new AppError_1.AppError(404, `El estudiante con ID ${id} no está registrado en el sistema de transporte`);
        }
        return {
            success: true,
            data: student
        };
    }
    // Registrar un estudiante (Valida nombre único en el transporte escolar)
    async createStudent(data) {
        const existing = await this.repository.findByName(data.name);
        if (existing) {
            throw new AppError_1.AppError(400, `Ya existe un estudiante registrado con el nombre '${data.name}'`);
        }
        const newStudent = await this.repository.create({
            name: data.name,
            grade: data.grade,
            parentContact: data.parentContact,
            routeId: data.routeId,
            status: data.status ?? 'active'
        });
        return {
            success: true,
            data: newStudent
        };
    }
    // Actualizar datos del estudiante (404 si no existe, 400 si el nuevo nombre colisiona)
    async updateStudent(id, data) {
        const student = await this.repository.findById(id);
        if (!student) {
            throw new AppError_1.AppError(404, `El estudiante con ID ${id} no existe para poder ser actualizado`);
        }
        if (data.name && data.name.toLowerCase() !== student.name.toLowerCase()) {
            const existing = await this.repository.findByName(data.name);
            if (existing && existing.id !== id) {
                throw new AppError_1.AppError(400, `Ya existe otro estudiante registrado con el nombre '${data.name}'`);
            }
        }
        const updated = await this.repository.update(id, data);
        if (!updated) {
            throw new AppError_1.AppError(404, `El estudiante con ID ${id} no pudo ser actualizado`);
        }
        return {
            success: true,
            data: updated
        };
    }
    // Eliminar estudiante del sistema
    async deleteStudent(id) {
        const student = await this.repository.findById(id);
        if (!student) {
            throw new AppError_1.AppError(404, `El estudiante con ID ${id} no existe para poder ser eliminado`);
        }
        const deleted = await this.repository.delete(id);
        if (!deleted) {
            throw new AppError_1.AppError(404, `El estudiante con ID ${id} no pudo ser eliminado`);
        }
        return {
            success: true,
            data: {
                message: `El estudiante '${student.name}' (ID ${id}) ha sido removido del sistema de transporte escolar`
            }
        };
    }
}
exports.StudentsService = StudentsService;
