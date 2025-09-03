import React, { useState } from "react";
import { FiSearch } from "react-icons/fi"; // لو مش عندك، اعمل npm i react-icons
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import DialogStudent from "./DialogStudent";

const casesData = [
  // هنا بتحط بيانات الحالات كاملة
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 103,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 103,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
];
const AllReports = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = casesData.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(casesData.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };
  return (
    <>
      <div className="flex justify-between items-center py-3 mb-6 mt-6">
        <div>
          <h2 className="text-main">جميع التقارير</h2>
        </div>
        <div className="relative w-full max-w-xs">
          <input
            type="text"
            placeholder="البحث عن تقرير / طالب"
            className="placeholderDoctor w-full pl-10 pr-4 py-2 rounded-full border-2 border-[#053E5B3D] focus:outline-none  bg-[#fff] text-[14px]"
          />
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#00000040] text-lg" />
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

      <div className="bg-[#E9F9FF] rounded-md">
        <div className="p-4 bg-[#EAF6FB] rounded-lg">
          <table className="w-full text-right">
            <thead className="">
              <tr className="text-label text-[14px] border-b  border-[#C6E8FFA3]">
                <th className="py-4 font-normal">رقم الحالة</th>
                <th className="font-normal">الطالب</th>
                <th className="font-normal">المريض</th>
                <th className="font-normal"> الحالة المرضية</th>

              </tr>
            </thead>
            <tbody>
              {currentCases.map((c, idx) => (
                <tr key={idx} className=" text-[18px] ">
                  <td className="py-5  text-label ">{c?._id}</td>
                  <td className="text-main">{c?.name}</td>
                  <td className="text-main">{c?.age}</td>
                  <td className="text-main">{c?.phone}</td>
                  <td className="text-main">{c?.diagnosis}</td>
                  <td className="text-secondary flex items-center gap-4 mt-4 cursor-pointer ">
                       <DialogStudent/>
                      <IoIosArrowBack className="w-5 h-5" />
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

export default AllReports;
