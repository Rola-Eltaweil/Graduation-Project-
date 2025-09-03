import React, { useState, useEffect, useContext } from "react";
import Allstudents from "./Allstudents";
import AllDoctors from "./AllDoctors";
import Allcourses from "./Allcourses";
import { FiSearch } from "react-icons/fi";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import toast from "react-hot-toast";
import { GetData } from "../../../utils/Api";
import { Endpoints } from "../../../common/Api";
import AllReceptions from "./AllReceptions/AllReceptions";
import { Link } from "react-router-dom";
import { Admincontext } from "../../../context/admin";

const Section = () => {
  const [showSection, setShowSection] = useState("student");
  const [searchId, setSearchId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const {
    GetAllReceptions,
    GetAllcourses,
    GetAll,
    students,
    doctors,
    courses,
    Receptions,
    setStudents,
    GetAllDoctors,
    setReceptions,
    setcourses,
    setdoctors,
  } = useContext(Admincontext);

  useEffect(() => {
    setSearchId(""); // مسح البحث عند التغيير
    if (showSection === "student") GetAll();
    if (showSection === "doctor") GetAllDoctors();
    if (showSection === "courses") GetAllcourses();
    if (showSection === "Receptions") GetAllReceptions();
  }, [showSection]);

  
  const Search = async () => {
    try {
      if (!searchId.trim()) {
        if (showSection === "student") GetAll();
        if (showSection === "doctor") GetAllDoctors();
        if (showSection === "courses") GetAllcourses();
        if (showSection === "Receptions") GetAllReceptions();
        return;
      }

      let res;
      switch (showSection) {
        case "student":
          res = await GetData(
            `${Endpoints.searchstudenId.url}?Idstudent=${searchId}`
          );
          if (res?.data?.message) {
            setStudents([res.data.message]);
            setCurrentPage(1);
          } else {
            toast.error("لا يوجد بيانات للطالب");
            GetAll(); // رجع كل الطلاب
          }
          break;

        case "doctor":
          res = await GetData(
            `${Endpoints.searchbydoctorId.url}?doctorId=${searchId}`
          );
          if (res?.data?.message) {
            setdoctors([res.data.message]);
            setCurrentPage(1);
          } else {
            toast.error("لا يوجد بيانات للدكتور");
            GetAllDoctors();
          }
          break;

        case "courses":
          res = await GetData(
            `${Endpoints.serchbycourseId.url}?code=${searchId}`
          );
          if (res?.data?.message) {
            setcourses([res.data.message]);
            setCurrentPage(1);
          } else {
            toast.error("لا يوجد بيانات للكورس");
            GetAllcourses();
          }
          break;

        case "Receptions":
          res = await GetData(
            `${Endpoints.searchbyReceptionId.url}?IdReception=${searchId}`
          );
          if (res?.data?.message) {
            setReceptions([res.data.message]);
            setCurrentPage(1);
          } else {
            toast.error("لا يوجد بيانات لموظف الاستقبال");
            GetAllReceptions();
          }
          break;

        default:
          break;
      }
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message || "حدث خطأ أثناء البحث", {
        style: { fontSize: "16px", fontWeight: 500 },
      });

      // رجع الداتا في حال الخطأ
      if (showSection === "student") GetAll();
      if (showSection === "doctor") GetAllDoctors();
      if (showSection === "courses") GetAllcourses();
      if (showSection === "Receptions") GetAllReceptions();
    }
  };

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = Array.isArray(students)
    ? students.slice(indexOfFirst, indexOfLast)
    : [];

  const totalPages = Array.isArray(students)
    ? Math.ceil(students.length / itemsPerPage)
    : 1;



  return (
    <>
      <div className="flex justify-between items-center bg-white mt-6 pl-8 ">
        {/* الأزرار */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() =>{
               setShowSection("student")
               setSearchId("");
              }}
            className={`${
              showSection === "student"
                ? "bg-[#129EC2] text-white"
                : "bg-[#129EC2] text-white opacity-45"
            } px-5 py-2 rounded-[4px] text-[14px]`}
          >
            الطلاب
          </button>
          <button
            onClick={() => {
              setShowSection("doctor")
              setSearchId("");

            }}
            className={`${
              showSection === "doctor"
                ? "bg-[#129EC2] text-white"
                : "bg-[#129EC2] text-white opacity-45"
            } px-5 py-2 rounded-[4px] text-[14px]`}
          >
            الدكاترة
          </button>
          <button
            onClick={() => {setShowSection("courses")
              setSearchId("");
            }}
            className={`${
              showSection === "courses"
                ? "bg-[#129EC2] text-white"
                : "bg-[#129EC2] text-white opacity-45"
            } px-5 py-2 rounded-[4px] text-[14px]`}
          >
            الكورسات
          </button>
          <button
            onClick={() => {setShowSection("Receptions")
              setSearchId("");
            }}
            className={`${
              showSection === "Receptions"
                ? "bg-[#129EC2] text-white"
                : "bg-[#129EC2] text-white opacity-45"
            } px-5 py-2 rounded-[4px] text-[14px]`}
          >
            موظف الاستقبال
          </button>
        </div>

        {/* البحث + الباجينيشن */}
        {showSection === "student" && (
          <>
            <div className="flex justify-between items-center mb-6">
              <div className="relative  w-[340px]">
                <input
                  value={searchId}
                  onChange={(e) => {
                    setSearchId(e.target.value);
                    if (e.target.value.trim() === "") {
                      if (showSection === "student") GetAll();
                      if (showSection === "doctor") GetAllDoctors();
                      if (showSection === "courses") GetAllcourses();
                      if (showSection === "Receptions") GetAllReceptions();
                    }
                  }}
                  type="text"
                  placeholder="البحث عن تقرير / طالب"
                  className="placeholderDoctor w-full pl-10 pr-4 py-2 rounded-full border-2 border-[#053E5B3D] focus:outline-none  bg-[#fff] text-[14px]"
                  onKeyDown={(e) => e.key === "Enter" && Search()}
                />
                <FiSearch
                  className="absolute cursor-pointer left-3 top-1/2 transform -translate-y-1/2 text-[#00000040] text-lg"
                  onClick={Search}
                />
              </div>
            </div>
          </>
        )}
        {/* البحث + الباجينيشن */}
        {showSection === "student" && (
          <>
            {/* Pagination */}
            <div className="flex justify-center items-center gap-1 mb-4">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-8 h-8 flex items-center justify-center text-[16px] ${
                  currentPage === 1
                    ? "cursor-not-allowed text-gray-400"
                    : "text-[#129EC2]"
                }`}
              >
                <IoIosArrowForward />
              </button>
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  className={`w-6 h-5 flex justify-center items-center text-[16px] rounded-md ${
                    currentPage === index + 1
                      ? "bg-[#129EC2] text-white"
                      : "text-[#5F8496]"
                  }`}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-8 h-8 flex items-center justify-center  text-[16px] ${
                  currentPage === totalPages
                    ? "cursor-not-allowed text-gray-400"
                    : "text-[#129EC2]"
                }`}
              >
                <IoIosArrowBack />
              </button>
            </div>
          </>
        )}

        {/* البحث + الباجينيشن */}
        {showSection === "doctor" && (
          <>
            <div className="flex justify-between items-center mb-6">
              <div className="relative  w-[340px]">
                <input
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  type="text"
                  placeholder="البحث عن دكتور"
                  className="placeholderDoctor w-full pl-10 pr-4 py-2 rounded-full border-2 border-[#053E5B3D] focus:outline-none  bg-[#fff] text-[14px]"
                  onKeyDown={(e) => e.key === "Enter" && Search()}
                />
                <FiSearch
                  className="absolute cursor-pointer left-3 top-1/2 transform -translate-y-1/2 text-[#00000040] text-lg"
                  onClick={Search}
                />
              </div>
            </div>
          </>
        )}
        {/* البحث + الباجينيشن */}
        {showSection === "doctor" && (
          <>
            {/* Pagination */}
            <div className="flex justify-center items-center gap-1 mb-4">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-8 h-8 flex items-center justify-center text-[16px] ${
                  currentPage === 1
                    ? "cursor-not-allowed text-gray-400"
                    : "text-[#129EC2]"
                }`}
              >
                <IoIosArrowForward />
              </button>
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  className={`w-6 h-5 flex justify-center items-center text-[16px] rounded-md ${
                    currentPage === index + 1
                      ? "bg-[#129EC2] text-white"
                      : "text-[#5F8496]"
                  }`}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-8 h-8 flex items-center justify-center  text-[16px] ${
                  currentPage === totalPages
                    ? "cursor-not-allowed text-gray-400"
                    : "text-[#129EC2]"
                }`}
              >
                <IoIosArrowBack />
              </button>
            </div>
          </>
        )}
        {/* البحث + الباجينيشن */}
        {showSection === "courses" && (
          <>
            <div className="flex justify-between items-center mb-6">
              <div className="relative  w-[340px]">
                <input
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  type="text"
                  placeholder="البحث عن كورس"
                  className="placeholderDoctor w-full pl-10 pr-4 py-2 rounded-full border-2 border-[#053E5B3D] focus:outline-none  bg-[#fff] text-[14px]"
                  onKeyDown={(e) => e.key === "Enter" && Search()}
                />
                <FiSearch
                  className="absolute cursor-pointer left-3 top-1/2 transform -translate-y-1/2 text-[#00000040] text-lg"
                  onClick={Search}
                />
              </div>
            </div>
          </>
        )}
        {/* البحث + الباجينيشن */}
        {showSection === "courses" && (
          <>
            {/* Pagination */}
            <div className="flex justify-center items-center gap-1 mb-4">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-8 h-8 flex items-center justify-center text-[16px] ${
                  currentPage === 1
                    ? "cursor-not-allowed text-gray-400"
                    : "text-[#129EC2]"
                }`}
              >
                <IoIosArrowForward />
              </button>
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  className={`w-6 h-5 flex justify-center items-center text-[16px] rounded-md ${
                    currentPage === index + 1
                      ? "bg-[#129EC2] text-white"
                      : "text-[#5F8496]"
                  }`}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-8 h-8 flex items-center justify-center  text-[16px] ${
                  currentPage === totalPages
                    ? "cursor-not-allowed text-gray-400"
                    : "text-[#129EC2]"
                }`}
              >
                <IoIosArrowBack />
              </button>
            </div>
          </>
        )}
        {showSection === "Receptions" && (
          <>
            <div className="flex justify-between items-center mb-6">
              <div className="relative  w-[340px]">
                <input
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  type="text"
                  placeholder="البحث عن موظف"
                  className="placeholderDoctor w-full pl-10 pr-4 py-2 rounded-full border-2 border-[#053E5B3D] focus:outline-none  bg-[#fff] text-[14px]"
                  onKeyDown={(e) => e.key === "Enter" && Search()}
                />
                <FiSearch
                  className="absolute cursor-pointer left-3 top-1/2 transform -translate-y-1/2 text-[#00000040] text-lg"
                  onClick={Search}
                />
              </div>
            </div>
          </>
        )}
        {/* البحث + الباجينيشن */}
        {showSection === "Receptions" && (
          <>
            {/* Pagination */}
            <div className="flex justify-center items-center gap-1 mb-4">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-8 h-8 flex items-center justify-center text-[16px] ${
                  currentPage === 1
                    ? "cursor-not-allowed text-gray-400"
                    : "text-[#129EC2]"
                }`}
              >
                <IoIosArrowForward />
              </button>
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  className={`w-6 h-5 flex justify-center items-center text-[16px] rounded-md ${
                    currentPage === index + 1
                      ? "bg-[#129EC2] text-white"
                      : "text-[#5F8496]"
                  }`}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-8 h-8 flex items-center justify-center  text-[16px] ${
                  currentPage === totalPages
                    ? "cursor-not-allowed text-gray-400"
                    : "text-[#129EC2]"
                }`}
              >
                <IoIosArrowBack />
              </button>
            </div>
          </>
        )}
      </div>
      <div className="bg-[rgb(233,249,255)] rounded-[16px] px-8  mt-2">
        {/* المحتوى المتغير */}
        {showSection === "student" && (
          <Allstudents students={currentCases} Getall={GetAll} />
        )}
        {showSection === "doctor" && (
          <AllDoctors doctors={doctors} GetallDoctor={GetAllDoctors} />
        )}
        {showSection === "courses" && (
          <Allcourses courses={courses} Getallcourses={GetAllcourses} />
        )}
        {showSection === "Receptions" && (
          <AllReceptions
            Receptions={Receptions}
            GetallReceptions={GetAllReceptions}
          />
        )}
      </div>
    </>
  );
};

export default Section;
