import mongoose from "mongoose";

const courseModel = mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
    },
    courseName: {
      type: String,
      required: true,
    },
    academicyear: {
      type: String,
      required: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "doctor",
    },
    assignments: [
      {
        studentId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Students",
        },
        fileUrl: {
          type: String,
        },
        grade: {
          type: Number,
          default: null,
        },
        feedback: {
          type: String,
          default: "",
        },
        submittedAt: {
          type: Date,
          default: Date.now,
        },
        announcementId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Announcement",
        },
      },
    ],
  },
  { timestamps: true }
);

const Course = mongoose.model("course", courseModel);
export default Course;



