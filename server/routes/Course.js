import express from "express";
const router = express.Router();
import {auth} from '../utils/auth.js'
import { addcourse, addFeedbackToAssignment, deletecourse, Getallcoures, getDoctorCourses, getonecourse, searchbycourseId, UpdatecourseDetails } from "../controller/Course.js";


router.get('/courses',auth,Getallcoures)
router.post("/addcourse", auth, addcourse);
router.put("/update", auth, UpdatecourseDetails);
router.delete("/delete", auth, deletecourse);
router.get("/getone", auth, getonecourse);
router.get("/serchbycourseId", auth, searchbycourseId);
router.get("/getDoctorCourses", auth, getDoctorCourses);
router.post("/assignment/feedback", addFeedbackToAssignment);

export default router;
