import express from "express";
import {createPlan,getPlans,deletePlan} from "../controllers/planController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth(["coach","admin"]), createPlan);
router.get("/", auth(["coach","athlete","admin"]), getPlans);
router.delete("/:id", auth(["coach","admin"]), deletePlan);

export default router;
