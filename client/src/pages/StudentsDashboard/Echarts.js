import React, { useEffect, useState } from "react";
import * as echarts from "echarts";
import img from "../../assets/Vector 13 (1).png";
import img2 from "../../assets/Vector 14.png";
import { useContext } from "react";
import { patientcontext } from "../../context/patient";
import { GetData } from "../../common/api";
import { Endpoint } from "../../common/routes";
import { Usercontext } from "../../context/User";

const Echartdata = () => {
  // const option = {
  //   backgroundColor: "transparent",
  //   color: ["#FFB74D", "#81C784", "#E57373"], // 🟧🟩🟥 ألوان مخصصة للكعكة
  //   tooltip: {
  //     trigger: "item",
  //   },
  //   legend: {
  //     top: "14%",
  //     left: "center",
  //     textStyle: {
  //       color: "#093B5D", // لون النص في الليجند
  //       fontSize: 12,
  //     },
  //   },
  //   series: [
  //     {
  //       name: "الإحصائيات",
  //       type: "pie",
  //       radius: ["40%", "70%"],
  //       center: ["50%", "70%"],
  //       startAngle: 180,
  //       endAngle: 360,
  //       label: {
  //         color: "#093B5D", // لون النصوص داخل الشارت
  //         fontSize: 11,
  //       },
  //       labelLine: {
  //         lineStyle: {
  //           color: "#093B5D",
  //         },
  //       },
  //       data: [
  //         { value: 120, name: "الطلاب" },
  //         { value: 30, name: "الدكاترة" },
  //         { value: 50, name: "التقارير" },
  //       ],
  //     },
  //   ],
  // };

  // useEffect(() => {
  //   const chart = echarts.init(document.getElementById("myChart"));
  //   chart.setOption(option);
  // }, []);

  // return (
  //   <div>
  //     <div id="myChart" style={{ width: 400, height: 200 }}></div>
  //   </div>
  // );
const { bookedCases } = useContext(patientcontext);
const [countReport, setcountReport] = useState(0);
const { StudentData, GetstudentDeatils } = useContext(Usercontext);
useEffect(()=>{
  countReportsInLastWeek()
  GetstudentDeatils()
},[])
const countReportsInLastWeek = async()=>{
  try {
    const getall = await GetData(`${Endpoint.countReportsInLastWeek.url}?studentId=${StudentData[0]?._id}`);
    if(getall){
      setcountReport(getall?.data?.count)
    }
  } catch (error) {
    
  }
}

const countReportsToday = async () => {
  try {
    const getall = await GetData(
      `${Endpoint.countReportsToday.url}?studentId=${StudentData[0]?._id}`
    );
    if (getall) {
      setcountReport(getall?.data?.count);
    }
  } catch (error) {
    console.error(error);
  }
};

useEffect(() => {
  countReportsToday();
  GetstudentDeatils();
}, []);

  return (
    <div className="mt-4 mb-4 flex gap-4 ">
      <div className="bg-main text-white w-[410px] h-[140px] rounded-md relative">
        <div className=" absolute left-5 top-3">
          <img src={img} alt="" className="h-20 w-32" />
        </div>
        <div className="absolute left-5 top-[55px]">
          <img src={img2} alt="" className="h-12 w-16   " />
        </div>
        <div className="absolute right-3 top-3">
          <h2>+10</h2>
          <h5 className="text-[12px]"> تقارير قمت برفعها هذا الإسبوع </h5>
        </div>
      </div>
      <div className="bg-main text-white w-[280px] h-[140px] rounded-md relative">
        <div className=" absolute left-5 top-3">
          <img src={img} alt="" className="h-20 w-32" />
        </div>
        <div className="absolute left-5 top-[55px]">
          <img src={img2} alt="" className="h-12 w-16   " />
        </div>
        <div className="absolute right-3 top-3">
          <h2>+{bookedCases?.length || 0} </h2>
          <h5 className="text-[12px]">حالات قمت بحجزها </h5>
        </div>
      </div>
      <div className="bg-main text-white w-[280px] h-[140px] rounded-md relative">
        <div className=" absolute left-5 top-3">
          <img src={img} alt="" className="h-20 w-32" />
        </div>
        <div className="absolute left-5 top-[55px]">
          <img src={img2} alt="" className="h-12 w-16   " />
        </div>
        <div className="absolute right-3 top-3">
          <h2>+{countReport}</h2>
          <h5 className="text-[12px]"> تقارير قمت برفعها  اليوم </h5>
        </div>
      </div>
    </div>
  );


};


export default Echartdata;
