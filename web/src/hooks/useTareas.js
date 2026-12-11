import { useEffect, useState } from "react";
import * as api from "../api";

export function useTareas() {
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .obtenerTareas()
      .then(setTareas)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  async function intentar(operacion) {
    setError("");
    try {
      await operacion();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  function agregar(datos) {
    return intentar(async () => {
      const nueva = await api.crearTarea({...datos, fechaCreacion: new Date().toISOString()});
      setTareas((previas) => [...previas, nueva]);
    });
  }

  function editar(id, datos) {
    return intentar(async () => {
      const actualizada = await api.actualizarTarea(id, datos);
      setTareas((previas) => previas.map((t) => (t.id === id ? actualizada : t)));
    });
  }

  function alternarCompletada(id) {
    return intentar(async () => {
      const actualizada = await api.completarTarea(id);
      setTareas((previas) => previas.map((t) => (t.id === id ? actualizada : t)));
    });
  }

  function eliminar(id) {
    return intentar(async () => {
      await api.eliminarTarea(id);
      setTareas((previas) => previas.filter((t) => t.id !== id));
    });
  }

  return { tareas, cargando, error, agregar, editar, alternarCompletada, eliminar };
}