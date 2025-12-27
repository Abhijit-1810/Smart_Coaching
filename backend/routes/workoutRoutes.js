import express from "express";
import { addWorkoutLog, getLogsByAthlete } from "../controllers/workoutController.js";
import auth from "../middleware/auth.js";
import { getAllLogsForCoach } from "../controllers/workoutController.js";
import { addCoachFeedback } from "../controllers/workoutController.js"; 

const router = express.Router();

router.post("/", auth(["athlete"]), addWorkoutLog);
router.get("/:id", auth(["athlete","coach","admin"]), getLogsByAthlete);
router.get("/coach/all", auth(["coach","admin"]), getAllLogsForCoach);
router.put("/coach/feedback/:id", auth(["coach","admin"]), addCoachFeedback);

export default router;
