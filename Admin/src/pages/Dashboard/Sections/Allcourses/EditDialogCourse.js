import React, { useContext, useEffect, useState } from "react";
import { Dialog, DialogContent } from "@mui/material";
import { IoClose } from "react-icons/io5";
import { Admincontext } from "../../../../context/admin";
import { EditData, GetData } from "../../../../utils/Api";
import { Endpoints } from "../../../../common/Api";
import toast from "react-hot-toast";
import { FaBook, FaBarcode, FaCalendarAlt, FaUserMd } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

const EditDialogCourse = () => {
  const {
    openEditcourse,
    doctors,
    setopenEditcourse,
    courseId,
    GetAllcourses,
  } = useContext(Admincontext);

  const [formData, setformData] = useState({
    code: "",
    courseName: "",
    academicyear: "",
    doctorId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    setopenEditcourse(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const editone = await EditData(
        `${Endpoints.UpdatecourseDetails.url}?id=${courseId}`,
        formData,
        { withCredentials: true }
      );
      if (editone) {
        toast.success(editone?.data?.message, {
          style: { fontSize: "16px", fontWeight: 600 },
        });
        setopenEditcourse(false);
        GetAllcourses();
      }
    } catch (error) {
      console.log(error);
      toast.error("حدث خطأ أثناء التحديث");
    }
  };

  useEffect(() => {
    if (courseId) {
      getCourseDetails();
    }
  }, [courseId]);

  const getCourseDetails = async () => {
    try {
      const res = await GetData(`${Endpoints.getoncourse.url}?id=${courseId}`, {
        withCredentials: true,
      });
      if (res) {
        const courseData = res?.data?.message;
        setformData({
          code: courseData.code || "",
          courseName: courseData.courseName || "",
          academicyear: courseData.academicyear || "",
          doctorId: courseData?.doctorId || "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Dialog fullWidth maxWidth="sm" open={openEditcourse} onClose={handleClose}>
      <DialogContent className="relative bg-gradient-to-br from-[#E0F7FA] to-[#FFFFFF] rounded-xl shadow-lg p-6">
        <IoClose
          className="h-5 w-5 cursor-pointer absolute right-4 top-4 text-[#129EC2] hover:text-[#107FA7] transition"
          onClick={handleClose}
        />

        <h2 className="text-center text-[17px] font-bold text-[#053E5B] mb-6">
          ✏️ تعديل بيانات الكورس
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="flex items-center gap-2 text-[#053E5B] text-[15px] font-semibold">
              <FaBook className="text-[18px] text-[#129EC2]" />
              اسم المادة
            </label>
            <input
              type="text"
              name="courseName"
              value={formData.courseName}
              onChange={handleChange}
              placeholder="أدخل اسم المادة"
              className="mt-1 p-3 text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
            />
          </div>

          <div className="flex flex-col">
            <label className="flex items-center gap-2 text-[#053E5B] text-[15px] font-semibold">
              <FaBarcode className="text-[18px] text-[#129EC2]" />
              كود المادة
            </label>
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="أدخل كود المادة"
              className="mt-1 p-3  text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
            />
          </div>

          <div className="flex flex-col relative">
            <label className="flex items-center gap-2 text-[#053E5B] text-[15px] font-semibold">
              <FaCalendarAlt className="text-[18px] text-[#129EC2]" />
              السنة الدراسية
            </label>
            <select
              name="academicyear"
              value={formData.academicyear}
              onChange={handleChange}
              className="mt-1 p-3  text-[14px] appearance-none rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
            >
              <option value="">اختر السنة الدراسية</option>
              <option value="الثالثة">الثالثة</option>
              <option value="الرابعة">الرابعة</option>
              <option value="الخامسة">الخامسة</option>
            </select>
            <IoIosArrowDown className="absolute text-[16px] top-[47px] cursor-pointer left-3 text-main" />
          </div>

          <div className="flex flex-col">
            <label className="flex items-center gap-2 text-[#053E5B] text-[15px] font-semibold">
              <FaUserMd className="text-[18px] text-[#129EC2]" />
              اسم الدكتور
            </label>
            <select
              name="doctorId"
              value={formData.doctorId}
              onChange={handleChange}
              className="outline-none appearance-none  w-full mt-2 border border-gray-300 rounded-md p-3 text-[16px]"
            >
              <option>
                <em>None</em>
              </option>

              {doctors?.map((doctor) => (
                <option
                  className="text-main font-medium text-[14px]"
                  key={doctor?._id}
                  value={doctor._id}
                >
                  {doctor?.username}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="bg-[#129EC2] hover:bg-[#107FA7] text-white text-[16px] font-semibold rounded-md py-2 mt-4 transition"
          >
            حفظ التعديلات
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditDialogCourse;
