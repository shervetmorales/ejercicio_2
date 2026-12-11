import express from "express";
import cors from "cors";
import rutasTareas from "./rutas/tareas.js";

const app = express();
const PUERTO = process.env.PUERTO ?? 4000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.use("/tareas", rutasTareas);

app.use((req, res) => {
  res.status(404).json({ error: `No existe ${req.method} ${req.url}` });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El body no es JSON válido" });
  }
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(PUERTO, () => {
  console.log(`API corriendo en http://localhost:${PUERTO}`);
});