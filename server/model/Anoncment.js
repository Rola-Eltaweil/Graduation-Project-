import mongoose from "mongoose";

const AnnouncementSchema = mongoose.Schema(
  {
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "doctor",
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "course", // لو عندك جدول Courses
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    deadline: Date, // لو بدك تحدد موعد نهائي
    totalgrade: String,
  },
  { timestamps: true }
);

const Announcement = mongoose.model("Announcement", AnnouncementSchema);
export default Announcement;
