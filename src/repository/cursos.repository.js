import db from '../config/database.js';

db.run(`
CREATE TABLE IF NOT EXISTS cursos (
    id_cursos   INTEGER PRIMARY KEY AUTOINCREMENT,
    nome         TEXT  NOT NULL,
    area         TEXT  NOT NULL,
    nivel        TEXT  NOT NULL,
    modalidade   TEXT  NOT NULL
)`);

function createCursosRepository(novoCursos) {
    return new Promise((resolve, reject) => {
        const { 
            nome, 
            area, 
            nivel,
            modalidade, 
       
        } = novoCursos;
       
        db.run(
            `INSERT INTO cursos(nome, area, nivel, modalidade)
            VALUES (?, ?, ?, ?)`,
            [nome, area, nivel, modalidade],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(novoCursos);
             
                    
                }
            }
        )
    });
}

function readAllCursosRepository() {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM cursos`,
            [],
            (error, rows) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(rows);
                }
            }
        );
    });
}

function deleteCursosRepository(id) {
    return new Promise((resolve, reject) => {
        db.run(
            `DELETE FROM cursos WHERE id_cursos = ?`,
            [id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        message: "cursos excluído com sucesso !"
                    });
                }
            }
        );
    });
}


function updateCursosRepository(id, cursosAlterado) {
    return new Promise((resolve, reject) => {
        const {
            nome,
            area,
            nivel,
            modalidade
        } = cursosAlterado;

        db.run(
            `UPDATE cursos
            SET nome  = ?,
                area = ?,
                nivel  = ?,
                modalidade = ?
            WHERE id_cursos = ?`,
            [nome, area, nivel, modalidade, id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(cursosAlterado);
                }
            }
        );
    });
}

export default {
    createCursosRepository,
    readAllCursosRepository,
    deleteCursosRepository,
    updateCursosRepository
}