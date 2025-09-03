import {
  CircularProgress,
  Dialog,
  DialogContent,
  IconButton,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { Admincontext } from "../../../../context/admin";
import { FaIdBadge, FaLock, FaUser, FaMapMarkerAlt, FaUserEdit } from "react-icons/fa";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { EditData, GetData } from "../../../../utils/Api";
import { Endpoints } from "../../../../common/Api";
import toast from "react-hot-toast";

const EditDialogReception = () => {
  const {
    openEditReceptions,
    setopenEditReceptions,
    ReceptionId,
    GetAllReceptions,
  } = useContext(Admincontext);

  const [loading, setloading] = useState(false);
  const [ShowPassword, setShowPassword] = useState(true);
  const [formData, setformData] = useState({
    username: "",
    Id: "",
    location: "",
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
    setopenEditReceptions(false);
  };

  useEffect(() => {
    if (ReceptionId) {
      GetRecDetails();
    }
  }, [ReceptionId]);


  const GetRecDetails = async () => {
    try {
      const res = await GetData(
        `${Endpoints.getonReception.url}?id=${ReceptionId}`,
        {
          withCredentials: true,
        }
      );
      if (res) {
        console.log(res, "res");
        const ReceptionData = res?.data?.message;
        setformData({
          username: ReceptionData.username || "",
          Id: ReceptionData.Id || "",
          location: ReceptionData.location || "",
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
        `${Endpoints.UpdateReceptionDetails.url}?id=${ReceptionId}`,
        formData,
        { withCredentials: true }
      );
      if (editone) {
        toast.success(editone?.data?.message, {
          style: { fontSize: "15px", fontWeight: 600 },
        });
        setopenEditReceptions(false);
        GetAllReceptions();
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
        open={openEditReceptions}
        onClose={handleClose}
      >
        <DialogContent className="dialog relative">
          <IoClose
            className="h-4 w-4 cursor-pointer absolute left-6 top-5 bg-gray-200 rounded-full p-0.5 "
            onClick={handleClose}
          />

          <h2 className="text-center text-[17px] font-bold text-[#053E5B] mb-6 flex justify-center items-center gap-2">
            <FaUserEdit className="text-[20px] text-[#129EC2]" />
            تعديل بيانات موظف الاستقبال
          </h2>

          <form onSubmit={handlesubmit} className="space-y-4">
            {/* الاسم */}
            <div>
              <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                <FaUser className="text-[18px]" /> الاسم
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
                <FaIdBadge className="text-[18px]" /> المعرف
              </label>
              <input
                type="text"
                name="Id"
                value={formData.Id}
                onChange={handleChange}
                className="mt-2 p-3 w-full tetx-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
              />
            </div>

            {/* الموقع */}
            <div>
              <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                <FaMapMarkerAlt className="text-[18px]" /> الموقع
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="mt-2 p-3 w-full tetx-[14px]  rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
              />
            </div>

            {/* كلمة المرور */}
            <div className="relative">
              <label className="text-[#053E5B] text-[14px] font-medium flex items-center gap-2">
                <FaLock className="text-[18px]" /> تحديث كلمة المرور (اختياري)
              </label>
              <input
                type={ShowPassword ? "password" : "text"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="mt-2 p-3 w-full tetx-[14px]  rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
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

            {/* زر التحديث */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2.5 text-[16px] rounded-md text-white font-medium ${
                  loading ? "bg-[#129EC280]" : "bg-[#129EC2] hover:bg-[#107FA7]"
                } transition`}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "تحديث"
                )}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditDialogReception;
