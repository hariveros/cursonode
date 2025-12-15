// src/services/product.service.js
import ProductoModel from "../models/Producto.model.js";

export async function listProductos() {
  return await ProductoModel.getAll();
}

export async function getProducto(id) {
  return await ProductoModel.getById(id);
}

export async function createProducto(payload) {
  // aquí podría añadirse validación basica
  return await ProductoModel.create(payload);
}

export async function updateProducto(id, payload) {
  return await ProductoModel.update(id, payload);
}

export async function deleteProducto(id) {
  return await ProductoModel.delete(id);
}
