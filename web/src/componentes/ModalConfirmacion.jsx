import Modal from "./Modal";

function ModalConfirmar({ mensaje, onConfirmar, onCancelar }) {
  return (
    <Modal titulo="Confirmar" onCerrar={onCancelar}>
      <p>{mensaje}</p>
      <div className="modal-acciones">
        <button type="button" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="button" className="peligro" onClick={onConfirmar} autoFocus>
          Sí, eliminar
        </button>
      </div>
    </Modal>
  );
}

export default ModalConfirmar;