"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentRepository = void 0;
class StudentRepository {
    constructor() {
        this.students = [];
        this.nextId = 1;
        this.seedInitialData();
    }
    seedInitialData() {
        const initialStudents = [
            { name: 'Juan Pérez', grade: '5to Primaria', parentContact: '555-0101', status: 'active', routeId: 101 },
            { name: 'Maria Garcia', grade: '3ro Secundaria', parentContact: '555-0102', status: 'active', routeId: 102 },
            { name: 'Carlos Mendoza', grade: '1ro Primaria', parentContact: '555-0103', status: 'active', routeId: 101 },
            { name: 'Ana Gómez', grade: '4to Primaria', parentContact: '555-0104', status: 'active', routeId: 103 },
            { name: 'Luis Martínez', grade: '2do Secundaria', parentContact: '555-0105', status: 'inactive', routeId: 102 },
            { name: 'Sofía Rodríguez', grade: '6to Primaria', parentContact: '555-0106', status: 'active', routeId: 104 },
            { name: 'Diego López', grade: '5to Primaria', parentContact: '555-0107', status: 'active', routeId: 101 },
            { name: 'Lucía Fernández', grade: '3ro Primaria', parentContact: '555-0108', status: 'active', routeId: 103 }
        ];
        for (const student of initialStudents) {
            this.students.push({
                id: this.nextId++,
                ...student,
                createdAt: new Date().toISOString()
            });
        }
    }
    // Buscar todos con paginación
    async findAll(page, limit) {
        const total = this.students.length;
        const start = (page - 1) * limit;
        const end = start + limit;
        const paginated = this.students.slice(start, end).map(s => ({ ...s }));
        return {
            students: paginated,
            total
        };
    }
    // Buscar por ID
    async findById(id) {
        const student = this.students.find(s => s.id === id);
        if (!student)
            return null;
        return { ...student };
    }
    // Buscar por Nombre completo (para evitar duplicados exactos en el negocio)
    async findByName(name) {
        const student = this.students.find(s => s.name.toLowerCase() === name.toLowerCase());
        if (!student)
            return null;
        return { ...student };
    }
    // Crear estudiante
    async create(data) {
        const newStudent = {
            id: this.nextId++,
            ...data,
            createdAt: new Date().toISOString()
        };
        this.students.push(newStudent);
        return { ...newStudent };
    }
    // Actualizar estudiante
    async update(id, data) {
        const index = this.students.findIndex(s => s.id === id);
        if (index === -1)
            return null;
        this.students[index] = {
            ...this.students[index],
            ...data
        };
        return { ...this.students[index] };
    }
    // Eliminar estudiante
    async delete(id) {
        const index = this.students.findIndex(s => s.id === id);
        if (index === -1)
            return false;
        this.students.splice(index, 1);
        return true;
    }
}
exports.StudentRepository = StudentRepository;
