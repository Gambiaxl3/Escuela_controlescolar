document.addEventListener("DOMContentLoaded", async () => {

  const form = document.getElementById("formAlumno");
  const selGrupo = document.getElementById("grupo");

  console.log("formAlumno:", form);
  console.log("select grupo:", selGrupo);

  if (!selGrupo) {
    console.error("❌ No existe <select id='grupo'> en alumno.html");
    return;
  }

  try {
    const res = await fetch("/api/grupos");
    const grupos = await res.json();

    grupos.forEach(g => {
      const option = document.createElement("option");
      option.value = g.id_grupo;
      option.textContent = g.grupo;
      selGrupo.appendChild(option); 
    });

  } catch (err) {
    console.error("Error cargando grupos:", err);
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const alumno = {
      nombre: document.getElementById("nombre").value,
      apellido_paterno: document.getElementById("apellido_paterno").value,
      apellido_materno: document.getElementById("apellido_materno").value,
      id_grupo: selGrupo.value
    };

    const res = await fetch("/api/alumnos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alumno)
    });

    if (res.ok) {
      alert("✅ Alumno guardado");
      form.reset();
    } else {
      alert("❌ Error al guardar alumno");
    }
  });
});
