import mongoose from "mongoose";

const patientCaseSchema = mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient" },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "course" },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "doctor",
    },
    assignedStudents: [
      {
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Students" },
        status: {
          type: String,
          enum: ["pending", "submitted", "graded"],
          default: "pending",
        },
      },
    ],
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);
const PatientCase = mongoose.model("PatientCase", patientCaseSchema);
export default PatientCase;
