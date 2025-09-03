import mongoose, { Schema } from "mongoose";

const PatientModel = mongoose.Schema(
  {
    IdNumber: {
      type: Number,
      required: true,
    },
    name: {
      type: String,
    },
    age: {
      type: Number,
    },
    mobile: {
      type: String,
    },
    emergency_mobile: {
      type: String,
    },

    location: {
      type: String,
      default: "غزة",
    },
    gender: {
      type: String,
      enum: ["أنثى", "ذكر"],
    },
    diseases: {
      type: [String],
      default: [],
    },
    sensetivity: {
      type: [String],
      default: [],
    },
    content: {
      type: String,
    },
    diagnosis: {
      type: String,
      default: "",
    },
    images: [
      {
        type: String,
        default: "",
      },
    ],
    ReceptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Reception",
    },
    academicYear: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Patient = mongoose.model("Patient", PatientModel);
export default Patient;
