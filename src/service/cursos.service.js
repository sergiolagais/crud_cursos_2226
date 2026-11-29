import cursosRepository from "../repository/cursos.repository.js";

async function createCursosService(novoCurso) {
    const cursoSalvo = await cursosRepository.createCursosRepository(novoCurso);
    
    if (!cursoSalvo) {
        throw new Error("Erro na criação do curso!");
    }
    return cursoSalvo;
}
async function readAllCursosService(){
    const Cursos = await cursosRepository.readAllCursosRepository();
    
    return Cursos;
}

export default {
 createCursosService,
 readAllCursosService
}  