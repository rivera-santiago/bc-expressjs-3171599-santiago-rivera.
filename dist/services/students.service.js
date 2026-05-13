"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentService = void 0;
const students_repository_1 = require("../repositories/students.repository");
class StudentService {
    constructor() {
        this.repository = new students_repository_1.StudentRepository();
    }
    async getAll(page = 1, limit = 10) {
        const { data, total } = await this.repository.findAll(page, limit);
        return { data, total, page, limit };
    }
    async getById(id) {
        return await this.repository.findById(id);
    }
    async create(dto) {
        return await this.repository.create(dto);
    }
    async update(id, dto) {
        return await this.repository.update(id, dto);
    }
    async delete(id) {
        return await this.repository.delete(id);
    }
}
exports.StudentService = StudentService;
