import { useState, useEffect } from "react";
import { useTareas } from "./hooks/useTareas";
import FormularioTarea from "./componentes/FormularioTareas";
import ListaTareas from "./componentes/ListaTareas";
import Filtros from "./componentes/Filtros";
import ModalTarea from "./componentes/ModalTarea";
import ModalConfirmar from "./componentes/ModalConfirmacion";

function App() {
  const { tareas, cargando, error, agregar, editar, alternarCompletada, eliminar } = useTareas();
  const [filtro, setFiltro] = useState(() => { return localStorage.getItem("filtro") || "todas";});
  const [tareaSeleccionada, setTareaSeleccionada] = useState(null);
  const [tareaAEliminar, setTareaAEliminar] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    localStorage.setItem("filtro", filtro);
  }, [filtro]);

  const tareasVisibles = tareas
    .filter((t) => {
      const coincideFiltro =
        filtro === "todas" ||
        (filtro === "pendientes" && !t.completada) ||
        (filtro === "completadas" && t.completada);

      const coincideBusqueda = t.titulo
        .toLowerCase()
        .includes(busqueda.toLowerCase());

      return coincideFiltro && coincideBusqueda;
    })
    .sort((a, b) => {
      if (a.completada !== b.completada) {
        return a.completada ? 1 : -1;
      }

    return new Date(a.creadaEn) - new Date(b.creadaEn);
  });


  const pendientes = tareas.filter((t) => !t.completada).length;

  function pedirConfirmacion(tarea) {
    setTareaSeleccionada(null);
    setTareaAEliminar(tarea);
  }

  async function confirmarEliminar() {
    await eliminar(tareaAEliminar.id);
    setTareaAEliminar(null);
  }

  return (
    <main className="contenedor">
      <h1>Mis tareas</h1>

      <FormularioTarea onAgregar={agregar} />

      {error && <p className="error">{error}</p>}

      {cargando ? (
        <p className="cargando">Cargando tareas...</p>
      ) : (
        <>
          <Filtros
            filtro={filtro}
            onCambiar={setFiltro}
            pendientes={pendientes}
            total={tareas.length}
            busqueda={busqueda}
            onBuscar={setBusqueda}
          />
          <ListaTareas
            tareas={tareasVisibles}
            onSeleccionar={setTareaSeleccionada}
            onAlternar={alternarCompletada}
          />
        </>
      )}

      {tareaSeleccionada && (
        <ModalTarea
          key={tareaSeleccionada.id}
          tarea={tareaSeleccionada}
          onGuardar={editar}
          onEliminar={pedirConfirmacion}
          onCerrar={() => setTareaSeleccionada(null)}
        />
      )}

      {tareaAEliminar && (
        <ModalConfirmar
          mensaje={`¿Eliminar "${tareaAEliminar.titulo}"? Esta acción no se puede deshacer.`}
          onConfirmar={confirmarEliminar}
          onCancelar={() => setTareaAEliminar(null)}
        />
      )}
    </main>
  );
}

export default App;