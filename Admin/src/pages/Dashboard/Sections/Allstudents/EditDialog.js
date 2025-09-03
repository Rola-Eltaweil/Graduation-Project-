import { Dialog, DialogContent } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { AiOutlinePhone } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { Admincontext } from "../../../../context/admin";
import {
  FaCalendarAlt,
  FaIdCard,
  FaLock,
  FaUserGraduate,
} from "react-icons/fa";
import { IoIosArrowDown, IoMdEye, IoMdEyeOff } from "react-icons/io";
import { EditData, GetData } from "../../../../utils/Api";
import { Endpoints } from "../../../../common/Api";
import toast from "react-hot-toast";

const EditDialog = () => {
  const { openEditStudent, setopenEditStudent, StudentId, GetAll } =
    useContext(Admincontext);
  const[dataStudent,setdataStudent]=useState([])
  const [ShowPassword, setShowPassword] = useState(true);
  const [formData, setformData] = useState({
    name: "",
    Id: "",
    password: "",
    academicyear: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleClickOpen = () => {
    setopenEditStudent(true);
  };

  const handleClose = () => {
    setopenEditStudent(false);
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
        const editone = await EditData(
          `${Endpoints.UpdateStudentDetails.url}?id=${StudentId}`,
           formData,
          { withCredentials: true }
        );
        if(editone){
            toast.success(editone?.data?.message,{style:{fontSize:'16px' ,fontWeight:600}})
            setopenEditStudent(false)
            GetAll();
        }
    } catch (error) {
      console.log(error);
    }
  };
  
 
  useEffect(()=>{
    if (StudentId) {
      Getonestudent();
    }
  },[StudentId])

  const Getonestudent = async()=>{
    try {
        const getonestudent = await GetData(
          `${Endpoints.getoneStudent.url}?id=${StudentId}`,
          {
            withCredentials: true,
          }
        );
        if(getonestudent){
            const studentData = getonestudent?.data?.message;
            setdataStudent(studentData);
            setformData({
              name: studentData[0].name || "",
              Id: studentData[0].Id || "",
              academicyear: studentData[0].academicyear || "",
            });
        }
    } catch (error) {
        console.log(error)
    }
  }


  return (
    <React.Fragment>
      <button variant="outlined" onClick={handleClickOpen}>
        عرض التقرير
      </button>
      <Dialog
        fullWidth
        maxWidth="md"
        open={openEditStudent}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description "
      >
        <DialogContent className="dialog relative">
          <IoClose
            className="h-4 w-4 cursor-pointer absolute left-6 top-5 bg-gray-200 rounded-full p-0.5 "
            onClick={handleClose}
          />

          <form
            onSubmit={handlesubmit}
            className="bg-white rounded-[16px] px-3 shadow-sm"
          >
            <h2 className="text-center flex gap-2 justify-center items-center text-[18px] font-bold text-[#053E5B] mb-4">
              <FaUserGraduate className="inline-block text-[#129EC2] text-[23px] mr-2" />
              إضافة طالب
            </h2>

            {/* حقل الاسم */}
            <div className="mb-4">
              <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                <FaUserGraduate className="text-[16px]" />
                اسم الطالب
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-2 p-3 w-full text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
              />
            </div>

            {/* الرقم الجامعي */}
            <div className="mb-4">
              <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                <FaIdCard className="text-[16px]" />
                الرقم الجامعي
              </label>
              <input
                type="text"
                name="Id"
                value={formData.Id}
                onChange={handleChange}
                className="mt-2 p-3 w-full text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
              />
            </div>

            {/* كلمة المرور */}
            <div className="mb-4 relative">
              <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                <FaLock className="text-[16px]" />
                تحديث كلمة المرور (اختياري)
              </label>
              <input
                type={ShowPassword ? "password" : "text"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="mt-2 p-3 w-full text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
              />
              {ShowPassword ? (
                <IoMdEyeOff
                  className="absolute top-[47px] left-2 text-[#053E5B] cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <IoMdEye
                  className="absolute top-[47px] left-2 text-[#053E5B] cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>

            {/* السنة الدراسية */}
            <div className="mb-6 relative">
              <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                <FaCalendarAlt className="text-[16px]" />
                السنة الدراسية
              </label>
              <select
                name="academicyear"
                value={formData?.academicyear}
                onChange={handleChange}
                className="mt-2 text-[15px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition p-3 outline-none appearance-none w-full"
              >
                <option className="text-main font-medium">
                  <em>None</em>
                </option>
                <option className="text-[15px] font-medium">الثالثة</option>
                <option className="text-[15px] font-medium">الرابعة</option>
                <option className="text-[15px] font-medium">الخامسة</option>
              </select>
              <IoIosArrowDown className="absolute text-[16px] top-[50px] left-3 text-main" />
            </div>

            {/* زر الإرسال */}
            <div className="mt-4">
              <button
                type="submit"
                className={`w-full py-2 text-[16px]   rounded-md text-white font-medium transition ${"bg-[#129EC2] hover:bg-[#107FA7]"}`}
              >
                تحديث
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
};

export default EditDialog;
