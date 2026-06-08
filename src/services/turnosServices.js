import Turno from "../models/Turno.js";
import Cliente from "../models/Cliente.js";
import Barbero from "../models/Barbero.js";
import Servicio from "../models/Servicio.js";

class TurnoService {
  async getAllTurnos() {
    const turnos = await Turno.getAll();
    return turnos;
  }

  async getTurnoById(id) {
    const turnoEncontrado = await Turno.getById(id);
    if (!turnoEncontrado) {
      throw new Error("NOT_FOUND: No existe el turno");
    }
    return turnoEncontrado;
  }

  async createTurno(turnoData) {
    const { clienteId, barberoId, servicioId, fechaHora, estado } = turnoData;

    const clienteExiste = await Cliente.getById(clienteId);
    if (!clienteExiste) {
      throw new Error("BAD_REQUEST: El cliente especificado no existe");
    }

    const barberoExiste = await Barbero.getById(barberoId);
    if (!barberoExiste) {
      throw new Error("BAD_REQUEST: El barbero especificado no existe");
    }

    const servicioExiste = await Servicio.getById(servicioId);
    if (!servicioExiste) {
      throw new Error("BAD_REQUEST: El servicio especificado no existe");
    }

    const fechaDelTurno = new Date(fechaHora);
    const ahora = new Date();

    if (fechaDelTurno < ahora) {
      throw new Error("BAD_REQUEST: No puedes reservar un turno en el pasado");
    }

    const todosLosTurnos = await Turno.getAll();
    const conflicto = todosLosTurnos.find(
      (t) => t.barberoId === barberoId && t.fechaHora === fechaHora,
    );

    if (conflicto) {
      throw new Error(
        "BAD_REQUEST: El barbero ya tiene un turno en esa fecha y hora",
      );
    }

    const nuevoTurno = await Turno.create(
      clienteId,
      barberoId,
      servicioId,
      fechaHora,
      estado || "pendiente",
    );
    return nuevoTurno;
  }

  async updateTurno(id, turnoData) {
    const { clienteId, barberoId, servicioId, fechaHora, estado } = turnoData;

    const todosLosTurnos = await Turno.getAll();
    const conflicto = todosLosTurnos.find(
      (t) => t.barberoId === barberoId && t.fechaHora === fechaHora,
    );

    if (conflicto) {
      throw new Error(
        "BAD_REQUEST: El barbero ya tiene un turno en esa fecha y hora",
      );
    }

    const fechaDelTurno = new Date(fechaHora);
    const ahora = new Date();

    if (fechaDelTurno < ahora) {
      throw new Error("BAD_REQUEST: No puedes reservar un turno en el pasado");
    }
    const turnoActualizado = await Turno.update(
      id,
      clienteId,
      barberoId,
      servicioId,
      fechaHora,
      estado,
    );

    if (!turnoActualizado) {
      throw new Error("NOT_FOUND: No existe el turno que intentas actualizar");
    }

    return turnoActualizado;
  }

  async deleteTurno(id) {
    const turnoEliminado = await Turno.delete(id);
    if (!turnoEliminado) {
      throw new Error("NOT_FOUND: No existe el turno que intentas eliminar");
    }

    return turnoEliminado;
  }
}

export default new TurnoService();
