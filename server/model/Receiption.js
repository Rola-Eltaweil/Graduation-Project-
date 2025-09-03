import mongoose from "mongoose";

const ReceiptionModel = mongoose.Schema(
  {
    username: {
      type: String,
    },
    Id: {
      type: Number,
      required: true,
    },
    password: {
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
    role: {
      type: String,
      enum: ["دكتور", "موظف استقبال"],
      default: "موظف استقبال",
    },
  },
  { timestamps: true }
);

const Receiption = mongoose.model("Reception", ReceiptionModel);
export default Receiption;
