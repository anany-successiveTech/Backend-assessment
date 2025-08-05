import express from "express";
import {
  deleteStudent,
  filterStudent,
  registerStudent,
  studentSignin,
  UpdateStudent,
} from "../controllers/students";
import authenticate from "../middleware/authenticate";
import studentValidation from "../middleware/validateStudent";
import { studentSignupSchema, studentLoginSchema } from "../utils/shcemaValidator/validateStudent";



const studentRouter = express.Router();

studentRouter.post("/signup", studentValidation(studentSignupSchema), registerStudent);
studentRouter.post("/signin", studentValidation(studentLoginSchema), studentSignin);
studentRouter.get("/filter-student", authenticate, filterStudent);
studentRouter.delete("/delete-student", authenticate, deleteStudent);
studentRouter.put("/update-student", authenticate, UpdateStudent);

export default studentRouter;
