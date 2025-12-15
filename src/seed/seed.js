// src/seed/seed.js
import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import { db } from "../config/firebase.js";

async function seed() {
  // crear product ejemplo
  const productoCol = db.collection("productos");
  const usuarioCol = db.collection("usuarios");

  const ProductoInicial = {
    nombre: "Primer producto", // cambiar en produccion
    descripcion: "Un producto creado por seed",
    precio: 199.99,
    moneda: "ARS",
    stock: 10,
    createdAt: new Date().toISOString()
  };

  const pRef = await productoCol.add(ProductoInicial);
  console.log("Producto creado:", pRef.id);

  // crear usuario ejemplo
  const email = "admin@ejemplo.com";
  const password = "admin123"; // cambiar en produccion
  const passwordHash = await bcrypt.hash(password, 10);
  const UsuarioInicial = {
    email,
    passwordHash,
    rol: "administrador",
    createdAt: new Date().toISOString()
  };

  const uRef = await usuarioCol.add(UsuarioInicial);
  console.log("Usuario creado:", uRef.id, "email:", email, "password:", password);
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});

const snap = await db.collection("productos").get();