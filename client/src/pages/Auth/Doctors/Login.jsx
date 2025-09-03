import React, { useEffect, useState } from "react";
import loginimage from "../Student/ADS.png";
import logo from "../Student/logo1 2.png";
import { Link, useNavigate } from "react-router-dom";
import { Endpoint } from "../../../common/routes";
import toast from "react-hot-toast";
import { PostDataAuth } from "../../../common/api";
import { useContext } from "react";
import { Usercontext } from "../../../context/User";
import { CircularProgress } from "@mui/material";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const LoginDoctor = () => {
  const { setlogin, setuser, GetDoctorDeatils } = useContext(Usercontext);
  const [showpassword, setShowpassword] = useState(true);

  const [loading, setloading] = useState(false);
  const [formdata, setformdata] = useState({
    Id: "",
    password: "",
  });
  const navigate = useNavigate();
  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      setloading(true);
      const logindoctor = await PostDataAuth(
        Endpoint.loginDoctor.url,
        formdata,
        {
          withCredentials: true,
        }
      );
      if (logindoctor) {
        localStorage.setItem("accesstoken", logindoctor?.data?.Accesstoken);
        setuser(logindoctor?.data?.user);
        setlogin(true);
        navigate(logindoctor?.data?.redirectUrl);
        // getallpatientbystudent()
        GetDoctorDeatils();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message, {
        style: { fontSize: "14px", fontWeight: 500 },
      });
    } finally {
      setloading(false);
    }
  };
  const handlechange = (e) => {
    const { name, value } = e.target;
    setformdata((prev) => ({
      ...prev,
      [name]: value,
    }));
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
              <form onSubmit={handlesubmit} className="">
                <div className="w-[100%]">
                  <label className="text-[#5C5C5C] text-[16px]">
                    إسم المستخدم*
                  </label>
                  <div className="py-3 w-full">
                    <input
                      name="Id"
                      onChange={handlechange}
                      value={formdata.Id}
                      className="w-[100%] h-[56px] outline-none border border-[#CAD6DC] rounded-md p-2"
                      type="text"
                    />
                  </div>
                </div>

                <div className="w-[100%]">
                  <label className="text-[#5C5C5C] text-[16px]">
                    كلمة المرور*
                  </label>
                  <div className="py-3 w-full relative">
                    <input
                      name="password"
                      onChange={handlechange}
                      value={formdata.password}
                      className="w-[100%] h-[56px] outline-none border border-[#CAD6DC] rounded-md p-2 "
                      type={showpassword ? "password" : "text"}
                    />

                    {showpassword ? (
                      <IoMdEyeOff
                        className="absolute top-[35px] left-2 text-[#053E5B] cursor-pointer"
                        onClick={() => setShowpassword(false)}
                      />
                    ) : (
                      <IoMdEye
                        className="absolute top-[35px] left-2 text-[#053E5B] cursor-pointer"
                        onClick={() => setShowpassword(true)}
                      />
                    )}
                  </div>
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
                to={"/login"}
                className="flex  justify-end text-[12px] mt-2 text-main cursor-pointer hover:text-label transition-all duration-100"
              >
                تسجيل الدخول للموقع كطالب جامعي ؟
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

export default LoginDoctor;
