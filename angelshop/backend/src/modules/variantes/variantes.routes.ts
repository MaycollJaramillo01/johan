import { Router } from 'express';
import { listarVariantes, actualizarVariante } from './variantes.controller.js';

const router = Router();

router.get('/', listarVariantes);
router.patch('/:id', actualizarVariante);

export default router;
