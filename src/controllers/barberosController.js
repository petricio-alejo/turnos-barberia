import barberoService from "../services/barberosServices.js";
import BaseController from "./baseController.js";

class BarberosController extends BaseController {
  get = this.asyncHandler(async (req, res) => {
    const barberos = await barberoService.getAllBarberos();
    return res.status(200).json(barberos);
  });

  getById = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    const barbero = await barberoService.getBarberoById(id);
    return res.status(200).json(barbero);
  });

  create = this.asyncHandler(async (req, res) => {
    const barberoNuevo = await barberoService.createBarbero(req.body);
    return res.status(201).json(barberoNuevo);
  });

  update = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    const barberoAModificar = await barberoService.updateBarbero(
      id,
      req.body,
    );
    return res.status(200).json({
      mensaje: "Barbero modificado con éxito",
      barbero: barberoAModificar,
    });
  });

  delete = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    await barberoService.deleteBarbero(id);
    return res.status(200).json({ mensaje: "Barbero eliminado con éxito" });
  });
}

export default new BarberosController();
