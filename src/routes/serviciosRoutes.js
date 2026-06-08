import { Router } from "express";
import serviciosController from "../controllers/serviciosController.js";
import { servicioSchema } from "../validators/servicioValidator.js";
import { validateData } from "../middlewares/validateData.js";

const router = Router();

router.get("/", serviciosController.get);
router.get("/:id", serviciosController.getById);
router.post("/", validateData(servicioSchema), serviciosController.create);
router.put("/:id", validateData(servicioSchema), serviciosController.update);
router.delete("/:id", serviciosController.delete);

export default router;
