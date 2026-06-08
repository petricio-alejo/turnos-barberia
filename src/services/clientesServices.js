import Cliente from "../models/Cliente.js";

class ClientesService {
  async getAllClientes() {
    const clientes = await Cliente.getAll();
    return clientes;
  }

  async getClienteById(id) {
    const clienteEncontrado = await Cliente.getById(id);
    if (!clienteEncontrado) {
      throw new Error("NOT_FOUND: No existe el cliente");
    }
    return clienteEncontrado;
  }

  async createCliente(clienteData) {
    const { nombre, telefono } = clienteData;

    const todosLosClientes = await Cliente.getAll();
    const existe = todosLosClientes.find((c) => c.telefono === telefono);

    if (existe) {
      throw new Error(
        "BAD_REQUEST: Ya existe un cliente con ese numero de telefono",
      );
    }

    const nuevoCliente = await Cliente.create(nombre, telefono);
    return nuevoCliente;
  }

  async updateCliente(id, clienteData) {
    const { nombre, telefono } = clienteData;

    const clienteActualizado = await Cliente.update(id, nombre, telefono);
    if (!clienteActualizado) {
      throw new Error(
        "NOT_FOUND: No existe el cliente que intentas actualizar",
      );
    }

    return clienteActualizado;
  }

  async deleteCliente(id) {
    const clienteEliminado = await Cliente.delete(id);
    if (!clienteEliminado) {
      throw new Error("NOT_FOUND: No existe el cliente que intentas eliminar");
    }

    return clienteEliminado;
  }
}

export default new ClientesService();
