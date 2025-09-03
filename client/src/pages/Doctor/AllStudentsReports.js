import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { Link } from "react-router-dom";

const casesData = [
  {
    id: 102,
    name: "محمد سعيد",
    age: 22,
    phone: "05993636360",
    diagnosis: "حشوة عصب",
  },
  {
    id: 103,
    name: "أحمد علي",
    age: 23,
    phone: "05993630000",
    diagnosis: "قلع ضرس",
  },
  // باقي البيانات...
];

const AllStudentsReports = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const itemsPerPage = 5;

  const filteredData = searchTerm
    ? casesData.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : casesData;

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCases = filteredData.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const isSearching = searchTerm.trim().length > 0;

  return (
    <div className="bg-[#E9F9FF] rounded-md">
      <div className="p-4 bg-[#EAF6FB] rounded-lg">
        <div className="flex justify-between items-center py-3 mb-10 gap-4">
          <h2 className="text-main">جميع الطلاب</h2>
          <div className="relative w-full max-w-xs">
            <input
              type="text"
              placeholder="البحث عن طالب"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1); // إعادة تعيين للصفحة 1 عند البحث
              }}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-[#053E5B3D] focus:outline-none focus:ring-2 focus:ring-main bg-[#EAF6FB] text-[14px]"
            />
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#BBBBBB] text-lg" />
          </div>

          {!isSearching && (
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
                className={`w-8 h-8 flex items-center justify-center  text-[16px] ${
                  currentPage === totalPages
                    ? "cursor-not-allowed text-gray-400"
                    : "text-[#129EC2]"
                }`}
              >
                <IoIosArrowBack />
              </button>
            </div>
          )}
        </div>

        <table className="w-full text-right">
          <thead>
            <tr className="text-label text-[14px] border-b border-t border-[#C6E8FFA3]">
              <th className="py-4 font-normal">رقم الطالب</th>
              <th className="font-normal">الإسم</th>
              {isSearching ? (
                <th className="font-normal">عرض التقرير</th>
              ) : (
                <>
                  <th className="font-normal">العمر</th>
                  <th className="font-normal">الموقع</th>
                  <th className="font-normal">السنة الدراسية</th>
                  <th className="font-normal">عرض التقرير</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {currentCases.map((c, idx) => (
              <tr key={idx} className="text-[16px] text-main">
                <td className="py-3">{c.id}</td>
                <td>{c.name}</td>
                {isSearching ? (
                  <td>
                    <Link
                      to="/dashboard/doctor/Reports-Mangement"
                      className="text-secondary flex items-center gap-2"
                    >
                      عرض التقرير <IoIosArrowBack />
                    </Link>
                  </td>
                ) : (
                  <>
                    <td>{c.age}</td>
                    <td>{c.phone}</td>
                    <td>{c.diagnosis}</td>
                    <td>
                      <Link
                        to="/dashboard/doctor/Reports-Mangement"
                        className="text-secondary flex items-center gap-2"
                      >
                        عرض التقرير <IoIosArrowBack />
                      </Link>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllStudentsReports;
