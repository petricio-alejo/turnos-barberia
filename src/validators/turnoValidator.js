import Joi from "joi";

export const turnoSchema = Joi.object({
  clienteId: Joi.string().required(),
  barberoId: Joi.string().required(),
  servicioId: Joi.string().required(),
  fechaHora: Joi.string().isoDate().required(),
  estado: Joi.string()
    .valid("pendiente", "confirmado", "completado", "cancelado")
    .default("pendiente"),
});
