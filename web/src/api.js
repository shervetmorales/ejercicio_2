const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

async function manejarRespuesta(respuesta) {
  if (!respuesta.ok) {
    const data = await respuesta.json().catch(() => ({}));
    throw new Error(data.error ?? `Error ${respuesta.status}`);
  }
  if (respuesta.status === 204) return null;
  return respuesta.json();
}

function peticion(ruta, metodo = "GET", body) {
  return fetch(`${BASE_URL}${ruta}`, {
    method: metodo,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  }).then(manejarRespuesta);
}

export const obtenerTareas = () => peticion("/tareas");
export const crearTarea = (datos) => peticion("/tareas", "POST", datos);
export const actualizarTarea = (id, datos) => peticion(`/tareas/${id}`, "PUT", datos);
export const completarTarea = (id) => peticion(`/tareas/${id}/completar`, "PATCH");
export const eliminarTarea = (id) => peticion(`/tareas/${id}`, "DELETE");