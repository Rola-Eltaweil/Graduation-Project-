import React from "react";
import { useState } from "react";
import toast from "react-hot-toast";
import { PostData } from "../../../utils/Api";
import { Endpoints } from "../../../common/Api";
import { IoMdEyeOff } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { CircularProgress } from "@mui/material";

const AddDoctor = () => {
  const [ShowPassword, setShowPassword] = useState(false);
  const [ShowPassword2, setShowPassword2] = useState(false);
  const [loading, setloading] = useState(false);
  const [formData, setformData] = useState({
    username: "",
    Id: "",
    password: "",
    confirmpassword: "",
    email: "",
    department: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      setloading(true)
      if (formData.confirmpassword !== formData.password) {
        return toast.error("كلمة المرور وتأكيد كلمة المرور غير متطابقتين", {
          style: { fontSize: "16px", fontWeight: 600 },
        });
      }
      const registerDoctor = await PostData(
        Endpoints.registerDoctor.url,
        formData
      );
      if (registerDoctor) {
        console.log(registerDoctor.data.message);
        toast.success(registerDoctor.data.message || "تم بنجاح", {
          style: { fontSize: "16px", fontWeight: 600 },
        });

        setformData({
          username: "",
          Id: "",
          password: "",
          confirmpassword: "",
          department: "",
          email: "",
        });
      } else {
        return toast.error(registerDoctor.data.message, {
          style: { fontSize: "16px", fontWeight: 600 },
        });
      }
    } catch (error) {
      console.log(error);
      return toast.error(error.response.data.message, {
        style: { fontSize: "16px", fontWeight: 600 },
      });
    }finally{
      setloading(false)
    }
  };

  const checkform =
    formData.username &&
    formData.Id &&
    formData.password &&
    formData.confirmpassword &&
    formData.email &&
    formData.department;
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <div className="flex gap-4 mb-6">
          <div className="max-w-md w-full">
            <div>
              <label className="text-[#000000A3] text-[16px]">
                {" "}
                اسم الدكتور
              </label>
            </div>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="mt-2 p-3  w-full"
            />
          </div>
          <div className="max-w-md w-full">
            <div>
              <label className="text-[#000000A3] text-[16px]">المعرف</label>
            </div>
            <input
              type="text"
              name="Id"
              value={formData.Id}
              onChange={handleChange}
              className="mt-2   p-3 w-full "
            />
          </div>
        </div>
        <div className="flex gap-4 mb-6">
          <div className="max-w-md w-full">
            <div>
              <label className="text-[#000000A3] text-[16px]">
                البريد الإلكتروني*
              </label>
            </div>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-2   p-3 w-full "
            />
          </div>
          <div className="max-w-md w-full">
            <div>
              <label className="text-[#000000A3] text-[16px]">القسم</label>
            </div>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className=" mt-2   p-3  w-full"
            />
          </div>
        </div>
        <div className="flex gap-4 ">
          <div className="max-w-md w-full">
            <div className="relative">
              <label className="text-[#000000A3] text-[16px]">
                كلمة المرور
              </label>
            </div>
            <input
              type={ShowPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className=" mt-2  p-3 w-full relative"
            />
            {!ShowPassword && (
              <IoMdEyeOff
                className="relative top-[-38px] right-[520px] cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              />
            )}
            {ShowPassword && (
              <FaEye
                className="relative top-[-38px] right-[520px] cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              />
            )}
          </div>
          <div className="max-w-md w-full">
            <div className="relative">
              <label className="text-[#000000A3] text-[16px]">
                تأكيد كلمة المرور*
              </label>
            </div>
            <input
              type={ShowPassword2 ? "text" : "password"}
              name="confirmpassword"
              value={formData.confirmpassword}
              onChange={handleChange}
              className=" mt-2  p-3 w-full relative"
            />
            {!ShowPassword2 && (
              <IoMdEyeOff
                className="relative top-[-38px] right-[520px] cursor-pointer"
                onClick={() => setShowPassword2((prev) => !prev)}
              />
            )}
            {ShowPassword2 && (
              <FaEye
                className="relative top-[-38px] right-[520px] cursor-pointer"
                onClick={() => setShowPassword2((prev) => !prev)}
              />
            )}
          </div>
        </div>
        {loading ? (
          <div className="flex justify-center items-center  bg-[#129EC2] rounded-[8px] text-white w-full max-w-md m-auto py-2.5 mt-2 mb-4">
            <CircularProgress color="inherit" size={24} />
          </div>
        ) : (
          <button
            disabled={!checkform}
            type="submit"
            className={`text-white ${
              checkform ? "bg-[#129EC2]" : "bg-[#129EC280]"
            } rounded-[8px] text-[16px] w-full max-w-md m-auto py-2.5 mt-2 mb-4 flex justify-center items-center`}
          >
            إضافة دكتور
          </button>
        )}
      </form>
    </div>
  );
};

export default AddDoctor;
