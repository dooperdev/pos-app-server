// src/routes/user.routes.js
import express from "express";
import { auth, authorize } from "../middleware/auth.js";
import * as ctrl from "../controllers/users.controller.js";

const router = express.Router();

router.post("/", auth, authorize("Admin"), ctrl.createUsers);
router.get("/", auth, authorize("Admin", "Manager"), ctrl.getUsers);
router.put("/:id", auth, authorize("Admin"), ctrl.updateUsers);
router.delete("/:id", auth, authorize("Admin"), ctrl.deleteUsers);

export default router;
