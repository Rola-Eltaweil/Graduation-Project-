import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import Patient from "../model/Patient.js";
import fs from "fs";
import Course from "../model/Course.js";
import PatientCase from "../model/Patientcase.js";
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

export const DeleteImagecloudinary = async (req, res) => {
  try {
    const ImageUrl = req.query.image;
    const imagearr = ImageUrl.split("/");
    const URL = imagearr[imagearr.length - 1];
    const result = URL.split(".")[0];
    if (result) {
      const deleted = await cloudinary.uploader.destroy(result);
    }
    return res.status(200).json({ message: "deleted from cloudinary success" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const addpatient = async (req, res) => {
  try {
    const userId = req.userId;
    const {
      IdNumber,
      name,
      age,
      mobile,
      emergency_mobile,
      location,
      gender,
      diseases,
      sensetivity,
      content,
      diagnosis,
      images,
    } = req.body;

    if (name === "") {
      return res.status(400).json({ message: "من فضلك ادخل اسم المريض " });
    }
    if (IdNumber === "") {
      return res.status(400).json({ message: "من فضلك رقم المريض " });
    }
    if (age === "") {
      return res.status(400).json({ message: "من فضلك عمر المريض " });
    }
    if (location === "") {
      return res.status(400).json({ message: "من فضلك عنوان المريض " });
    }
    if (gender === "") {
      return res.status(400).json({ message: "من فضلك جنس المريض " });
    }
    if (diagnosis === "") {
      return res.status(400).json({ message: "قم بإدخال التشخيص" });
    }
    if (mobile === "") {
      return res.status(400).json({ message: "من فضلك ادخل رقم هاتف المريض " });
    }

    const patient = await Patient.findOne({ IdNumber: IdNumber });
    if (patient) {
      return res.status(400).json({ message: " المريض مسجل بالفعل" });
    }

    // 🟢 الجديد: البحث عن السنة الدراسية
    let academicYear = "";
    const course = await Course.findOne({
      courseName: { $regex: diagnosis, $options: "i" },
    });
    if (course) {
      academicYear = course.academicyear;
    }

    const createPatient = new Patient({
      name,
      IdNumber,
      age,
      mobile,
      emergency_mobile,
      location,
      gender,
      diseases,
      sensetivity,
      content,
      diagnosis,
      images,
      ReceptionId: userId,
      academicYear, // 🟢 أضفناها هنا
    });

    if (!createPatient) {
      return res.status(400).json({ message: "Sth wrong not created" });
    }

    const created = await createPatient.save();
    if (created) {
      return res.status(200).json({ message: "تم تسجيل المريض بنجاح" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const Getpatients = async (req, res) => {
  try {
    const userId = req.userId;
    const getallpatient = await Patient.find({ ReceptionId: userId }).sort({
      createdAt: -1,
    });
    if (getallpatient.length === 0) {
      return res
        .status(404)
        .json({ message: "لا يوجد مرضى مسجلين من قبلك حتى الآن" });
    }
    if (!getallpatient) {
      return res.status(404).json({ message: "لا يوجد بيانات مرضى" });
    } else {
      return res.status(200).json({ data: getallpatient });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const Getpatientsbyadmin = async (req, res) => {
  try {
    const getallpatient = await Patient.find().sort({
      createdAt: -1,
    });
    if (getallpatient.length === 0) {
      return res
        .status(404)
        .json({ message: "لا يوجد مرضى مسجلين من قبلك حتى الآن" });
    }
    if (!getallpatient) {
      return res.status(404).json({ message: "لا يوجد بيانات مرضى" });
    } else {
      return res.status(200).json({ data: getallpatient });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const latestpatientadmin = async (req, res) => {
  try {
    const userId = req.userId;
    const getpatient = await Patient.find().sort({ createdAt: -1 }).limit(5);
    if (!getpatient) {
      return res.status(404).json({ message: "لا يوجد مرضى مضافين مؤخرًا" });
    } else {
      return res.status(200).json({ data: getpatient });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
export const latestpatient = async (req, res) => {
  try {
    const userId = req.userId;
    const getpatient = await Patient.find({ ReceptionId: userId })
      .sort({ createdAt: -1 })
      .limit(5);
    if (!getpatient) {
      return res.status(404).json({ message: "لا يوجد مرضى مضافين مؤخرًا" });
    } else {
      return res.status(200).json({ data: getpatient });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const GetpatientById = async (req, res) => {
  try {
    const { id } = req.params;
    const getpatient = await Patient.findById(id);
    if (!getpatient) {
      return res.status(404).json({ message: "لا يتم العثور على المريض  " });
    } else {
      return res.status(200).json({ data: getpatient });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

export const UpdatepatientDetails = async (req, res) => {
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
    const {
      IdNumber,
      name,
      age,
      mobile,
      emergency_mobile,
      location,
      gender,
      diseases,
      sensetivity,
      content,
      images,
      diagnosis,
    } = req.body;

    const { id } = req.params;
    const updatedpatient = await Patient.findByIdAndUpdate(
      { _id: id },
      {
        IdNumber,
        name,
        age,
        mobile,
        emergency_mobile,
        location,
        gender,
        diseases,
        sensetivity,
        content,
        images: imagearr.length > 0 ? imagearr : req.body.images,
        diagnosis,
      }
    );
    if (!updatedpatient) {
      return res.status(404).json({ message: "No data updated" });
    }
    return res.status(200).json({ message: "updated success" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deletepatient = async (req, res) => {
  try {
    const { id } = req.params;
    const deletdpatient = await Patient.findByIdAndDelete({ _id: id });
    if (!deletdpatient) {
      return res.status(404).json({ message: "patient not found" });
    } else {
      return res.status(200).json({ message: " تم حذف بيانات المريض بنجاح" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const searchbypatientId = async (req, res) => {
  try {
    const { Id } = req.query;
    const getbyId = await Patient.findOne({ IdNumber: Id });
    if (!getbyId) {
      return res.status(404).json({ message: "لا يوجد بينانات لهذا المريض" });
    } else {
      return res.status(200).json({ data: getbyId });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const findpatientbyacadminyear = async (req, res) => {
  try {
    const { academicYear } = req.query;

    if (!academicYear || academicYear.trim() === "") {
      return res.status(400).json({ error: "يرجى تحديد السنة الدراسية" });
    }

    // 🟠 1️⃣ جيب كل المرضى المحجوزين مسبقًا (pending or submitted)
    const bookedPatients = await PatientCase.find({
      "assignedStudents.status": { $ne: "graded" },
    }).distinct("patientId");

    // 🟠 2️⃣ جيب المرضى التابعين للسنة الدراسية وما إلهم حالة حجز active
    const patients = await Patient.find({
      academicYear: { $regex: academicYear, $options: "i" },
      _id: { $nin: bookedPatients },
    });

    res.status(200).json({ data: patients });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
