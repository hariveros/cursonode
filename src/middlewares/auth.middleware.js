// src/middlewares/auth.middleware.js
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { error } from "../utils/responses.js";

dotenv.config();

export function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return error(res, "No autorizado - token no enviado", 401);
  }
  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // sub, email, role...
    next();
  } catch (err) {
    return error(res, "Token inválido o expirado", 401);
  }
}

// Ejemplo de role check middleware
export function authorizeRole(...allowedRoles) {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!allowedRoles.includes(role)) {
      return error(res, "Acceso denegado", 403);
    }
    next();
  };
}
