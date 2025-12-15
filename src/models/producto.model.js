// src/models/product.model.js
import { db } from "../config/firebase.js";

const COLLECTION = "productos";

export default class ProductoModel {
  static collection() {
    return db.collection(COLLECTION);
  }

  static async getAll() {
    const snap = await ProductoModel.collection().get();
    const productos = [];
    snap.forEach(doc => {
      productos.push({ id: doc.id, ...doc.data() });
    });
    return productos;
  }

  static async getById(id) {
    const doc = await ProductoModel.collection().doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  }

  static async create(data) {
    const ref = await ProductoModel.collection().add(data);
    const created = await ref.get();
    return { id: ref.id, ...created.data() };
  }

  static async update(id, data) {
    const docRef = ProductoModel.collection().doc(id);
    const doc = await docRef.get();
    if (!doc.exists) return null;
    await docRef.update(data);
    const updated = await docRef.get();
    return { id: updated.id, ...updated.data() };
  }

  static async delete(id) {
    const docRef = ProductoModel.collection().doc(id);
    const doc = await docRef.get();
    if (!doc.exists) return false;
    await docRef.delete();
    return true;
  }
}
