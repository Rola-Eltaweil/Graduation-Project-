import { Dialog, DialogContent } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { Admincontext } from "../../../../context/admin";
import {
  FaIdBadge,
  FaEnvelope,
  FaLock,
  FaUserMd,
  FaBuilding,
} from "react-icons/fa";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { EditData, GetData } from "../../../../utils/Api";
import { Endpoints } from "../../../../common/Api";
import toast from "react-hot-toast";

const EditDialogDoctor = () => {
  const { openEditDoctor, setopenEditDoctor, doctorId, GetAllDoctors } =
    useContext(Admincontext);

  const [ShowPassword, setShowPassword] = useState(true);
  const [formData, setformData] = useState({
    username: "",
    Id: "",
    email: "",
    department: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    setopenEditDoctor(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const editone = await EditData(
        `${Endpoints.UpdateDoctorDetails.url}?id=${doctorId}`,
        formData,
        { withCredentials: true }
      );
      if (editone) {
        toast.success(editone?.data?.message, {
          style: { fontSize: "16px", fontWeight: 600 },
        });
        setopenEditDoctor(false);
        GetAllDoctors();
      }
    } catch (error) {
      console.log(error);
      toast.error("حدث خطأ أثناء التحديث");
    }
  };
  useEffect(() => {
    if (doctorId) {
      GetDoctorDetails();
    }
  }, [doctorId]);

  const GetDoctorDetails = async () => {
    try {
      const res = await GetData(`${Endpoints.getondoctor.url}?id=${doctorId}`, {
        withCredentials: true,
      });
      if (res) {
        console.log(res,'res')
        const doctorData = res?.data?.message;
        setformData({
          username: doctorData.username || "",
          Id: doctorData.Id || "",
          email: doctorData.email || "",
          department: doctorData.department || "",
          password: "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };


  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const editone = await EditData(
        `${Endpoints.UpdateDoctorDetails.url}?id=${doctorId}`,
        formData,
        { withCredentials: true }
      );
      if (editone) {
        console.log(editone, "editone");
        toast.success(editone?.data?.message, {
          style: { fontSize: "16px", fontWeight: 600 },
        });
        setopenEditDoctor(false);
        GetAllDoctors();
      }
    } catch (error) {
      console.log(error);
    }
  };
  

  return (
    <>
      <Dialog
        fullWidth
        maxWidth="md"
        open={openEditDoctor}
        onClose={handleClose}
      >
        <DialogContent className="dialog relative">
          <IoClose
            className="h-4 w-4 cursor-pointer absolute left-6 top-5 bg-gray-200 rounded-full p-0.5 "
            onClick={handleClose}
          />

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-[16px] px-4 shadow-sm"
          >
            <h2 className="text-center flex gap-2 justify-center items-center text-[18px] font-semibold text-[#053E5B] mb-4">
              <FaUserMd className="text-[23px] text-[#129EC2]" />
              تحديث بيانات الدكتور
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* اسم الدكتور */}
              <div>
                <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                  <FaUserMd className="text-[20px]" />
                  اسم الدكتور
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
                />
              </div>

              {/* المعرف */}
              <div>
                <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                  <FaIdBadge className="text-[18px]" />
                  المعرف
                </label>
                <input
                  type="text"
                  name="Id"
                  value={formData.Id}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
                />
              </div>

              {/* البريد الإلكتروني */}
              <div>
                <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                  <FaEnvelope className="text-[18px]" />
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
                />
              </div>

              {/* القسم */}
              <div>
                <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                  <FaBuilding className="text-[18px]" />
                  القسم
                </label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
                />
              </div>

              <div className="md:col-span-2 relative">
                <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                  <FaLock className="text-[18px]" />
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
                    className="absolute top-[50px] left-2 text-[#053E5B] cursor-pointer"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <IoMdEye
                    className="absolute top-[50px] left-2 text-[#053E5B] cursor-pointer"
                    onClick={() => setShowPassword(true)}
                  />
                )}
              </div>
            </div>

            {/* زر الإرسال */}
            <div className="mt-6">
              <button
                type="submit"
                onClick={handlesubmit}
                className="w-full py-2 text-[16px] rounded-md text-white font-medium bg-[#129EC2] hover:bg-[#107FA7] transition"
              >
                تحديث
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditDialogDoctor;
