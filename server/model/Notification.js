// models/Notification.js
import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "Students" }, // الطالب
  type: {
    type: String,
    enum: ["assignment", "grade", "general"],
  },
  title: String,
  message: String,
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "course" },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Notification", notificationSchema);
