import { useState } from "react";

function FormularioTarea({ onAgregar }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    if (titulo.trim() === "") return;
    setEnviando(true);
    const ok = await onAgregar({ titulo, descripcion });
    setEnviando(false);
    if (ok) {
      setTitulo("");
      setDescripcion("");
    }
  }

  return (
    <form onSubmit={enviar} className="formulario">
      <input
        type="text"
        placeholder="Título de la tarea"
        aria-label="Título de la tarea"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        maxLength={100}
      />
      <textarea
        placeholder="Descripción (opcional)"
        aria-label="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />
      <button type="submit" disabled={enviando || titulo.trim() === ""}>
        {enviando ? "Agregando..." : "Agregar"}
      </button>
    </form>
  );
}

export default FormularioTarea;