
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import Student from "../model/student.js";
import bcrypt from 'bcrypt'
import {GenerateAccessToken} from '../utils/Accesstoken.js'
import Course from "../model/Course.js";
import mongoose from "mongoose";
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
export const loginstudent = async (req, res) => {
  try {
    const { Id, password } = req.body;
    if (!Id || !password) {
      return res.status(404).json({ message: "جميع الحقول مطلوبة" });
    }
    const student = await Student.findOne({ Id: Id });
    if (!student) {
      return res.status(404).json({ message: " رقم المستخدم او كلمة المرور غير صحيحة" });
    } else {
      const comparehas = await bcrypt.compare(password, student.password);
      if (!comparehas) {
        return res
          .status(400)
          .json({ message: "رقم المستخدم او كلمة المرور غير صحيحة" });
      } else {
        const Accesstoken = GenerateAccessToken(student._id);
        const update_lastlogin = await Student.findByIdAndUpdate(student._id, {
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
          .json({
            message: "تم تسجيل الدخول نجاح",
            token: Accesstoken,
            data: student,
          });
      }
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getallstudents = async (req, res) => {
  try {
    const students = await Student.find().select("-password");

    if (!students || students.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "لا يوجد طلاب مسجلين حالياً." });
    }

    return res.status(200).json({
      success: true,
      data: students,
    });
  } catch (error) {
    console.error("Error fetching students:", error);
    return res.status(500).json({
      success: false,
      message: "حدث خطأ أثناء جلب بيانات الطلاب.",
      error: error.message,
    });
  }
};



export const getone = async (req, res) => {
  try {
    const id = req.query.id
    const getone = await Student.find({_id:id}).select("-password");
    if (getone) {
      return res.status(200).json({ message: getone });
    } else {
      return res.status(404).json({ message: "sth rror" });
    }
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

export const searchstudentbyId = async (req, res) => {
  try {
    const Idstudent = req.query.Idstudent;
    if (!Idstudent) {
      return res.status(404).json({ message: "لا يوجد بيانات للطالب" });
    }
    const findeBystudentId = await Student.findOne({ Id: Idstudent });
    if (!findeBystudentId) {
      return res.status(404).json({ message: "لا يوجد بيانات للطالب" });
    }
    return res.status(200).json({ message: findeBystudentId });
  } catch (error) {
    console.log(error);
  }
};


export const addStudent = async (req, res) => {
  try {
    const { name, Id, password, academicyear } = req.body;
    if (!name || !Id || !password || !academicyear) {
      return res.status(404).json({ message: "جميع الحقول مطلوبة" });
    }
    if (name.length < 3) {
      return res
        .status(404)
        .json({ message: "الاسم يجب أن يتكون من 3 أحرف على الأقل" });
    }
    if (password.length < 5) {
      return res
        .status(404)
        .json({ message: "كلمة المرور يجب أن تكون على الأقل 5  أحرف." });
    }
    const stringId = Id.toString();
    if (stringId.length !== 9) {
      return res.status(404).json({
        message:
          "تنسيق الرقم الجامعي غير صحيح. يجب أن يتكون من 9 أرقام بالضبط.",
      });
    }
    const student = await Student.findOne({ Id: Id });
    if (student) {
      return res.status(404).json({ message: "الطالب مسجل بالفعل" });
    }
    const saltpassword = await bcrypt.genSalt(10);
    const haspassword =await bcrypt.hash(password, saltpassword);
    const payload = {
      name,
      Id,
      password: haspassword,
      academicyear,
    };
    const createstudet = new Student(payload);
    const createStudent = await createstudet.save();
    if (createStudent) {
      return res.status(200).json({ message: "تم تسجيل الطالب  بنجاح" });
    } else {
      return res.status(200).json({ message: "فشل تسجيل الطالب" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error });
  }
};




export const UpdateStudentDetails = async (req, res) => {
  try {
    const { name, Id, password, academicyear, location } = req.body;

    const id = req.query.id;

    const payload = {
      name,
      Id,
      academicyear,
      location,
    };

    // إذا في كلمة مرور:
    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      payload.password = hashedPassword;
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, payload, {
      new: true,
    });

    if (!updatedStudent) {
      return res.status(404).json({ message: "لا يوجد بيانات للطالب" });
    }

    return res.status(200).json({ message: "تم تحديث بيانات الطالب بنجاح " });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const deletestudent = async (req, res) => {
  try {
    const id =req.query.id
    const deletdstudent = await Student.findByIdAndDelete({_id:id})
    if (!deletdstudent) {
      return res.status(404).json({ message: "لا يوجد بيانات للطالب" });
    } else {
      return res.status(200).json({ message: " تم حذف بيانات الطالب بنجاح" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const GetstudentDetails =async(req,res)=>{
  try {
    const userId = req.userId;
    const findalldetails = await Student.find({ _id: userId });
    return res.status(200).json({
      message: "تم تسجيل الدخول نجاح",
      data: findalldetails,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export const getStudentGrades = async (req, res) => {
  try {
    const { id } = req.params;

    // تأكد من وجود الطالب
    const student = await Student.findById(id).select("-password");
    if (!student) {
      return res.status(404).json({ message: "الطالب غير موجود" });
    }

    const objectId = new mongoose.Types.ObjectId(id);

    const courses = await Course.find({ "assignments.studentId": objectId });
    const grades = courses.map((course) => {
      const studentAssignment = course.assignments.find(
        (a) => a.studentId.toString() === id
      );

      return {
        courseName: course.courseName,
        courseCode: course.code,
        academicyear: course.academicyear,
        grade: studentAssignment?.grade,
        feedback: studentAssignment?.feedback,
        submittedAt: studentAssignment?.submittedAt,
      };
    });

    return res.status(200).json({
      student: {
        id: student._id,
        name: student.name,
        Id: student.Id,
        academicyear: student.academicyear,
      },
      grades,
    });
  } catch (error) {
    console.error("Error in getStudentGrades:", error);
    return res.status(500).json({ message: "خطأ في السيرفر" });
  }
};
