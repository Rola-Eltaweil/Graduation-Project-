import mongoose from "mongoose"; // تأكد أنه موجود في أعلى الملف

import PatientCase from "../model/Patientcase.js";
import Patient from "../model/Patient.js";
import Course from "../model/Course.js";
import Notification from "../model/Notification.js";
import Student from "../model/student.js";

export const addpatientcase = async (req, res) => {
  try {
    const { patientId, courseId, studentId } = req.body;

    if (!patientId || !studentId) {
      return res.status(400).json({ message: "يرجى تحديد المريض والطالب" });
    }

    // تأكد أن الحالة لم تُحجز مسبقًا
    const existingCase = await PatientCase.findOne({
      patientId: patientId,
      "assignedStudents.status": { $ne: "graded" },
    });
    if (existingCase) {
      return res.status(400).json({ message: "هذه الحالة محجوزة بالفعل" });
    }

    let finalCourseId = courseId;
    let courseName = "";
    let doctorId = null;

    const patient = await Patient.findById(patientId);

    if (!finalCourseId && patient?.diagnosis) {
      // محاولة استنتاج الكورس من التشخيص
      const course = await Course.findOne({
        courseName: { $regex: patient.diagnosis, $options: "i" },
      });
      if (course) {
        finalCourseId = course._id;
        courseName = course.courseName;
        doctorId = course.doctorId; // ✅ ربط الدكتور من الكورس
      }
    } else if (finalCourseId) {
      const course = await Course.findById(finalCourseId);
      if (course) {
        courseName = course.courseName;
        doctorId = course.doctorId; // ✅ ربط الدكتور من الكورس
      }
    }

    // إذا لم نجد doctorId حتى الآن
    if (!doctorId) {
      return res
        .status(400)
        .json({ message: "لم يتم تحديد الدكتور بشكل صحيح من الكورس" });
    }

    const newPatientCase = new PatientCase({
      patientId,
      courseId: finalCourseId || null,
      doctorId, // ✅ هنا الإضافة الأساسية
      assignedStudents: [
        {
          studentId: studentId,
          status: "pending",
        },
      ],
      notes: "",
    });

    await newPatientCase.save();

    // 🔔 إشعار للطالب
    const notification = new Notification({
      userId: studentId,
      type: "general",
      title: "📌 حجز حالة جديدة",
      message: `تم حجز المريض ${patient?.name || ""} ضمن مادة ${
        courseName || "غير معروفة"
      }`,
      courseId: finalCourseId || null,
    });
    await notification.save();

    res.status(201).json({
      message: "تم حجز الحالة بنجاح",
      data: newPatientCase,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ في الخادم" });
  }
};

export const cancelPatientCase = async (req, res) => {
  try {
    const { patientCaseId } = req.params;
    const studentId = req.userId;

    if (!patientCaseId || !studentId) {
      return res.status(400).json({ message: "يرجى تحديد الحالة والطالب" });
    }

    const patientCase = await PatientCase.findById(patientCaseId).populate(
      "patientId"
    );

    if (!patientCase) {
      return res.status(404).json({ message: "لم يتم العثور على الحالة" });
    }

    // حذف الطالب من قائمة الحجز
    patientCase.assignedStudents = patientCase.assignedStudents.filter(
      (student) => student.studentId.toString() !== studentId.toString()
    );

    // حذف الحالة إذا لم يبقَ طلاب
    let isDeleted = false;
    if (patientCase.assignedStudents.length === 0) {
      await PatientCase.findByIdAndDelete(patientCaseId);
      isDeleted = true;
    } else {
      await patientCase.save();
    }

    // إرسال إشعار للطالب
    const notification = new Notification({
      userId: studentId,
      type: "general", // أضف هذا النوع في enum إذا لزم
      title: "📛 إلغاء الحجز",
      message: `تم إلغاء حجز الحالة الخاصة بالمريض ${
        patientCase.patientId?.name || "المريض"
      }.`,
    });

    await notification.save();

    res.status(200).json({ message: "تم إلغاء الحجز بنجاح" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ في الخادم" });
  }
};

export const getBookedPatientsByStudent = async (req, res) => {
  try {
    const studentId = req.userId;

    if (!studentId) {
      return res.status(400).json({ message: "يرجى تحديد الطالب" });
    }

    const patientCases = await PatientCase.find({
      "assignedStudents.studentId": studentId,
    }).populate("patientId");

    const bookedPatients = patientCases.map((pCase) => {
      return {
        ...pCase.toObject(), // كل بيانات الحالة (PatientCase)
        patientData: pCase.patientId.toObject(), // بيانات المريض بشكل منفصل
      };
    });

    res.status(200).json({
      message: "تم جلب المرضى المحجوزين بنجاح",
      data: bookedPatients,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ في الخادم" });
  }
};

export const GetpatientcaseById = async (req, res) => {
  try {
    const { id } = req.params;

    const getpatient = await PatientCase.findById(id)
      .populate("patientId") // معلومات المريض
      .populate("courseId") // معلومات الكورس
      .populate("assignedStudents.studentId"); // الطلاب المخصصين للحالة

    if (!getpatient) {
      return res.status(404).json({ message: "لا يتم العثور على المريض" });
    }

    return res.status(200).json({ data: getpatient });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

export const searchCaseStudentbyId = async (req, res) => {
  try {
    const caseId = req.query.caseId;
    if (!caseId) {
      return res.status(400).json({ message: "رقم الحالة مطلوب" });
    }

    // أولاً، نبحث عن المريض الذي يحمل رقم الحالة هذا
    const patient = await Patient.findOne({ IdNumber: caseId });
    if (!patient) {
      return res.status(404).json({ message: "لا يوجد مريض بهذا الرقم" });
    }

    // الآن نبحث عن حالة مرتبطة بهذا المريض
    const patientCase = await PatientCase.findOne({
      patientId: patient._id,
    }).populate("patientId");

    if (!patientCase) {
      return res.status(404).json({ message: "لا يوجد بيانات للحالة" });
    }

    return res.status(200).json({ message: patientCase });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
};

export const getLast5PatientCasesForDoctor = async (req, res) => {
  try {
    const doctorId = req.userId; // الدكتور المسجل دخوله

    // 1. جلب المواد التي يدرسها الدكتور
    const courses = await Course.find({ doctorId }).select("_id");
    const courseIds = courses.map((c) => c._id);

    // 2. جلب آخر 5 حالات مرضية مرتبطة بهذه المواد
    const cases = await PatientCase.find({
      courseId: { $in: courseIds },
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("patientId")
      .populate("assignedStudents.studentId")
      .populate("courseId");

    return res.status(200).json({
      message: "تم جلب آخر 5 حالات محجوزة لمواد الدكتور بنجاح",
      data: cases,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

export const getStudentsWithBookingsForCourse = async (req, res) => {
  try {
    const doctorId = req.userId;
    const courseId = req.params.id;

    console.log("📌 Doctor ID:", doctorId);
    console.log("📌 Course ID:", courseId);

    // جلب الحالات المرتبطة بالكورس والدكتور + الطلاب + المريض + الكورس نفسه
    const patientCases = await PatientCase.find({
      doctorId,
      courseId,
    })
      .populate("assignedStudents.studentId", "-password")
      .populate("patientId")
      .populate("courseId");

    // استخراج جميع الطلاب
    const allStudents = patientCases.flatMap((pc) =>
      pc.assignedStudents
        .filter((a) => a.studentId)
        .map((a) => ({
          student: a.studentId,
          patient: pc.patientId,
          course: pc.courseId,
        }))
    );

    // إزالة التكرار حسب student._id
    const uniqueStudentsMap = new Map();
    allStudents.forEach((item) => {
      uniqueStudentsMap.set(item.student._id.toString(), item);
    });

    const uniqueStudentsWithInfo = Array.from(uniqueStudentsMap.values());

    return res.status(200).json({ message: uniqueStudentsWithInfo });
  } catch (error) {
    console.error("🔥 Error fetching students with bookings:", error);
    return res.status(500).json({ message: error.message });
  }
};


export const getPatientCasesByStudentUniqId = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findOne({ Id: id });
    if (!student) {
      return res.status(404).json({ message: "الطالب غير موجود" });
    }

    // نبحث عن الحالات المرتبطة بالطالب
    const cases = await PatientCase.find({
      "assignedStudents.studentId": student._id,
    })
      .populate("patientId")
      .populate("courseId")
      .populate("doctorId")
      .populate("assignedStudents.studentId");

    if (!cases.length) {
      return res.status(404).json({ message: "لا يوجد بيانات للطالب" });
    }

    return res.status(200).json({ message: cases });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
};

export const getUnbookedPatientsByStudentLocation = async (req, res) => {
  try {
    const studentId = req.params.id;
    const { academicYear } = req.query;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "الطالب غير موجود" });
    }

    const location = student.location;

    // جلب المرضى حسب الموقع والسنة الدراسية
    const patientsInLocation = await Patient.find({
      location,
      academicYear,
    });

    // ✅ فقط المرضى المحجوزين ولم يتم تقييمهم وتحويل الـ ObjectId إلى Strings
    const bookedPatientIds = (
      await PatientCase.find({
        "assignedStudents.status": { $ne: "graded" },
      }).distinct("patientId")
    ).map((id) => id.toString());

    // استثناء المرضى المحجوزين
    const unbookedPatients = patientsInLocation.filter(
      (p) => !bookedPatientIds.includes(p._id.toString())
    );

    return res.status(200).json({
      message: "تم جلب الحالات غير المحجوزة بنجاح",
      data: unbookedPatients,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
};





