import Joi from "joi";

export const clienteSchema = Joi.object({
  nombre: Joi.string().min(3).max(30).required(),
  telefono: Joi.string().min(10).max(10).required(),
});
