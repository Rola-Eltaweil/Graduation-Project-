import React from "react";

const InstructionCard = ({ icon, title, content }) => {
  return (
    <div className="rounded-[15px] bg-[#DFF8FC] h-full">
      {" "}
      {/* الكارد الخارجي ياخذ كامل الطول */}
      <div className="bg-white rounded-[15px] relative p-4 w-[90%] mx-auto flex flex-col items-center text-center h-full">
        {" "}
        {/* نفس الطول للداخلي */}
        {/* الأيقونة */}
        <div className="bg-white">
          <img
            src={icon}
            className="absolute right-[50%] translate-x-1/2 top-[-20px] bg-white p-2 rounded-full h-12 w-12"
            alt=""
          />
        </div>
        {/* النص */}
        <div className="pt-8 px-2 flex flex-col justify-between flex-grow">
          <h2 className="text-[#0A385A] text-[16px] sm:text-[18px] font-semibold">
            {title}
          </h2>
          <p className="text-contentparagrah text-[14px] leading-6 mt-2">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InstructionCard;
