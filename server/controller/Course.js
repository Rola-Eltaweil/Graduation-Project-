import Course from '../model/Course.js'
import Student from '../model/student.js';



export const addcourse = async (req, res) => {
  try {
    const { code, courseName, academicyear, doctorId } = req.body;
    if (!code || !courseName || !academicyear || !doctorId ) {
      return res.status(404).json({ message: "جميع الحقول مطلوبة" });
    }

    const course = await Course.findOne({ code: code });
    if (course) {
      return res.status(400).json({ message: "الكورس مسجل بالفعل" });
    }
    const payload = {
      code,
      courseName,
      academicyear,
      doctorId,
    };
    const createdcourse = new Course(payload);
    const savedcourse = await createdcourse.save();
    if (savedcourse) {
      return res.status(200).json({ message: "تم تسجيل الكورس  بنجاح" });
    } else {
      return res.status(200).json({ message: "فشل تسجيل الكورس" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error });
  }
};

export const Getallcoures = async (req, res) => {
  try {

    const getallcourses = await Course.find().populate({
      path: "doctorId",
      match: { role: "دكتور" }, // هنا حددنا الرول
    });
    if (getallcourses) {
      return res.status(200).json({ message: getallcourses });
    } else {
      return res.status(404).json({ message: "sth error" });
    }
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};


export const UpdatecourseDetails = async (req, res) => {
  try {
    const { code, courseName, academicyear, doctorId } = req.body;
    const id = req.query.id;

    const payload = {
      code,
      courseName,
      academicyear,
      doctorId,
    };
  

    const updatedDoctor = await Course.findByIdAndUpdate(id, payload);
    if (!updatedDoctor) {
      return res.status(404).json({ message: "لا يوجد بيانات للكورس" });
    }
    return res.status(200).json({ message: "تم تحديث بيانات الكورس بنجاح " });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const deletecourse = async (req, res) => {
  try {
    const  id  = req.query.id;
    const deletdcourse = await Course.findByIdAndDelete({ _id: id });
    if (!deletdcourse) {
      return res.status(404).json({ message: "لا يوجد بيانات الكورس" });
    } else {
      return res.status(200).json({ message: " تم حذف بيانات الكورس بنجاح" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getonecourse = async (req, res) => {
  try {
    const id = req.query.id
    const getcourse = await Course.findOne({ _id: id });
    if (getcourse) {
      return res.status(200).json({ message: getcourse });
    } else {
      return res.status(404).json({ message: "sth rror" });
    }
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

export const searchbycourseId = async (req, res) => {
  try {
    const code = req.query.code;
    if (!code) {
      return res.status(404).json({ message: "لا يوجد بيانات للكورس" });
    }
    const findeBycourseId = await Course.findOne({ code: code });
    if (!findeBycourseId) {
      return res.status(404).json({ message: "لا يوجد بيانات للكورس" });
    }
    return res.status(200).json({ message: findeBycourseId });
  } catch (error) {
    console.log(error);
  }
}
;

export const getDoctorCourses = async (req, res) => {
  try {
    const doctorId = req.userId; // جاي من الميدل وير
    if (!doctorId) {
      return res.status(400).json({ message: "لا يوجد معرّف للدكتور" });
    }

    const courses = await Course.find({ doctorId: doctorId }).sort({
      createdAt: -1,
    });

    if (!courses || courses.length === 0) {
      return res.status(404).json({ message: "لا يوجد كورسات لهذا الدكتور" });
    }

    return res.status(200).json({ message: courses });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const addFeedbackToAssignment = async (req, res) => {
  try {
    const { courseId, studentId, grade, feedback } = req.body;

    if (!courseId || !studentId) {
      return res
        .status(400)
        .json({ message: "يرجى إرسال courseId و studentId" });
    }

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "الكورس غير موجود" });

    const assignment = course.assignments.find(
      (a) => a.studentId.toString() === studentId
    );

    if (!assignment) {
      return res
        .status(404)
        .json({ message: "لم يتم العثور على تقرير الطالب" });
    }

    assignment.grade = grade || assignment.grade;
    assignment.feedback = feedback || assignment.feedback;

    await course.save();

    return res
      .status(200)
      .json({ message: "تم تحديث التقييم بنجاح", assignment });
  } catch (err) {
    console.error("❌ خطأ في تحديث التقييم:", err);
    return res.status(500).json({ message: "فشل السيرفر", error: err.message });
  }
};


