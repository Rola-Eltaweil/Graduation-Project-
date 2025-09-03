import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { HiOutlineFilter } from "react-icons/hi";
import CancelBoogingCard from "./CancelBoogingCard";
import toast from "react-hot-toast";
import { useContext } from "react";
import { patientcontext } from "../../context/patient";
import { Delete } from "../../common/api";
import { Endpoint } from "../../common/routes";
import { Alert } from "../../components/Alert";
import { Usercontext } from "../../context/User";


const CancelBooking = () => {
  const {
    getbyacadmicyear,
    getBookedCases,
    bookedCases,
    setBookedCases,
    acadmicyear,
    getCasesByLocation,
  } = useContext(patientcontext);
const{triggerNotifRefresh}=useContext(Usercontext)
    const handleCancel = async (patientCaseId) => {
      try {
        const result = await Alert();
        if (!result.isConfirmed) {
          return; 
        }

        const cancellation = await Delete(
          `${Endpoint.cancelPatientCase.url}/${patientCaseId}`
        );

        if (cancellation) {
          const filteration = bookedCases.filter(
            (cancel) => cancel._id !== patientCaseId
          );
          setBookedCases(filteration);
          getbyacadmicyear()
          getCasesByLocation()
          triggerNotifRefresh()
        }

        toast.success("✅ تم إلغاء الحجز");
      } catch (error) {
        console.error(error);
        toast.error(error?.response?.data?.message || "حدث خطأ أثناء الإلغاء");
      }
    };

  useEffect(() => {
    getBookedCases();
    getbyacadmicyear();
  }, [acadmicyear]);

  return (
    <div className="mt-8">
      <div className="flex justify-end items-end">
        <span className="flex items-center gap-2 text-[14px] text-main pl-3">
          <HiOutlineFilter className="h-4 w-4" />
          حسب الأحدث
        </span>
      </div>
      <hr className="mt-2 mb-6" />

      {bookedCases.length === 0 ? (
        <div className="text-center text-gray-600 font-semibold mt-10">
          لا يوجد حالات قمت بحجزها مسبقاً. 📋✨
        </div>
      ) : (
        <div className="w-full max-w-[1200px]">
          <Swiper
            slidesPerView={3.19}
            spaceBetween={20}
            className="max-h-[300px]"
          >
            {bookedCases.map((data, i) => (
              <SwiperSlide key={data?._id || i}>
                <CancelBoogingCard data={data} onCancel={handleCancel} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  );
};

export default CancelBooking;
