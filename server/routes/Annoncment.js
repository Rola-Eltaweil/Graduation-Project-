import express from "express";
import { addAnnoncment, announcementsStudent, deleteAnnouncement, getDoctorAnnouncements, updateAnnouncement } from "../controller/Annoncment.js";
import { auth } from "../utils/auth.js";

const router = express.Router();
router.post("/addAnnoncment",addAnnoncment);
router.get("/announcements/student/:studentId", auth,announcementsStudent);
router.get("/doctor/:doctorId",auth, getDoctorAnnouncements);
router.put("/update/:id",updateAnnouncement); 
router.delete("/delete/:id", auth, deleteAnnouncement);

export default router;
