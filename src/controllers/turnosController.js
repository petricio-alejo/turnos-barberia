import turnoService from "../services/turnosServices.js";

class TurnosController {
  get = async (req, res) => {
    try {
      const turnos = await turnoService.getAllTurnos();
      return res.status(200).json(turnos);
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params;
      const turno = await turnoService.getTurnoById(id);
      return res.status(200).json(turno);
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
      const turnoNuevo = await turnoService.createTurno(req.body);
      return res.status(201).json(turnoNuevo);
    } catch (e) {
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
      const turnoAModificar = await turnoService.updateTurno(id, req.body);

      return res.status(200).json({
        mensaje: "Turno modificado con éxito",
        turno: turnoAModificar,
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
      await turnoService.deleteTurno(id);

      return res.status(200).json({ mensaje: "Turno eliminado con éxito" });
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

export default new TurnosController();
