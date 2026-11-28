import cursosService from '../service/cursos.service.js';
import { response } from 'express';

async function createCursosController(req, res) {
   
    try {
        const novoCursos = req.body;
        const cursos = await cursosService.createCursosService(novoCursos);
        response.status(201).json(cursos);
    } catch (error) {
        response.status(400).json(error.message);
    }
}

async function readAllcursosController(req, res) {
    try{
        const cursos = await cursosService.readAllcursosController();
        res.status(200).json(cursos);
    }catch (error) {
        res.status(error.status || 500).json({error: error.message});
    }
}

export default {
    createCursosController,
    readAllcursosController
}