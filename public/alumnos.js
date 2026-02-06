document.addEventListener("DOMContentLoaded", async () => {
const tabla = document.getElementById("tablaAlumnos");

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
          <button class="btn-accion ver" title="Ver">👁</button>
          <button class="btn-accion editar" title="Editar">✏️</button>
          <button class="btn-accion eliminar" title="Eliminar">🗑</button>
        </td>
      `;
      tabla.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    tabla.innerHTML = `<tr><td colspan="4">Error cargando alumnos. Revisa consola (F12).</td></tr>`;
  }
});
