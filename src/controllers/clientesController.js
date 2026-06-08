import ClientesService from "../services/clientesServices.js";

class ClientesController {
  get = async (req, res) => {
    try {
      const clientes = await ClientesService.getAllClientes();
      return res.status(200).json(clientes);
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params;
      const cliente = await ClientesService.getClienteById(id);
      return res.status(200).json(cliente);
    } catch (e) {
      if (e.message.includes("NOT_FOUND")) {
        return res
          .status(404)
          .json({ error: e.message.replace("NOT_FOUND: ", "") });
      }
      return res.status(500).json({ error: e.message });
    }
  }

  create = async (req, res) => {
    try {
      const clienteNuevo = await ClientesService.createCliente(req.body);
      return res.status(201).json(clienteNuevo);
    } catch (e) {
      // Atrapamos la regla de negocio: "El telefono ya existe"
      if (e.message.includes("BAD_REQUEST")) {
        return res
          .status(400)
          .json({ error: e.message.replace("BAD_REQUEST: ", "") });
      }
      return res.status(500).json({ error: e.message });
    }
  }

  update = async (req, res) => {
    try {
      const { id } = req.params;
      const clienteAModificar = await ClientesService.updateCliente(
        id,
        req.body,
      );

      return res.status(200).json({
        mensaje: "Cliente modificado con éxito",
        cliente: clienteAModificar,
      });
    } catch (e) {
      if (e.message.includes("NOT_FOUND")) {
        return res
          .status(404)
          .json({ error: e.message.replace("NOT_FOUND: ", "") });
      }
      return res.status(500).json({ error: e.message });
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params;
      await ClientesService.deleteCliente(id);

      return res.status(200).json({ mensaje: "Cliente eliminado con éxito" });
    } catch (e) {
      if (e.message.includes("NOT_FOUND")) {
        return res
          .status(404)
          .json({ error: e.message.replace("NOT_FOUND: ", "") });
      }
      return res.status(500).json({ error: e.message });
    }
  }
}

export default new ClientesController();
