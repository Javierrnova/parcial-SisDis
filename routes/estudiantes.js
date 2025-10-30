import express from 'express';
import { openDb } from '../db.js';

const router = express.Router();

// Crear tabla 
const initDb = async () => {
  const db = await openDb();
  await db.exec(`CREATE TABLE IF NOT EXISTS estudiantes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    edad INTEGER,
    promedio REAL,
    semestre INTEGER
  )`);
};
initDb();

// POST - Agregar estudiante
router.post('/', async (req, res) => {
  const { nombre, edad, promedio, semestre } = req.body;
  const db = await openDb();
  await db.run('INSERT INTO estudiantes (nombre, edad, promedio, semestre) VALUES (?, ?, ?, ?)', [nombre, edad, promedio, semestre]);
  res.json({ message: 'Estudiante agregado correctamente' });
});

// GET - Todos los estudiantes
router.get('/', async (req, res) => {
  const db = await openDb();
  const estudiantes = await db.all('SELECT * FROM estudiantes');
  res.json(estudiantes);
});

// GET - Buscar por ID
router.get('/:id', async (req, res) => {
  const db = await openDb();
  const estudiante = await db.get('SELECT * FROM estudiantes WHERE id = ?', [req.params.id]);
  estudiante ? res.json(estudiante) : res.status(404).json({ error: 'No encontrado' });
});

// GET - Filtrar por edad mayor a un valor
router.get('/filtro/edad/:valor', async (req, res) => {
  const db = await openDb();
  const datos = await db.all('SELECT * FROM estudiantes WHERE edad > ?', [req.params.valor]);
  res.json(datos);
});

// GET - Agrupar por semestre y obtener promedio general
router.get('/agrupado/promedio', async (req, res) => {
  const db = await openDb();
  const resultado = await db.all('SELECT semestre, AVG(promedio) as promedio_general FROM estudiantes GROUP BY semestre');
  res.json(resultado);
});

// DELETE - Eliminar por ID
router.delete('/:id', async (req, res) => {
  const db = await openDb();
  await db.run('DELETE FROM estudiantes WHERE id = ?', [req.params.id]);
  res.json({ message: 'Estudiante eliminado' });
});

export default router;
