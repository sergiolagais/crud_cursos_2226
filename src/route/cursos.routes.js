import { Router } from 'express';
import cursosController from '../controller/cursos.controller.js';

const cursosRouter = Router();

cursosRouter.post('/cursos', cursosController.createCursosController);

cursosRouter.get('/cursos', cursosController.readAllcursosController);

export default cursosRouter;