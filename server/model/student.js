import mongoose from "mongoose";

const StudentModel = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    Id: {
      type: Number,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    academicyear: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      default: "غزة",
    },
    last_login: {
      type: Date,
      default: null,
    },
    enrolledCourses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],
    images: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Student = mongoose.model("Students", StudentModel);

export default Student;
