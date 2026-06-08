import Joi from "joi";

export const servicioSchema = Joi.object({
  nombre: Joi.string().min(3).max(50).required(),
  precio: Joi.number().min(0).required(),
});
