
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import Doctor from "../model/doctor.js";
import Receiption from "../model/Receiption.js";
import { GenerateAccessToken } from "../utils/Accesstoken.js";
import bcrypt from "bcrypt";
import Course from '../model/Course.js'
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

export const updateDoctorImage = async (req, res) => {
  try {
    const doctorId = req.userId;
    const { image } = req.body;

    if (!image) {
      return res.status(400).json({ message: "الصورة مطلوبة" });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      doctorId,
      { images: image }, // ✅ هنا التعديل
      { new: true }
    );

    return res.status(200).json({ message: "تم تحديث الصورة", doctor });
  } catch (error) {
    console.error("❌ updateDoctorImage error:", error.message);
    return res.status(500).json({ message: "خطأ في السيرفر" });
  }
};


export const loginall = async (req, res) => {
  try {
    const { Id, password } = req.body;

    let user = null;
    let role = "";
    let redirectUrl = "";
    let Accesstoken = "";

    const CookieOptions = {
      httpOnly: true,
      sameSite: "None",
      secure: false,
    };

    // 1. ابحث في الدكاترة
    const doctor = await Doctor.findOne({ Id: Id });
    if (doctor) {
      const isMatch = await bcrypt.compare(password, doctor.password);
      if (isMatch) {
        Accesstoken = GenerateAccessToken(doctor._id);
        await Doctor.findByIdAndUpdate(doctor._id, {
          last_login: new Date(),
        });
        res.cookie("accesstoken", Accesstoken, CookieOptions);

        user = doctor;
        role = "دكتور";
        redirectUrl = "/dashboard/doctor";
      } else {
        return res.status(401).json({ message: "كلمة المرور غير صحيحة" });
      }
    }

    // 2. إذا مش دكتور، ابحث في موظفي الاستقبال
    if (!user) {
      const reception = await Receiption.findOne({ Id: Id });
      if (reception) {
        const isMatch = await bcrypt.compare(password, reception.password);
        if (isMatch) {
          Accesstoken = GenerateAccessToken(reception._id);
          await Receiption.findByIdAndUpdate(reception._id, {
            last_login: new Date(),
          });
          res.cookie("accesstoken", Accesstoken, CookieOptions);

          user = reception;
          role = "موظف استقبال";
          redirectUrl = "/dashboard/Reception";
        } else {
          return res.status(401).json({ message: "كلمة المرور غير صحيحة" });
        }
      }
    }

    // 3. إذا لا وجد دكتور ولا موظف
    if (!user) {
      return res
        .status(404)
        .json({ message: "رقم المستخدم أو كلمة المرور غير صحيحة" });
    }

    // 4. الرد النهائي
    return res.status(200).json({
      message: `تم تسجيل الدخول بنجاح كـ ${role}`,
      role: role,
      user: user,
      Accesstoken: Accesstoken,
      redirectUrl: redirectUrl,
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      message: "حدث خطأ في الخادم",
      error: error.message,
    });
  }
};
export const getDoctorDetails = async (req, res) => {
  try {
    const userId =req.userId
    let user = null;
    let role = "";
    // دكتور
    user = await Doctor.findById(userId).select("-password");
    if (user) {
      role = "دكتور";
    }

    // موظف استقبال
    if (!user) {
      user = await Receiption.findById(userId).select("-password");
      if (user) {
        role = "موظف استقبال";
      }
    }

    // طالب
    if (!user) {
      user = await Student.findById(userId).select("-password");
      if (user) {
        role = "طالب";
      }
    }

    if (!user) {
      return res.status(404).json({ message: "المستخدم غير موجود" });
    }

    return res.status(200).json({ user, role });
  } catch (error) {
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

export const getalldoctors = async (req, res) => {
  try {
    const getalldoctors = await Doctor.find({role:'دكتور'}).select("-password");
    if (getalldoctors) {
      return res.status(200).json({ message: getalldoctors });
    } else {
      return res.status(404).json({ message: "sth rror" });
    }
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

export const addDoctor = async (req, res) => {
  try {
    const {
      username,
      Id,
      password,
      email,
      department,
    } = req.body;
    if (
      !username ||
      !Id ||
      !password ||
      !email ||
      !department 
    ) {
      return res.status(404).json({ message: "جميع الحقول مطلوبة" });
    }
    if (username.length < 3) {
      return res
        .status(404)
        .json({ message: "الاسم يجب أن يتكون من 3 أحرف على الأقل" });
    }
    if (password.length < 5) {
      return res
        .status(404)
        .json({ message: "كلمة المرور يجب أن تكون على الأقل 5  أحرف." });
    }

    

    const doctor = await Doctor.findOne({ Id: Id });
    if (doctor) {
      return res.status(404).json({ message: "الدكتور مسجل بالفعل" });
    }
    const saltpassword = await bcrypt.genSalt(10);
    const haspassword = await bcrypt.hash(password, saltpassword);
    const payload = {
      username,
      Id,
      password: haspassword,
      email,
      department,
    };
    const createdoctor = new Doctor(payload);
    const savedDoctor = await createdoctor.save();
    if (savedDoctor) {
      return res.status(200).json({ message: "تم تسجيل الدكتور  بنجاح" });
    } else {
      return res.status(200).json({ message: "فشل تسجيل الدكتور" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error });
  }
};

export const UpdateDoctorDetails = async (req, res) => {
  try {
    const { username, Id, email, department ,password } = req.body;

    const payload = {
      username,
      Id,
      email,
      department,
    };
    
    const  id  = req.query.id;
    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      payload.password = hashedPassword;
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(id, payload);
    if (!updatedDoctor) {
      return res.status(404).json({ message: "لا يوجد بيانات للدكتور" });
    }
    return res.status(200).json({ message: "تم تحديث بيانات الدكتور بنجاح " });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const deleteDoctor = async (req, res) => {
  try {
    const  id  = req.query.id;
    const deletdDoctor = await Doctor.findByIdAndDelete({ _id: id });
    if (!deletdDoctor) {
      return res.status(404).json({ message: "لا يوجد بيانات للدكتور" });
    } else {
      return res.status(200).json({ message: " تم حذف بيانات الدكتور بنجاح" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getoneDoctor = async (req, res) => {
  try {
    const id = req.query.id
    const getalldoctor = await Doctor.findOne({_id:id}).select("-password");
    if (getalldoctor) {
      return res.status(200).json({ message: getalldoctor });
    } else {
      return res.status(404).json({ message: "sth rror" });
    }
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};


export const searchbydoctorId = async (req, res) => {
  try {
    const doctorId = req.query.doctorId;
    if (!doctorId) {
      return res.status(404).json({ message: "لا يوجد بيانات للكورس" });
    }
    const findeBydoctorId = await Doctor.findOne({ Id: doctorId });
    if (!findeBydoctorId) {
      return res.status(404).json({ message: "لا يوجد بيانات للكورس" });
    }
    return res.status(200).json({ message: findeBydoctorId });
  } catch (error) {
    console.log(error);
  }
};

export const getCourseStudents = async (req, res) => {
  try {
    const courseId = req.params.id;
    const doctorId = req.userId;


    const course = await Course.findOne({
      _id: courseId,
      doctorId: doctorId, // شرط إضافي
    }).populate("assignments.studentId", "-password");

    if (!course) {
      console.log("⚠️ لم يتم العثور على الكورس أو لا يتبع هذا الدكتور");
      return res
        .status(404)
        .json({ message: "لم يتم العثور على الكورس المناسب" });
    }

    const students = course.assignments.map(
      (assignment) => assignment.studentId
    );

    return res.status(200).json({ message: students });
  } catch (error) {
    console.error("🔥 خطأ:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const editDataDoctor = async (req, res) => {
  try {
    console.log("➡️ req.user:", req.user); // ✅ افحص محتوى req.user

    const { bio, educational_level, mobile, location } = req.body;

    const updated = await Doctor.findByIdAndUpdate(
      req.userId,
      { bio, educational_level, mobile, location },
      { new: true }
    );

    res.json({ success: true, data: updated });
  } catch (err) {
    console.error("❌ Failed to update profile info:", err.message);
    res.status(500).json({ success: false, message: "خطأ في تحديث البيانات" });
  }
};