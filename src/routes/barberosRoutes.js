import { Router } from "express";
import barberosController from "../controllers/barberosController.js";
import { barberoSchema } from "../validators/barberoValidator.js";
import { validateData } from "../middlewares/validateData.js";

const router = Router();

router.get("/", barberosController.get);
router.get("/:id", barberosController.getById);
router.post("/", validateData(barberoSchema), barberosController.create);
router.delete("/:id", barberosController.delete);
router.put("/:id", validateData(barberoSchema), barberosController.update);

export default router;
