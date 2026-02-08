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

  const resCarr = await fetch("/api/carreras");
  const carreras = await resCarr.json();
  selCarrera.innerHTML = `<option value="">Selecciona una carrera</option>`;
  carreras.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id_carrera;
    opt.textContent = c.nombre;
    selCarrera.appendChild(opt);
  });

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
