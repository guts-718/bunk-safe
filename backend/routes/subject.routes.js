import express from "express";
import {createSubject, getSubjects, updateSubject, deleteSubject} from "../controllers/subject.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createSubjectSchema } from "../validators/subject.validator.js";

const router = express.Router();




router.post("/", validate(createSubjectSchema), createSubject);
router.get("/", getSubjects);
router.put("/:id", updateSubject);
router.delete("/:id", deleteSubject);

export default router;
