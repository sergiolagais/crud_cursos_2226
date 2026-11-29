import cursosController from  "../controller/cursos.controller.js";

import { Router } from "express";

const cursosRouter = Router();

cursosRouter.post("/cursos", cursosController.createCursosController);
cursosRouter.get("/cursos", cursosController.readAllCursosController);

export default cursosRouter;