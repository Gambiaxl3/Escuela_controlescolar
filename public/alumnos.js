document.addEventListener("DOMContentLoaded", async () => {
  const tabla = document.getElementById("tablaAlumnos");
  if (!tabla) return;

  async function cargar() {
    tabla.innerHTML = `<tr><td colspan="4">Cargando...</td></tr>`;

    try {
      const res = await fetch("/api/alumnos");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();

      if (!Array.isArray(data) || data.length === 0) {
        tabla.innerHTML = `<tr><td colspan="4">No hay alumnos registrados</td></tr>`;
        return;
      }

      tabla.innerHTML = "";
      data.forEach(a => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${a.id_alumno}</td>
          <td>${a.alumno}</td>
          <td>${a.grupo}</td>
          <td class="acciones">
            <button class="btn-accion editar" data-id="${a.id_alumno}" title="Editar">✏️</button>
            <button class="btn-accion eliminar" data-id="${a.id_alumno}" title="Eliminar">🗑</button>
          </td>
        `;
        tabla.appendChild(tr);
      });

    } catch (err) {
      console.error(err);
      tabla.innerHTML = `<tr><td colspan="4">Error cargando alumnos</td></tr>`;
    }
  }

  tabla.addEventListener("click", async (e) => {
    const btnEditar = e.target.closest(".editar");
    const btnEliminar = e.target.closest(".eliminar");

    if (btnEditar) {
      const id = btnEditar.dataset.id;
      window.location.href = `editar_alumno.html?id=${id}`;
      return;
    }

    if (btnEliminar) {
      const id = btnEliminar.dataset.id;
      const ok = confirm("¿Seguro que deseas eliminar este alumno?");
      if (!ok) return;

      try {
        const res = await fetch(`/api/alumnos/${id}`, { method: "DELETE" });
        const body = await res.json().catch(() => ({}));

        if (!res.ok) {
          alert("❌ No se pudo eliminar: " + (body.error || "Error"));
          return;
        }

        alert("✅ Alumno eliminado");
        cargar();
      } catch (err) {
        console.error(err);
        alert("❌ Error de conexión");
      }
    }
  });

  cargar();
});
