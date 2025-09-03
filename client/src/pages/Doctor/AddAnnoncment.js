import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { FiBookOpen, FiCalendar, FiCheckSquare, FiEdit } from "react-icons/fi";
import { MdOutlineGrade } from "react-icons/md";
import { FaChalkboardTeacher, FaChevronDown } from "react-icons/fa";
import toast from "react-hot-toast";
import { Usercontext } from "../../context/User";
import { Endpoint } from "../../common/routes";

const CreateAnnouncementForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [totalGrade, setTotalGrade] = useState("");
  const [courseId, setCourseId] = useState("");
  const [courses, setCourses] = useState([]);
  const { Getallcourses, Allcourses, user } = useContext(Usercontext);

  useEffect(() => {
    Getallcourses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!courseId) {
      toast.error("❌ يرجى اختيار المادة.");
      return;
    }

    try {
      const announcementData = {
        doctor: user?._id, 
        courseId,
        title,
        description,
        deadline,
        totalgrade: totalGrade,
      };

      const response = await axios.post(
        Endpoint.addAnnoncment.url,
        announcementData
      );

      toast.success("✅ تم إنشاء الإعلان بنجاح!", {
        style: { fontSize: "14px", fontWeight: 600 },
      });
     console.log(response);
      // إعادة تعيين القيم بعد الإرسال
      setTitle("");
      setDescription("");
      setDeadline("");
      setTotalGrade("");
      setCourseId("");
    } catch (error) {
      toast.error("❌ حدث خطأ أثناء إنشاء الإعلان.");
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#E9F9FF] to-[#D2E7EF] py-5 px-6 rounded-xl shadow-lg max-w-4xl mt-5">
      <h2 className="text-[16px] font-semibold text-[#053E5B] mb-6 flex items-center gap-2">
        <FiEdit className="w-5 h-5 text-main" />
        إنشاء إعلان / واجب جديد
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {/* العمود الأول */}
        <div className="space-y-3">
          {/* عنوان الإعلان */}
          <div className="mb-5">
            <label className="mb-1 text-[14px] font-medium text-blue-900 flex items-center gap-1">
              <FiBookOpen className="w-4 h-4 text-main" />
              عنوان الإعلان *
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-blue-200 p-2.5 shadow-sm text-[14px] outline-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="مثال: واجب الفصل الأول"
            />
          </div>

          {/* الوصف */}
          <div>
            <label className="mb-1 text-[14px] font-medium text-blue-900 flex items-center gap-1">
              <FiEdit className="w-4 h-4 text-main" />
              وصف الإعلان
            </label>
            <textarea
              className="w-full rounded-lg border border-blue-200 p-2.5 resize-none shadow-sm text-[14px] outline-none"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="يمكنك كتابة ملاحظات إضافية..."
            ></textarea>
          </div>
        </div>

        {/* العمود الثاني */}
        <div className="space-y-3">
          {/* الموعد النهائي */}
          <div className="mb-5">
            <label className="mb-1 text-[14px] font-medium text-blue-900 flex items-center gap-1">
              <FiCalendar className="w-4 h-4 text-main" />
              الموعد النهائي *
            </label>
            <input
              type="date"
              className="w-full rounded-lg border border-blue-200 p-2.5 shadow-sm text-[14px] outline-none"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
          </div>

          {/* العلامة الكاملة */}
          <div className="mb-5">
            <label className="mb-1 text-[14px] font-medium text-blue-900 flex items-center gap-1">
              <MdOutlineGrade className="w-4 h-4 text-main" />
              العلامة الكاملة *
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-blue-200 p-2.5 shadow-sm text-[14px] outline-none"
              value={totalGrade}
              onChange={(e) => setTotalGrade(e.target.value)}
              required
              placeholder="50/100"
            />
          </div>

          {/* المادة */}
          <div className="pt-3 relative">
            <label className="mb-1 text-[14px] font-medium text-blue-900 flex items-center gap-1">
              <FaChalkboardTeacher className="w-4 h-4 text-main" />
              اختر المادة *
            </label>
            <select
              className="w-full appearance-none rounded-lg border border-blue-200 p-2.5 shadow-sm text-[14px] outline-none"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              required
            >
              <option value="">-- اختر المادة --</option>
              {Allcourses?.map((course) => (
                <option key={course?._id} value={course?._id}>
                  {course?.courseName}
                </option>
              ))}
            </select>
            <div className="absolute left-5 top-[60px]">
              <FaChevronDown className="absolute h-2.5 w-2.5    text-main " />
            </div>
          </div>
        </div>

        {/* الزر */}
        <div className="md:col-span-2 mt-10">
          <button
            type="submit"
            className="w-full bg-main text-white py-2.5 rounded-lg font-semibold text-[15px] hover:bg-[#053e5bcf] transition-all flex items-center justify-center gap-2"
          >
            <FiCheckSquare className="w-5 h-5" />
            إنشاء الإعلان
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateAnnouncementForm;
