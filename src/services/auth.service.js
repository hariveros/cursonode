// src/services/auth.service.js
import UsuarioModel from "../models/Usuario.model.js";
import bcrypt from "bcryptjs";

export async function validateUserCredentials(email, plainPassword) {
  const user = await UsuarioModel.findByEmail(email);
  if (!user) return null;
  const match = await bcrypt.compare(plainPassword, user.passwordHash);
  if (!match) return null;
  // omit passwordHash
  const { passwordHash, ...rest } = user;
  return rest;
}
