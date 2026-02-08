document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");

  if (!id) {
    alert("Falta el id del alumno");
    location.href = "alumnos.html";
    return;
  }

  const form = document.getElementById("formEditarAlumno");
  const inpNombre = document.getElementById("nombre");
  const inpAP = document.getElementById("ap");
  const inpAM = document.getElementById("am");
  const selGrupo = document.getElementById("grupo");

  const resGrupos = await fetch("/api/grupos");
  const grupos = await resGrupos.json();

  selGrupo.innerHTML = `<option value="">Selecciona un grupo</option>`;
  grupos.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g.id_grupo;
    opt.textContent = `${g.grupo} - ${g.carrera}`;
    selGrupo.appendChild(opt);
  });

  const resAlumno = await fetch(`/api/alumnos/${id}`);
  if (!resAlumno.ok) {
    alert("Alumno no encontrado");
    location.href = "alumnos.html";
    return;
  }

  const a = await resAlumno.json();
  inpNombre.value = a.nombre;
  inpAP.value = a.apellido_paterno;
  inpAM.value = a.apellido_materno || "";
  selGrupo.value = String(a.id_grupo);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      nombre: inpNombre.value.trim(),
      apellido_paterno: inpAP.value.trim(),
      apellido_materno: inpAM.value.trim(),
      id_grupo: Number(selGrupo.value)
    };

    const res = await fetch(`/api/alumnos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert("❌ No se pudo guardar: " + (body.error || "Error"));
      return;
    }

    alert("✅ Cambios guardados");
    location.href = "alumnos.html";
  });
});
