import express from "express";
import cursosRouter from "./src/route/cursos.routes.js";

const app = express();

app.use(express.json());
app.use(cursosRouter);

app.listen(3000, () => {
    console.log('Servidor ligado na porta 3000...');  
});
