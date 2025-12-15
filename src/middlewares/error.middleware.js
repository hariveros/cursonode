// src/middlewares/error.middleware.js
export function notFoundHandler(req, res, next) {
  res.status(404).json({ ok: false, message: "Ruta no encontrada" });
}

export function globalErrorHandler(err, req, res, next) {
  console.error("ERROR:", err);
  const status = err.status || 500;
  const message = err.message || "Error interno del servidor";
  res.status(status).json({ ok: false, message });
}
