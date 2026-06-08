import { Router } from "express";
import turnosController from "../controllers/turnosController.js";
import { turnoSchema } from "../validators/turnoValidator.js";
import { validateData } from "../middlewares/validateData.js";

const router = Router();

router.get("/", turnosController.get);
router.get("/:id", turnosController.getById);
router.post("/", validateData(turnoSchema), turnosController.create);
router.put("/:id", validateData(turnoSchema), turnosController.update);
router.delete("/:id", turnosController.delete);

export default router;
