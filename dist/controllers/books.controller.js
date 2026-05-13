"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookController = void 0;
const books_service_1 = require("../services/books.service");
class BookController {
    constructor() {
        this.getAll = async (req, res) => {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 5;
            const result = await this.service.getAllBooks(page, limit);
            res.status(200).json(result);
        };
        this.getById = async (req, res) => {
            const id = parseInt(req.params.id);
            const book = await this.service.getBookById(id);
            if (!book) {
                return res.status(404).json({
                    error: 'Not Found',
                    message: `Book with id ${id} not found`,
                });
            }
            res.status(200).json({ data: book });
        };
        this.create = async (req, res) => {
            const book = await this.service.createBook(req.body);
            res.status(201).json({ data: book });
        };
        this.update = async (req, res) => {
            const id = parseInt(req.params.id);
            const book = await this.service.updateBook(id, req.body);
            if (!book) {
                return res.status(404).json({
                    error: 'Not Found',
                    message: `Book with id ${id} not found`,
                });
            }
            res.status(200).json({ data: book });
        };
        this.delete = async (req, res) => {
            const id = parseInt(req.params.id);
            const success = await this.service.deleteBook(id);
            if (!success) {
                return res.status(404).json({
                    error: 'Not Found',
                    message: `Book with id ${id} not found`,
                });
            }
            res.status(204).send();
        };
        this.service = new books_service_1.BookService();
    }
}
exports.BookController = BookController;
