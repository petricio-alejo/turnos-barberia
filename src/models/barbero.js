import crypto from "crypto";
import { getDb, saveDb } from "../utils/dbManager.js";

class Barbero {
  constructor(nombre, especialidad) {
    this.id = crypto.randomUUID();
    this.nombre = String(nombre).trim();
    this.especialidad = String(especialidad).trim();
  }

  static async getAll() {
    const db = await getDb();
    return db.barberos;
  }

  static async getById(id) {
    const db = await getDb();
    return db.barberos.find((barbero) => barbero.id === id) || null;
  }

  static async create(nombre, especialidad) {
    const db = await getDb();
    const nuevoBarbero = new Barbero(nombre, especialidad);

    db.barberos.push(nuevoBarbero);
    await saveDb(db);

    return nuevoBarbero;
  }

  static async update(id, nombre, especialidad) {
    const db = await getDb();
    const index = db.barberos.findIndex((b) => b.id === id);

    if (index === -1) return null;

    if (nombre !== undefined) db.barberos[index].nombre = String(nombre).trim();
    if (especialidad !== undefined)
      db.barberos[index].especialidad = String(especialidad).trim();

    await saveDb(db);
    return db.barberos[index];
  }

  static async delete(id) {
    const db = await getDb();
    const index = db.barberos.findIndex((b) => b.id === id);

    if (index === -1) return false;

    db.barberos.splice(index, 1);
    await saveDb(db);

    return true;
  }
}

export default Barbero;
