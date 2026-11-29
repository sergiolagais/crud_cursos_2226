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
            `INSERT INTO cursos (nome, area, nivel,modalidade)
            VALUES (?, ?, ?, ?)`,
            [nome, area, nivel, modalidade],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({id: this.lastID,
                        novoCursos
                    });
                }
            }
        )
    });
}

function findAllCursosRepository() {
    return new Promise((resolve,reject) =>{
        db.all(`SELECT * FROM cursos`, [], (error,rows) =>{
            if (error) {
                reject(console.error()
                );
            }else {
                resolve(rows);
            }
        });
    });
}

export default {
    createCursosRepository,
    findAllCursosRepository
};  