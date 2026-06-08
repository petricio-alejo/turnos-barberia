import Joi from "joi";

export const barberoSchema = Joi.object({
  nombre: Joi.string().min(3).max(30).required(),
  especialidad: Joi.string().min(3).max(30).required(),
});
