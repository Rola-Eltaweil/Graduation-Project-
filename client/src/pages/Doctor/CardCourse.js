import React, { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Usercontext } from "../../context/User";
import { Doctorcontext } from "../../context/Doctor";
import img from "../../assets/ChatGPT Image Jun 16, 2025, 03_28_08 PM.png";

const CardCourse = () => {
  const { user } = useContext(Usercontext);
  const { DoctorCourse, getcoursebyDoctor } = useContext(Doctorcontext);
  const navigate = useNavigate();

  useEffect(() => {
    getcoursebyDoctor();
  }, []);

  return (
    <div className="pt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {DoctorCourse?.map((course) => (
        <div
          key={course._id}
          onClick={() => navigate(`/dashboard/doctor/Reports-Mangement/${course?._id}`)}
          className="cursor-pointer "
        >
          <div className="border border-gray-200 rounded-xl overflow-hidden bg-white h-[320px]">
            <img
              src={img}
              alt="course icon"
              className="w-full h-40 object-cover"
            />
            <div className=" pt-2 pb-5 px-2">
              <h3 className="text-[18px] font-semibold text-[#093B5D]">
                {course.courseName} {course.code}
              </h3>
              <p className="text-[16px] text-gray-500 mt-1"></p>
              <p className="text-[16px] text-gray-500">
                السنة الدراسية: {course.academicyear}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardCourse;
