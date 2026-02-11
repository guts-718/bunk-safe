import express from "express";
import {addTimetableEntry, getTimetable, updateTimetableEntry, deleteTimetableEntry} from "../controllers/timetable.controller.js";
const router = express.Router();

router.post("/", addTimetableEntry);
router.get("/", getTimetable);
router.put("/:id", updateTimetableEntry);
router.delete("/:id", deleteTimetableEntry);

export default router;
