import { createContext, useEffect, useState } from "react";
import { GetData } from "../common/api";
import { Endpoint } from "../common/routes";

export const Doctorcontext = createContext(null)

export const DoctorProvider = ({children})=>{
    const [DoctorCourse, setDoctorCourse] = useState([]);
     const[openReports,setopenReports]=useState(false)
     const[StudentIId ,setStudentIId]=useState('')
     const [ReportId, setReportId] = useState("");
     const [openDialogReportsInstall, setopenDialogReportsInstall] =
       useState(false);

    useEffect(()=>{
        getcoursebyDoctor()
    },[])

   const getcoursebyDoctor = async()=>{
    try {
        const getall = await GetData(Endpoint.GetallcourseDoctor.url)
        if(getall){
            setDoctorCourse(getall?.data?.message)
        }
    } catch (error) {
        console.log(error)
    }
   }


  return (
    <Doctorcontext.Provider
      value={{
        DoctorCourse,
        setDoctorCourse,
        getcoursebyDoctor,
        openReports,
        setopenReports,
        StudentIId,
        setStudentIId,
        openDialogReportsInstall,
        setopenDialogReportsInstall,
        ReportId,
        setReportId,
      }}
    >
      {children}
    </Doctorcontext.Provider>
  );
}