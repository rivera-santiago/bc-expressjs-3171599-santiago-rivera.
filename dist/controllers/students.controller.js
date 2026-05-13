"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentController = void 0;
const students_service_1 = require("../services/students.service");
class StudentController {
    constructor() {
        this.getAll = async (req, res) => {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 5;
            const result = await this.service.getAll(page, limit);
            res.status(200).json(result);
        };
        this.getById = async (req, res) => {
            const id = parseInt(req.params.id);
            const item = await this.service.getById(id);
            if (!item)
                return res.status(404).json({ error: 'Not Found', message: `Student ${id} not found` });
            res.status(200).json({ data: item });
        };
        this.create = async (req, res) => {
            const item = await this.service.create(req.body);
            res.status(201).json({ data: item });
        };
        this.update = async (req, res) => {
            const id = parseInt(req.params.id);
            const item = await this.service.update(id, req.body);
            if (!item)
                return res.status(404).json({ error: 'Not Found', message: `Student ${id} not found` });
            res.status(200).json({ data: item });
        };
        this.delete = async (req, res) => {
            const id = parseInt(req.params.id);
            const success = await this.service.delete(id);
            if (!success)
                return res.status(404).json({ error: 'Not Found', message: `Student ${id} not found` });
            res.status(204).send();
        };
        this.service = new students_service_1.StudentService();
    }
}
exports.StudentController = StudentController;
