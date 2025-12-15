// index.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import productsRouter from "./src/routes/productos.routes.js";
import authRouter from "./src/routes/auth.routes.js";
import { notFoundHandler, globalErrorHandler } from "./src/middlewares/error.middleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Rutas
app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);

// Ruta raíz
app.get("/", (req, res) => {
  res.json({ ok: true, message: "API Products - up" });
});

// Manejo rutas desconocidas (404)
app.use(notFoundHandler);

// Middleware de manejo de errores (centralizado)
app.use(globalErrorHandler);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
