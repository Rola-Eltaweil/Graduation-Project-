import React, { useContext, useEffect } from "react";
import { patientcontext } from "../../context/patient";
import { Usercontext } from "../../context/User";
import img from "../../assets/Rectangle 83.png";
import { GetData, PostDataAuth } from "../../common/api";
import { Endpoint } from "../../common/routes";
import toast from "react-hot-toast";

const CardpatientBookingLocation = ({ contentButton, className, data }) => {
  const { getCasesByLocation, getBookedCases } = useContext(patientcontext);
  const { triggerNotifRefresh, StudentData } = useContext(Usercontext);



  
  const addpatientcase = async (e) => {
    e.preventDefault();
    try {
      if (!data?._id) {
        toast.error("حدث خطأ: لم يتم تحديد المريض");
        return;
      }
      const payload = {
        patientId: data._id,
        studentId: StudentData[0]?._id,
        // courseId: data.diagnosis,
      };

      const addonepatient = await PostDataAuth(
        Endpoint.addpatientcase.url,
        payload,
        { withCredentials: true }
      );

      if (addonepatient) {
        toast.success(addonepatient.data.message, {
          style: { fontSize: "14px", fontWeight: 600 },
        });

        getCasesByLocation();
        getBookedCases();
        triggerNotifRefresh();
      } else {
        toast.error("فشل حجز الحالة");
      }
    } catch (error) {
      console.log("Error occurred:", error);
      toast.error(error?.response?.data?.message || "حدث خطأ أثناء الحجز", {
        style: { fontSize: "14px", fontWeight: 600 },
      });
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-3  border-[#33DDF8] border p-4 rounded-md ">
        <div className="flex items-center justify-between gap-3 ">
          <div className="flex flex-col gap-1  ">
            <span className="text-[12px] text-[#08375580]">إسم المريض:</span>
            <span className="text-[12px] text-main"> {data?.name}</span>
          </div>
          <div className="flex gap-1 flex-col ">
            <span className="text-[12px] text-[#08375580]"> العمر:</span>
            <span className="text-[12px] text-main"> {data?.age} سنة</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-label">رقم الهاتف:</span>
            <span className="text-[12px] text-main"> {data?.mobile}</span>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          {data?.images &&
          ((Array.isArray(data?.images) && data?.images?.length > 0) ||
            typeof data?.images === "string") ? (
            <img
              src={Array.isArray(data?.images) ? data?.images[0] : data?.images}
              alt=""
              className="h-[86px] w-[123px]"
            />
          ) : (
            <img src={img} alt="default" />
          )}

          <div className="flex gap-2 flex-col">
            <span className="text-[10px] text-label">الحالة المرضية:</span>
            <p className="text-[12px] line-clamp-1 sm:line-clamp-2 md:line-clamp-3">
              {data?.diagnosis}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <button onClick={addpatientcase} type="button" className={className}>
          {contentButton}
        </button>
      </div>
    </div>
  );
};

export default CardpatientBookingLocation;
