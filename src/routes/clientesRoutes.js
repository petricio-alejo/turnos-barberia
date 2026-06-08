import { Router } from "express";
import ClientesController from "../controllers/clientesController.js";
import { clienteSchema } from "../validators/clienteValidator.js";
import { validateData } from "../middlewares/validateData.js";

const router = Router();

router.get("/", ClientesController.get);
router.get("/:id", ClientesController.getById);
router.post("/", validateData(clienteSchema), ClientesController.create);
router.delete("/:id", ClientesController.delete);
router.put("/:id", validateData(clienteSchema), ClientesController.update);

export default router;
