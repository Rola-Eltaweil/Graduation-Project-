import React, { useContext, useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";

import { Swiper, SwiperSlide } from "swiper/react";
import AllPatients from "../../components/AllPatients";
import { patientcontext } from "../../context/patient";
import { GetData } from "../../common/api";
import { Endpoint } from "../../common/routes";
import Cardpatient from "./Cardpatient";

const HomeDashboard = () => {
 const { getallpatient, patient } = useContext(patientcontext);
 const [patientlmit, setpatientlmit] = useState([]);


  useEffect(()=>{
    getallpatient();
  },[])



  useEffect(() => {
    Getdatapatientlmit();
  }, []);

  const Getdatapatientlmit = async () => {
    try {
      const getpateint = await GetData(Endpoint.limitpatients.url, {
        withCredentials: true,
      });
      if (getpateint) {
        console.log(getpateint,'dssfd');
        setpatientlmit(getpateint?.data?.data);
        console.log(getpateint);
      }
    } catch (error) {
      console.log(error);
    }
  };

  
  return (
    <div className="">
      <div className="w-full max-w-[1200px]  pt-4">
        <div>
          <h2>أحدث الحالات</h2>
        </div>
        <div className="">
          <Swiper
            slidesPerView={3.19}
            spaceBetween={20}
            className="newswiper relative"
          >
            {patientlmit?.map((data, i) => (
              <SwiperSlide key={i} className="cursor-pointer">
                <div className="max-h-[300px] mt-3">
                  <Cardpatient data={data} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <div className="py-6">
        <AllPatients />
      </div>
    </div>
  );
};

export default HomeDashboard;
