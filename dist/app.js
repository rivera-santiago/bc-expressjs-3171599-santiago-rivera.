"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const students_routes_1 = __importDefault(require("./routes/students.routes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Dominio: Empresa de Transporte Escolar
app.use('/api/v1/students', students_routes_1.default);
// Otros recursos del dominio (Stubs/Placeholders)
app.use('/api/v1/vehicles', (req, res) => res.json({ message: 'Vehicles resource pending' }));
app.use('/api/v1/drivers', (req, res) => res.json({ message: 'Drivers resource pending' }));
app.use('/api/v1/routes', (req, res) => res.json({ message: 'Transport Routes resource pending' }));
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', domain: 'School Transport API' });
});
exports.default = app;
