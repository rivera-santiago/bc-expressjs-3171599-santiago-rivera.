import express from 'express';
import cors from 'cors';
import studentRoutes from './routes/students.routes';

const app = express();

app.use(cors());
app.use(express.json());

// Dominio: Empresa de Transporte Escolar
app.use('/api/v1/students', studentRoutes);

// Otros recursos del dominio (Stubs/Placeholders)
app.use('/api/v1/vehicles', (req, res) => res.json({ message: 'Vehicles resource pending' }));
app.use('/api/v1/drivers', (req, res) => res.json({ message: 'Drivers resource pending' }));
app.use('/api/v1/routes', (req, res) => res.json({ message: 'Transport Routes resource pending' }));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', domain: 'School Transport API' });
});

export default app;
