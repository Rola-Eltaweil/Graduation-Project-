import express from "express";
import {Upload} from '../helper/multer.js'
import { Checksubmit, countReportsInLastWeek, countReportsToday, deletereport, getReportPatientCase, GetReportsbystudent, submitReport } from "../controller/Reports.js";
import {auth} from '../utils/auth.js'
const router = express.Router();

router.post("/addreport", Upload.single("reportFile"), submitReport);
router.get("/Checksubmit", auth, Checksubmit);
router.get("/countReportsInLastWeek", auth, countReportsInLastWeek);
router.get("/countReportsToday", auth, countReportsToday);
router.delete("/delete/:id",auth,deletereport)
router.get("/student/reports", GetReportsbystudent);
router.get("/case/details", getReportPatientCase);


export default router;
