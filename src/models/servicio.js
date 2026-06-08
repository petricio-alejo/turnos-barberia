import crypto from "crypto";
import { getDb, saveDb } from "../utils/dbManager.js";

class Servicio {
  constructor(nombre, precio) {
    this.id = crypto.randomUUID();
    this.nombre = String(nombre).trim();
    this.precio = Number(precio);
  }

  static async getAll() {
    const db = await getDb();
    return db.servicios;
  }

  static async getById(id) {
    const db = await getDb();
    return db.servicios.find((servicio) => servicio.id === id) || null;
  }

  static async create(nombre, precio) {
    const db = await getDb();
    const nuevoServicio = new Servicio(nombre, precio);

    db.servicios.push(nuevoServicio);
    await saveDb(db);

    return nuevoServicio;
  }

  static async update(id, nombre, precio) {
    const db = await getDb();
    const index = db.servicios.findIndex((s) => s.id === id);

    if (index === -1) return null;

    if (nombre !== undefined)
      db.servicios[index].nombre = String(nombre).trim();
    if (precio !== undefined) db.servicios[index].precio = Number(precio);

    await saveDb(db);
    return db.servicios[index];
  }

  static async delete(id) {
    const db = await getDb();
    const index = db.servicios.findIndex((s) => s.id === id);

    if (index === -1) return false;

    db.servicios.splice(index, 1);
    await saveDb(db);

    return true;
  }
}

export default Servicio;
