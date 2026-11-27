import cursosRepository from "../repository/cursos.repository.js";

async function createCursosService(novoCursos) {
    const cursos = await cursosRepository.createCursosRepository(novoCursos);
    if (!cursos) {
        throw new Error('Erro na criação do curso!');
    }
    return cursos;
}
async function readAllcursosService(){
    return await cursosRepository.readAllcursosRepository();
}

export default {
 createCursosService,
 readAllcursosService
};   