import React, { useContext, useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { FiMinusCircle } from "react-icons/fi";
import { Navigate, useNavigate } from "react-router-dom";
import { Admincontext } from "../../../../context/admin";
import { Alert } from "../../../../components/Alert";
import { DeleteData } from "../../../../utils/Api";
import { Endpoints } from "../../../../common/Api";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

const Allstudents = ({ students, Getall }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { setStudentId, setopenEditStudent, StudentId } =
    useContext(Admincontext);
  const itemsPerPage = 5;
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = students.slice(indexOfFirst, indexOfLast);
  const navigate =useNavigate()

  useEffect(() => {
    Getall();
  }, []);


  const handleDelete = async (id) => {
    try {
      const alert = await Alert(); // ترجع نتيجة الضغط
      if (alert.isConfirmed) {
        const patientdelete = await DeleteData(
          `${Endpoints.Deletestudent.url}?id=${id}`,
          { withCredentials: true }
        );
        if (patientdelete) {
          await Swal.fire("تم الحذف!", "", "success"); // تأكيد بعد الحذف
          Getall()
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("حدث خطأ أثناء الحذف");
    }
  };


  return (
    <>
      <div className="bg-[#E9F9FF] rounded-md max-h-[550px] p-4">
        <div className=" ">
          <table className="w-full text-right">
            <thead className="">
              <tr className="text-label text-[14px] border-b  border-[#C6E8FFA3]">
                <th className="py-4 font-normal">رقم الطالب</th>
                <th className="font-normal">الاسم</th>
                <th className="font-normal">الموقع</th>
                <th className="font-normal"> السنة الدراسية</th>
                <th className="font-normal">تاريخ الاضافة</th>
              </tr>
            </thead>
            <tbody>
              {currentCases.map((student, index) => (
                <tr key={index} className=" text-[15px]  ">
                  <td className="py-5  text-label ">{student?.Id}</td>
                  <td className="text-main">{student?.name}</td>
                  <td className="text-main">{student?.location}</td>
                  <td className="text-main">{student?.academicyear}</td>
                  <td className="text-main">
                    {student?.createdAt.split("T")[0]}
                  </td>

                  <td className="text-secondary flex items-center gap-7 mt-4 cursor-pointer ">
                    <FiMinusCircle
                      className="text-[26px]"
                      onClick={() => handleDelete(student?._id)}
                    />
                    <FaRegEdit
                      className="text-[26px]"
                      onClick={() => {
                        setopenEditStudent(true);
                        setStudentId(student?._id);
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

export default Allstudents;
