import { createContext, useState } from "react";
import { GetData } from "../utils/Api";
import { Endpoints } from "../common/Api";

export const patientcontext = createContext(null)

export const PatientProvider = ({children})=>{
    const [patient,setpatient] = useState([])
    const [patientAdmin,setpatientAdmin] = useState([])
    const [patientId,setpatientId]=useState('')

    const Getdatapatient = async () => {
      try {
        const getpateint = await GetData(Endpoints.Getpatients.url, {
          withCredentials: true,
        });
        if (getpateint) {
          setpatient(getpateint?.data?.data);
        }
      } catch (error) {
        console.log(error);
      }
    };
    const Getdatapatientadmin = async () => {
      try {
        const getpateint = await GetData(Endpoints.GetpatientsAdmin.url, {
          withCredentials: true,
        });
        if (getpateint) {
          setpatientAdmin(getpateint?.data?.data);
        }
      } catch (error) {
        console.log(error);
      }
    };
  return (
    <patientcontext.Provider
      value={{
        patient,
        setpatient,
        Getdatapatient,
        patientId,
        setpatientId,
        Getdatapatientadmin,
        patientAdmin,
      }}
    >
      {children}
    </patientcontext.Provider>
  );
}