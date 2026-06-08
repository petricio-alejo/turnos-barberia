import crypto from "crypto";
import { getDb, saveDb } from "../utils/dbManager.js";

class Cliente {
  constructor(nombre, telefono) {
    this.id = crypto.randomUUID();
    this.nombre = String(nombre).trim();
    this.telefono = String(telefono).trim();
  }

  static async getAll() {
    const db = await getDb();
    return db.clientes;
  }

  static async getById(id) {
    const db = await getDb();
    return db.clientes.find((cliente) => cliente.id === id) || null;
  }

  static async create(nombre, telefono) {
    const db = await getDb();
    const nuevoCliente = new Cliente(nombre, telefono);

    db.clientes.push(nuevoCliente);
    await saveDb(db);

    return nuevoCliente;
  }

  static async update(id, nombre, telefono) {
    const db = await getDb();
    const index = db.clientes.findIndex((c) => c.id === id);

    if (index === -1) return null;

    if (nombre !== undefined) db.clientes[index].nombre = String(nombre).trim();
    if (telefono !== undefined) db.clientes[index].telefono = Number(telefono);

    await saveDb(db);
    return db.clientes[index];
  }

  static async delete(id) {
    const db = await getDb();
    const index = db.clientes.findIndex((c) => c.id === id);

    if (index === -1) return false;

    db.clientes.splice(index, 1);
    await saveDb(db);

    return true;
  }
}

export default Cliente;
