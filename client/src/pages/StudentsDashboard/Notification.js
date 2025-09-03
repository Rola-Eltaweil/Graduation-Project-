import React, { useContext, useEffect, useState } from "react";
import { GetData, PostDataAuth } from "../../common/api";
import { Endpoint } from "../../common/routes";
import { Usercontext } from "../../context/User";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const{StudentData} =useContext(Usercontext)

  useEffect(()=>{
    getallNoti()
  },[])
  const getallNoti = async()=>{
  try {
    const getallNoti =await GetData(Endpoint.allNotification.url);
    if(getallNoti){
        console.log(getallNoti)
        setNotifications(getallNoti?.data?.notifications);
    }
  } catch (error) {
    console.log(error)
  }
  }

  useEffect(() => {
    const markNotificationsAsRead = async () => {
      if (StudentData?.length > 0) {
        const userId = StudentData[0]._id;
        try {
          await PostDataAuth(Endpoint.markAllNotificationsRead.url, { userId });
        } catch (error) {
          console.error("❌ فشل تعليم الإشعارات كمقروءة:", error);
        }
      }
    };

    markNotificationsAsRead();
  }, [StudentData]);


  return (
    <div className="mt-10">
      <ul>
        {notifications?.map((noti) => (
          <li className="" key={noti?._id}>
            <div className="flex justify-between">
              <h4 className="text-main text-[17px] font-medium">
                {" "}
                {noti?.title}
              </h4>
              <p className="text-main opacity-55 text-[14px] ">
                {new Date(noti?.createdAt).toLocaleDateString("ar-EG", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <p className="text-main opacity-55 text-[14px] mt-1">
              {noti?.message} 
            </p>
            <hr className="border border-b border-[#C6E8FF] opacity-55 mt-2 mb-2" />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notifications;
