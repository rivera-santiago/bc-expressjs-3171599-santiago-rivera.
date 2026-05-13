"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookRepository = void 0;
class BookRepository {
    constructor() {
        this.books = [
            {
                id: 1,
                title: 'Cien años de soledad',
                author: 'Gabriel García Márquez',
                isbn: '978-0307474728',
                available: true,
                createdAt: new Date().toISOString(),
            },
            {
                id: 2,
                title: '1984',
                author: 'George Orwell',
                isbn: '978-0451524935',
                available: true,
                createdAt: new Date().toISOString(),
            },
        ];
    }
    async findAll(page, limit) {
        const start = (page - 1) * limit;
        const end = start + limit;
        // Return defensive copies
        const data = this.books.slice(start, end).map(book => ({ ...book }));
        return { data, total: this.books.length };
    }
    async findById(id) {
        const book = this.books.find(b => b.id === id);
        return book ? { ...book } : null;
    }
    async create(dto) {
        const newBook = {
            id: this.books.length > 0 ? Math.max(...this.books.map(b => b.id)) + 1 : 1,
            ...dto,
            available: dto.available ?? true,
            createdAt: new Date().toISOString(),
        };
        this.books.push(newBook);
        return { ...newBook };
    }
    async update(id, dto) {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1)
            return null;
        this.books[index] = {
            ...this.books[index],
            ...dto,
        };
        return { ...this.books[index] };
    }
    async delete(id) {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1)
            return false;
        this.books.splice(index, 1);
        return true;
    }
}
exports.BookRepository = BookRepository;
