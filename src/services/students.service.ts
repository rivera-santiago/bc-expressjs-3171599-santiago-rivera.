import { StudentRepository } from '../repositories/students.repository';
import { Student, CreateStudentDTO, UpdateStudentDTO, PaginatedResponse } from '../types';

export class StudentService {
  private repository: StudentRepository;

  constructor() {
    this.repository = new StudentRepository();
  }

  async getAll(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Student>> {
    const { data, total } = await this.repository.findAll(page, limit);
    return { data, total, page, limit };
  }

  async getById(id: number): Promise<Student | null> {
    return await this.repository.findById(id);
  }

  async create(dto: CreateStudentDTO): Promise<Student> {
    return await this.repository.create(dto);
  }

  async update(id: number, dto: UpdateStudentDTO): Promise<Student | null> {
    return await this.repository.update(id, dto);
  }

  async delete(id: number): Promise<boolean> {
    return await this.repository.delete(id);
  }
}
