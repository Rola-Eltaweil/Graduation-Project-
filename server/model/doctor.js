import mongoose from "mongoose";

const doctorModel = mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    Id: {
      type: Number,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    academicyear: {
      type: String,
    },
    department: {
      type: String,
    },
    specialization: {
      type: String,
      default: "General",
    },
    location: {
      type: String,
      default: "غزة",
    },
    role: {
      type: String,
      enum: ["دكتور", "موظف استقبال"],
      default: "دكتور",
    },
    last_login: {
      type: Date,
      default: null,
    },
    images: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      default: "",
    },
    educational_level: {
      type: String,
      default: "",
    },
    mobile: {
      type: Number,
    },
  },
  { timestamps: true }
);

const Doctor = mongoose.model("doctor", doctorModel);
export default Doctor;
