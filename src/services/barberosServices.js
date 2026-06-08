import Barbero from "../models/Barbero.js";

class BarberoService {
  async getAllBarberos() {
    const barberos = await Barbero.getAll();
    return barberos;
  }

  async getBarberoById(id) {
    const barberoEncontrado = await Barbero.getById(id);
    if (!barberoEncontrado) {
      throw new Error("NOT_FOUND: No existe el barbero");
    }
    return barberoEncontrado;
  }

  async createBarbero(barberoData) {
    const { nombre, especialidad } = barberoData;

    const todosLosBarberos = await Barbero.getAll();
    const existe = todosLosBarberos.find(
      (b) => b.nombre.toLowerCase() === nombre.toLowerCase(),
    );

    if (existe) {
      throw new Error("BAD_REQUEST: Ya existe un barbero con ese nombre");
    }

    const nuevoBarbero = await Barbero.create(nombre, especialidad);
    return nuevoBarbero;
  }

  async updateBarbero(id, barberoData) {
    const { nombre, especialidad } = barberoData;

    const barberoActualizado = await Barbero.update(id, nombre, especialidad);
    if (!barberoActualizado) {
      throw new Error(
        "NOT_FOUND: No existe el barbero que intentas actualizar",
      );
    }

    return barberoActualizado;
  }

  async deleteBarbero(id) {
    const barberoEliminado = await Barbero.delete(id);
    if (!barberoEliminado) {
      throw new Error("NOT_FOUND: No existe el barbero que intentas eliminar");
    }

    return barberoEliminado;
  }
}

export default new BarberoService();
