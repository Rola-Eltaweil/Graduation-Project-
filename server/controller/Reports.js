import Report from "../model/ReportsSchem.js";
import Notification from "../model/Notification.js";
import Announcement from "../model/Anoncment.js";
import Student from "../model/student.js";
import PatientCase from "../model/Patientcase.js";
import Course from "../model/Course.js";
import mongoose from "mongoose";
export const submitReport = async (req, res) => {
  try {
    const { studentId, title, description, courseId, announcementId } =
      req.body;

    if (!req.file) {
      return res.status(400).json({ message: "❌ يرجى رفع ملف التقرير." });
    }

    const fileUrl = `/uploads/${req.file.filename}`;

    const patientCase = await PatientCase.findOne({
      courseId: courseId,
      "assignedStudents.studentId": studentId,
    });

    const newReport = new Report({
      student: studentId,
      title,
      description,
      fileUrl,
      courseId,
      announcementId,
      patientCaseId: patientCase?._id || undefined, // 👈 يتم ربطها إن وُجدت
    });

    await newReport.save();
    const course = await Course.findById(courseId);
    if (course) {
      // التأكد من عدم وجود تقرير مكرر لنفس الطالب
      const existing = course.assignments.find(
        (a) => a.studentId.toString() === studentId
      );

      if (!existing) {
        course.assignments.push({
          studentId,
          fileUrl,
          announcementId, // ✅ أضف هذا السطر
        });
        await course.save();
      }
    }

    // 🔔 الحصول على الإعلان والدكتور
    const announcement = await Announcement.findById(announcementId)
      .populate("doctor")
      .populate("courseId"); // ✅ هنا نجيب تفاصيل الكورس

    if (announcement && announcement.doctor) {
      // 🔔 إشعار للدكتور
      const doctorNotification = new Notification({
        userId: announcement.doctor._id,
        type: "assignment",
        title: "📤 تقرير جديد",
        message: `قام الطالب بتسليم تقرير بعنوان "${title}" في المادة ${
          announcement.courseId?.courseName || ""
        }`,
        courseId,
      });

      // 🔔 إشعار للطالب نفسه
      const studentNotification = new Notification({
        userId: studentId,
        type: "assignment",
        title: "✅ تم تسليم التقرير",
        message: `تم تسليم التقرير الخاص بك بعنوان "${title}" في مادة ${
          announcement.courseId.courseName || ""
        }`,
        courseId,
      });

      // حفظ الإشعارين معًا
      await Notification.insertMany([doctorNotification, studentNotification]);
    }

    res.status(201).json({
      message: "✅ تم تسليم التقرير بنجاح.",
      report: newReport,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error });
  }
};

export const Checksubmit = async (req, res) => {
  try {
    const { studentId, announcementId } = req.query;

    if (!studentId || !announcementId) {
      return res
        .status(400)
        .json({ message: "❌ يجب توفير رقم الطالب ورقم الإعلان." });
    }

    const report = await Report.findOne({
      student: studentId,
      announcementId: announcementId,
    });

    if (report) {
      return res.json({
        isSubmitted: true,
        reportId: report._id, // ✅ أضف هذا السطر المهم
      });
    } else {
      return res.json({ isSubmitted: false });
    }
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "حدث خطأ أثناء التحقق من حالة التسليم." });
  }
};

export const deletereport = async (req, res) => {
  const reportId = req.params.id;

  try {
    const deletedReport = await Report.findByIdAndDelete(reportId).populate(
      "courseId"
    );

    if (!deletedReport) {
      return res.status(404).json({ message: "لم يتم العثور على التقرير." });
    }

    const courseName = deletedReport.courseId?.courseName || "غير معروفة";

    // 🔔 إرسال إشعار للطالب
    const notification = new Notification({
      userId: deletedReport.student,
      type: "assignment", // أو "reportDeleted" إذا عندك enum جديد
      title: "🗑️ حذف التقرير",
      message: `تم حذف التقرير بعنوان "${deletedReport.title}" من مادة ${courseName}.`,
      courseId: deletedReport.courseId?._id || null,
    });

    await notification.save();

    res.status(200).json({ message: "✅ تم حذف التقرير بنجاح." });
  } catch (error) {
    console.error("❌ خطأ أثناء حذف التقرير:", error);
    res.status(500).json({ message: "حدث خطأ أثناء حذف التقرير." });
  }
};

