import Servicio from "../models/Servicio.js";

class ServicioService {
  async getAllServicios() {
    const servicios = await Servicio.getAll();
    return servicios;
  }

  async getServicioById(id) {
    const servicioEncontrado = await Servicio.getById(id);
    if (!servicioEncontrado) {
      throw new Error("NOT_FOUND: No existe el servicio");
    }
    return servicioEncontrado;
  }

  async createServicio(servicioData) {
    const { nombre, precio } = servicioData;

    const todosLosServicios = await Servicio.getAll();
    const existe = todosLosServicios.find(
      (s) => s.nombre.toLowerCase() === nombre.toLowerCase(),
    );

    if (existe) {
      throw new Error("BAD_REQUEST: Ya existe un servicio con ese nombre");
    }

    const nuevoServicio = await Servicio.create(nombre, precio);
    return nuevoServicio;
  }

  async updateServicio(id, servicioData) {
    const { nombre, precio } = servicioData;

    const servicioActualizado = await Servicio.update(id, nombre, precio);
    if (!servicioActualizado) {
      throw new Error(
        "NOT_FOUND: No existe el servicio que intentas actualizar",
      );
    }

    return servicioActualizado;
  }

  async deleteServicio(id) {
    const servicioEliminado = await Servicio.delete(id);
    if (!servicioEliminado) {
      throw new Error("NOT_FOUND: No existe el servicio que intentas eliminar");
    }

    return servicioEliminado;
  }
}

export default new ServicioService();
