import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask
} from "../controllers/task.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  createTaskSchema,
  taskIdSchema,
  updateTaskSchema
} from "../schemas/task.schema.js";

const router = Router();

router.get("/", getTasks);
router.get("/:id", validate(taskIdSchema), getTaskById);
router.post("/", validate(createTaskSchema), createTask);
router.put("/:id", validate(taskIdSchema), validate(updateTaskSchema), updateTask);
router.delete("/:id", validate(taskIdSchema), deleteTask);

export default router;
