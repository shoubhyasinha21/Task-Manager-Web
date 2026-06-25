import express from "express";
import {
  createTask,
  getTasks,
  getSingleTask,
  updateTask,
  deleteTask,
  deleteCompletedTasks,
  toggleTask,
  getStats
} from "../controllers/taskController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/stats", getStats);
router.get("/", getTasks);
router.post("/", createTask);
router.get("/:id", getSingleTask);
router.put("/:id", updateTask);
router.delete("/completed/all", deleteCompletedTasks);
router.delete("/:id", deleteTask);
router.patch("/:id/toggle", toggleTask);

export default router;