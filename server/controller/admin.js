import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import Admin from "../model/admin.js";
import bcrypt from "bcrypt";
import { GenerateAccessToken } from "../utils/Accesstoken.js";

import fs from "fs";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CONFIG_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_CONFIG_API_KEY,
  api_secret: process.env.CLOUDINARY_CONFIG_API_SECRET,
  secure: true,
});

export const uploadImage = async (req, res) => {
  try {
    let imgarr = [];
    const image = req.files;
    const options = {
      use_filename: true,
      unique_filename: false,
      overwrite: false,
    };

    for (let i = 0; i < image.length; i++) {
      const result = await cloudinary.uploader.upload(image[i].path, options);
      if (result) {
        imgarr.push(result.secure_url);
        fs.unlinkSync(`uploads/${image[i].filename}`);
      }
    }
    return res.status(200).json({ images: imgarr });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};
export const updateProfileImage = async (req, res) => {
  try {
    const { image } = req.body;
    const userId = req.userId; // لو عندك توكن مصادق

    const admin = await Admin.findById(userId);
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    admin.images = [image]; // خليها مصفوفة أو سترينغ حسب استخدامك
    await admin.save();

    return res.status(200).json({ message: "تم تحديث الصورة بنجاح", admin });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};


export const createAdmin = async (req, res) => {
  try {
    const { email, password, username, mobile, images, secondname } = req.body;
    if (!email || !password || !username) {
      return res.status(404).json({ message: "All feilds require" });
    }
    const hashpassword = await bcrypt.hash(password, 10);
    const createdAdmin = new Admin({
      email,
      username,
      password: hashpassword,
      mobile,
      images,
      secondname,
    });
    await createdAdmin.save();
    return res.status(200).json({ message: "success" });
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(404).json({ message: "جميع الحقول مطلوبة" });
    }
    const admin = await Admin.findOne({ email: email });
    if (!admin) {
      return res.status(404).json({ message: "الايميل او الباسورد غير صحيح" });
    } else {
      const comparehas = await bcrypt.compare(password, admin.password);
      if (!comparehas) {
        return res
          .status(400)
          .json({ message: "الايميل او الباسورد غير صحيح" });
      } else {
        const Accesstoken = GenerateAccessToken(admin._id);
        const update_lastlogin = await Admin.findByIdAndUpdate(admin._id, {
          last_login: new Date(),
        });
        const CookieOptions = {
          httpOnly: true,
          sameSite: "None",
          secure: false,
        };
        res.cookie("accesstoken", Accesstoken, CookieOptions);
        return res
          .status(200)
          .json({ message: "تم تسجيل الدخول نجاح", accesstoken: Accesstoken });
      }
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
export const adminDetails = async (req, res) => {
  try {
    const userId = req.userId;
    const findalldetails = await Admin.find({ _id: userId });
    return res.status(200).json({
      message: "تم تسجيل الدخول نجاح",
      data: findalldetails,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const editDetails = async (req, res) => {
  let imagearr = []; // جهز array هنا
  const images = req.files;

  const options = {
    use_filename: true,
    unique_filename: false,
    overwrite: false,
  };

  if (images && images.length > 0) {
    for (let i = 0; i < images.length; i++) {
      const result = await cloudinary.uploader.upload(images[i].path, options);
      imagearr.push(result.secure_url);
      fs.unlinkSync(images[i].path); // نظف الصور من السيرفر
    }
  }
  try {
    const { username, mobile, location, country, secondname, email  } = req.body;
    const userId = req.userId 
    const UPDATEAdmin = await Admin.findByIdAndUpdate(
      { _id: userId },
      {
        username,
        mobile,
        location,
        images: imagearr.length > 0 ? imagearr : req.body.images,
        country,
        secondname,
        email,
      }
    );
    if (!UPDATEAdmin) {
      return res.status(404).json({ message: "No data updated" });
    }
    return res.status(200).json({ message: "updated success" });
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: error.message });
  }
};



export const logout = async (req, res) => {
  try {
    const CookieOptions = {
      sameSite: "None",
      httpOnly: true,
    };
    res.clearCookie("AccessToken", CookieOptions);
    return res.status(200).json({ message: "تم تسجيل الخروج بنجاح" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
