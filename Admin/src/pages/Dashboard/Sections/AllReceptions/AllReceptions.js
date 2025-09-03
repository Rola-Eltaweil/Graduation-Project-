import React, { useContext, useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { FiMinusCircle } from "react-icons/fi";
import { DeleteData } from "../../../../utils/Api";
import { Endpoints } from "../../../../common/Api";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { Alert } from "../../../../components/Alert";
import { Admincontext } from "../../../../context/admin";

const AllReceptions = ({ Receptions, GetallReceptions }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = Receptions.slice(indexOfFirst, indexOfLast);
const { setopenEditReceptions, setReceptionId } = useContext(Admincontext);


  useEffect(() => {
    GetallReceptions();
  }, []);

  const handleDelete = async (id) => {
    try {
      const alert = await Alert();
      if (alert.isConfirmed) {
        const patientdelete = await DeleteData(
          `${Endpoints.deleteReceptions.url}?id=${id}`,
          { withCredentials: true }
        );
        if (patientdelete) {
          await Swal.fire("تم الحذف!", "", "success");
          GetallReceptions();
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
                <th className="py-4 font-normal">رقم الموظف</th>
                <th className="font-normal">الاسم</th>
                <th className="font-normal">الموقع</th>
                <th className="font-normal"> تاريخ الاضافة</th>
              </tr>
            </thead>
            <tbody>
              {currentCases.map((Receptions, index) => (
                <tr key={index} className=" text-[15px]  ">
                  <td className="py-5  text-label ">{Receptions?.Id}</td>
                  <td className="text-main">{Receptions?.username}</td>
                  <td className="text-main">{Receptions?.location}</td>
                  <td className="text-main">
                    {Receptions?.createdAt?.split("T")[0]}
                  </td>
                  <td className="text-secondary flex items-center gap-7 mt-4 cursor-pointer ">
                    <FiMinusCircle
                      className="text-[26px]"
                      onClick={() => handleDelete(Receptions?._id)}
                    />
                    <FaRegEdit
                      className="text-[26px]"
                      onClick={() => {
                        setopenEditReceptions(true);
                        setReceptionId(Receptions?._id);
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

export default AllReceptions;
