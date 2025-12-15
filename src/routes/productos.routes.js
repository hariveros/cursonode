// src/routes/products.routes.js
import express from "express";
import * as productoController from "../controllers/producto.controller.js";
import { authenticateJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Todas las rutas de products protegidas por JWT:
router.get("/", authenticateJWT, productoController.getAll);
router.get("/:id", authenticateJWT, productoController.getById);
router.post("/create", authenticateJWT, productoController.create);
router.put("/:id", authenticateJWT, productoController.update);
router.delete("/:id", authenticateJWT, productoController.remove);

export default router;
