import React, { useEffect } from 'react'
import * as echarts from "echarts";

const Echart = () => {
 const option = {
   backgroundColor: "transparent",
   color: ["#FFB74D", "#81C784", "#E57373"], // 🟧🟩🟥 ألوان مخصصة للكعكة
   tooltip: {
     trigger: "item",
   },
   legend: {
     top: "14%",
     left: "center",
     textStyle: {
       color: "#093B5D", // لون النص في الليجند
       fontSize: 12,
     },
   },
   series: [
     {
       name: "الإحصائيات",
       type: "pie",
       radius: ["40%", "70%"],
       center: ["50%", "70%"],
       startAngle: 180,
       endAngle: 360,
       label: {
         color: "#093B5D", // لون النصوص داخل الشارت
         fontSize: 11,
       },
       labelLine: {
         lineStyle: {
           color: "#093B5D",
         },
       },
       data: [
         { value: 120, name: "الطلاب" },
         { value: 30, name: "الدكاترة" },
         { value: 50, name: "التقارير" },
       ],
     },
   ],
 };


    useEffect(() => {
      const chart = echarts.init(document.getElementById("myChart"));
      chart.setOption(option);
    }, []);

  return (
    <div>
      <div id="myChart" style={{ width: 400, height: 200 }}></div>
    </div>
  )
}

export default Echart
