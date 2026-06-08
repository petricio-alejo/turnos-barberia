import crypto from "crypto";
import { getDb, saveDb } from "../utils/dbManager.js";

class Turno {
  constructor(clienteId, barberoId, servicioId, fechaHora, estado) {
    this.id = crypto.randomUUID();
    this.clienteId = String(clienteId).trim();
    this.barberoId = String(barberoId).trim();
    this.servicioId = String(servicioId).trim();
    this.fechaHora = fechaHora;
    this.estado = estado || "pendiente";
  }

  static async getAll() {
    const db = await getDb();
    return db.turnos;
  }

  static async getById(id) {
    const db = await getDb();
    return db.turnos.find((turno) => turno.id === id) || null;
  }

  static async create(clienteId, barberoId, servicioId, fechaHora, estado) {
    const db = await getDb();
    const nuevoTurno = new Turno(
      clienteId,
      barberoId,
      servicioId,
      fechaHora,
      estado,
    );

    db.turnos.push(nuevoTurno);
    await saveDb(db);

    return nuevoTurno;
  }

  static async update(id, clienteId, barberoId, servicioId, fechaHora, estado) {
    const db = await getDb();
    const index = db.turnos.findIndex((t) => t.id === id);

    if (index === -1) return null;

    if (clienteId !== undefined)
      db.turnos[index].clienteId = String(clienteId).trim();
    if (barberoId !== undefined)
      db.turnos[index].barberoId = String(barberoId).trim();
    if (servicioId !== undefined)
      db.turnos[index].servicioId = String(servicioId).trim();
    if (fechaHora !== undefined) db.turnos[index].fechaHora = fechaHora;
    if (estado !== undefined) db.turnos[index].estado = estado;

    await saveDb(db);
    return db.turnos[index];
  }

  static async delete(id) {
    const db = await getDb();
    const index = db.turnos.findIndex((t) => t.id === id);

    if (index === -1) return false;

    db.turnos.splice(index, 1);
    await saveDb(db);

    return true;
  }
}

export default Turno;
