document.addEventListener("DOMContentLoaded", async () => {
  const tabla = document.getElementById("tablaCarreras");
  if (!tabla) return;

  async function cargar() {
    tabla.innerHTML = `<tr><td colspan="3">Cargando...</td></tr>`;

    const res = await fetch("/api/carreras/todas");
    const carreras = await res.json();

    if (!Array.isArray(carreras) || carreras.length === 0) {
      tabla.innerHTML = `<tr><td colspan="3">No hay carreras</td></tr>`;
      return;
    }

    tabla.innerHTML = "";

    carreras.forEach(c => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${c.nombre}</td>
        <td>
          <button class="btn-accion eliminar" data-id="${c.id_carrera}">
            ${c.activo ? "✖" : "↩"}
          </button>
        </td>
        <td>
          <input type="checkbox" data-id="${c.id_carrera}" ${c.activo ? "checked" : ""}>
        </td>
      `;

      tabla.appendChild(tr);
    });
  }

  // Clicks en botones o checkbox
  tabla.addEventListener("click", async (e) => {
    const btn = e.target.closest(".eliminar");
    const chk = e.target.closest("input[type='checkbox']");

    // Botón ✖ / ↩
    if (btn) {
      const id = btn.dataset.id;
      const texto = btn.textContent === "✖"
        ? "desactivar"
        : "activar";

      const ok = confirm(`¿Seguro que deseas ${texto} esta carrera?`);
      if (!ok) return;

      const url = btn.textContent === "✖"
        ? `/api/carreras/${id}/desactivar`
        : `/api/carreras/${id}/activar`;

      await fetch(url, { method: "PUT" });
      cargar();
    }

    // Checkbox
    if (chk) {
      const id = chk.dataset.id;
      const url = chk.checked
        ? `/api/carreras/${id}/activar`
        : `/api/carreras/${id}/desactivar`;

      await fetch(url, { method: "PUT" });
      cargar();
    }
  });

  cargar();
});
