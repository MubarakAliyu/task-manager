import express from "express";
import { getAllTasks, addTask, updateTask, deleteTask } from "../controllers/taskController.js"

const router = express.Router();


router.get("/tasks", getAllTasks);

router.post("/tasks", addTask);

router.put("/tasks/:id", updateTask);

router.delete("/tasks/:id", deleteTask);




export default router;