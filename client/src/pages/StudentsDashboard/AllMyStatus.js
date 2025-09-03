import React, { useContext, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { patientcontext } from "../../context/patient";
import {GetData} from '../../common/api'
import {Endpoint} from '../../common/routes'
import toast from 'react-hot-toast'

const AllMyStatus = () => {
  const patient = [1, 2];
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = patient.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(patient.length / itemsPerPage);
  const { getBookedCases, bookedCases, setBookedCases } =
    useContext(patientcontext);
const {PatientcaseId, setPatientcaseId}=useContext(patientcontext)
const[search,setsearch]=useState('')
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleSearch = async (value) => {
  if(!value){
    toast(" 🔍 الرجاء إدخال رقم المريض", {
      style: { fontSize: "16px", fontWeight: 600 },
    });
  }
    try {
      const res = await GetData(`${Endpoint.SearchpatientcasebyId.url}?caseId=${value}`);
      if(res){
        console.log(res)
        setBookedCases([res?.data?.message])
      }
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  return (
    <div className="bg-[#E9F9FF] rounded-md">
      <div className="p-4 bg-[#EAF6FB] rounded-lg">
        <div className="flex justify-between items-center py-3">
          <div>
            <h2 className="text-main"> حالاتي</h2>
          </div>
          <div className="relative w-full max-w-xs">
            <input
              type="text"
              onChange={(e) => setsearch(e.target.value)}
              value={search}
              placeholder="البحث عن حالة"
              className="w-full pl-10 pr-4 py-2  rounded-full border border-[#053E5B3D]  bg-[#EAF6FB] text-[14px]"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch(search);
                }
              }}
            />
            <FiSearch
              onClick={() => handleSearch(search)}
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
              <th className="font-normal"> التقييم</th>
            </tr>
          </thead>
          <tbody>
            {bookedCases?.length > 0 ? (
              bookedCases.map((casepatient) => (
                <tr key={casepatient?._id} className=" text-[15px] ">
                  <td className="py-5  text-label ">
                    {casepatient?.patientId?.IdNumber}
                  </td>
                  <td className="text-main"> {casepatient?.patientId?.name}</td>
                  <td className="text-main">{casepatient?.patientId?.age}</td>
                  <td className="text-main">
                    {casepatient?.patientId?.mobile}
                  </td>
                  <td className="text-main">
                    {" "}
                    {casepatient?.patientId?.diagnosis}
                  </td>
                  <td className="text-main text-[14px]">لم يتم التقييم بعد</td>
                  <td className="cursor-pointer flex justify-center items-center gap-2 mt-5 text-[#2da9c9]">
                    <span
                      className=""
                      onClick={() => {
                        navigate(
                          `/dashboard/student/datapatient/${casepatient?._id}`
                        );
                        setPatientcaseId(casepatient?._id);
                      }}
                    >
                      عرض التفاصيل
                    </span>
                    <IoIosArrowBack />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-5 text-gray-500 font-medium text-[16px]"
                >
                  لا يوجد تكاليف قمت بحجزها سابقاً. 📋✨
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllMyStatus;
