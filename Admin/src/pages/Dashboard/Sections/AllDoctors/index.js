import React, { useContext, useEffect, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { DeleteData, GetData } from "../../../../utils/Api";
import { Endpoints } from "../../../../common/Api";
import toast from "react-hot-toast";
import { FiMinusCircle } from "react-icons/fi";
import { FaRegEdit } from "react-icons/fa";
import { Admincontext } from "../../../../context/admin";
import { Alert } from "../../../../components/Alert";
import Swal from "sweetalert2";

const AllDoctors = ({ doctors, GetallDoctor }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = doctors.slice(indexOfFirst, indexOfLast);
  const { setopenEditDoctor, setdoctorId } =
    useContext(Admincontext);

  useEffect(() => {
    GetallDoctor();
  }, []);


  const handleDelete = async (id) => {
    try {
      const alert = await Alert(); 
      if (alert.isConfirmed) {
        const patientdelete = await DeleteData(
          `${Endpoints.deleteDoctor.url}?id=${id}`,
          { withCredentials: true }
        );
        if (patientdelete) {
          await Swal.fire("تم الحذف!", "", "success"); 
          GetallDoctor();
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("حدث خطأ أثناء الحذف");
    }
  };


  return (
    <>
      <div className="bg-[#E9F9FF] rounded-md max-h-[400px] overflow-y-auto">
        <div className="p-4 bg-[#EAF6FB] rounded-lg">
          <table className="w-full text-right">
            <thead className="">
              <tr className="text-label text-[14px] border-b  border-[#C6E8FFA3]">
                <th className="py-4 font-normal">المعرف </th>
                <th className="font-normal">الاسم</th>
                <th className="font-normal">القسم</th>
                <th className="font-normal">التخصص</th>
                <th className="font-normal">الموقع</th>
                <th className="font-normal">تارخ الاضافة</th>
              </tr>
            </thead>
            <tbody>
              {currentCases.map((doctor, index) => (
                <tr key={index} className=" text-[15px]  ">
                  <td className="py-5  text-label ">{doctor?.Id}</td>
                  <td className="text-main">{doctor?.username}</td>
                  <td className="text-main">{doctor?.department}</td>
                  <td className="text-main">{doctor?.specialization}</td>
                  <td className="text-main">{doctor?.location}</td>
                  <td className="text-main">
                    {doctor?.createdAt.split("T")[0]}
                  </td>

                  <td className="text-secondary flex items-center gap-3 pr-7 mt-4 cursor-pointer ">
                    <FiMinusCircle
                      className="text-[26px]"
                      onClick={() => handleDelete(doctor?._id)}
                    />
                    <FaRegEdit
                      className="text-[26px]"
                      onClick={() => {
                        setopenEditDoctor(true);
                        setdoctorId(doctor?._id);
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

export default AllDoctors;
