import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Cardpatient from '../../components/Cardpatient';
import AllStudentsReports from './AllStudentsReports';
import CardCourse from './CardCourse';
import { GetData } from '../../common/api';
import { Endpoint } from '../../common/routes';
const HomeDoctor = () => {
const[data,setdata]=useState([])

  useEffect(()=>{
    getLast5PatientCasesForDoctor()
  },[])

  const getLast5PatientCasesForDoctor = async()=>{
    try {
      const getall =await GetData(Endpoint.getLast5PatientCasesForDoctor.url)
      if(getall){
        setdata(getall?.data?.data)
      }
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
      <div className="py-3">
        {/* <AllStudentsReports /> */}
        <CardCourse />
      </div>
      <div className="w-full max-w-[1200px]  pt-4">
        <div>
          <h2>أحدث الحالات</h2>
        </div>
        <Swiper
          slidesPerView={3.19}
          spaceBetween={20}
          className="newswiper relative"
        >
          {data.map((item, i) => (
            <SwiperSlide key={i}>
              <Cardpatient data={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default HomeDoctor
