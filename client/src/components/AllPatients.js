import React, { useContext, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { FaRegEdit } from "react-icons/fa";
import { FiMinusCircle } from "react-icons/fi";
import { patientcontext } from "../context/patient";
import { Delete, GetData } from "../common/api";
import { Endpoint } from "../common/routes";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { Alert } from "./Alert";
import Swal from "sweetalert2";

const AllPatients = () => {
  const { patient, getallpatient, setpatient } = useContext(patientcontext);
  const navigate = useNavigate;
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [search, setsearch] = useState("");
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = patient.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(patient.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const Search = async (id) => {
    try {
      if (!id) {
        return getallpatient();
      }
      const searching = await GetData(
        `${Endpoint.searchbypatientId.url}?Id=${id}`
      );
      if (searching) {
        setpatient([searching?.data?.data]);
        setCurrentPage(1);
      }
    } catch (error) {
      console.log(error);
      return toast.error(error.response.data.message, {
        style: { fontSize: "16px", fontWeight: 500 },
      });
    }
  };
  const handleDelete = async (id) => {
    try {
      const alert = await Alert(); // ترجع نتيجة الضغط
      if (alert.isConfirmed) {
        const patientdelete = await Delete(
          `${Endpoint.Deletpateine.url}/${id}`,
          { withCredentials: true }
        );
        if (patientdelete) {
          await Swal.fire("تم الحذف!", "", "success"); // تأكيد بعد الحذف
          getallpatient();
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("حدث خطأ أثناء الحذف");
    }
  };

  return (
    <div className="bg-[#E9F9FF] rounded-md">
      <div className="p-4 bg-[#EAF6FB] rounded-lg">
        <div className="flex justify-between items-center py-3">
          <div>
            <h2 className="text-main">جميع الحالات</h2>
          </div>
          <div className="relative w-full max-w-xs">
            <input
              type="text"
              onChange={(e) => setsearch(e.target.value)}
              value={search}
              onKeyDown={(e) => {
                if (e.key === "Enter") Search(search);
              }}
              placeholder="البحث عن حالة"
              className="w-full pl-10 pr-4 py-2 rounded-full border border-[#053E5B3D] focus:outline-none focus:ring-2 focus:ring-main bg-[#EAF6FB] text-[14px]"
            />
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#BBBBBB] text-lg" />
          </div>
          {/* Pagination */}
          <div className="flex justify-center items-center gap-1">
            {/* زر السابق */}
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

            {/* أرقام الصفحات */}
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

            {/* زر التالي */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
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
        </div>
        <table className="w-full text-right">
          <thead className="">
            <tr className="text-label text-[14px] border-b border-t border-[#C6E8FFA3]">
              <th className="py-4 font-normal">رقم الحالة</th>
              <th className="font-normal">الإسم</th>
              <th className="font-normal">العمر</th>
              <th className="font-normal">رقم الهاتف</th>
              <th className="font-normal">الحالة المرضية</th>
            </tr>
          </thead>
          <tbody>
            {currentCases?.map((patient, index) => (
              <tr key={index} className=" text-[15px] ">
                <td className="py-5  text-label ">{patient?.IdNumber}</td>
                <td className="text-main">{patient?.name}</td>
                <td className="text-main">{patient?.age}</td>
                <td className="text-main">{patient?.mobile}</td>
                <td className="text-main">{patient?.diagnosis}</td>
                <td className="text-[24px]">
                  <button onClick={() => handleDelete(patient?._id)}>
                    <FiMinusCircle className="hover:text-red-500 transition-all" />
                  </button>
                </td>
                <td className="text-[24px]">
                  <button>
                    <Link
                      to={`/dashboard/Reception/editpatient/${patient?._id}`}
                    >
                      <FaRegEdit className="hover:text-gray-600 transition-all" />
                    </Link>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllPatients;
