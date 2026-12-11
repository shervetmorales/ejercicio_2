
const OPCIONES = [
  { valor: "todas", etiqueta: "Todas" },
  { valor: "pendientes", etiqueta: "Pendientes" },
  { valor: "completadas", etiqueta: "Completadas" },
];

function Filtros({
  filtro,
  onCambiar,
  pendientes,
  total,
  busqueda,
  onBuscar,
}) {
  return (
    <div className="filtros">
      <input
        type="text"
        placeholder="Buscar tarea..."
        value={busqueda}
        onChange={(e) => onBuscar(e.target.value)}
      />

      <div className="filtros-botones">
        {OPCIONES.map((opcion) => (
          <button
            key={opcion.valor}
            type="button"
            className={filtro === opcion.valor ? "activo" : ""}
            onClick={() => onCambiar(opcion.valor)}
          >
            {opcion.etiqueta}
          </button>
        ))}
      </div>

      <span className="contador">
        {pendientes} de {total} pendientes
      </span>
    </div>
  );
}

export default Filtros;