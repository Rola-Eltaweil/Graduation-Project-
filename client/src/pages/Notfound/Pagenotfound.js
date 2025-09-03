import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const Pagenotfound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#e9f9ff] to-[#d2e7ef] px-6 text-center">
      <h1 className="text-[100px] font-bold text-blue-600 mb-2">404</h1>
      <p className="text-[24px] font-semibold text-gray-700 mb-4">
        عذرًا، لم يتم العثور على الصفحة
      </p>
      <p className="text-gray-500 text-[16px] mb-6">
        الصفحة التي تحاول الوصول إليها غير موجودة أو تم نقلها.
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-main text-white px-6 py-2.5 rounded-full text-[15px] font-medium flex items-center gap-2 hover:bg-[#053e5bd9] transition-all"
      >
        العودة للصفحة الرئيسية <FiArrowRight className="text-[18px]" />
      </button>
    </div>
  );
};

export default Pagenotfound;
