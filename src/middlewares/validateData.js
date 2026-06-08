export const validateData = (schema) => {
  return (req, res, next) => {
    // abortEarly: false hace que Joi devuelva TODOS los errores juntos,
    // y no frene en el primero que encuentre.
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      // Si hay error, mapeamos los detalles para devolver un arreglo limpio con los mensajes
      const erroresLimpios = error.details.map((err) => err.message);

      return res.status(400).json({ errores: erroresLimpios });
    }

    next();
  };
};
