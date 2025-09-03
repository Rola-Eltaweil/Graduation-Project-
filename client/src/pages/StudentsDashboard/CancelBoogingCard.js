import React, { useContext, useEffect } from "react";
import img from "../../assets/Rectangle 83.png";
import { patientcontext } from "../../context/patient";

const CancelBoogingCard = ({ data, onCancel }) => {
    const { DataBookingpatient, getallpatientbystudent } =
      useContext(patientcontext);
    useEffect(()=>{
        getallpatientbystudent()
    },[])
  return (
    <>
      <div className="flex flex-col gap-3 border-[#33DDF8] border p-4 rounded-md">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-[#08375580]">إسم المريض:</span>
            <span className="text-[12px] text-main">
              {data?.patientId?.name}
            </span>
          </div>
          <div className="flex gap-1 flex-col">
            <span className="text-[12px] text-[#08375580]">العمر:</span>
            <span className="text-[12px] text-main">
              {data?.patientId?.age} سنة
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-label">رقم الهاتف:</span>
            <span className="text-[12px] text-main">
              {data?.patientId?.mobile}
            </span>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          {data?.patientId?.images?.length > 0 ? (
            <img
              src={data?.patientId?.images}
              alt=""
              className="h-[86px] w-[123px]"
            />
          ) : (
            <img src={img} alt={img} />
          )}
          <div className="flex gap-2 flex-col">
            <span className="text-[10px] text-label">الحالة المرضية:</span>
            <p className="text-[12px]">{data?.patientId?.diagnosis}</p>
          </div>
        </div>
      </div>
      <div className="mt-5">
        <button
          onClick={() => onCancel(data?._id)}
          type="button"
          className="w-full font-medium border text-[#FB6767] hover:bg-red-50 transition-all ease-in-out py-2 text-[16px] rounded-[8px] border-[#FB6767]"
        >
          الغاء الحجز
        </button>
      </div>
    </>
  );
};

export default CancelBoogingCard;
