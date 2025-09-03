import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/png 1.png";
import Home from "../../assets/Vector (1).png";
import files from "../../assets/Vector (4).png";
import sections from "../../assets/Vector (3).png";
import add from "../../assets/Vector (5).png";
import grades from "../../assets/Vector (6).png";
import courses from "../../assets/Vector (7).png";
import profile from "../../assets/Vector (9).png";
import { FiLogOut } from "react-icons/fi";
import axios from 'axios'
import {toast} from 'react-hot-toast'
import { Endpoints } from "../../common/Api";


const Aside = () => {

  const navigate = useNavigate()
  const handlelogout = async () => {
    try {
      const logout = await axios.post(Endpoints.logout.url);
      if (logout) {
        toast.success(logout.data.message);
        localStorage.removeItem("accesstoken");
        navigate("/dashboard/admin/login");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <aside className=" bg-[#093B5D] text-white p-4 w-[210px] rounded-[16px] flex flex-col justify-start items-center">
      <img src={logo} alt="" className="h-[56px] w-[123px]" />
      <ul>
        <div className="mt-16 flex flex-col gap-[34px]">
          <NavLink to="/dashboard/admin" end>
            {({ isActive }) => (
              <li
                className={`relative text-[16px] font-light flex items-center gap-2 ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img src={Home} alt="Home" className="w-[20px] h-[20px]" />
                الرئسية
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </li>
            )}
          </NavLink>

          <NavLink to="/dashboard/admin/StatusMangement">
            {({ isActive }) => (
              <li
                className={`relative text-[16px] font-light flex items-center gap-2 ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img src={files} alt="files" className="w-[20px] h-[20px]" />
                إدارة الحالات
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </li>
            )}
          </NavLink>

          <NavLink to="/dashboard/admin/All">
            {({ isActive }) => (
              <li
                className={`relative text-[16px] font-light flex items-center gap-2 ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img
                  src={sections}
                  alt="sections"
                  className="w-[20px] h-[24px]"
                />
                الاقسام
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </li>
            )}
          </NavLink>

          <NavLink to="/dashboard/admin/add">
            {({ isActive }) => (
              <li
                className={`relative text-[16px] font-light flex items-center gap-2 ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img src={add} alt="add" className="w-[22px] h-[20px]" />
                إضافة عضو
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </li>
            )}
          </NavLink>

          <NavLink to="/dashboard/admin/students/grades">
            {({ isActive }) => (
              <li
                className={`relative text-[16px] font-light flex items-center gap-2 ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img
                  src={grades}
                  alt="grades"
                  className="w-[24px] h-[24px] object-cover"
                />
                التقديرات
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </li>
            )}
          </NavLink>

          <NavLink to="/dashboard/admin/courses">
            {({ isActive }) => (
              <li
                className={`relative text-[16px] font-light flex items-center gap-2 ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img
                  src={courses}
                  alt="courses"
                  className="w-[22px] h-[20px]"
                />
                الكورسات
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </li>
            )}
          </NavLink>

          <NavLink to="/dashboard/admin/profile">
            {({ isActive }) => (
              <li
                className={`relative text-[16px] font-light flex items-center gap-2 ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img
                  src={profile}
                  alt="profile"
                  className="w-[20px] h-[20px]"
                />
                صفحتي
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </li>
            )}
          </NavLink>
        </div>
      </ul>

      <div className="flex justify-end items-end h-full mb-6">
        <button
          onClick={handlelogout}
          className="flex gap-2 items-center text-[16px]"
        >
          <FiLogOut className="text-[24px]" />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
};

export default Aside;
