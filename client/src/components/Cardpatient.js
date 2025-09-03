import React from 'react'
import img from '../assets/Rectangle 83.png'

const Cardpatient = ({data}) => {
  console.log(data,'data')
  return (
    <div className="flex flex-col gap-3  border-[#33DDF8] border p-4 rounded-md mt-3 ">
      <div className="flex items-center justify-between gap-3 ">
        <div className="flex flex-col gap-1  ">
          <span className="text-[12px] text-[#08375580]">إسم المريض:</span>
          <span className="text-[12px] text-main">
            {" "}
            {data?.patientId?.name}
          </span>
        </div>
        <div className="flex gap-1 flex-col ">
          <span className="text-[12px] text-[#08375580]"> العمر:</span>
          <span className="text-[12px] text-main">
            {" "}
            {data?.patientId?.age} سنة
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[12px] text-label">رقم الهاتف:</span>
          <span className="text-[12px] text-main">
            {" "}
            {data?.patientId?.mobile}
          </span>
        </div>
      </div>
      <div className="flex gap-4 items-center">
        {data?.patientId?.images.length > 0 ? (
          data?.patientId?.images?.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={img}
              className="h-[86px] w-[123px] rounded-sm cursor-pointer"
            />
          ))
        ) : (
          <img
            src={img}
            alt={img}
            className="h-[86px] w-[123px] rounded-sm cursor-pointer"
          />
        )}
        <div className="flex  gap-1 flex-col">
          <span className="text-[10px] text-label">الحالة المرضية:</span>
          <p className="text-[12px] w-[130px]">{data?.patientId?.diagnosis}</p>
        </div>
      </div>
 
      <div className="flex flex-col">
        <span className="text-[10px] text-label"> تعليمات خاصة:</span>
        <p className="text-[12px] text-main mt-1">
          {data?.patientId?.diseases?.length > 0 && (
            <span>
              {" "}
              الصحة العامة للمريض ( {data?.patientId?.diseases?.join("، ")} )
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

export default Cardpatient
