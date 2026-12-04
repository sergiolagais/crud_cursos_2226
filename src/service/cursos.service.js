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


async function deleteCursosService(id) {
    const mensagemRetorno = await cursosRepository.deleteCursosRepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar curso!");
    }

     return mensagemRetorno;

}
 
async function updateCursosService(id, cursosAlterado) {

    const cursosRetorno = await cursosRepository.updateCursosRepository(id, cursosAlterado);

    if (!cursosRetorno) {
        throw new Error("Erro ao atualizar o curso!");
    }

    return cursosRetorno;
}

export default {
  createCursosService,
  readAllCursosService,
  deleteCursosService,
  updateCursosService
}
