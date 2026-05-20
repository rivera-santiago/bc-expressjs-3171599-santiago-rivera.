import { Router } from 'express';
import { StudentsController } from '../controllers/students.controller';

const router = Router();
const controller = new StudentsController();

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
