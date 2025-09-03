import express from "express";
import {
  addpatient,
  DeleteImagecloudinary,
  deletepatient,
  findpatientbyacadminyear,
  GetpatientById,
  Getpatients,
  Getpatientsbyadmin,
  latestpatient,
  latestpatientadmin,
  searchbypatientId,
  UpdatepatientDetails,
  uploadImage,
} from "../controller/Patient.js";
import { auth } from "../utils/auth.js";
import { Upload } from "../helper/multer.js";
const router = express.Router();

router.post("/uploadImage", Upload.array("images"), uploadImage);
router.post("/addpatient",auth,addpatient);
router.get("/getallpatients",auth ,Getpatients);
router.get("/Getpatientsbyadmin", auth, Getpatientsbyadmin);
router.get("/getlimit", auth,latestpatient);
router.get("/getlimitAdmin", auth, latestpatientadmin);
router.get("/searchbyId", searchbypatientId);
router.get("/findbyacadmicyear", auth, findpatientbyacadminyear);
router.get("/:id", GetpatientById);
router.put("/update/:id", UpdatepatientDetails);
router.delete("/deletepatient/:id", auth,deletepatient);
router.delete("/DeleteImagecloudinary", auth,DeleteImagecloudinary);
export default router;
