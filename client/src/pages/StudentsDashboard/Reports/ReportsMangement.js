import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { GetData } from "../../../common/api";
import { BaseURL } from "../../../common/routes";
import { FiSearch } from "react-icons/fi";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import toast from "react-hot-toast";
import { Doctorcontext } from "../../../context/Doctor";

const ReportsMangement = () => {
  const { courseId } = useParams();
  const { setopenReports, StudentIId, setStudentIId } =
    useContext(Doctorcontext);
  const [students, setStudents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [search, setsearch] = useState("");
  const navigate = useNavigate();

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = students.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(students.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await GetData(
        `${BaseURL}/api/patientcase/courses/${courseId}/students`
      );
      if (res) {
        setStudents(res?.data?.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const Search = async (id) => {
    try {
      if (!id) return fetchStudents();

      const searching = await GetData(
        `${BaseURL}/api/patientcase/student/by-id/${id}`
      );

      const studentCases = searching?.data?.message;
      if (studentCases && Array.isArray(studentCases)) {
        const studentInfo = studentCases[0]?.assignedStudents?.[0]?.studentId;
        if (studentInfo) {
          setStudents([
            {
              student: studentInfo,
            },
          ]);
        } else {
          setStudents([]);
          toast.error("لا يوجد نتائج لهذا الطالب", {
            style: { fontSize: "16px", fontWeight: 500 },
          });
        }
      } else {
        setStudents([]);
        toast.error("لا يوجد نتائج لهذا الطالب", {
          style: { fontSize: "16px", fontWeight: 500 },
        });
      }

      setCurrentPage(1);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "فشل في البحث", {
        style: { fontSize: "16px", fontWeight: 500 },
      });
    }
  };

  return (
    <>
      <div className="flex justify-between items-center py-6 mb-4 px-4">
        <div>
          <h2 className="text-main">جميع الطلاب</h2>
        </div>
        <div className="relative w-full max-w-xs">
          <input
            type="text"
            onChange={(e) => setsearch(e.target.value)}
            value={search}
            onKeyDown={(e) => e.key === "Enter" && Search(search)}
            placeholder="البحث عن طالب"
            className="w-full pl-10 pr-4 py-2 rounded-full border border-[#053E5B3D] focus:outline-none bg-[#fff] text-[14px]"
          />
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#BBBBBB] text-lg" />
        </div>
        <div className="flex justify-center items-center gap-1">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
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
              onClick={() => handlePageChange(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`w-8 h-8 flex items-center justify-center text-[16px] ${
              currentPage === totalPages
                ? "cursor-not-allowed text-gray-400"
                : "text-[#129EC2]"
            }`}
          >
            <IoIosArrowBack />
          </button>
        </div>
      </div>
      <div className="bg-[#E9F9FF] rounded-md px-4">
        <table className="w-full text-right">
          <thead>
            <tr className="text-label text-[14px] border-b border-t border-[#C6E8FFA3]">
              {search ? (
                <>
                  <th className="py-4 font-normal">رقم الطالب</th>
                  <th className="font-normal">اسم الطالب</th>
                  <th className="font-normal">عرض التقارير</th>
                  <th className="font-normal">حالة التقييم</th>
                </>
              ) : (
                <>
                  <th className="py-4 font-normal">رقم المريض</th>
                  <th className="font-normal">اسم المريض</th>
                  <th className="py-4 font-normal">رقم الطالب</th>
                  <th className="font-normal">اسم الطالب</th>
                  <th className="font-normal">عرض التقارير</th>
                  <th className="font-normal">حالة التقييم</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {currentCases.length > 0 ? (
              currentCases.map((entry, index) => {
                const isGraded = entry?.course?.assignments?.some(
                  (a) =>
                    String(a?.studentId) === String(entry?.student?._id) &&
                    Number.isFinite(a?.grade)
                );

                return (
                  <tr key={index} className="text-[15px]">
                    {search ? (
                      <>
                        <td className="py-5 text-main">
                          {entry?.student?.Id || "—"}
                        </td>
                        <td className="py-5 text-main">
                          {entry?.student?.name || "—"}
                        </td>
                        <td className="py-5 text-main">
                          {entry?.course?.assignments?.[0]?.fileUrl ? (
                            <span
                              onClick={() => {
                                setopenReports(true);
                                setStudentIId(entry?.student?._id);
                              }}
                              className="flex items-center cursor-pointer gap-3 text-secondary font-medium"
                            >
                              عرض التقارير
                              <IoIosArrowBack className="text-[18px]" />
                            </span>
                          ) : (
                            <span className="text-gray-400 font-medium text-sm">
                              لم يتم التسليم بعد
                            </span>
                          )}
                        </td>
                        <td className="py-5 text-[14px] font-medium">
                          {isGraded ? (
                            <span className="text-green-600">تم التقييم</span>
                          ) : (
                            <span className="text-yellow-600">لم يتم التقييم بعد</span>
                          )}
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="py-5 text-main">{entry?.patient?.IdNumber}</td>
                        <td className="py-5 text-main">{entry?.patient?.name}</td>
                        <td className="py-5 text-main">{entry?.student?.Id}</td>
                        <td className="py-5 text-main">{entry?.student?.name}</td>
                        <td className="py-5 text-main">
                          {entry?.course?.assignments?.some(
                            (a) =>
                              a?.studentId === entry?.student?._id &&
                              a?.fileUrl
                          ) ? (
                            <span
                              onClick={() => {
                                setopenReports(true);
                                setStudentIId(entry?.student?._id);
                              }}
                              className="flex text-[14px] items-center cursor-pointer gap-3 text-secondary font-medium"
                            >
                              عرض التقارير
                              <IoIosArrowBack className="text-[18px]" />
                            </span>
                          ) : (
                            <span className="text-gray-400 font-medium text-[14px]">
                              لم يتم التسليم بعد
                            </span>
                          )}
                        </td>
                        <td className="py-5 text-[14px] font-medium">
                          {isGraded ? (
                            <span className="text-green-600">تم التقييم</span>
                          ) : (
                            <span className="text-yellow-600">لم يتم التقييم بعد</span>
                          )}
                        </td>
                      </>
                    )}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={search ? "4" : "6"}
                  className="text-center py-8 text-gray-500 text-[16px]"
                >
                  {search
                    ? "لا يوجد نتائج لهذا الطالب"
                    : "لا يوجد طلاب بهذا المساق"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ReportsMangement;
