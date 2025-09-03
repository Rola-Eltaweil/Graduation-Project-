import { createContext, useContext, useEffect, useState } from "react";
import { GetData } from "../common/api";
import { BaseURL, Endpoint } from "../common/routes";
import toast from "react-hot-toast";
import { Usercontext } from "./User";

export const patientcontext = createContext(null);

export const PatientProvider = ({ children }) => {
  const [patient, setpatient] = useState([]);
  const [patientId, setpatientId] = useState("");
  const [acadmicyear, setacadmicyear] = useState("");
  const [dataAcadmicyear, setdataAcadmicyear] = useState([]);
  const [dataAcadmicyearLocation, setdataAcadmicyearLocation] = useState([]);
  const [DataBookingpatient, setDataBookingpatient] = useState([]);
  const [bookedCases, setBookedCases] = useState([]);
  const [PatientcaseId, setPatientcaseId] = useState("");
  const { StudentData, GetstudentDeatils } = useContext(Usercontext);

  useEffect(() => {
    GetstudentDeatils();
  }, []);


  const getCasesByLocation = async () => {
    if (!StudentData || !StudentData[0]?._id || !acadmicyear) return;

    try {
      const res = await GetData(
        `${Endpoint.getCasesByLocation.url}/${StudentData[0]?._id}?academicYear=${acadmicyear}`,
        {
          withCredentials: true,
        }
      );
      console.log(" المرضى حسب الموقع والسنة الدراسية:", res);
      setdataAcadmicyearLocation(res.data.data);
    } catch (error) {
      console.error("خطأ في جلب الحالات حسب الموقع", error);
    }
  };
  
  


  
  const getallpatient = async () => {
    try {
      const patients = await GetData(Endpoint.Getallpatient.url, {
        withCredentials: true,
      });
      setpatient(patients?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const storedAcademicYear = localStorage.getItem("acadmicyear");
    if (storedAcademicYear) {
      setacadmicyear(storedAcademicYear);
    }
  }, []);

  useEffect(() => {
    if (acadmicyear) {
      localStorage.setItem("acadmicyear", acadmicyear);
      getbyacadmicyear();
    }
  }, [acadmicyear]);

  const getbyacadmicyear = async () => {
    try {
      const findacadmicyear = await GetData(
        `${Endpoint.findbyacadmicyear.url}?academicYear=${acadmicyear}`
      );
      if (findacadmicyear) {
        setdataAcadmicyear(findacadmicyear?.data?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };


  const getallpatientbystudent = async () => {
    try {
      const getall = await GetData(Endpoint.getBookedPatientsByStudent.url, {
        withCredentials: true,
      });
      if (getall) {
        setDataBookingpatient(getall?.data?.data)
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getBookedCases = async () => {
    try {
      const response = await GetData(Endpoint.getBookedPatientsByStudent.url, {
        withCredentials: true,
      });
      if (response?.data?.data) {
        setBookedCases(response.data.data);
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error?.response?.data?.message || "حدث خطأ أثناء جلب البيانات"
      );
    }
  };



  return (
    <patientcontext.Provider
      value={{
        patient,
        setpatient,
        getallpatient,
        patientId,
        setpatientId,
        getbyacadmicyear,
        acadmicyear,
        setacadmicyear,
        dataAcadmicyear,
        setdataAcadmicyear,
        getallpatientbystudent,
        DataBookingpatient,
        setDataBookingpatient,
        bookedCases,
        setBookedCases,
        getBookedCases,
        PatientcaseId,
        setPatientcaseId,
        // getAvailablePatientsByLocation,
        getCasesByLocation,
        dataAcadmicyearLocation,
      }}
    >
      {children}
    </patientcontext.Provider>
  );
};
