"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentRepository = void 0;
class StudentRepository {
    constructor() {
        this.students = [
            {
                id: 1,
                name: 'Juan Pérez',
                grade: '5to Primaria',
                parentContact: '555-0101',
                status: 'active',
                routeId: 101,
                createdAt: new Date().toISOString(),
            },
            {
                id: 2,
                name: 'Maria Garcia',
                grade: '3ro Secundaria',
                parentContact: '555-0102',
                status: 'active',
                routeId: 102,
                createdAt: new Date().toISOString(),
            }
        ];
    }
    async findAll(page, limit) {
        const start = (page - 1) * limit;
        const end = start + limit;
        const data = this.students.slice(start, end).map(s => ({ ...s }));
        return { data, total: this.students.length };
    }
    async findById(id) {
        const student = this.students.find(s => s.id === id);
        return student ? { ...student } : null;
    }
    async create(dto) {
        const newStudent = {
            id: this.students.length > 0 ? Math.max(...this.students.map(s => s.id)) + 1 : 1,
            ...dto,
            status: dto.status ?? 'active',
            createdAt: new Date().toISOString(),
        };
        this.students.push(newStudent);
        return { ...newStudent };
    }
    async update(id, dto) {
        const index = this.students.findIndex(s => s.id === id);
        if (index === -1)
            return null;
        this.students[index] = { ...this.students[index], ...dto };
        return { ...this.students[index] };
    }
    async delete(id) {
        const index = this.students.findIndex(s => s.id === id);
        if (index === -1)
            return false;
        this.students.splice(index, 1);
        return true;
    }
}
exports.StudentRepository = StudentRepository;
