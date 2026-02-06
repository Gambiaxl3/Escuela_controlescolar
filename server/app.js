const express = require("express");
const path = require("path");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
app.use(cors());
app.use(express.json());

// Servir archivos estáticos (HTML/CSS/JS)
app.use(express.static(path.join(__dirname, "..", "public")));

// Conexión MySQL (XAMPP)
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",          // XAMPP normalmente sin contraseña
  database: "control_escolar",
  waitForConnections: true,
  connectionLimit: 10,
});

// ====== API CARRERAS ======
app.get("/api/carreras", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id_carrera, nombre FROM carreras ORDER BY nombre");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener carreras", detalle: err.message });
  }
});

// ====== API GRUPOS ======
app.get("/api/grupos", async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT g.id_grupo, g.turno, g.grado, g.grupo,
             c.nombre AS carrera
      FROM grupos g
      JOIN carreras c ON c.id_carrera = g.id_carrera
      ORDER BY c.nombre, g.grado, g.turno, g.grupo
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener grupos", detalle: err.message });
  }
});

app.post("/api/grupos", async (req, res) => {
  try {
    const { id_carrera, turno, grado, grupo } = req.body;

    if (!id_carrera || !turno || !grado || !grupo) {
      return res.status(400).json({ error: "Faltan datos para crear grupo" });
    }

    const [result] = await pool.query(
      "INSERT INTO grupos (id_carrera, turno, grado, grupo) VALUES (?,?,?,?)",
      [id_carrera, turno, grado, grupo]
    );

    res.status(201).json({ ok: true, id_grupo: result.insertId });
  } catch (err) {
    res.status(500).json({ error: "Error al crear grupo", detalle: err.message });
  }
});

// ====== API ALUMNOS ======
app.get("/api/alumnos", async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT a.id_alumno,
             CONCAT(a.nombre, ' ', a.apellido_paterno, ' ', IFNULL(a.apellido_materno,'')) AS alumno,
             g.grupo
      FROM alumnos a
      JOIN grupos g ON g.id_grupo = a.id_grupo
      ORDER BY a.id_alumno DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener alumnos", detalle: err.message });
  }
});

app.post("/api/alumnos", async (req, res) => {
  try {
    const { nombre, apellido_paterno, apellido_materno, id_grupo } = req.body;

    if (!nombre || !apellido_paterno || !id_grupo) {
      return res.status(400).json({ error: "Faltan datos para registrar alumno" });
    }

    const [result] = await pool.query(
      "INSERT INTO alumnos (nombre, apellido_paterno, apellido_materno, id_grupo) VALUES (?,?,?,?)",
      [nombre, apellido_paterno, apellido_materno || null, id_grupo]
    );

    res.status(201).json({ ok: true, id_alumno: result.insertId });
  } catch (err) {
    res.status(500).json({ error: "Error al registrar alumno", detalle: err.message });
  }
});

// ====== Inicio ======
const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
