import express from "express";
import barberosRoutes from "./routes/barberosRoutes.js";
import clientesRoutes from "./routes/clientesRoutes.js";
import serviciosRoutes from "./routes/serviciosRoutes.js";
import turnosRoutes from "./routes/turnosRoutes.js";
const app = express();

// Middlewares
app.use(express.json());

// Ruta de prueba (Health Check)
app.use("/api/barberos", barberosRoutes);
app.use("/api/clientes", clientesRoutes);
app.use("/api/servicios", serviciosRoutes);
app.use("/api/turnos", turnosRoutes);

export default app;
