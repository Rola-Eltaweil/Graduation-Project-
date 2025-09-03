
import express from "express";
import { addStudent, deletestudent, getallstudents, getone, GetstudentDetails, getStudentGrades, loginstudent, searchstudentbyId, UpdateStudentDetails, uploadImage } from "../controller/Student.js";
import { auth } from "../utils/auth.js";
import { Upload } from "../helper/multer.js";
const router = express.Router();

router.get("/searchbystudentId", searchstudentbyId);
router.get("/allstudents", auth, getallstudents);
router.post("/addStudent", auth,addStudent);
router.put("/update", auth,UpdateStudentDetails);
router.delete("/delete",auth ,deletestudent);
router.get("/getone", auth, getone);
router.post("/loginstudent", loginstudent);
router.get("/GetstudentDetails", auth,GetstudentDetails);
router.post("/uploadImage", Upload.array("images"), uploadImage);
router.get("/:id/grades", auth, getStudentGrades);


export default router;