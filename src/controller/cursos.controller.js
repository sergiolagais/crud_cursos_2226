import cursosService from '../service/cursos.service.js';
import { response } from 'express';

async function createCursosController(request, response) {
    const novoCursos = request.body;
    try {
        const cursos = await cursosService.createCursosService(novoCursos);
        response.status(201).send(cursos);
    } catch (error) {
        response.status(400).send(error.message);
    }
}

export default {
    createCursosController
}