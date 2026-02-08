document.addEventListener("DOMContentLoaded", async () => {
  const form = document.getElementById("formGrupo");
  const selCarrera = document.getElementById("carrera");
  const selTurno = document.getElementById("turno");
  const selGrado = document.getElementById("grado");
  const inpGrupo = document.getElementById("grupo");

  if (!form || !selCarrera || !selTurno || !selGrado || !inpGrupo) {
    console.error("Faltan IDs: formGrupo, carrera, turno, grado, grupo");
    return;
  }

  const resCarreras = await fetch("/api/carreras");
  const carreras = await resCarreras.json();

  selCarrera.innerHTML = `<option value="">Selecciona una carrera</option>`;
  carreras.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id_carrera;
    opt.textContent = c.nombre;
    opt.dataset.siglas = (c.siglas || "").toUpperCase();
    selCarrera.appendChild(opt);
  });

  async function generarGrupoVista() {
    const id_carrera = Number(selCarrera.value);
    const turno = selTurno.value;
    const grado = Number(selGrado.value);

    if (!id_carrera || !turno || !grado) {
      inpGrupo.value = "";
      return;
    }

    const siglas = selCarrera.options[selCarrera.selectedIndex].dataset.siglas;
    const letraTurno = turno === "Matutino" ? "M" : "V";

document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");

  if (!id) {
    alert("Falta el id del grupo");
    location.href = "grupos.html";
    return;
  }

  const form = document.getElementById("formEditarGrupo");
  const selCarrera = document.getElementById("carrera");
  const selTurno = document.getElementById("turno");
  const selGrado = document.getElementById("grado");
  const inpGrupo = document.getElementById("grupo");

  // Cargar carreras
  const resCarr = await fetch("/api/carreras");
  const carreras = await resCarr.json();
  selCarrera.innerHTML = `<option value="">Selecciona una carrera</option>`;
  carreras.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id_carrera;
    opt.textContent = c.nombre;
    selCarrera.appendChild(opt);
  });

  // Cargar grupo
  const resGrupo = await fetch(`/api/grupos/${id}`);
  if (!resGrupo.ok) {
    alert("Grupo no encontrado");
    location.href = "grupos.html";
    return;
  }
  const g = await resGrupo.json();

  selCarrera.value = String(g.id_carrera);
  selTurno.value = g.turno;
  selGrado.value = String(g.grado);
  inpGrupo.value = g.grupo;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      id_carrera: Number(selCarrera.value),
      turno: selTurno.value,
      grado: Number(selGrado.value)
    };

    const res = await fetch(`/api/grupos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const body = await res.json().catch(() => ({}));

    if (!res.ok) {
      alert("❌ No se pudo guardar: " + (body.error || "Error"));
      return;
    }

    alert("✅ Grupo actualizado: " + (body.grupo || ""));
    location.href = "grupos.html";
  });
});
    const res = await fetch("/api/grupos");
    const grupos = await res.json();

    const total = Array.isArray(grupos)
      ? grupos.filter(g =>
          Number(g.id_carrera) === id_carrera &&
          Number(g.grado) === grado &&
          g.turno === turno
        ).length
      : 0;

    const consecutivo = String(total + 1).padStart(2, "0");
    inpGrupo.value = `${siglas}${grado}${consecutivo}-${letraTurno}`;
  }

  selCarrera.addEventListener("change", generarGrupoVista);
  selTurno.addEventListener("change", generarGrupoVista);
  selGrado.addEventListener("change", generarGrupoVista);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      id_carrera: Number(selCarrera.value),
      turno: selTurno.value,
      grado: Number(selGrado.value)
    };

    if (!payload.id_carrera || !payload.turno || !payload.grado) {
      alert("Completa carrera, turno y grado.");
      return;
    }

    const res = await fetch("/api/grupos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const body = await res.json().catch(() => ({}));

    if (!res.ok) {
      alert("❌ No se guardó: " + (body.error || "Error"));
      return;
    }

    alert("✅ Grupo guardado: " + body.grupo);
    form.reset();
    inpGrupo.value = "";
  });
});
