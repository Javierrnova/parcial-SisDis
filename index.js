import express from 'express';
import estudiantesRouter from './routes/estudiantes.js';

const app = express();
app.use(express.json());
app.use('/estudiantes', estudiantesRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
