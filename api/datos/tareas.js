import { readFileSync, writeFileSync, existsSync } from "node:fs";

const ARCHIVO = new URL("./tareas.json", import.meta.url);

function cargar() {
  if (!existsSync(ARCHIVO)) return [];
  return JSON.parse(readFileSync(ARCHIVO, "utf-8"));
}

function guardar() {
  writeFileSync(ARCHIVO, JSON.stringify(tareas, null, 2));
}

let tareas = cargar();
let siguienteId = tareas.reduce((max, t) => Math.max(max, t.id), 0) + 1;

export function listar() {
  return tareas;
}

export function buscar(id) {
  return tareas.find((t) => t.id === id);
}

export function crear({ titulo, descripcion }) {
  const tarea = {
    id: siguienteId++,
    titulo,
    descripcion,
    completada: false,
    creadaEn: new Date().toISOString(),
  };
  tareas.push(tarea);
  guardar();
  return tarea;
}

export function actualizar(id, cambios) {
  const tarea = buscar(id);
  if (!tarea) return null;
  Object.assign(tarea, cambios);
  guardar();
  return tarea;
}

export function eliminar(id) {
  const existe = tareas.some((t) => t.id === id);
  if (!existe) return false;
  tareas = tareas.filter((t) => t.id !== id);
  guardar();
  return true;
}