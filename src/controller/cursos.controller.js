import { response } from 'express';
import cursosService from '../service/cursos.service.js';

async function createCursosController(request, response) {
 const novoCursos = request.body;  
    
 try {
    const cursos = await cursosService.createCursosService(novoCursos);
    response.status(201).send(cursos);
} catch (error) {
        response.status(400).send(error.message);
    }
}

async function findAllCursosController(requeste, response) {
    try{
        const cursos = await cursosService.findAllCursosController();
        response.status(200).send(cursos);
    }catch (error) {
        response.status(404).send( error.message);
    }
}

export default {
    createCursosController,
    findAllCursosController
}