export const countReportsInLastWeek = async (req, res) => {
  try {
    const { studentId } = req.query;

    if (!studentId) {
      return res.status(400).json({ message: "يرجى تزويد رقم الطالب." });
    }

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const count = await Report.countDocuments({
      student: studentId,
      submittedAt: { $gte: oneWeekAgo }, // ✅ التعديل هنا
    });

    return res.status(200).json({
      message: "📊 تم جلب عدد التقارير بنجاح.",
      count,
    });
  } catch (error) {
    console.error("❌ خطأ في حساب عدد التقارير:", error);
    return res
      .status(500)
      .json({ message: error.message || "حدث خطأ أثناء جلب عدد التقارير." });
  }
};
export const GetReportsbystudent = async (req, res) => {
  try {
    const { studentId } = req.query;

    if (!studentId) {
      return res.status(400).json({ message: "يجب إرسال معرف الطالب" });
    }

    // تأكد من أن studentId هو ObjectId صالح
    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({ message: "معرف الطالب غير صالح" });
    }

    // لا داعي للبحث عن الطالب — فقط استخدم studentId مباشرة
    const reports = await Report.find({
      student: studentId,
      fileUrl: { $exists: true, $ne: "" },
    })
      .populate({
        path: "courseId",
        select: "courseName assignments",
      })
      .populate("announcementId", "title createdAt");

    return res.status(200).json({ message: reports });
  } catch (error) {
    console.error("خطأ أثناء جلب التقارير:", error);
    return res
      .status(500)
      .json({ message: "حدث خطأ أثناء جلب تقارير الطالب." });
  }
};
export const getReportPatientCase = async (req, res) => {
  try {
    const { reportId } = req.query;

    if (!reportId || reportId === "undefined") {
      return res
        .status(400)
        .json({ message: "يرجى إرسال رقم التقرير بشكل صحيح" });
    }

    const report = await Report.findById(reportId);
    if (!report || !report.patientCaseId) {
      return res
        .status(404)
        .json({ message: "لا توجد حالة مرتبطة بهذا التقرير" });
    }

    const patientCase = await PatientCase.findById(report.patientCaseId)
      .populate(
        "patientId",
        "IdNumber name age mobile  location gender diseases sensetivity content diagnosis images"
      )
      .populate({
        path: "courseId",
        select: "courseName assignments",
      });

    return res.status(200).json({ data: patientCase });
  } catch (error) {
    console.error("❌ خطأ في جلب حالة المريض:", error);
    return res.status(500).json({
      message: "حدث خطأ أثناء جلب بيانات الحالة",
      error: error.message,
    });
  }
};

export const countReportsToday = async (req, res) => {
  try {
    const { studentId } = req.query;

    if (!studentId) {
      return res.status(400).json({ message: "يرجى تزويد رقم الطالب." });
    }

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    // 🟢 نهاية اليوم (23:59:59)
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const count = await Report.countDocuments({
      student: studentId,
      submittedAt: { $gte: startOfDay, $lte: endOfDay }, // ✅ اليوم الحالي
    });

    return res.status(200).json({
      message: "📊 تم جلب عدد تقارير اليوم بنجاح.",
      count,
    });
  } catch (error) {
    console.error("❌ خطأ في حساب عدد تقارير اليوم:", error);
    return res
      .status(500)
      .json({
        message: error.message || "حدث خطأ أثناء جلب عدد تقارير اليوم.",
      });
  }
};

