import React, { useContext, useEffect, useState } from "react";
import { patientcontext } from "../../context/patient";
import { FiSearch } from "react-icons/fi"; // لو مش عندك، اعمل npm i react-icons
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { FaRegEdit } from "react-icons/fa";
import { FiMinusCircle } from "react-icons/fi";
import {Link} from 'react-router-dom'
import { DeleteData, GetData } from "../../utils/Api";
import { Endpoints } from "../../common/Api";
import {toast} from 'react-hot-toast'
import Swal from "sweetalert2";
import {Alert} from '../../components/Alert'

const Allpatient = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const {
    patientAdmin,
    Getdatapatientadmin,
    setpatientId,
    setpatient,
    setpatientAdmin,
  } = useContext(patientcontext);
  const itemsPerPage = 5;

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = patientAdmin.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(patientAdmin.length / itemsPerPage);
  const [search,setsearch]=useState('')

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    Getdatapatientadmin();
    console.log(patientAdmin, "/patientAdmin");
  }, []);

  const handleDelete = async (id) => {
    try {
      const alert = await Alert(); // ترجع نتيجة الضغط
      if (alert.isConfirmed) {
        const patientdelete = await DeleteData(
          `${Endpoints.Deletepatient.url}/${id}`,
          { withCredentials: true }
        );
        if (patientdelete) {
          await Swal.fire("تم الحذف!", "", "success"); // تأكيد بعد الحذف
          const filterdata = await patientAdmin.filter((item)=>item?._id !==id)
          setpatientAdmin(filterdata)
          Getdatapatientadmin();
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("حدث خطأ أثناء الحذف");
    }
  };

  const handlesearch = async(Id)=>{
    try {
      const searching = await GetData(
        `${Endpoints.searchpatientbyId.url}?Id=${Id}`,
        { withCredentials: true }
      );
      if(!searching){
        toast.error(searching?.data?.message)
      }
      console.log(searching,'searching')
      setpatient([searching?.data?.data]);
    } catch (error) {
       console.log(error)
    }
  }
  
  

  return (
    <div className="bg-[#E9F9FF] rounded-md">
      <div className="p-4 bg-[#EAF6FB] rounded-lg">
        <div className="flex justify-between items-center py-3">
          <div>
            <h2 className="text-main">جميع الحالات</h2>
          </div>
          <div className="relative w-full max-w-xs">
            <input
              value={search}
              name="search"
              onChange={(e) => setsearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handlesearch(search); // ترسل قيمة البحث
                }
              }}
              type="text"
              placeholder="البحث عن حالة"
              className="w-full pl-10 pr-4 py-2 rounded-full border border-[#053E5B3D] focus:outline-none   bg-[#EAF6FB] text-[14px]"
            />
            <FiSearch
              onClick={() => handlesearch(search)}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#BBBBBB] text-lg"
            />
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
            {currentCases.map((status) => (
              <tr key={status?._id} className=" text-[14px] ">
                <td className="py-5  text-label ">{status?.IdNumber}</td>
                <td className="text-main">{status?.name}</td>
                <td className="text-main">{status?.age}</td>
                <td className="text-main">{status?.mobile}</td>
                <td className="text-main">{status?.diagnosis}</td>
                <td className="text-main">{/* أدوات التعديل والحذف */}</td>
                <td className="text-[24px]">
                  <button
                    onClick={() => handleDelete(status?._id, status.name)}
                  >
                    <FiMinusCircle className="hover:text-red-500" />
                  </button>
                </td>
                <td className="text-[24px]">
                  <Link to={"/dashboard/admin/StatusMangement"}>
                    <button onClick={() => setpatientId(status?._id)}>
                      <FaRegEdit className="hover:text-gray-500" />
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Allpatient;
