import { createContext, useEffect, useState } from "react";
import { GetData } from "../common/api";
import { Endpoint } from "../common/routes";

export const Usercontext = createContext(null)

export const UserProvider = ({children})=>{
    const [user,setuser] = useState(null)
    const [login,setlogin]=useState('')
    const [StudentData, setStudentData] = useState([]);
    const [Allcourses, setAllcourses] = useState([]);
    const [notifUpdateTrigger, setNotifUpdateTrigger] = useState(0);

    const triggerNotifRefresh = () => {
      setNotifUpdateTrigger((prev) => prev + 1);
    };
  

    const GetstudentDeatils = async()=>{
      try {
        const studentDetails = await GetData(Endpoint.GetstudentDetails.url)
        if (studentDetails) {
          setStudentData(studentDetails?.data?.data);
        }
      } catch (error) {
        
      }
    }

    useEffect(()=>{
      GetDoctorDeatils()
    },[])

    const GetDoctorDeatils = async () => {
      try {
        const doctorDetails = await GetData(Endpoint.doctorDeatils.url);
        if (doctorDetails) {
          console.log(doctorDetails);
          setuser(doctorDetails?.data?.user);
        }
      } catch (error) {}
    };
    const Getallcourses = async () => {
      try {
        const Getallcourses = await GetData(Endpoint.Getallcourses.url);
        if (Getallcourses) {
          console.log(Getallcourses,'allcourse');
          setAllcourses(Getallcourses?.data?.message);
        }
      } catch (error) {}
    };

    


  return (
    <Usercontext.Provider
      value={{
        user,
        setuser,
        login,
        setlogin,
        StudentData,
        setStudentData,
        GetstudentDeatils,
        Allcourses,
        setAllcourses,
        Getallcourses,
        GetDoctorDeatils,
        notifUpdateTrigger,
        setNotifUpdateTrigger,
        triggerNotifRefresh,
      }}
    >
      {children}
    </Usercontext.Provider>
  );
}