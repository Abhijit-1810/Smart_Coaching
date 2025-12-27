import express from "express";
import { getAdminStats } from "../controllers/adminController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.get("/stats", auth(["admin"]), getAdminStats);

export default router;
