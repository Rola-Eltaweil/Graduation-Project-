import React, { useContext, useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { Admincontext } from "../../../context/admin";
import { toast } from "react-hot-toast";
import { Endpoints } from "../../../common/Api";
import { GetData } from "../../../utils/Api";

const Studentgrades = () => {
  const [students, setStudents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { openDialogGrades, setopenDialogGrades, setStudentIdGrade } =
    useContext(Admincontext);
  const [search, setsearch] = useState("");

  const itemsPerPage = 5;
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = students.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(students.length / itemsPerPage);

  const fetchStudents = async () => {
    try {
      const res = await GetData(Endpoints.Getallstudents.url, {
        withCredentials: true,
      });

      const data = res.data?.data;

      if (Array.isArray(data)) {
        setStudents(data);
      } else {
        console.warn("Expected array, got:", data);
        setStudents([]); // fallback
      }
    } catch (error) {
      toast.error("فشل في جلب الطلاب");
      console.log(error);
      setStudents([]); // prevent undefined
    }
  };
  

  useEffect(() => {
    fetchStudents();
  }, []);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="bg-[#E9F9FF] rounded-md mt-3">
      <div className="p-4 bg-[#EAF6FB] rounded-lg">
        <div className="flex justify-between items-center py-3">
          <h2 className="text-main">جميع الطلاب</h2>
          <div className="relative w-full max-w-xs">
            <input
              value={search}
              onChange={(e) => setsearch(e.target.value)}
              type="text"
              placeholder="ابحث عن اسم الطالب"
              className="w-full pl-10 pr-4 py-2 rounded-full border border-[#053E5B3D] bg-[#EAF6FB] text-[14px]"
            />
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#BBBBBB] text-lg" />
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`w-8 h-8 flex items-center justify-center ${
                currentPage === 1 ? "text-gray-400" : "text-[#129EC2]"
              }`}
            >
              <IoIosArrowForward />
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                className={`w-6 h-5 text-[16px] rounded-md ${
                  currentPage === index + 1
                    ? "bg-[#129EC2] text-white"
                    : "text-[#5F8496]"
                }`}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`w-8 h-8 flex items-center justify-center ${
                currentPage === totalPages ? "text-gray-400" : "text-[#129EC2]"
              }`}
            >
              <IoIosArrowBack />
            </button>
          </div>
        </div>

        <table className="w-full text-right">
          <thead>
            <tr className="text-label text-[14px] border-y border-[#C6E8FFA3]">
              <th className="py-4 font-normal">رقم الطالب</th>
              <th className="font-normal">الاسم</th>
              <th className="font-normal">السنة الدراسية</th>
              <th className="font-normal">المزيد</th>
            </tr>
          </thead>
          <tbody>
            {currentCases.map((student) => (
              <tr key={student._id} className="text-[14px]">
                <td className="py-4 text-label">{student?.Id}</td>
                <td className="text-main">{student?.name}</td>
                <td className="text-main">{student?.academicyear}</td>
                <td className="text-secondary text-[16px]">
                  <span
                    onClick={() => {
                      setStudentIdGrade(student?._id);
                      setopenDialogGrades(true)
                    }
                  }
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    المزيد <MdKeyboardArrowLeft className="text-[24px]" />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Studentgrades;
