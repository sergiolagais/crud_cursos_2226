import { response } from 'express';
import cursosService from '../service/cursos.service.js';

async function createCursosController(request, response) {
 
    const novoCurso = request.body;  
    
 try {
    const curso = await cursosService.createCursosService(novoCurso);
    response.status(201).send(curso);
} catch (error) {
        response.status(400).send(error.message);
    }
}

async function readAllCursosController(request, response) {
   
    try{
        
        const cursos = await cursosService.readAllCursosService();
        response.status(200).send(cursos);
    
    }catch (error) {
        response.status(404).send( error.message);
    }
}

async function deleteCursosController(request, response) {
    
    const {id} = request.params;

    try {
        const retorno = await cursosService.deleteCursosService(id);
        response.status(200).send(retorno);
    } catch(error) {
        response.status(400).send(error.message);
    }
}

async function updateCursosController(request, response) {
    const {id} = request.params;
    const cursosAlterado = request.body;

    try {
        const cursosRetorno = await cursosService.updateCursosService(id, cursosAlterado);

        response.status(200).send(cursosRetorno);
    } catch(error) {
        response.status(400).send(error.message);
    }

}

export default {
    
    createCursosController,
    readAllCursosController,
    deleteCursosController,
    updateCursosController
    
}