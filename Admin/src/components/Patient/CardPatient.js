import React, { useContext, useEffect, useState } from "react";
import img from "../../assets/Rectangle 83.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { GetData } from "../../utils/Api";
import { Endpoints } from "../../common/Api";

const Cardpatient = () => {

  const [patientlmit, setpatientlmit] = useState([]);
  useEffect(() => {
    Getdatapatientlmit();
  }, []);

  const Getdatapatientlmit = async () => {
    try {
      const getpateint = await GetData(Endpoints.limitpatientsAdmin.url, {
        withCredentials: true,
      });
      if (getpateint) {
        setpatientlmit(getpateint?.data?.data);
        console.log(getpateint?.data?.data,'oe');
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className=" max-w-[1200px]  pt-5">
        <div>
          <h2 className="text-main font-medium text-[20px]"> الأخيرة</h2>
          <hr className="border-t border-[#C6E8FFA3] mt-2" />
        </div>
        <Swiper
          modules={[Navigation]}
          slidesPerView={3.19}
          spaceBetween={20}
          className="newswiper relative"
        >
          {patientlmit?.map((Patient, index) => (
            <SwiperSlide key={Patient?.IdNumber}>
              <div className="max-h-[300px] mt-4">
                <div className="flex flex-col gap-3  border-[#33DDF8] border h-[240px] p-4 rounded-md ">
                  <div className="flex items-center justify-between gap-3 ">
                    <div className="flex flex-col gap-1  ">
                      <span className="text-[12px] text-[#08375580]">
                        إسم المريض:
                      </span>
                      <span className="text-[12px] text-main">
                        {" "}
                        {Patient?.name}
                      </span>
                    </div>
                    <div className="flex gap-1 flex-col ">
                      <span className="text-[12px] text-[#08375580]">
                        {" "}
                        العمر:
                      </span>
                      <span className="text-[12px] text-main">
                        {" "}
                        {Patient?.age} سنة
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[12px] text-label">
                        رقم الهاتف:
                      </span>
                      <span className="text-[12px] text-main">
                        {" "}
                        {Patient?.mobile}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    {Patient?.images.length > 0 ? (
                              Patient?.images?.map((img, index) => (
                                <img
                                  key={index}
                                  src={img}
                                  alt={img}
                                  className="h-[86px] w-[123px] rounded-sm cursor-pointer"
                                />
                              ))
                            ) : (
                              <img src={img} alt={img} className="h-[86px] w-[123px] rounded-sm cursor-pointer" />
                            )}
                    <div className="flex gap-2 flex-col">
                      <span className="text-[10px] text-label">
                        الحالة المرضية:
                      </span>
                      <p className="text-[12px] w-[130px]">{Patient?.diagnosis}</p>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-label">
                      {" "}
                      تعليمات خاصة:
                    </span>
                    <p className="text-[12px] text-main mt-1">
                      {Patient?.diseases?.length > 0 && (
                        <span>
                          {" "}
                          الصحة العامة للمريض ( {Patient?.diseases?.join(
                            "، "
                          )}{" "}
                          )
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default Cardpatient;
