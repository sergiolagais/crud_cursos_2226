import cursosController from  "../controller/cursos.controller.js";

import { Router } from "express";

const cursosRouter = Router();

cursosRouter.post("/cursos", cursosController.createCursosController);

cursosRouter.get("/cursos", cursosController.readAllCursosController);

cursosRouter.delete("/cursos/:id", cursosController.deleteCursosController);

cursosRouter.put("/cursos/:id", cursosController.updateCursosController);

export default cursosRouter;