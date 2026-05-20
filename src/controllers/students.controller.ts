import { Request, Response, NextFunction } from 'express';
import { StudentsService } from '../services/students.service';
import { createStudentSchema, updateStudentSchema, studentIdSchema } from '../schemas/student.schema';

export class StudentsController {
  private service: StudentsService;

  constructor() {
    this.service = new StudentsService();
  }

  // GET /api/v1/students (Listar con paginación)
  public getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 5;

      const result = await this.service.getAllStudents(
        isNaN(page) ? 1 : page,
        isNaN(limit) ? 5 : limit
      );

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  // GET /api/v1/students/:id (Obtener por id)
  public getOne = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const paramResult = studentIdSchema.safeParse(req.params);
      if (!paramResult.success) {
        throw paramResult.error;
      }

      const { id } = paramResult.data;
      const result = await this.service.getStudentById(id);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  // POST /api/v1/students (Crear con validación Zod)
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const bodyResult = createStudentSchema.safeParse(req.body);
      if (!bodyResult.success) {
        throw bodyResult.error;
      }

      const result = await this.service.createStudent(bodyResult.data);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  };

  // PUT /api/v1/students/:id (Actualizar parcial)
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const paramResult = studentIdSchema.safeParse(req.params);
      if (!paramResult.success) {
        throw paramResult.error;
      }

      const bodyResult = updateStudentSchema.safeParse(req.body);
      if (!bodyResult.success) {
        throw bodyResult.error;
      }

      const { id } = paramResult.data;
      const result = await this.service.updateStudent(id, bodyResult.data);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  // DELETE /api/v1/students/:id (Eliminar)
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const paramResult = studentIdSchema.safeParse(req.params);
      if (!paramResult.success) {
        throw paramResult.error;
      }

      const { id } = paramResult.data;
      const result = await this.service.deleteStudent(id);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}
