// src/controllers/auth.controller.js
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { validateUserCredentials } from "../services/auth.service.js";
import { error, success } from "../utils/responses.js";

dotenv.config();

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return error(res, "email y password son obligatorios", 400);

    const user = await validateUserCredentials(email, password);
    if (!user) return error(res, "Credenciales inválidas", 401);

    const payload = { sub: user.id, email: user.email, role: user.role || "user" };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "1h" });

    return success(res, { token });
  } catch (err) {
    next(err);
  }
}
