import React, { useContext, useEffect, useState } from "react";
import img1 from "../../assets/Frame 9.png";
import { Usercontext } from "../../context/User";
import { GetData } from "../../common/api";
import { FiBell } from "react-icons/fi";
import { Endpoint } from "../../common/routes";

const Headeing = ({ userType }) => {
  const { user, StudentData, GetstudentDeatils, notifUpdateTrigger } =
    useContext(Usercontext);
  const [notifCount, setNotifCount] = useState(0);

  useEffect(() => {
    GetstudentDeatils();
  }, []);

  useEffect(() => {
    const fetchNotifications = async () => {
      if (!StudentData || StudentData.length === 0) return;

      const userId = StudentData[0]._id;
      try {
        const res = await GetData(
          `${Endpoint.unreadNotification.url}?userId=${userId}`
        );
        setNotifCount(res?.data?.count || 0);
      } catch (err) {
        console.error("فشل في جلب الإشعارات", err);
      }
    };

    fetchNotifications();
  }, [StudentData, notifUpdateTrigger]);

  return (
    <div className="w-full">
      {/* العنوان و الأيقونات */}
      <div className="flex flex-row justify-between items-start sm:items-center flex-wrap gap-4">
        <h3 className="text-[16px] sm:text-[20px] md:text-[28px] text-[#053E5B] font-semibold">
          لوحة تحكم {userType}
        </h3>

        <div className="flex items-center gap-4 flex-wrap">
          {/* إشعار الطالب */}
          {userType === "الطالب" && (
            <>
              <div
                className="relative cursor-pointer"
                onClick={() =>
                  (window.location.href = "/dashboard/student/Notification")
                }
              >
                <FiBell className="text-[22px] sm:text-2xl text-[#053E5B]" />
                {notifCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {notifCount}
                  </span>
                )}
              </div>

              <div className="border border-secondary rounded-md px-3 py-1 text-[14px] text-secondary">
                <h2>{localStorage?.getItem("acadmicyear")}</h2>
              </div>
            </>
          )}

          {/* صورة الطبيب */}
          {userType !== "موظف الاستقبال" && userType !== "الطالب" && (
            <img
              src={user?.images}
              alt=""
              className="h-[50px] w-[50px] sm:h-[60px] sm:w-[60px] rounded-full border-4 border-white shadow-lg object-cover"
            />
          )}
        </div>
      </div>

      {/* الترحيب */}
      <div className="pt-3 space-y-1">
        <p className="text-[14px] sm:text-[18px] font-medium">
          {userType === "الطالب"
            ? `أهلا بك ${StudentData[0]?.name} 👋`
            : `أهلا بك د. ${user?.username} 👋`}
        </p>
        <p className="text-[#053E5B80] text-[10px] sm:text-[12px]">
          يمكنك متابعة الحالات التي تم تعيينها للطلاب
        </p>
      </div>
    </div>
  );
};

export default Headeing;
