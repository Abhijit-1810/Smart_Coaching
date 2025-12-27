import express from "express";
import {getUsersByRole} from "../controllers/userController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.get("/:role", auth(["admin"]), getUsersByRole);

export default router;
