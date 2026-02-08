const express = require("express");
const path = require("path");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 

// Servir archivos estáticos (HTML/CSS/JS)
app.use(express.static(path.join(__dirname, "..", "public")));

// Conexión MySQL (XAMPP)
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",         
  database: "control_escolar",
  waitForConnections: true,
  connectionLimit: 10,
});

app.get("/api/carreras", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id_carrera, nombre, siglas FROM carreras WHERE activo=1 ORDER BY nombre"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener carreras", detalle: err.message });
  }
});



app.post("/api/carreras", async (req, res) => {
  try {
    const { nombre } = req.body;

    if (!nombre) {
      return res.status(400).json({ error: "Nombre requerido" });
    }

    const [r] = await pool.query(
      "INSERT INTO carreras (nombre, activo) VALUES (?,1)",
      [nombre]
    );

    res.status(201).json({ ok: true, id_carrera: r.insertId });
  } catch (err) {
    res.status(500).json({ error: "Error al registrar carrera", detalle: err.message });
  }
});

app.get("/api/grupos", async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT g.id_grupo, g.id_carrera, g.turno, g.grado, g.grupo,
             c.nombre AS carrera
      FROM grupos g
      JOIN carreras c ON c.id_carrera = g.id_carrera
      WHERE c.activo = 1
      ORDER BY c.nombre, g.grado, g.turno, g.grupo
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener grupos", detalle: err.message });
  }
});


app.post("/api/grupos", async (req, res) => {
  try {
    let { id_carrera } = req.body;
    id_carrera = Number(id_carrera);

    if (!id_carrera) {
      return res.status(400).json({ error: "Falta id_carrera" });
    }

    const [car] = await pool.query(
  "SELECT siglas FROM carreras WHERE id_carrera=? AND activo=1",
  [id_carrera]
);
if (car.length === 0) {
  return res.status(400).json({ error: "Carrera desactivada o no existe" });
}


    if (car.length === 0) {
      return res.status(400).json({ error: "Carrera no encontrada o desactivada" });
    }

    const siglas = car[0].siglas.toUpperCase();



    const [rows] = await pool.query(
      "SELECT COUNT(*) AS total FROM grupos WHERE id_carrera=?",
      [id_carrera]
    );

    const consecutivo = String(rows[0].total + 101); 
    const grupo = `${siglas}-${consecutivo}`; 

    // 3) insertar
    const [result] = await pool.query(
      "INSERT INTO grupos (id_carrera, turno, grado, grupo) VALUES (?,?,?,?)",
      [id_carrera, 'Matutino', 1, grupo] 
    );

    res.status(201).json({ ok: true, id_grupo: result.insertId, grupo });

  } catch (err) {
    res.status(500).json({ error: "Error al crear grupo", detalle: err.message });
  }
});

app.put("/api/carreras/:id/desactivar", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [r] = await pool.query(
      "UPDATE carreras SET activo=0 WHERE id_carrera=?",
      [id]
    );

    if (r.affectedRows === 0) {
      return res.status(404).json({ error: "Carrera no encontrada" });
    }

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Error al desactivar carrera", detalle: err.message });
  }
});

app.put("/api/carreras/:id/activar", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [r] = await pool.query(
      "UPDATE carreras SET activo=1 WHERE id_carrera=?",
      [id]
    );

    if (r.affectedRows === 0) {
      return res.status(404).json({ error: "Carrera no encontrada" });
    }

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Error al activar carrera", detalle: err.message });
  }
});

app.get("/api/carreras/todas", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id_carrera, nombre, siglas, activo FROM carreras ORDER BY nombre"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener carreras", detalle: err.message });
  }
});



app.get("/api/grupos/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [rows] = await pool.query(
      "SELECT id_grupo, id_carrera, turno, grado, grupo FROM grupos WHERE id_grupo=?",
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Grupo no encontrado" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener grupo", detalle: err.message });
  }
});

app.put("/api/grupos/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    let { id_carrera, turno, grado } = req.body;

    id_carrera = Number(id_carrera);
    grado = Number(grado);

    if (!id_carrera || !turno || !grado) {
      return res.status(400).json({ error: "Faltan datos (id_carrera, turno, grado)" });
    }
    if (turno !== "Matutino" && turno !== "Vespertino") {
      return res.status(400).json({ error: "Turno inválido" });
    }

    // siglas
    const [car] = await pool.query(
      "SELECT siglas FROM carreras WHERE id_carrera=? AND activo=1",
      [id_carrera]
    );
    if (car.length === 0) return res.status(400).json({ error: "Carrera inválida o desactivada" });

    const siglas = String(car[0].siglas).toUpperCase();
    const letra = turno === "Matutino" ? "M" : "V";

    const [cnt] = await pool.query(
      "SELECT COUNT(*) AS total FROM grupos WHERE id_carrera=? AND grado=? AND turno=? AND id_grupo<>?",
      [id_carrera, grado, turno, id]
    );
    const consecutivo = String(cnt[0].total + 1).padStart(2, "0");
    const grupo = `${siglas}${grado}${consecutivo}-${letra}`;

    const [r] = await pool.query(
      "UPDATE grupos SET id_carrera=?, turno=?, grado=?, grupo=? WHERE id_grupo=?",
      [id_carrera, turno, grado, grupo, id]
    );

    if (r.affectedRows === 0) return res.status(404).json({ error: "Grupo no encontrado" });

    res.json({ ok: true, grupo });
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar grupo", detalle: err.message });
  }
});

app.delete("/api/grupos/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [r] = await pool.query("DELETE FROM grupos WHERE id_grupo=?", [id]);
    if (r.affectedRows === 0) return res.status(404).json({ error: "Grupo no encontrado" });
    res.json({ ok: true });
  } catch (err) {
    // Si falla por FK (alumnos asignados), avisa claro
    res.status(500).json({ error: "No se puede eliminar: hay alumnos asignados", detalle: err.message });
  }
});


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

app.get("/api/alumnos/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [rows] = await pool.query(
      "SELECT id_alumno, nombre, apellido_paterno, apellido_materno, id_grupo FROM alumnos WHERE id_alumno=?",
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Alumno no encontrado" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener alumno", detalle: err.message });
  }
});

app.put("/api/alumnos/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nombre, apellido_paterno, apellido_materno, id_grupo } = req.body;

    if (!nombre || !apellido_paterno || !id_grupo) {
      return res.status(400).json({ error: "Faltan datos" });
    }

    const [r] = await pool.query(
      "UPDATE alumnos SET nombre=?, apellido_paterno=?, apellido_materno=?, id_grupo=? WHERE id_alumno=?",
      [nombre, apellido_paterno, apellido_materno || null, id_grupo, id]
    );

    if (r.affectedRows === 0) return res.status(404).json({ error: "Alumno no encontrado" });

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar alumno", detalle: err.message });
  }
});

app.delete("/api/alumnos/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [r] = await pool.query("DELETE FROM alumnos WHERE id_alumno=?", [id]);
    if (r.affectedRows === 0) return res.status(404).json({ error: "Alumno no encontrado" });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Error al eliminar alumno", detalle: err.message });
  }
});


app.put("/api/carreras/:id/desactivar", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [r] = await pool.query("UPDATE carreras SET activo=0 WHERE id_carrera=?", [id]);
    if (r.affectedRows === 0) return res.status(404).json({ error: "Carrera no encontrada" });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Error al desactivar carrera", detalle: err.message });
  }
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
