import turnoService from "../services/turnosServices.js";
import BaseController from "./baseController.js";

class TurnosController extends BaseController {
  get = this.asyncHandler(async (req, res) => {
    const turnos = await turnoService.getAllTurnos();
    return res.status(200).json(turnos);
  });

  getById = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    const turno = await turnoService.getTurnoById(id);
    return res.status(200).json(turno);
  });

  create = this.asyncHandler(async (req, res) => {
    const turnoNuevo = await turnoService.createTurno(req.body);
    return res.status(201).json(turnoNuevo);
  });

  update = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    const turnoAModificar = await turnoService.updateTurno(id, req.body);
    return res.status(200).json({
      mensaje: "Turno modificado con éxito",
      turno: turnoAModificar,
    });
  });

  delete = this.asyncHandler(async (req, res) => {
    const { id } = req.params;
    await turnoService.deleteTurno(id);
    return res.status(200).json({ mensaje: "Turno eliminado con éxito" });
  });
}

export default new TurnosController();
