import servicioService from "../services/serviciosServices.js";
import BaseController from "./baseController.js";

class ServiciosController extends BaseController {
  get = this.asyncHandler(async (req, res) => {
    const servicios = await servicioService.getAllServicios();
    return res.status(200).json(servicios);
  });

  getById = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    const servicio = await servicioService.getServicioById(id);
    return res.status(200).json(servicio);
  });

  create = this.asyncHandler(async (req, res) => {
    const servicioNuevo = await servicioService.createServicio(req.body);
    return res.status(201).json(servicioNuevo);
  });

  update = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    const servicioAModificar = await servicioService.updateServicio(
      id,
      req.body,
    );
    return res.status(200).json({
      mensaje: "Servicio modificado con éxito",
      servicio: servicioAModificar,
    });
  });

  delete = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    await servicioService.deleteServicio(id);
    return res.status(200).json({ mensaje: "Servicio eliminado con éxito" });
  });
}

export default new ServiciosController();
