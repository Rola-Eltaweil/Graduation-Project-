import mongoose from "mongoose";

const adminModel = mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  secondname: {
    type: String,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: "Admin",
  },
  location: {
    type: String,
    default: "فلسطين ",
  },
  country: {
    type: String,
    default: "غزة",
  },
  last_login: {
    type: Date,
    default: null,
  },
  images: [
    {
      type: String,
      default: "",
    },
  ],
  mobile: {
    type: String,
    default: "",
  },
});

const Admin = mongoose.model("admin", adminModel);
export default Admin;
