import barberoService from "../services/barberosServices.js";

class BarberosController {
  get = async (req, res) => {
    try {
      const barberos = await barberoService.getAllBarberos();
      return res.status(200).json(barberos);
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params;
      const barbero = await barberoService.getBarberoById(id);
      return res.status(200).json(barbero);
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
      const barberoNuevo = await barberoService.createBarbero(req.body);
      return res.status(201).json(barberoNuevo);
    } catch (e) {
      // Atrapamos la regla de negocio: "El nombre ya existe"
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
      const barberoAModificar = await barberoService.updateBarbero(
        id,
        req.body,
      );

      return res.status(200).json({
        mensaje: "Barbero modificado con éxito",
        barbero: barberoAModificar,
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
      await barberoService.deleteBarbero(id);

      return res.status(200).json({ mensaje: "Barbero eliminado con éxito" });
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

export default new BarberosController();
