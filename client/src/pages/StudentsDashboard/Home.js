import { useContext, useEffect } from "react";
import AllMyStatus from "./AllMyStatus";
import Echartdata from "./Echarts";
import { patientcontext } from "../../context/patient";

const HomeStudent = () => {
  const {getBookedCases}=useContext(patientcontext)
  
  useEffect(()=>{
    getBookedCases()
  },[])
  return (
    <div>
      <h2 className="mt-6 text-main font-medium">الأخيرة</h2>
      <hr className=" border mt-2 border-[#C6E8FF] opacity-65" />
      <Echartdata />
      <AllMyStatus/>
    </div>
  );
}

export default HomeStudent;
