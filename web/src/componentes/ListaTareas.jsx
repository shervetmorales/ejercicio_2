const formatearFecha = (fecha) => {
  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(fecha));
};

function ListaTareas({ tareas, onSeleccionar, onAlternar }) {
  if (tareas.length === 0) {
    return <p className="vacio">No hay tareas en esta vista.</p>;
  }

  return (
    <ul className="lista">
      {tareas.map((tarea) => (
        <li
          key={tarea.id}
          className={`tarea ${tarea.completada ? "completada" : ""}`}
          onClick={() => onSeleccionar(tarea)}
        >
          <input
            type="checkbox"
            checked={tarea.completada}
            aria-label={`Marcar "${tarea.titulo}" como completada`}
            onClick={(e) => e.stopPropagation()}
            onChange={() => onAlternar(tarea.id)}
          />
          <div className="tarea-texto">
            <strong>{tarea.titulo}</strong>
            {tarea.descripcion && <p>{tarea.descripcion}</p>}
            <small className="fecha-creacion">{formatearFecha(tarea.creadaEn)}</small>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListaTareas;