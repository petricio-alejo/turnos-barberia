import servicioService from "../services/serviciosServices.js";

class ServiciosController {
  get = async (req, res) => {
    try {
      const servicios = await servicioService.getAllServicios();
      return res.status(200).json(servicios);
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params;
      const servicio = await servicioService.getServicioById(id);
      return res.status(200).json(servicio);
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
      const servicioNuevo = await servicioService.createServicio(req.body);
      return res.status(201).json(servicioNuevo);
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
      const servicioAModificar = await servicioService.updateServicio(
        id,
        req.body,
      );

      return res.status(200).json({
        mensaje: "Servicio modificado con éxito",
        servicio: servicioAModificar,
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
      await servicioService.deleteServicio(id);

      return res.status(200).json({ mensaje: "Servicio eliminado con éxito" });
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

export default new ServiciosController();
