import express from "express";
import { getNotificationsByUser, getUnreadNotificationsCount, markAllAsRead } from "../controller/Notification.js";
import {auth} from '../utils/auth.js'
const router = express.Router();

router.get("/allNotification", auth,getNotificationsByUser);
router.get("/unread-count",auth, getUnreadNotificationsCount);
router.post("/mark-all-read", auth, markAllAsRead);


export default router;
