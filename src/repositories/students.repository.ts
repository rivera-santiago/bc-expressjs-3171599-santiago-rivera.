import { Student, CreateStudentDTO, UpdateStudentDTO } from '../types';

export class StudentRepository {
  private students: Student[] = [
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

  async findAll(page: number, limit: number): Promise<{ data: Student[]; total: number }> {
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = this.students.slice(start, end).map(s => ({ ...s }));
    return { data, total: this.students.length };
  }

  async findById(id: number): Promise<Student | null> {
    const student = this.students.find(s => s.id === id);
    return student ? { ...student } : null;
  }

  async create(dto: CreateStudentDTO): Promise<Student> {
    const newStudent: Student = {
      id: this.students.length > 0 ? Math.max(...this.students.map(s => s.id)) + 1 : 1,
      ...dto,
      status: dto.status ?? 'active',
      createdAt: new Date().toISOString(),
    };
    this.students.push(newStudent);
    return { ...newStudent };
  }

  async update(id: number, dto: UpdateStudentDTO): Promise<Student | null> {
    const index = this.students.findIndex(s => s.id === id);
    if (index === -1) return null;

    this.students[index] = { ...this.students[index], ...dto };
    return { ...this.students[index] };
  }

  async delete(id: number): Promise<boolean> {
    const index = this.students.findIndex(s => s.id === id);
    if (index === -1) return false;
    this.students.splice(index, 1);
    return true;
  }
}
