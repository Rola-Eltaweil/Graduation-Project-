import React from "react";
import image from "./assets/smiling-doctor-with-strethoscope-isolated-grey 1 (2).png";
import "./style.css";
import group1 from "./assets/Group 1.png";
import group2 from "./assets/Group 2.png";
import group3 from "./assets/Group 4.png";
import pngwing from "./assets/pngwing.com (4) 1.png";
import pngwing2 from "./assets/pngwing.com (4) 2.png";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="container">
      <div className="bg-[#A7E8FF] w-full h-auto md:h-[800px] rounded-[40px] md:rounded-[84px] relative z-0 overflow-hidden">
        <div className="layout z-0 inset-0 absolute"></div>

        <div className="flex flex-col-reverse md:flex-row justify-between items-center h-full w-full relative px-4 md:px-6 py-10 md:py-0 gap-10">
          {/* النص */}
          <div className="w-full md:w-1/2 mt-6 md:mt-20 text-center md:text-right px-4">
            <h2 className="text-[clamp(28px,5vw,66px)] font-semibold text-[#0A385A] leading-tight">
              حيث تبدأ رحلتكم نحو صحة أفضل !
            </h2>
            <p className="text-[clamp(14px,2.2vw,18px)] text-[#08375580] leading-[30px] md:leading-[38px] mt-4 mb-6">
              عيادة متخصصة تقدم أحدث الخدمات الطبية في بيئة حديثة ومريحة. نحرص
              على توفير رعاية صحية متكاملة من خلال فريق طبي محترف وأحدث التقنيات
              لضمان أفضل النتائج لمرضانا.
            </p>
            <Link to="/login">
              <button className="bg-[#129EC2] text-white px-6 py-3 rounded-[8px] text-[18px] md:text-[20px]">
                تسجيل الدخول
              </button>
            </Link>
          </div>

          {/* الصورة */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end relative h-auto md:h-[800px] mt-6 md:mt-0">
            <img
              src={image}
              alt="header"
              className="w-[80%] md:w-[100%] relative md:absolute md:top-[90px] z-10"
            />

            {/* الزخارف (تظهر فقط على md وفوق) */}
            <div className="hidden md:block absolute left-14 top-40">
              <img src={group1} alt="" />
            </div>
            <div className="hidden md:block absolute left-96 top-52">
              <img src={group2} alt="" />
            </div>
            <div className="hidden md:block absolute bottom-[100px] right-0 z-10">
              <img src={group3} alt="" />
            </div>
            <div className="hidden md:block absolute right-[40px] top-[535px]">
              <img src={pngwing2} alt="" />
            </div>
          </div>
        </div>

        {/* الزخرفة الجانبية */}
        <div className="hidden md:block absolute bottom-[250px] left-[-30px]">
          <img src={pngwing} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Header;
