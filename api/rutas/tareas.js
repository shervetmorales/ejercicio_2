import { Router } from "express";
import * as datos from "../datos/tareas.js";

const router = Router();

function validarTarea(req, res, next) {
  const { titulo, descripcion } = req.body;

  if (typeof titulo !== "string" || titulo.trim() === "") {
    return res.status(400).json({ error: "El título es obligatorio" });
  }
  if (titulo.trim().length > 100) {
    return res.status(400).json({ error: "El título no puede pasar de 100 caracteres" });
  }

  req.tareaValidada = {
    titulo: titulo.trim(),
    descripcion: String(descripcion ?? "").trim(),
  };
  next();
}

function buscarTarea(req, res, next) {
  const id = Number(req.params.id);
  const tarea = datos.buscar(id);
  if (!tarea) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }
  req.tarea = tarea;
  next();
}

router.get("/", (req, res) => {
  res.json(datos.listar());
});

router.post("/", validarTarea, (req, res) => {
  const nueva = datos.crear(req.tareaValidada);
  res.status(201).json(nueva);
});

router.put("/:id", buscarTarea, validarTarea, (req, res) => {
  const actualizada = datos.actualizar(req.tarea.id, req.tareaValidada);
  res.json(actualizada);
});

router.patch("/:id/completar", buscarTarea, (req, res) => {
  const actualizada = datos.actualizar(req.tarea.id, {
    completada: !req.tarea.completada,
  });
  res.json(actualizada);
});

router.delete("/:id", buscarTarea, (req, res) => {
  datos.eliminar(req.tarea.id);
  res.status(204).send();
});

export default router;