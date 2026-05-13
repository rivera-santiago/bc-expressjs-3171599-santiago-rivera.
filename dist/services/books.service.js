"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookService = void 0;
const books_repository_1 = require("../repositories/books.repository");
class BookService {
    constructor() {
        this.repository = new books_repository_1.BookRepository();
    }
    async getAllBooks(page = 1, limit = 10) {
        // Business Logic: Ensure page and limit are positive
        const validPage = Math.max(1, page);
        const validLimit = Math.max(1, limit);
        const { data, total } = await this.repository.findAll(validPage, validLimit);
        return {
            data,
            total,
            page: validPage,
            limit: validLimit,
        };
    }
    async getBookById(id) {
        return await this.repository.findById(id);
    }
    async createBook(dto) {
        // Business Logic: ISBN validation could go here
        return await this.repository.create(dto);
    }
    async updateBook(id, dto) {
        return await this.repository.update(id, dto);
    }
    async deleteBook(id) {
        return await this.repository.delete(id);
    }
}
exports.BookService = BookService;
