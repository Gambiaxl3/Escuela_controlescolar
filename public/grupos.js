document.addEventListener("DOMContentLoaded", async () => {
  const tabla = document.getElementById("tablaGrupos");
  if (!tabla) return;

  async function cargar() {
    tabla.innerHTML = `<tr><td colspan="6">Cargando...</td></tr>`;

    try {
      const res = await fetch("/api/grupos");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();

      if (!Array.isArray(data) || data.length === 0) {
        tabla.innerHTML = `<tr><td colspan="6">No hay grupos registrados</td></tr>`;
        return;
      }

      tabla.innerHTML = "";
      data.forEach(g => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${g.id_grupo}</td>
          <td>${g.carrera}</td>
          <td>${g.turno}</td>
          <td>${g.grado}</td>
          <td>${g.grupo}</td>
          <td class="acciones">
            <button class="btn-accion editar" data-id="${g.id_grupo}" title="Editar">✏️</button>
            <button class="btn-accion eliminar" data-id="${g.id_grupo}" title="Eliminar">🗑</button>
          </td>
        `;
        tabla.appendChild(tr);
      });
    } catch (err) {
      console.error(err);
      tabla.innerHTML = `<tr><td colspan="6">Error cargando grupos</td></tr>`;
    }
  }

  tabla.addEventListener("click", async (e) => {
    const btnEditar = e.target.closest(".editar");
    const btnEliminar = e.target.closest(".eliminar");

    if (btnEditar) {
      const id = btnEditar.dataset.id;
      location.href = `editar_grupo.html?id=${id}`;
      return;
    }

    if (btnEliminar) {
      const id = btnEliminar.dataset.id;
      const ok = confirm("¿Seguro que deseas eliminar este grupo?");
      if (!ok) return;

      try {
        const res = await fetch(`/api/grupos/${id}`, { method: "DELETE" });
        const body = await res.json().catch(() => ({}));

        if (!res.ok) {
          alert("❌ No se pudo eliminar: " + (body.error || "Error"));
          return;
        }

        alert("✅ Grupo eliminado");
        cargar();
      } catch (err) {
        console.error(err);
        alert("❌ Error de conexión");
      }
    }
  });

  cargar();
});
