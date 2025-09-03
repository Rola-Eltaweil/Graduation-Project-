import React, { useContext, useEffect, useState } from "react";
import { DeleteData } from "../../../../utils/Api";
import { Endpoints } from "../../../../common/Api";
import toast from "react-hot-toast";
import { FiMinusCircle } from "react-icons/fi";
import { FaRegEdit } from "react-icons/fa";
import { Alert } from "../../../../components/Alert";
import Swal from "sweetalert2";
import { Admincontext } from "../../../../context/admin";

const Allcourse = ({ courses, Getallcourses }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = courses.slice(indexOfFirst, indexOfLast);
  const { setopenEditcourse, setcourseId } = useContext(Admincontext);

  useEffect(() => {
    Getallcourses();
  }, []);

  
  const handleDelete = async (id) => {
    try {
      const alert = await Alert();
      if (alert.isConfirmed) {
        const patientdelete = await DeleteData(
          `${Endpoints.deletecourse.url}?id=${id}`,
          { withCredentials: true }
        );
        if (patientdelete) {
          await Swal.fire("تم الحذف!", "", "success");
          Getallcourses();
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("حدث خطأ أثناء الحذف");
    }
  };

  return (
    <>
      <div className="bg-[#E9F9FF] rounded-md max-h-[500px] p-4 overflow-y-auto">
        <div className="">
          <table className="w-full text-right">
            <thead className="">
              <tr className="text-label text-[15px] border-b  border-[#C6E8FFA3]">
                <th className="py-4 font-normal">الكود </th>
                <th className="font-normal">اسم الدكتور</th>
                <th className="font-normal">السنة الدراسية</th>
                <th className="font-normal">الكورس</th>
                <th className="font-normal">تاريخ الاضافة</th>
              </tr>
            </thead>
            <tbody>
              {currentCases.map((course, index) => (
                <tr key={index} className=" text-[15px]  text-main">
                  <td className="py-5  text-label ">{course?.code}</td>
                  <td className="py-5  text-main ">
                    {course?.doctorId?.username}
                  </td>
                  <td className="py-5  text-main ">{course?.academicyear}</td>
                  <td className="py-5  text-main ">{course?.courseName}</td>
                  <td className="text-main">
                    {course?.createdAt.split("T")[0]}
                  </td>

                  <td className="text-secondary flex items-center gap-3 pr-7 mt-4 cursor-pointer ">
                    <FiMinusCircle
                      className="text-[24px]"
                      onClick={() => handleDelete(course?._id)}
                    />
                    <FaRegEdit
                      className="text-[24px]"
                      onClick={() => {
                        setopenEditcourse(true);
                        setcourseId(course?._id);
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Allcourse;
