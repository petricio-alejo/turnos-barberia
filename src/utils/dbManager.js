// src/utils/dbManager.js
import fs from "fs/promises";
import path from "path";

// Centralizamos la ruta aquí. Ningún otro archivo necesita saber dónde está el JSON.
const filePath = path.resolve("./data/mockData.json");

export const getDb = async () => {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    // Si el archivo se borra por accidente, devolvemos la estructura base vacía
    // para que la app no explote y pueda seguir guardando datos.
    console.warn(
      "Advertencia: No se encontró mockData.json. Se creará uno nuevo al guardar.",
    );
    return { clientes: [], barberos: [], servicios: [], turnos: [] };
  }
};

export const saveDb = async (db) => {
  try {
    await fs.writeFile(filePath, JSON.stringify(db, null, 2));
  } catch (error) {
    console.error(
      "Error crítico al intentar guardar en la base de datos:",
      error,
    );
    throw new Error("No se pudo guardar la información");
  }
};
