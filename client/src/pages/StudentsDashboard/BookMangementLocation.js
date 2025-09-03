import React, { useContext, useEffect } from "react";
import { SwiperSlide, Swiper } from "swiper/react";
import { HiOutlineFilter } from "react-icons/hi";
import CancelBooking from "./CancelBooking";
import { patientcontext } from "../../context/patient";
import CardpatientBookingLocation from "./CardPatientLocation";
import { Usercontext } from "../../context/User";

const BookMangementLocation = () => {
  const {
    dataAcadmicyearLocation,
    acadmicyear,
    getCasesByLocation,
    getBookedCases,
  } = useContext(patientcontext);

  const { StudentData } = useContext(Usercontext);

  useEffect(() => {
    if (acadmicyear && StudentData && StudentData[0]?._id) {
      getCasesByLocation();
      getBookedCases();
    }
  }, [acadmicyear, StudentData]);

  const chunkArray = (arr, size) => {
    return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
      arr.slice(i * size, i * size + size)
    );
  };

  const groupedData = dataAcadmicyearLocation
    ? chunkArray(dataAcadmicyearLocation, 9)
    : [];

  return (
    <div>
      <CancelBooking />
      <div className="mt-8">
        <div className="flex justify-between items-center">
          <h2 className="text-[16px] text-main font-semibold">حجز حالة</h2>
          <span className="flex items-center gap-2 text-[14px] text-main pl-3">
            <HiOutlineFilter className="h-4 w-4" />
            حسب الأقدم
          </span>
        </div>
        <hr className="mt-2" />

        <div className="w-full max-w-[1200px]">
          <div className="overflow-hidden">
            {groupedData.length > 0 ? (
              <Swiper
                className="mt-6 cursor-pointer"
                direction="vertical"
                slidesPerView={1}
              >
                {groupedData.map((group, i) => (
                  <SwiperSlide key={i}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {group.map((data, j) => (
                        <CardpatientBookingLocation
                          key={j}
                          data={data}
                          contentButton={"حجز"}
                          className="w-full font-medium transition-all ease-in-out border text-main hover:bg-[#5edff061] py-2 text-[18px] rounded-[8px] border-[#33DDF8] bg-[#5EDEF033]"
                        />
                      ))}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <p className="text-center text-gray-500 mt-6">
                لا توجد حجوزات متاحة
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookMangementLocation;
