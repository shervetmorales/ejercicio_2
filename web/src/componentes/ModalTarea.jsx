import { useState } from "react";
import Modal from "./Modal";

function ModalTarea({ tarea, onGuardar, onEliminar, onCerrar }) {
  const [titulo, setTitulo] = useState(tarea.titulo);
  const [descripcion, setDescripcion] = useState(tarea.descripcion);
  const [guardando, setGuardando] = useState(false);

  async function guardar(evento) {
    evento.preventDefault();
    if (titulo.trim() === "") return;
    setGuardando(true);
    const ok = await onGuardar(tarea.id, { titulo, descripcion });
    setGuardando(false);
    if (ok) onCerrar();
  }

  return (
    <Modal titulo="Editar tarea" onCerrar={onCerrar}>
      <form onSubmit={guardar}>
        <label htmlFor="editar-titulo">Título</label>
        <input
          id="editar-titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          maxLength={100}
          autoFocus
        />

        <label htmlFor="editar-descripcion">Descripción</label>
        <textarea
          id="editar-descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <div className="modal-acciones">
          <button
            type="button"
            className="peligro"
            onClick={() => onEliminar(tarea)}
            disabled={guardando}
          >
            Eliminar
          </button>
          <button type="button" onClick={onCerrar} disabled={guardando}>
            Cancelar
          </button>
          <button type="submit" disabled={guardando}>
            {guardando ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ModalTarea;