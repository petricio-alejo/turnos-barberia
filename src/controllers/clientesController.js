import ClientesService from "../services/clientesServices.js";
import BaseController from "./baseController.js";

class ClientesController extends BaseController {
  get = this.asyncHandler(async (req, res) => {
    const clientes = await ClientesService.getAllClientes();
    return res.status(200).json(clientes);
  });

  getById = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    const cliente = await ClientesService.getClienteById(id);
    return res.status(200).json(cliente);
  });

  create = this.asyncHandler(async (req, res) => {
    const clienteNuevo = await ClientesService.createCliente(req.body);
    return res.status(201).json(clienteNuevo);
  });

  update = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    const clienteAModificar = await ClientesService.updateCliente(
      id,
      req.body,
    );
    return res.status(200).json({
      mensaje: "Cliente modificado con éxito",
      cliente: clienteAModificar,
    });
  });

  delete = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    await ClientesService.deleteCliente(id);
    return res.status(200).json({ mensaje: "Cliente eliminado con éxito" });
  });
}

export default new ClientesController();
