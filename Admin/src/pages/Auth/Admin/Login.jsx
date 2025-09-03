import React, { useContext, useState } from "react";
import loginimage from "../assets/ADS.png";
import logo from "../assets/logo1 2.png";
import toast from "react-hot-toast";
import { PostData } from "../../../utils/Api";
import { Endpoints } from "../../../common/Api";
import { useNavigate, useLocation } from "react-router-dom";
import { Admincontext } from "../../../context/admin";
import { CircularProgress } from "@mui/material";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const Login = () => {
  const { setlogin, GetAdminDetails } = useContext(Admincontext);
  const [formdata, setformdata] = useState({ email: "", password: "" });
  const [ShowPassword, setShowPassword] = useState(true);
  const [loading, setloading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard/admin";

  const onhandleChange = (e) => {
    const { value, name } = e.target;
    setformdata((prev) => ({ ...prev, [name]: value }));
  };

  const HandleSubmit = async (e) => {
    e.preventDefault();
    try {
      setloading(true);
      if (formdata.email === "") {
        toast.error(" الرجاء ادخال البريد الالكتروني", {
          style: { fontSize: "16px", fontWeight: 600 },
        });
        return setloading(false);
      }
      if (formdata.password === "") {
        toast.error(" الرجاء ادخال كلمة المرور ", {
          style: { fontSize: "16px", fontWeight: 600 },
        });
        return setloading(false);
      }

      const Logged = await PostData(Endpoints.loginAdmin.url, formdata, {
        withCredentials: true,
      });

      if (Logged) {
        localStorage.setItem("accesstoken", Logged?.data?.accesstoken);
        toast.success(Logged?.data?.message, {
          style: { fontSize: "16px", fontWeight: 600 },
        });

        setlogin(true);
        GetAdminDetails();

        // ✅ توجيه المستخدم للصفحة اللي حاول يدخلها مسبقًا
        navigate(from, { replace: true });
      } else {
        toast.error(Logged?.data?.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء تسجيل الدخول"
      );
    } finally {
      setloading(false);
    }
  };

  const chexkform = formdata.email && formdata.password;

  return (
    <section>
      <div className="h-screen">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start md:gap-8">
          <div className="py-10">
            <div className="mx-auto justify-items-center">
              <img src={logo} alt="logo" />
            </div>
            <div className="px-16 w-full">
              <div className="py-10">
                <h4 className="mb-2 text-primary text-[26px]">تسجيل الدخول</h4>
                <p className="text-contentparagrah font-light text-[16px]">
                  سجل دخولك الآن وابدأ بصنع ابتسامتك!
                </p>
              </div>
              <form onSubmit={HandleSubmit}>
                <div className="w-full">
                  <label className="text-[#5C5C5C] text-[16px]">الإيميل</label>
                  <div className="py-3 w-full">
                    <input
                      value={formdata.email}
                      name="email"
                      onChange={onhandleChange}
                      className="w-full h-[56px] outline-none border border-[#CAD6DC] rounded-md p-2"
                      type="text"
                    />
                  </div>
                </div>

                <div className="w-full">
                  <label className="text-[#5C5C5C] text-[16px]">
                    كلمة المرور*
                  </label>
                  <div className="py-3 w-full relative">
                    <input
                      type={ShowPassword ? "password" : "text"}
                      name="password"
                      value={formdata.password}
                      onChange={onhandleChange}
                      className="mt-2 p-3 w-full text-[14px] rounded-md border border-[#C6E8FF] focus:outline-none focus:border-[#129EC2] transition"
                    />
                    {ShowPassword ? (
                      <IoMdEyeOff
                        className="absolute top-[43px] left-2 text-[#053E5B] cursor-pointer"
                        onClick={() => setShowPassword(false)}
                      />
                    ) : (
                      <IoMdEye
                        className="absolute top-[43px] left-2 text-[#053E5B] cursor-pointer"
                        onClick={() => setShowPassword(true)}
                      />
                    )}
                  </div>
                </div>

                <div className="text-center">
                  <button
                    disabled={!chexkform || loading}
                    type="submit"
                    className={`text-white ${
                      chexkform ? "bg-[#129EC2]" : "bg-[#129EC280]"
                    } rounded-[8px] text-[16px] w-full max-w-md m-auto py-2.5 mt-2 mb-4 flex justify-center items-center gap-2`}
                  >
                    {loading ? (
                      <CircularProgress color="inherit" size={20} />
                    ) : (
                      "تسجيل الدخول"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="h-screen w-full">
            <img
              src={loginimage}
              className="rounded h-screen w-full"
              alt="login"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
