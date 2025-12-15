// src/controllers/producto.controller.js
import * as productoService from "../services/producto.service.js";
import { success, error } from "../utils/responses.js";

export async function getAll(req, res, next) {
  try {
    const productos = await productoService.listproductos();
    return success(res, productos);
  } catch (err) {
    next(err);
  }
}

export async function getById(req, res, next) {
  try {
    const { id } = req.params;
    const producto = await productoService.getproducto(id);
    if (!producto) return error(res, "producto no encontrado", 404);
    return success(res, producto);
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const payload = req.body;
    // validaciones basicas:
    if (!payload.name || !payload.price) {
      return error(res, "name y price son obligatorios", 400);
    }
    const created = await productoService.createproducto(payload);
    return success(res, created, 201);
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await productoService.deleteproducto(id);
    if (!deleted) return error(res, "producto no encontrado", 404);
    return success(res, { id }, 200);
  } catch (err) {
    next(err);
  }
}

export async function update(req, res, next) {
  try {
    const { id } = req.params;
    const payload = req.body;
    const updated = await productoService.updateproducto(id, payload);
    if (!updated) return error(res, "producto no encontrado", 404);
    return success(res, updated);
  } catch (err) {
    next(err);
  }
}
