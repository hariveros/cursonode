// src/models/user.model.js
import { db } from "../config/firebase.js";

const COLLECTION = "usuarios";

export default class UsuarioModel {
  static collection() {
    return db.collection(COLLECTION);
  }

  static async findByEmail(email) {
    const q = await UsuarioModel.collection().where("email", "==", email).limit(1).get();
    if (q.empty) return null;
    const doc = q.docs[0];
    return { id: doc.id, ...doc.data() };
  }

  static async create(user) {
    const ref = await UsuarioModel.collection().add(user);
    const doc = await ref.get();
    return { id: ref.id, ...doc.data() };
  }
}
