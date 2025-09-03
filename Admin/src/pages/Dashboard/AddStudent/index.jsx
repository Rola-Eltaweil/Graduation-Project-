import React, { useState } from "react";
import {  PostDataAuth } from "../../../utils/Api";
import { Endpoints } from "../../../common/Api";
import toast from "react-hot-toast";
import { FaEye } from "react-icons/fa";
import { IoIosArrowDown, IoMdEyeOff } from "react-icons/io";
import AddDoctor from "../AddDoctor/AddDoctor";
import AddReceptions from "../AddReceptions/AddReceptions";
import CircularProgress from "@mui/material/CircularProgress";

const AddStudent = () => {

  const [ShowPassword, setShowPassword] = useState(false);
  const[showdatastudent,setshowdatastudent]=useState(true)
  const [showdataDoctor, setshowdataDoctor] = useState(false);
  const [showdataReception, setshowdataReception] = useState(false);
  const[loading,setloading]=useState(false)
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

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      setloading(true)
      const registerStudent = await PostDataAuth(
        Endpoints.registerStudent.url,
        formData
      );
      if (registerStudent) {
        console.log(registerStudent.data.message);
        toast.success(
          registerStudent.data.message|| "تم بنجاح",
          {
            style: { fontSize: "16px", fontWeight: 600 },
          }
        );

        setformData({
          name: "",
          Id: "",
          password: "",
          academicyear: "",
        });
      } else {
        return toast.error(registerStudent.data.message, {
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
    formData.name && formData.Id && formData.password && formData.academicyear;
  return (
    <div className="bg-[#E9F9FF] rounded-[16px] px-8 py-14 mt-4">
      <div className="flex flex-col  gap-6 ">
        <div className="flex justify-center gap-3">
          <button
            onClick={() => {
              setshowdatastudent(true);
              setshowdataDoctor(false);
              setshowdataReception(false);
            }}
            className={`${
              showdatastudent === true
                ? "bg-[#129EC2]"
                : "opacity-45 bg-[#129EC2]"
            } text-white text-[16px] px-3 py-2  rounded-[4px]`}
          >
            إضافة طالب
          </button>
          <button
            onClick={() => {
              setshowdataDoctor(true);
              setshowdataReception(false);
              setshowdatastudent(false);
            }}
            className={`${
              showdataDoctor === true
                ? "bg-[#129EC2]"
                : "bg-[#129EC2] opacity-45"
            } text-white text-[16px] px-3 py-2  rounded-[4px]`}
          >
            إضافة دكتور
          </button>
          <button
            onClick={() => {
              setshowdataReception(true);
              setshowdataDoctor(false);
              setshowdatastudent(false);
            }}
            className={`${
              showdataReception === true
                ? "bg-[#129EC2]"
                : "bg-[#129EC2] opacity-45"
            } text-white text-[16px] px-3 py-2  rounded-[4px]`}
          >
            إضافة موظف إستقبال
          </button>
        </div>
        {showdatastudent && (
          <form onSubmit={handlesubmit}>
            <div className="flex gap-4 mb-6">
              <div className="max-w-md w-full">
                <div>
                  <label className="text-[#000000A3] text-[16px]">
                    {" "}
                    اسم الطالب
                  </label>
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2 p-3  w-full"
                />
              </div>
              <div className="max-w-md w-full">
                <div>
                  <label className="text-[#000000A3] text-[16px]">
                    الرقم الجامعي
                  </label>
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
              <div className="max-w-md w-full relative">
                <div>
                  <label className="text-[#000000A3] text-[16px]">
                    السنة الدراسية
                  </label>
                </div>
                <select
                  name="academicyear"
                  value={formData?.academicyear}
                  onChange={handleChange}
                  className="mt-2 text-[15px]  p-3 outline-none appearance-none w-full"
                >
                  <option className="text-main font-medium">
                    <em>None</em>
                  </option>
                  <option className="text-[15px] font-medium">الثالثة</option>
                  <option className="text-[15px] font-medium">الرابعة</option>
                  <option className="text-[15px] font-medium">الخامسة</option>
                </select>
                <IoIosArrowDown className="absolute text-[16px] top-[60px] left-3 text-main" />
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
                إضافة طالب
              </button>
            )}
          </form>
        )}

        {showdataDoctor && <AddDoctor />}

        {showdataReception && <AddReceptions />}
      </div>
    </div>
  );
};

export default AddStudent;
