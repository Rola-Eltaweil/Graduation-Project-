import React from 'react'
import img1 from '../assets/Rectangle 82.png'
import img2 from "../assets/Rectangle 87.png";
import { FaRegEdit } from "react-icons/fa";
import { AiOutlinePhone } from "react-icons/ai";
import { FiMinusCircle } from "react-icons/fi";

const PatientDetails = () => {
  return (
    <div className="w-full flex gap-2 ">
      <div className="w-[45%] h-auto">
        <img
          src={img1}
          alt={img1}
          className="h-full w-full object-cover rounded-[15px] border border-secondary"
        />
      </div>
      <div className="bg-[#E9F9FF] flex  h-auto px-2 rounded-md w-full pt-12 pb-10 ">
        <div className="border-l p-2 border-[#C6E8FFA3] h-full w-[80%]">
          <div className="flex justify-start items-center gap-4  ">
            <div className="flex  gap-2">
              <AiOutlinePhone className="h-5 w-7 text-secondary" />
              <div className="flex flex-col gap-3">
                <p className="text-[10px] text-[#053E5B94] font-semibold">
                  إسم المريض:
                </p>
                <h2 className="text-[12px] text-main">محمد الخالدي</h2>
              </div>
            </div>
            <div className="flex  gap-2">
              <AiOutlinePhone className="h-5 w-7 text-secondary" />
              <div className="flex flex-col gap-3">
                <p className="text-[10px] text-[#053E5B94] font-semibold">
                  إسم المريض:
                </p>
                <h2 className="text-[12px] text-main">محمد الخالدي</h2>
              </div>
            </div>
            <div className="flex  gap-2">
              <AiOutlinePhone className="h-5 w-7 text-secondary" />
              <div className="flex flex-col gap-3">
                <p className="text-[10px] text-[#053E5B94] font-semibold">
                  إسم المريض:
                </p>
                <h2 className="text-[12px] text-main">محمد الخالدي</h2>
              </div>
            </div>
          </div>
          <div className="flex mt-3 gap-2">
            <AiOutlinePhone className="h-5 w-7 text-secondary" />
            <div className="flex flex-col gap-3">
              <p className="text-[10px] text-[#053E5B94] font-semibold">
                إسم المريض:
              </p>
              <h2 className="text-[12px] text-main">محمد الخالدي</h2>
            </div>
          </div>
          <div className="flex mt-3 gap-2">
            <AiOutlinePhone className="h-5 w-7 text-secondary" />
            <div className="flex flex-col gap-3">
              <p className="text-[10px] text-[#053E5B94] font-semibold">
                إسم المريض:
              </p>
              <h2 className="text-[12px] text-main">محمد الخالدي</h2>
            </div>
          </div>
        </div>
        <div className="px-6">
          <h2 className="font-medium text-[16px] text-main">
            إضافة تقرير للحالة:
          </h2>
          <div className="border border-[#053E5B3D] mt-2 bg-[#FFFFFF80] rounded-[8px] w-fit h-auto p-4 flex gap-2 justify-start items-start">
            <div className="w-[35%] ">
              <img
                src={img2}
                alt={img2}
                className="h-18 w-full object-fill border rounded-[8px] border-[#053E5B3D]"
              />
            </div>
            <div className="w-[68%]">
              <p className="text-[14px] text-[#000000A3] font-medium ">
                المريض يعاني من حساسية شديدة و يحتاج لرعاية مستمرة
              </p>
            </div>
          </div>
          <div className="flex gap-3 mt-3 justify-end ">
            <FiMinusCircle />
            <FaRegEdit  />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatientDetails
