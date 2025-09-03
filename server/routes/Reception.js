import express from "express";
import { createReception, deleteReception, getallReceptions, getoneReception, searchReceptionbyId, UpdateReceptionDetails } from "../controller/Reception.js";
import {auth} from '../utils/auth.js'
const router = express.Router();


router.get("/searchbyReceptionId", searchReceptionbyId);
router.post("/registerReceptions",createReception);
router.get("/getallReceptions", auth,getallReceptions);
router.put("/update", auth,UpdateReceptionDetails);
router.delete("/delete", auth ,deleteReception);
router.get("/getone",auth, getoneReception);

export default router;
