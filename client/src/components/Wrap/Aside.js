import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/png 1.png";
import Home from "../../pages/Receptions/assets/Vector (1).png";
import img2 from "../../assets/Vector (4).png";
import img3 from "../../assets/Vector (5).png";
import img4 from "../../assets/Vector (6).png";
import img5 from "../../assets/big-data-analytics.png";
import { TiDocumentAdd } from "react-icons/ti";
import { FiLogOut } from "react-icons/fi";
import { Endpoint } from "../../common/routes";
import axios from "axios";
import { useContext, useState } from "react";
import { Usercontext } from "../../context/User";
import { TbReportAnalytics } from "react-icons/tb";
import { MdCampaign } from "react-icons/md";
import { BsCardChecklist } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { FiMenu } from "react-icons/fi";

const Aside = ({ userType }) => {
  const navigate = useNavigate();
  const { StudentData } = useContext(Usercontext);
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      const logout = await axios.post(Endpoint.logout.url);
      if (logout) {
        localStorage.removeItem("accesstoken");
        localStorage.removeItem("acadmicyear");
        navigate("/login-doctor");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const renderLinks = () => {
    if (userType === "موظف الاستقبال") {
      return (
        <ul className="flex flex-col gap-[40px] mt-16">
          <NavLink to="/dashboard/Reception" end>
            {({ isActive }) => (
              <div
                className={`relative text-[18px] font-light flex items-center gap-2 ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <div className="w-7 h-7 flex items-center justify-center">
                  <img src={Home} alt="Home" className="w-5 h-5" />
                </div>
                الرئسية
                {isActive && (
                  <span className="absolute right-[-12px] top-1 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>

          <NavLink to="/dashboard/Reception/addStatus">
            {({ isActive }) => (
              <div
                className={`relative text-[18px] font-light flex items-center gap-2 ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <div className="w-7 h-7 flex items-center justify-center">
                  <TiDocumentAdd className="w-6 h-6" />
                </div>
                إضافة حالة
                {isActive && (
                  <span className="absolute right-[-12px] top-1 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>
        </ul>
      );
    }

    if (userType === "الطالب") {
      return (
        <ul className="flex flex-col gap-[34px] mt-16">
          <NavLink to="/dashboard/student" end>
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img src={Home} alt="Home" className="w-[22px] h-[20px]" />
                الرئسية
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>

          <NavLink
            to={`/dashboard/student/datapatient/${StudentData[0]?._id}`}
            end
          >
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img src={img5} alt="patients" className="w-[24px] h-[24px]" />
                بيانات المرضى
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>

          {/* <NavLink to="/dashboard/student/Booking-mangement">
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img src={img2} alt="booking" className="w-[24px] h-[24px]" />
                إدارة الحجوزات
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink> */}

          <NavLink to="/dashboard/student/Booking-mangement_location">
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img src={img2} alt="booking" className="w-[24px] h-[24px]" />
                 إدارة الحجوزات
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>

          <NavLink to="/dashboard/student/MyReports">
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img src={img3} alt="reports" className="w-[22px] h-[24px]" />
                تقاريرك
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>

          <NavLink to="/dashboard/student/Notification">
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img
                  src={img4}
                  alt="notifications"
                  className="w-[22px] h-[24px]"
                />
                الإشعارات
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>
        </ul>
      );
    }

    if (userType === "الطبيب") {
      return (
        <ul className="flex flex-col gap-[34px] ">
          <NavLink to="/dashboard/doctor" end>
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <img src={Home} alt="Home" className="w-[22px] h-[20px]" />
                الرئسية
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>

          <NavLink to="/dashboard/doctor/Reports-Mangement/:id">
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <TbReportAnalytics className="w-[24px] h-[24px]" />
                ادارة التقارير
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>

          <NavLink to="/dashboard/doctor/addAnnoncment">
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <MdCampaign className="w-[22px] h-[24px]" />
                انشاء اعلان
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>

          <NavLink to="/dashboard/doctor/AllAnoncment">
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <BsCardChecklist className="w-[22px] h-[24px]" />
                عرض الاعلانات
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>

          <NavLink to="/dashboard/doctor/profile">
            {({ isActive }) => (
              <div
                className={`relative flex items-center gap-2 text-[16px] font-light ${
                  isActive ? "text-white" : "text-white opacity-55"
                }`}
              >
                <CgProfile className="w-[22px] h-[24px]" />
                صفحتي
                {isActive && (
                  <span className="absolute right-[-12px] top-0 h-[27px] w-[4px] bg-[#5EDDEE] rounded-md"></span>
                )}
              </div>
            )}
          </NavLink>
        </ul>
      );
    }
  };

  return (
    <>
      {/* Hamburger button */}
      <div className="md:hidden fixed top-8 left-20  z-50">
        <button className="" onClick={() => setIsOpen(!isOpen)}>
          <FiMenu className="text-main text-3xl" />
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
          min-h-screen 
        bg-[#093B5D] 
        gap-16
        text-white 
        p-4 
        
        w-[210px] 
        rounded-[16px] 
        flex flex-col 
        justify-between 
        items-center 
        fixed top-0 right-0 
        z-40 
    
        min-h-screen 
        md:static 
        md:translate-x-0 
        md:relative 
        md:min-h-screen 
        transform transition-transform duration-300 ease-in-out 
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}
      >
        <img src={logo} alt="Logo" className="h-[56px] w-[123px] mt-4" />
        {renderLinks()}
        <div className="flex justify-end items-end h-full mb-6">
          <button
            onClick={handleLogout}
            className="flex gap-2 items-center text-[16px]"
          >
            <FiLogOut className="text-[24px]" />
            تسجيل الخروج
          </button>
        </div>
      </aside>
    </>
  );
};

export default Aside;
