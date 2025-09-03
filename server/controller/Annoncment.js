import Announcement from "../model/Anoncment.js";
import PatientCases from "../model/Patientcase.js";
import mongoose from 'mongoose'


export const addAnnoncment = async (req, res) => {
  try {
    const { title, description, deadline, totalgrade, courseId, doctor } =
      req.body;

    const newAnnouncement = new Announcement({
      doctor: new mongoose.Types.ObjectId(doctor),
      courseId: new mongoose.Types.ObjectId(courseId),
      title,
      description,
      deadline,
      totalgrade,
    });

    await newAnnouncement.save();
    res.status(201).json({
      message: "✅ تم إنشاء الإعلان بنجاح",
      announcement: newAnnouncement,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message || error });
  }
};

export const announcementsStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const objectStudentId = new mongoose.Types.ObjectId(studentId);

    // 1. الحصول على جميع الـ patient cases اللي الطالب حاجزها
    const patientCases = await PatientCases.find({
      "assignedStudents.studentId": objectStudentId,
    });

    // 2. استخراج جميع courseIds وتحويلها لـ ObjectId
    const courseIds = patientCases
      .filter((pc) => pc.courseId)
      .map((pc) => new mongoose.Types.ObjectId(pc.courseId));

      
    if (courseIds.length === 0) {
      return res.status(200).json({ announcements: [] });
    }

    // 3. جلب الإعلانات المرتبطة بهذي الـ courseIds
    const announcements = await Announcement.find({
      courseId: { $in: courseIds },
      doctor: { $ne: null },
    })
      .populate("courseId")
      .populate("doctor");

    return res.status(200).json({ announcements });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "حدث خطأ أثناء جلب الإعلانات." });
  }
};

export const getDoctorAnnouncements = async (req, res) => {
  try {
    const { doctorId } = req.params;

    if (!doctorId) {
      return res.status(400).json({ message: "معرف الدكتور مفقود." });
    }

    const announcements = await Announcement.find({ doctor: doctorId })
      .populate("courseId", "courseName") // عرض اسم المادة فقط
      .sort({ createdAt: -1 }); // الأحدث أولاً

    res.status(200).json(announcements);
  } catch (error) {
    console.error("فشل في جلب الإعلانات:", error);
    res.status(500).json({ message: "حدث خطأ أثناء جلب الإعلانات." });
  }
};

export const updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const updated = await Announcement.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "الإعلان غير موجود" });
    }

    res.status(200).json({ message: "✅ تم تحديث الإعلان", updated });
  } catch (error) {
    console.error("❌ فشل في تعديل الإعلان:", error);
    res.status(500).json({ message: "حدث خطأ أثناء التعديل" });
  }
};

export const deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Announcement.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "الإعلان غير موجود" });
    }

    res.status(200).json({ message: "✅ تم حذف الإعلان بنجاح" });
  } catch (error) {
    console.error("❌ فشل في حذف الإعلان:", error);
    res.status(500).json({ message: "حدث خطأ أثناء الحذف" });
  }
};
