import mongoose from "mongoose";

const ReportSchema = mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Students",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    fileUrl: {
      type: String, // رابط الملف بعد رفعه
      required: true,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "course", // لو عندك جدول كورسات
      required: true,
    },
    announcementId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Announcement",
      required: true,
    },
    patientCaseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PatientCase",
    },
  },
  { timestamps: true }
);

const Report = mongoose.model("Report", ReportSchema);
export default Report;
