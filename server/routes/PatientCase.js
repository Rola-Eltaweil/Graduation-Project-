import express from "express";

import { auth } from "../utils/auth.js";
import {
  addpatientcase,
  cancelPatientCase,
  getBookedPatientsByStudent,
  getLast5PatientCasesForDoctor,
  GetpatientcaseById,
  getPatientCasesByStudentUniqId,
  getStudentsWithBookingsForCourse,
  getUnbookedPatientsByStudentLocation,
  searchCaseStudentbyId,
} from "../controller/PatientCase.js";
// import { Upload } from "../helper/multer.js";
const router = express.Router();

// router.post("/uploadImage", Upload.array("images"), uploadImage);
router.post("/addpatientcase", auth, addpatientcase);
router.get("/getBookedPatientsByStudent", auth, getBookedPatientsByStudent);
router.delete("/cancelPatientCase/:patientCaseId", auth, cancelPatientCase);
router.get("/searchstudentbyId", auth, searchCaseStudentbyId);
router.get("/GetpatientcaseById/:id", auth, GetpatientcaseById);
router.get(
  "/getLast5PatientCasesForDoctor",
  auth,
  getLast5PatientCasesForDoctor

);

router.get("/courses/:id/students", auth, getStudentsWithBookingsForCourse);
router.get("/student/by-id/:id", auth,getPatientCasesByStudentUniqId);
router.get("/by-location/:id", auth, getUnbookedPatientsByStudentLocation);


export default router;
