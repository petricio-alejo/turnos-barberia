import app from "./app.js"; // ¡No olvides el .js aquí!

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
  console.log(
    `Prueba el endpoint de salud en: http://localhost:${PORT}/api/barberos`,
  );
});
