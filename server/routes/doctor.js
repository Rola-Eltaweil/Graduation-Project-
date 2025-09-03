import express from "express";
import {
  addDoctor,
  deleteDoctor,
  editDataDoctor,
  getalldoctors,
  getCourseStudents,
  getDoctorDetails,
  getoneDoctor,
  loginall,
  logout,
  searchbydoctorId,
  UpdateDoctorDetails,
  updateDoctorImage,
  uploadImage,
} from "../controller/doctor.js";
import { auth } from "../utils/auth.js";
import { Upload } from "../helper/multer.js";
const router = express.Router();

router.post("/uploadImage", Upload.array("images"), uploadImage);
router.post("/login", loginall);
router.post('/logout',logout);
router.get("/doctors", auth, getalldoctors);
router.get("/searchbydoctorId", auth, searchbydoctorId);
router.get("/doctorDetails", auth, getDoctorDetails);
router.post("/addDoctor", addDoctor);
router.put("/update", auth, UpdateDoctorDetails);
router.delete("/delete", auth, deleteDoctor);
router.get("/getone", auth, getoneDoctor);
router.get("/courses/:id/students", auth, getCourseStudents);
router.post("/profile/update-image", auth, updateDoctorImage);
router.put("/profile/update-info", auth,editDataDoctor);


export default router;
