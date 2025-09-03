import React, { useContext, useState } from "react";
import loginimage from "./ADS.png";
import logo from "./logo1 2.png";
import { Link, useNavigate } from "react-router-dom";
import { PostData } from "../../../common/api";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Endpoint } from "../../../common/routes";
import toast from "react-hot-toast";
import { Usercontext } from "../../../context/User";
import { patientcontext } from "../../../context/patient";
import { CircularProgress } from "@mui/material";

const LoginStudent = () => {
  const [showpassword, setShowpassword] = useState(true);
  const [loading, setloading] = useState(false);
  const { GetstudentDeatils } = useContext(Usercontext);
    const {  setacadmicyear } = useContext(patientcontext);
  const navigate = useNavigate();

  const [formdata, setformdata] = useState({
    Id: "",
    password: "",
  });
  const handlechange = (e) => {
    const { name, value } = e.target;
    setformdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setloading(true)
      if (!formdata.Id) {
        toast.error(" الرجاء ادخال  الرقم الجامعي", {
          style: { fontSize: "16px", fontWeight: 600 },
        });
        return
      }
      if (!formdata.password) {
        toast.error(" الرجاء ادخال  كلمة المرور", {
          style: { fontSize: "16px", fontWeight: 600 },
        });
        return;
      }
      const logged = await PostData(Endpoint.loginstudent.url, formdata);
      if (logged) {
        localStorage.setItem("accesstoken", logged?.data?.token);
        navigate("/dashboard/student/");
        GetstudentDeatils()
        const academicYear = logged?.data?.data?.academicyear?.trim();
        localStorage.setItem("acadmicyear", academicYear);
        setacadmicyear(academicYear);
      }
    } catch (error) {
      toast.error(error.response.data.message,{style:{fontWeight:600,fontSize:'16px'}})
      console.log(error);
    }finally{
      setloading(false)
    }
  };

  const chexkform = formdata.Id && formdata.password;

  return (
    <section className="">
      <div className="h-screen ">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start md:gap-8">
          <div className=" justify-items-start  py-10">
            <div className="mx-auto   justify-items-center">
              <img src={logo} alt="" />
            </div>
            <div className="px-16 w-full">
              <div className="py-10">
                <h4 className="mb-2 text-primary text-[26px]">تسجيل الدخول</h4>
                <p className="text-contentparagrah font-light text-[16px]">
                  سجل دخولك الان وإبدأ بصنع إبتسامتك !!
                </p>
              </div>
              <form onSubmit={handleSubmit} className="">
                <div className="w-[100%]">
                  <label className="text-[#5C5C5C] text-[16px]">
                    الرقم الجامعي*
                  </label>
                  <div className="py-3 w-full">
                    <input
                      name="Id"
                      onChange={handlechange}
                      value={formdata.Id}
                      className="w-[100%] p-2 h-[56px] outline-none border border-[#CAD6DC] rounded-md"
                      type="text"
                    />
                  </div>
                </div>

                <div className="w-[100%] relative">
                  <label className="text-[#5C5C5C] text-[16px]">
                    كلمة المرور*
                  </label>
                  <div className="py-3 w-full">
                    <input
                      name="password"
                      onChange={handlechange}
                      value={formdata.password}
                      className="w-[100%] h-[56px] p-2 outline-none border border-[#CAD6DC] rounded-md"
                      type={showpassword ? "password" : "text"}
                    />
                  </div>
                  {showpassword ? (
                    <IoMdEyeOff
                      className="absolute top-[63px] left-2 text-[#053E5B] cursor-pointer"
                      onClick={() => setShowpassword(false)}
                    />
                  ) : (
                    <IoMdEye
                      className="absolute top-[63px] left-2 text-[#053E5B] cursor-pointer"
                      onClick={() => setShowpassword(true)}
                    />
                  )}
                </div>
                  <button
                    disabled={!chexkform || loading}
                    type="submit"
                    className={`text-white ${
                      chexkform ? "bg-[#129EC2]" : "bg-[#129EC280]"
                    } rounded-[8px] text-[16px] w-full  m-auto py-2.5 mt-2  flex justify-center items-center gap-2`}
                  >
                    {loading ? (
                      <CircularProgress color="inherit" size={20} />
                    ) : (
                      "تسجيل الدخول"
                    )}
                  </button>
              </form>
              <Link
                to={"/login-doctor"}
                className="flex  justify-end text-[12px] mt-2 text-main cursor-pointer hover:text-label transition-all duration-100"
              >
                تسجيل الدخول للموقع كموظف ؟
              </Link>
            </div>
          </div>

          <div className="h-screen w-[100%]">
            <img
              src={loginimage}
              className="rounded h-screen  w-full "
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoginStudent;
