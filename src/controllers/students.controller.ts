import { Request, Response } from 'express';
import { StudentService } from '../services/students.service';

export class StudentController {
  private service: StudentService;

  constructor() {
    this.service = new StudentService();
  }

  getAll = async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 5;
    const result = await this.service.getAll(page, limit);
    res.status(200).json(result);
  };

  getById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    const item = await this.service.getById(id);
    if (!item) return res.status(404).json({ error: 'Not Found', message: `Student ${id} not found` });
    res.status(200).json({ data: item });
  };

  create = async (req: Request, res: Response) => {
    const item = await this.service.create(req.body);
    res.status(201).json({ data: item });
  };

  update = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    const item = await this.service.update(id, req.body);
    if (!item) return res.status(404).json({ error: 'Not Found', message: `Student ${id} not found` });
    res.status(200).json({ data: item });
  };

  delete = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    const success = await this.service.delete(id);
    if (!success) return res.status(404).json({ error: 'Not Found', message: `Student ${id} not found` });
    res.status(204).send();
  };
}
