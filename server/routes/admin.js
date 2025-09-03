import express from "express";
import { adminDetails, createAdmin, editDetails, loginAdmin, logout, updateProfileImage, uploadImage  } from "../controller/admin.js";
import { auth } from "../utils/auth.js";
import { Upload } from "../helper/multer.js";

const router = express.Router();

router.post("/createadmin", createAdmin);
router.post("/login", loginAdmin);
router.get("/adminDetails",auth,adminDetails);
router.post("/uploadImage", Upload.array("images"), uploadImage);
router.post("/saveProfileImage", auth, updateProfileImage);
router.put('/editdetails',auth,editDetails)
router.post('/logout',logout);

export default router;
